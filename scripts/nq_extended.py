"""Export extended hours from the same TGT file used by nq_history.py."""
import base64
import csv
import gzip
import io
import json
import sys
import zipfile
from collections import defaultdict
from datetime import date, timedelta
from pathlib import Path


def export(archive, index, out):
    dates = set(json.loads(gzip.decompress(base64.b64decode(json.loads(index.read_text())[0]['value']))))
    months = defaultdict(lambda: defaultdict(list))
    with zipfile.ZipFile(archive) as z, z.open("Dataset_NQ_1min_2022_2025.csv") as f:
        rows = csv.reader(io.TextIOWrapper(f))
        next(rows)
        for stamp, *values in rows:
            day, clock = stamp.split()
            h, minute = map(int, clock.split(':'))
            m = h * 60 + minute - 1
            if 570 <= m < 960 or 1020 <= m < 1080:
                continue
            month, d, year = map(int, day.split('/'))
            key = (date(year, month, d) + timedelta(days=int(m >= 1080))).isoformat()
            if key not in dates:
                continue
            o, high, low, c, v = map(float, values[:5])
            if (not (0 < low <= min(o,c) <= max(o,c) <= high and v > 0 and v.is_integer())
                    or any(p*4 % 1 for p in (o, high, low, c))):
                continue
            offset = m - 570 - 1440 * int(m >= 1080)
            months[key[:7]][key].append([offset,o,high,low,c,int(v)])
    out.mkdir(exist_ok=True)
    print(sum(map(len,months.values())), 'extended sessions')
    for month, days in months.items():
        for rows in days.values():
            assert [r[0] for r in rows] == sorted(set(r[0] for r in rows))
        raw = json.dumps(days, separators=(',',':')).encode()
        data = base64.b64encode(gzip.compress(raw,compresslevel=4,mtime=0)).decode()
        name = 'ext-' + month
        (out/(name+'.json')).write_text(json.dumps([dict(key=name,value=data,base64=True)]))


if __name__ == '__main__':
    export(*map(Path,sys.argv[1:]))
