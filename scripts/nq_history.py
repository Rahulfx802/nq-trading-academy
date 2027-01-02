"""Build a private Workers KV bulk import. See docs/nq-history.md."""
import base64
import csv
import gzip
import hashlib
import io
import json
import sys
import zipfile
from collections import Counter, defaultdict
from datetime import date, datetime
from pathlib import Path
from zoneinfo import ZoneInfo

NY = ZoneInfo("America/New_York")
MINUTES = 390


def tgt(archive):
    with zipfile.ZipFile(archive) as z:
        data = z.read("Dataset_NQ_1min_2022_2025.csv")
    if hashlib.sha256(data).hexdigest() != "1577e60a7feab411e49da7a56c7052a64738cd1757cfd60aa11fd783ff43b60b":
        raise ValueError("Check source and timestamp convention before replacing TGT history")
    rows = csv.reader(io.TextIOWrapper(io.BytesIO(data)))
    next(rows)
    for stamp, *values in rows:
        day, clock = stamp.split()
        clock = clock.zfill(5)
        if "09:31" <= clock <= "16:00":
            m, d, y = map(int, day.split("/"))
            h, minute = map(int, clock.split(":"))
            # TGT labels the end of the interval in Eastern wall time.
            yield date(y, m, d), h * 60 + minute - 571, values[:5]


def getdata(sample):
    with open(sample, newline="") as f:
        rows = csv.reader(f)
        if next(rows) != ["datetime", "open", "high", "low", "close", "volume"]:
            raise ValueError("Unexpected GetData file")
        for stamp, *values in rows:
            instant = datetime.fromisoformat(stamp)
            if not instant.tzinfo or instant.second or instant.microsecond:
                raise ValueError("Expected timezone-aware minute opens")
            t = instant.astimezone(NY)
            offset = t.hour * 60 + t.minute - 570
            if 0 <= offset < MINUTES and t.year >= 2026:
                yield t.date(), offset, values


def sessions(source):
    grouped = defaultdict(list)
    for day, offset, values in source:
        grouped[day].append((offset, values))
    rejected = Counter()
    for day in sorted(grouped):
        rows = grouped[day]
        if day.weekday() >= 5 or [i for i, _ in rows] != list(range(MINUTES)):
            rejected["partial, duplicate or out of order"] += 1
            continue
        bars = []
        for _, values in rows:
            o, h, l, c, v = map(float, values)
            if not (0 < l <= min(o, c) <= max(o, c) <= h and v > 0 and v.is_integer()
                    and all((p * 4).is_integer() for p in [o, h, l, c])):
                rejected["invalid OHLCV or tick"] += 1
                break
            bars.append([o, h, l, c, int(v)])
        else:
            # Omit thin rollover sessions in the free sample. Avoid treating
            # the deferred contract as representative of active NQ liquidity.
            if sum(b[4] for b in bars) < 100_000:
                rejected["low session volume"] += 1
                continue
            yield day.isoformat(), bars
    print("Skipped", dict(rejected))


def encode(value):
    raw = json.dumps(value, separators=(",", ":")).encode()
    return base64.b64encode(gzip.compress(raw, mtime=0)).decode()


def main(archive, sample, dest):
    months = defaultdict(dict)
    dates = []
    for provider in [tgt(archive), getdata(sample)]:
        group = dict(sessions(provider))
        print(len(group), min(group), max(group))
        for day, bars in group.items():
            months[day[:7]][day] = bars
            dates.append(day)
    if dates != sorted(set(dates)) or len(dates) < 729:
        raise ValueError("Archive regression")
    print(len(dates), "sessions,", len(dates) * MINUTES, "minutes")
    dest = Path(dest)
    dest.mkdir(parents=True, exist_ok=True)
    for key, value in [*months.items(), ("index", dates)]:
        entry = {"key": key, "base64": True, "value": encode(value)}
        (dest / (key + ".json")).write_text(json.dumps([entry], separators=(",", ":")))


if __name__ == "__main__":
    main(*sys.argv[1:])
