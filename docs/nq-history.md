# Intraday NQ archive

Open `/?study=intraday` on the signed-in academy. A random session starts with the first 15 minutes visible. Restart at open shows the first completed candle at the selected interval. Forecasts compare the next close to the last revealed close. The chart, volume bars and axes use only completed bars through the cursor. As with CSV practice, the browser has the full session in memory. The UI hides future prices for practice.

## Coverage and sources

This is a fixed snapshot of 822 full US cash sessions (320,580 one-minute candles) from two free community archives. Gaps include December 12, 2025 through April 1, 2026. These providers do not certify exchange accuracy or guarantee future availability.

- [TGT Analytics on Kaggle](https://www.kaggle.com/datasets/tgtanalytics/nq-futures-1min-bar-2022-2025), marked CC0 by its publisher. 729 sessions from December 27, 2022 through December 11, 2025. The 09:31 Eastern stamp ends the 09:30 candle. The loader shifts labels back one minute.
- [GetData free NQ sample](https://github.com/getdata-finance/nq-1m-ohlcv-stocks-historical-data), [MIT license](GetData-LICENSE.txt). 93 sessions from April 2 through September 1, 2026. This file uses UTC candle starts. The loader converts to America/New_York. The sample changes over time. The original input SHA-256 was `1b182cd151bcc285c05f90037e9b5184e9a5436e903793637d6b43b7754c86b2`.

Both series can differ from a specific expiry due to contract selection and roll adjustments. Use within-session moves. No fills, trade direction, delta, CVD or trade-level volume profile can be inferred reliably from these bars. CSV mode remains available for real trade prints.

The loader rejects an entire day for missing or duplicate minutes, invalid OHLC ranges, off-tick prices, nonpositive or fractional volume, or a session total below 100,000 contracts. This last filter excludes June 11–12, 2026, two unusually thin sessions near rollover. No gaps are filled. Each valid day runs from 09:30 through 15:59 Eastern. Longer bars take the first open, maximum high, minimum low, final close and sum of volume.

## Rebuilding the private cache

No data downloads run during deployment. The authenticated Worker reads a gzip-compressed list of days at key `index` and one gzip-compressed JSON object per month at keys like `2025-10` in NQ_HISTORY. Each day contains 390 arrays of open, high, low, close and volume. The account database stores only submitted predictions as before. Raw prices stay out of the public repository.

Use Python 3.11 or newer with timezone data and a fresh directory outside the repository. Review updated provider licenses, timezone conventions and date coverage before publishing replacement data.

```sh
work=$(mktemp -d)
curl --fail --location --compressed https://www.kaggle.com/api/v1/datasets/download/tgtanalytics/nq-futures-1min-bar-2022-2025 -o "$work/tgt.zip"
curl --fail --location --compressed https://raw.githubusercontent.com/getdata-finance/nq-1m-ohlcv-stocks-historical-data/main/NQ_1m.csv -o "$work/getdata.csv"
python3 scripts/nq_history.py "$work/tgt.zip" "$work/getdata.csv" "$work/out"
```

Each JSON file is a Workers KV bulk upload body with base64 encoding. Stage updates in a fresh private namespace, verify month files before publishing the index, then update the NQ_HISTORY binding. Keep the old namespace available for rollback. A moving sample may remove old sessions. Compare dates with the existing index before switching.
