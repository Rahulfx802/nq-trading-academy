#!/usr/bin/env python3
"""Collect the academy's own macro snapshot using public market and official rate feeds.

No browser credentials, API keys, third-party widget, or dependency on another repo.
Atomic output. Keep a previous observation when a source temporarily fails.
"""
import argparse
import concurrent.futures
import csv
import datetime as dt
import io
import json
import math
import os
import re
import zipfile
import xml.etree.ElementTree as ET
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from zoneinfo import ZoneInfo

UTC = dt.timezone.utc
NOW = dt.datetime.now(UTC)
TODAY = NOW.date()
START = TODAY - dt.timedelta(days=380)
CODES = ("us2y", "us10y", "spread", "effr", "real10y", "sofr", "dxy", "usdjpy",
         "eurusd", "vix", "vxn", "move", "fxi",
         "fed_lo", "fed_hi", "boj_call", "jgb10", "ecb_dep", "ecb10", "nq", "es",
         "aapl", "msft", "nvda", "amzn", "mu", "avgo")


def utcstamp(date=None):
    return (date or dt.datetime.now(UTC)).isoformat(timespec="seconds").replace("+00:00", "Z")


def get_text(url, encoding="utf-8-sig"):
    last = None
    for attempt in range(2):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0", "Accept": "*/*"})
            with urllib.request.urlopen(req, timeout=20) as response:
                body = response.read(3_000_001)
            if len(body) > 3_000_000:
                raise ValueError("response too large")
            return body.decode(encoding)
        except (OSError, ValueError) as exc:
            last = exc
            if isinstance(exc, urllib.error.HTTPError) and exc.code in (400, 403, 404):
                break
            if attempt == 0:
                time.sleep(2)
    raise RuntimeError(str(last))


def number(value):
    if isinstance(value, bool) or value is None:
        return None
    try:
        n = float(value)
        return n if math.isfinite(n) else None
    except (TypeError, ValueError):
        return None


def series(rows, source, symbol, frequency, market_time=None):
    clean = {}
    for day, value in rows:
        try:
            d = dt.date.fromisoformat(day)
        except (TypeError, ValueError):
            continue
        v = number(value)
        if START <= d <= TODAY and v is not None:
            clean[day] = round(v, 6)
    points = sorted(clean.items())
    if len(points) < 2:
        raise ValueError("fewer than two valid observations")
    return {"source": source, "symbol": symbol, "frequency": frequency,
            "as_of": market_time or points[-1][0], "fetched_at": utcstamp(),
            "status": "ok", "points": points}


def treasury_year(year):
    q = urllib.parse.urlencode({"type": "daily_treasury_yield_curve",
                               "field_tdr_date_value": year, "_format": "csv"})
    url = f"https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/{year}/all?{q}"
    rows = csv.DictReader(io.StringIO(get_text(url)))
    result = []
    for r in rows:
        try:
            day = dt.datetime.strptime(r["Date"], "%m/%d/%Y").date().isoformat()
            y2, y10 = number(r.get("2 Yr")), number(r.get("10 Yr"))
            if y2 is not None and y10 is not None:
                result.append((day, y2, y10))
        except (KeyError, ValueError):
            continue
    if not result:
        raise ValueError("empty Treasury observations")
    return result


def treasury():
    rows = []
    # Both calendar years are required for a full year of history in January.
    for year in range(START.year, TODAY.year + 1):
        rows.extend(treasury_year(year))
    args = {"source": "US Treasury", "frequency": "daily"}
    return {
        "us2y": series([(d, a) for d, a, b in rows], symbol="2 Yr", **args),
        "us10y": series([(d, b) for d, a, b in rows], symbol="10 Yr", **args),
        "spread": series([(d, b - a) for d, a, b in rows], symbol="10 Yr − 2 Yr", **args)
    }


def fred(symbol):
    q = urllib.parse.urlencode({"id": symbol, "cosd": START.isoformat()})
    text = get_text("https://fred.stlouisfed.org/graph/fredgraph.csv?" + q)
    rows = csv.reader(io.StringIO(text))
    header = next(rows, None)
    if not header or len(header) < 2 or header[1].strip() != symbol:
        raise ValueError("unexpected FRED CSV")
    return series([(r[0], r[1]) for r in rows if len(r) >= 2], "FRED", symbol, "daily")


def nyfed_rates(name, market):
    q = urllib.parse.urlencode({"startDate": START.isoformat(), "endDate": TODAY.isoformat(), "type": "rate"})
    url = f"https://markets.newyorkfed.org/api/rates/{market}/{name.lower()}/search.json?" + q
    return [r for r in json.loads(get_text(url))["refRates"] if r.get("type") == name]


def fred_fed():
    return {key: fred(symbol) for key, symbol in (("effr", "EFFR"), ("fed_lo", "DFEDTARL"), ("fed_hi", "DFEDTARU"))}

def fed_rates():
    data = nyfed_rates("EFFR", "unsecured")
    results = {"effr": series([(r["effectiveDate"], r["percentRate"]) for r in data], "New York Fed", "EFFR", "daily")}
    for key, field, label in [("fed_lo", "targetRateFrom", "Fed target lower"), ("fed_hi", "targetRateTo", "Fed target upper")]:
        try:
            results[key] = series([(r["effectiveDate"], r.get(field)) for r in data], "New York Fed", label, "daily")
        except ValueError:
            pass
    return results


def sofr():
    return series([(r["effectiveDate"], r["percentRate"]) for r in nyfed_rates("SOFR", "secured")], "New York Fed", "SOFR", "daily")


def real_yield():
    result = []
    for year in range(START.year, TODAY.year + 1):
        q = urllib.parse.urlencode({"type": "daily_treasury_real_yield_curve", "field_tdr_date_value": year, "_format": "csv"})
        url = f"https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/{year}/all?{q}"
        for r in csv.DictReader(io.StringIO(get_text(url))):
            try:
                day = dt.datetime.strptime(r["Date"], "%m/%d/%Y").date().isoformat()
                result.append((day, r.get("10 YR") or r.get("10 Yr")))
            except (KeyError, ValueError):
                pass
    return series(result, "US Treasury", "10Y real", "daily")


def jgb_rows(text):
    column = None
    for row in csv.reader(io.StringIO(text)):
        if not row:
            continue
        if column is None:
            if "10Y" in row:
                column = row.index("10Y")
            continue
        try:
            day = dt.datetime.strptime(row[0].strip(), "%Y/%m/%d").date().isoformat()
            yield day, row[column]
        except (IndexError, ValueError):
            pass


def japan_yield(previous):
    base = "https://www.mof.go.jp/english/policy/jgbs/reference/interest_rate/"
    rows = list(previous.get("points", [])) if previous and previous.get("source") == "Japan MOF" else []
    # Load full history only when needed; the monthly CSV updates the newest daily observations.
    if not rows or rows[0][0] > (TODAY - dt.timedelta(days=365)).isoformat():
        rows.extend(jgb_rows(get_text(base + "historical/jgbcme_all.csv", "cp932")))
    rows.extend(jgb_rows(get_text(base + "jgbcme.csv", "cp932")))
    return series(rows, "Japan MOF", "JGB 10Y", "daily")


def boj_average(raw):
    with zipfile.ZipFile(io.BytesIO(raw)) as xlsx:
        strings = []
        if "xl/sharedStrings.xml" in xlsx.namelist():
            strings = ["".join(t.text or "" for t in n.findall(".//{*}t"))
                       for n in ET.fromstring(xlsx.read("xl/sharedStrings.xml")).findall(".//{*}si")]
        for name in sorted(n for n in xlsx.namelist() if re.fullmatch(r"xl/worksheets/sheet\d+\.xml", n)):
            root = ET.fromstring(xlsx.read(name))
            for row in root.findall(".//{*}row"):
                cells = []
                for cell in row.findall("{*}c"):
                    v = cell.find("{*}v")
                    inline = cell.find(".//{*}t")
                    value = v.text if v is not None else inline.text if inline is not None else ""
                    if cell.get("t") == "s" and value:
                        value = strings[int(value)]
                    cells.append(str(value or ""))
                if any("average" in v.lower() for v in cells):
                    nums = [number(v) for v in cells]
                    return next((n for n in nums if n is not None and -5 <= n <= 20), None)
    return None


def boj_call(previous):
    base = "https://www.boj.or.jp"
    body = get_text(base + "/en/statistics/market/short/mutan/index.htm")
    # Use final results only; the provisional rate is deliberately excluded.
    links = re.findall(r'href="(/en/statistics/market/short/mutan/d_release/md/\d{4}/md(20\d{6})\.xlsx)"', body)
    rows = list(previous.get("points", [])) if previous and previous.get("source") == "Bank of Japan" else []
    existing = {p[0] for p in rows}
    for path, raw_date in links[:5]:
        day = dt.datetime.strptime(raw_date, "%Y%m%d").date().isoformat()
        if day in existing and day != max(existing):
            continue
        try:
            request = urllib.request.Request(base + path, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(request, timeout=12) as response:
                binary = response.read(2_000_001)
            if len(binary) > 2_000_000:
                raise ValueError("BOJ file too large")
            value = boj_average(binary)
            if value is not None:
                rows.append((day, value))
        except Exception as exc:
            print(f"BOJ {day}: {exc}", flush=True)
    if not rows:
        raise ValueError("no final BOJ overnight call observations")
    return series(rows, "Bank of Japan", "Overnight call", "daily")


def ecb(key, symbol, monthly=False):
    start = START.strftime("%Y-%m") if monthly else START.isoformat()
    q = urllib.parse.urlencode({"startPeriod": start, "format": "csvdata"})
    rows = []
    for r in csv.DictReader(io.StringIO(get_text("https://data-api.ecb.europa.eu/service/data/" + key + "?" + q))):
        day = r.get("TIME_PERIOD", "")
        if monthly and len(day) == 7:
            day += "-01"
        rows.append((day, r.get("OBS_VALUE")))
    return series(rows, "ECB", symbol, "monthly" if monthly else "daily")


def yahoo(symbol):
    # The same chart data family used by the reference site; no embedded chart.
    path = "/v8/finance/chart/" + urllib.parse.quote(symbol, safe="") + "?range=1y&interval=1d"
    last = None
    for host in ("query1.finance.yahoo.com", "query2.finance.yahoo.com"):
        try:
            result = json.loads(get_text("https://" + host + path))["chart"]["result"][0]
            meta = result["meta"]
            if meta.get("symbol") != symbol and not ({meta.get("symbol"), symbol} <= {"JPY=X", "USDJPY=X"}):
                raise ValueError("unexpected Yahoo symbol")
            try:
                zone = ZoneInfo(meta.get("exchangeTimezoneName", "UTC"))
            except (ValueError, KeyError):
                zone = UTC
            closes = result["indicators"]["quote"][0]["close"]
            rows = [(dt.datetime.fromtimestamp(ts, UTC).astimezone(zone).date().isoformat(), value)
                    for ts, value in zip(result["timestamp"], closes) if number(value) is not None]
            if not rows:
                raise ValueError("empty Yahoo prices")
            # When Yahoo supplies a newer quote, use its own market timestamp;
            # otherwise show the latest dated daily observation.
            price = number(meta.get("regularMarketPrice"))
            epoch = number(meta.get("regularMarketTime"))
            market_time = None
            if price is not None and epoch is not None:
                instant = dt.datetime.fromtimestamp(epoch, UTC)
                quote_day = instant.astimezone(zone).date().isoformat()
                if rows[-1][0] <= quote_day <= TODAY.isoformat() and instant <= NOW + dt.timedelta(minutes=10):
                    rows.append((quote_day, price))
                    market_time = utcstamp(instant)
            return series(rows, "Yahoo Finance", symbol, "market", market_time)
        except (RuntimeError, ValueError, KeyError, IndexError, TypeError, OverflowError) as exc:
            last = exc
    raise RuntimeError(f"Yahoo {symbol}: {last}")


def fallback(primary, other):
    try:
        return primary()
    except Exception as exc:
        print(f"Primary source failed: {exc}", flush=True)
        return other()


def rates():
    try:
        return treasury()
    except Exception as exc:
        print(f"Treasury source failed; trying FRED: {exc}", flush=True)
        result = {}
        for key, symbol in (("us2y", "DGS2"), ("us10y", "DGS10"), ("spread", "T10Y2Y")):
            try:
                result[key] = fred(symbol)
            except Exception as err:
                print(f"FRED {symbol}: {err}", flush=True)
        return result


def read_old(path):
    try:
        old = json.loads(path.read_text(encoding="utf-8"))
        return old.get("series", {}) if old.get("schema") == 1 else {}
    except (OSError, ValueError, AttributeError):
        return {}


def collect(path):
    old = read_old(path)
    jobs = {
        "rates": rates,
        "fed": lambda: fallback(fed_rates, fred_fed),
        "real10y": lambda: fallback(real_yield, lambda: fred("DFII10")),
        "sofr": lambda: fallback(sofr, lambda: fred("SOFR")),
        "jgb10": lambda: japan_yield(old.get("jgb10")),
        "boj_call": lambda: boj_call(old.get("boj_call")),
        "ecb_dep": lambda: fallback(lambda: ecb("FM/B.U2.EUR.4F.KR.DFR.LEV", "Deposit facility"), lambda: fred("ECBDFR")),
        "ecb10": lambda: ecb("IRS/M.I9.L.L40.CI.0000.EUR.N.Z", "Euro area 10Y", True),
        "eurusd": lambda: fallback(lambda: yahoo("EURUSD=X"), lambda: fred("DEXUSEU")),
        "move": lambda: yahoo("^MOVE"),
        "fxi": lambda: yahoo("FXI"),
        "nq": lambda: yahoo("NQ=F"),
        "es": lambda: yahoo("ES=F"),
        **{symbol.lower(): (lambda sym=symbol: yahoo(sym)) for symbol in ("AAPL", "MSFT", "NVDA", "AMZN", "MU", "AVGO")},
        "dxy": lambda: yahoo("DX-Y.NYB"),
        "usdjpy": lambda: fallback(lambda: yahoo("USDJPY=X"), lambda: fallback(lambda: yahoo("JPY=X"), lambda: fred("DEXJPUS"))),
        "vix": lambda: fallback(lambda: yahoo("^VIX"), lambda: fred("VIXCLS")),
        "vxn": lambda: fallback(lambda: yahoo("^VXN"), lambda: fred("VXNCLS"))
    }
    # Central-bank and Treasury data is published much less often than market
    # quotes. Reuse a successful official poll for one hour to limit provider load.
    official = {"rates": ("us2y", "us10y", "spread"), "fed": ("effr", "fed_lo", "fed_hi"),
                **{k: (k,) for k in ("real10y", "sofr", "jgb10", "boj_call", "ecb_dep", "ecb10")}}
    data = {}
    def fresh_official(key):
        row = old.get(key, {})
        try:
            stamp = dt.datetime.fromisoformat(row["fetched_at"].replace("Z", "+00:00"))
            return row.get("status") == "ok" and 0 <= (NOW - stamp).total_seconds() < 3600
        except (KeyError, TypeError, ValueError):
            return False
    for job, keys in official.items():
        if all(fresh_official(k) for k in keys):
            data.update({k: old[k] for k in keys})
            jobs.pop(job, None)
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        futures = {pool.submit(fn): key for key, fn in jobs.items()}
        for future in concurrent.futures.as_completed(futures):
            key = futures[future]
            try:
                result = future.result()
                data.update(result if key in ("rates", "fed") else {key: result})
                print(f"OK: {key}", flush=True)
            except Exception as exc:
                print(f"FAILED: {key}: {exc}", flush=True)
    if not data:
        raise SystemExit("All providers failed. Previous snapshot left untouched.")
    errors = {}
    for key in CODES:
        previous = old.get(key)
        if key not in data:
            errors[key] = "Source unavailable on latest collection"
            if isinstance(previous, dict) and previous.get("points"):
                data[key] = {**previous, "status": "carried"}
        elif isinstance(previous, dict) and previous.get("points"):
            # Do not replace a newer recorded observation with a lagging fallback.
            if str(previous.get("as_of", "")) > data[key]["as_of"]:
                errors[key] = "New source observation is older than last saved value"
                data[key] = {**previous, "status": "carried"}
            elif previous.get("source") == data[key].get("source"):
                merged = dict(previous["points"])
                merged.update(dict(data[key]["points"]))
                data[key]["points"] = sorted((d, v) for d, v in merged.items() if d >= START.isoformat())
    snapshot = {"schema": 1, "generated_at": utcstamp(), "series": data, "errors": errors}
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(".tmp")
    temp.write_text(json.dumps(snapshot, separators=(",", ":"), allow_nan=False) + "\n", encoding="utf-8")
    os.replace(temp, path)
    print(f"Saved {len(data)}/{len(CODES)} series ({len(errors)} failed) to {path}", flush=True)
    return snapshot


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, required=True)
    collect(parser.parse_args().output)
