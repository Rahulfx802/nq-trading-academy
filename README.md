# Skew · NQ Trading Academy

Skew is a personal learning application with 88 lessons, 88 two-path teaching replays, 695 flashcards, chapter questions, a 45-minute learning desk and a private account on Cloudflare Workers.

## Books & Research

- Find 28 books and a research paper, including a ten-month reading path. Search by author or title, track reading status, record chapter notes and jump to related lessons. The catalog links to libraries and authorized free sources.
- Forecast 120 historical sessions without seeing the date or outcome. The original ten guided events are also available. Compare forecasts with outcomes in the calibration view. Scores for historical, imported and simulated series are kept separate.
- Open [Intraday](https://nq-trading-academy.kairofx.workers.dev/?study=intraday) for the latest complete NQ session or choose a date. Explore intraday charts, overnight hours and developing profiles from the [private archive](docs/nq-history.md). Cloudflare checks for new five-minute data every six hours. Older one-minute sessions retain their original resolution. Calibration separates forecasts by interval.
- Optionally import local NQ/MNQ CSV data in Eastern time. Use a single session, one contract and chronological rows with a header. Bar format is `time,open,high,low,close,volume` with optional `,delta`. Trade format is `time,price,volume,side` with B or S for the aggressor. Use ISO dates and 24-hour times. Tick files produce a developing profile and minute footprints. Raw files stay in browser memory. Reloading clears them.
- Work through 18 written cases and record hypotheses, changes to rules, baselines, sample sizes and results. Export research separately or use the full account backup.

## Run and verify

Use Node 24. Run `npm install`, `npm test` and `node sync/build.mjs`. Serve the repository root locally to study with isolated local storage. The generated dist directory requires the signed-in Worker to supply account state. Leave private exports and raw trading data outside the repository.

The production entry point configured in wrangler.jsonc is sync/release-worker.mjs, recovered from the deployed Cloudflare version cf4ec157-bb12-4905-9a6d-efa610ee05f3. The original modular Worker sources in sync predate its account safeguards. Keep the recovered entry point until a replacement has demonstrated parity. Keep the existing Access policy, secret bindings, JOURNAL, rate limits, schedule and D1 binding. Validate with a Wrangler dry run before deployment. A front-end update requires no database initialization or migration.

Progress continues to use account revisions and the existing storage keys. Research is stored under nq_desk_v1.research. Existing lesson IDs, card IDs and dated mastery history remain intact. Export study data from My Learning periodically. An account conflict offers a download before reloading.

## Data and interpretation

Daily cases are derived from [NASDAQ100](https://fred.stlouisfed.org/series/NASDAQ100), [DGS2](https://fred.stlouisfed.org/series/DGS2) and [DGS10](https://fred.stlouisfed.org/series/DGS10) via FRED. Event dates come from the [CPI](https://www.bls.gov/bls/news-release/cpi.htm), [Employment Situation](https://www.bls.gov/bls/news-release/empsit.htm) and [FOMC](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm) archives. Dates in 2021–25 were sampled within event groups using seed 408. Selected cases require data at the prior close, five sessions before that close and the session close. The archive excludes the original guided cases. Other sessions can contain unrelated news. The data describes daily cash performance and yield changes. Intraday reaction requires separate observations.

All trading examples are educational. Historical associations and simulated outcomes do not establish an edge or guarantee fills.
