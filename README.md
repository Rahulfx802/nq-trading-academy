# NQ GDP Lab & Trading Academy

Free, responsive, multi-theme (**Violet · Obsidian · Synex · Light**) step-by-step web academy with a **left sidebar**, **top live macro ticker strip**, **6 custom click-to-zoom picture diagrams**, interactive calculators, **Dec 28, 2026 dashboard data**, and a **22-question mastery quiz**.

## Live Website
**https://rahulfx802.github.io/nq-trading-academy/**

Works seamlessly on **phone (slide-over drawer), tablet, laptop, and widescreen monitors**!

## Ordered Learning Path (00 → 11)
- **00. Commerce Basics** — Discount rate, stocks, futures, NQ/MNQ ticks, inflation, GDP, monetary vs fiscal, P/E, expectancy.
- **01. Bonds, Treasuries & All Types** — Bond/Treasury/Yield definitions, T-Bills to TIPS/Junk/JGB, inflation impact, Dec 28 curve.
- **02. Fed Funds, Repo & Rate Cycles** — EFFR, SOFR/Repo, ON RRP, 5 rate cycles, Real Yield Curve, 4 curve movers.
- **03. Treasury Auctions & MOVE Index** — MOVE bond volatility, Indirects/Directs/Dealers, Tail vs Stop-Through, Dec 10 30Y example.
- **04. Central Banks & Yen Carry Trade** — Fed, BOJ, ECB (>57% DXY), PBOC, Yen value & worked carry-unwind math.
- **05. Fed Balance Sheet & Credit Spreads** — QE/QT pumping liquidity, H.4.1 Net Liq sandbox, HY OAS (355bp), correlations & COT.
- **06. CPI, Unemployment & News Movers** — Full ET/IST calendar & interactive news-to-NQ ripple simulator.
- **07. VIX, VXN, VVIX & VRP** — Daily/weekly VIX & VXN use, Volatility Risk Premium (VRP), Contango/Backwardation, Rule of 16.
- **08. DEX, GEX & ALL Greeks** — Delta vs Gamma Exposure, **1st, 2nd & 3rd-order Greeks** (Vanna, Charm, Vomma, Color, Speed, Zomma), GEX ladder & NDX/QQQ→NQ converter.
- **09. AMT, Volume Profile & CVD** — Profile shapes, 4 opening types, reading map, setup grader.
- **10. Daily/Weekly Routine & Prop Firms** — ET/IST schedule, 10 beginner traps, MNQ/NQ prop sizer, checklist & journal.
- **11. Screenshots Decoded & 22-Q Quiz** — All 7 uploaded terminal pages decoded + 22-scenario final quiz.

## Disclaimer
Educational content only — not financial advice. Always respect prop-firm rules and manage risk carefully.

## Files

| File | What it holds |
|---|---|
| `index.html` | Page shell and lesson content |
| `content.js` | Study notes, quizzes, glossary and sources |
| `app.js` | Navigation, progress and the interactive lesson tools |
| `platform.js` | Home dashboard, search, bookmarks, calculators |
| `style.css`, `redesign.css` | Base layout, then themes and visual design |

No build step and no dependencies. Progress is stored in the browser (localStorage).

## Curriculum (29 Dec 2026)

88 lessons in six levels: Market Foundations, Macroeconomics and Bonds, Institutional Market Structure, Options and Volatility, Auction Market Theory and Order Flow, Professional Trading and Statistics.

| File | What it holds |
|---|---|
| `lessons/level1.js` to `level6.js` | New lessons, one file per level |
| `lessons/_data.js` | Level order, sources, glossary terms |
| `lessons/_build.js` | Builds lesson pages and diagrams |
| `lessons/_demos.js` | Interactive demos (sample data is made up) |
| `lessons/_kit.js` | Helper used by the level files |

The original 30 lessons keep their ids, so saved progress, bookmarks and quiz scores still work.
