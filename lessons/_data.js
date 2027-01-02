/* Curriculum order, level descriptions, new sources and glossary terms. */
window.CURRICULUM = [
  { n: 1, title: 'Market Foundations', label: 'Beginner to Intermediate', pre: 'None', ids: ['m0', 'm1', 'f-products', 'f-family', 'f-margin', 'f-basis', 'f-sessions', 'f-roll', 'f-limits', 'f-liquidity'] },
  { n: 2, title: 'Macroeconomics and Bonds', label: 'Beginner to Advanced', pre: 'Level 1', ids: ['m2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'e-fiscal', 'e-term', 'm9', 'm10', 'e-global', 'm11', 'e-balance', 'e-conditions', 'm12', 'm13', 'e-stir', 'm14', 'e-pce', 'e-gdp', 'e-ism', 'm15', 'e-labour', 'e-recession', 'm16', 'e-reaction'] },
  { n: 3, title: 'Institutional Market Structure', label: 'Intermediate to Advanced', pre: 'Level 1', ids: ['s-breadth', 's-tick', 's-rotation', 's-accum', 's-depth', 's-auctions', 's-manipulation', 's-confirm'] },
  { n: 4, title: 'Options and Volatility', label: 'Intermediate to Advanced', pre: 'Levels 1 and 2', ids: ['m17', 'm18', 'o-parity', 'o-bs', 'm19', 'o-surface', 'o-ivrank', 'o-vrp', 'o-vixterm', 'm20', 'm21', 'm22', 'm23', 'o-dealer', 'o-expiry', 'o-oi'] },
  { n: 5, title: 'Auction Market Theory and Order Flow', label: 'Intermediate to Advanced', pre: 'Levels 1 and 3', ids: ['m24', 'a-amt', 'm25', 'a-developing', 'a-nodes', 'a-avwap', 'm26', 'a-overnight', 'a-footprint', 'a-absorb', 'a-dom'] },
  { n: 6, title: 'Professional Trading and Statistics', label: 'Beginner to Advanced', pre: 'Level 1', ids: ['m27', 'm28', 'p-expectancy', 'p-pf', 'p-ratios', 'p-ruin', 'p-excursion', 'p-montecarlo', 'p-testing', 'p-sample', 'p-overfit', 'p-execution', 'p-scaling', 'p-biases', 'p-review', 'm29'] }
];
/* prerequisites for the original 30 lessons */
window.OLD_PRE = { m0: [], m1: ['m0'], m2: ['m1'], m3: ['m2'], m4: ['m3'], m5: ['m2'], m6: ['m5'], m7: ['m4'], m8: ['m7'], m9: ['m5'], m10: ['m9'], m11: ['m9'], m12: ['m5'], m13: ['m12'], m14: ['m1'], m15: ['m14'], m16: ['m14', 'm15'], m17: ['f-family'], m18: ['m17'], m19: ['m18'], m20: ['m19'], m21: ['m20'], m22: ['m21'], m23: ['m22'], m24: ['f-liquidity'], m25: ['m24'], m26: ['a-amt'], m27: ['m1'], m28: ['f-margin'], m29: ['m28'] };

window.NEW_SOURCES = {
  settle: ['CME Group: Daily settlement time FAQ', 'https://cmegroup.com/education/articles-and-reports/faq-daily-settlement-price-determination-time-change.html'],
  limits: ['CME Group: Equity index price limits', 'https://www.cmegroup.com/trading/equity-index/us-based-equity-index-futures-price-limits-faq.html'],
  cross: ['Nasdaq: Opening and closing crosses', 'https://www.nasdaqtrader.com/Trader.aspx?id=OpenClose'],
  pce: ['BEA: PCE price index', 'https://www.bea.gov/data/personal-consumption-expenditures-price-index'],
  gdpnow: ['Atlanta Fed: GDPNow', 'https://www.atlantafed.org/cqer/research/gdpnow'],
  ism: ['ISM: Report on Business', 'https://www.ismworld.org/supply-management-news-and-reports/reports/ism-report-on-business/'],
  claims: ['US Department of Labor: Weekly claims', 'https://www.dol.gov/ui/data.pdf'],
  jolts: ['BLS: JOLTS', 'https://www.bls.gov/jlt/'],
  sahm: ['FRED: Sahm Rule recession indicator', 'https://fred.stlouisfed.org/series/SAHMREALTIME'],
  nber: ['NBER: Business cycle dating', 'https://www.nber.org/research/business-cycle-dating'],
  refund: ['US Treasury: Quarterly refunding', 'https://home.treasury.gov/policy-issues/financing-the-government/quarterly-refunding'],
  termprem: ['New York Fed: Treasury term premia', 'https://www.newyorkfed.org/research/data_indicators/term-premia-tabs'],
  fedwatch: ['CME FedWatch tool', 'https://www.cmegroup.com/markets/interest-rates/cme-fedwatch-tool.html'],
  sofrfut: ['CME Group: SOFR futures and options', 'https://www.cmegroup.com/markets/interest-rates/stirs/three-month-sofr.html'],
  nfci: ['Chicago Fed: National Financial Conditions Index', 'https://www.chicagofed.org/research/data/nfci/current-data'],
  boj: ['Bank of Japan', 'https://www.boj.or.jp/en/'],
  ecb: ['European Central Bank', 'https://www.ecb.europa.eu/'],
  pboc: ['People’s Bank of China', 'http://www.pbc.gov.cn/en/'],
  nasdaqidx: ['Nasdaq: Nasdaq-100 index', 'https://indexes.nasdaqomx.com/Index/Overview/NDX'],
  sec13f: ['SEC: Form 13F questions', 'https://www.sec.gov/rules-regulations/staff-guidance/frequently-asked-questions-about-form-13f'],
  cftc: ['CFTC', 'https://www.cftc.gov/'],
  bsm: ['Nobel Prize 1997: option pricing', 'https://www.nobelprize.org/prizes/economic-sciences/1997/press-release/'],
  vixfut: ['Cboe: VIX futures', 'https://www.cboe.com/tradable_products/vix/vix_futures/'],
  cboe0dte: ['Cboe: Insights on 0DTE and expiries', 'https://www.cboe.com/insights/'],
  sharpe: ['W. Sharpe: The Sharpe Ratio', 'https://web.stanford.edu/~wfsharpe/art/sr/sr.htm'],
  nist: ['NIST e-Handbook of Statistical Methods', 'https://www.itl.nist.gov/div898/handbook/'],
  vtharp: ['Book: Trade Your Way to Financial Freedom, Van K. Tharp', ''],
  ruin: ['Book: The Mathematics of Gambling, Edward O. Thorp', ''],
  bootstrap: ['Book: An Introduction to the Bootstrap, Efron and Tibshirani', ''],
  overfit: ['Book: Advances in Financial Machine Learning, M. López de Prado', ''],
  kahneman: ['Book: Thinking, Fast and Slow, Daniel Kahneman', '']
};

window.NEW_GLOSSARY = [
  ['ETF', 'Fund that trades on an exchange like a share.', 'f-products'], ['Mark-to-market', 'Daily settling of gains and losses.', 'f-products'], ['Notional value', 'Price times multiplier: the exposure controlled.', 'f-products'],
  ['Initial margin', 'Money needed to open a futures position.', 'f-margin'], ['Maintenance margin', 'Minimum equity needed to keep it open.', 'f-margin'], ['Leverage', 'Notional value divided by equity.', 'f-margin'],
  ['Fair value', 'Theoretical futures price based on spot and net cost of carry.', 'f-basis'], ['Globex', 'CME’s electronic trading platform.', 'f-sessions'], ['RTH', 'Regular trading hours, 9:30–4:00 ET for US stocks.', 'f-sessions'],
  ['Continuous contract', 'Chart series stitched from successive contracts.', 'f-roll'], ['Special Opening Quotation', 'Settlement value built from each stock’s opening price.', 'f-roll'], ['Price limit', 'Furthest a future may trade from its reference price.', 'f-limits'], ['Slippage', 'Difference between expected and actual fill.', 'f-liquidity'],
  ['GDPNow', 'Atlanta Fed model estimate of current-quarter GDP.', 'e-gdp'], ['PMI', 'Survey diffusion index where 50 divides expansion and contraction.', 'e-ism'], ['JOLTS', 'Job Openings and Labor Turnover Survey.', 'e-labour'], ['Sahm Rule', 'Recession flag from a 0.50-point rise in average unemployment.', 'e-recession'],
  ['Term premium', 'Estimated compensation (possibly negative) for holding long debt rather than rolling short debt.', 'e-term'], ['Basis trade', 'Long cash Treasury, short future, funded in repo.', 'e-term'], ['FedWatch', 'CME tool turning Fed Funds futures into meeting probabilities.', 'e-stir'], ['NFCI', 'Chicago Fed National Financial Conditions Index.', 'e-conditions'], ['Bank reserves', 'Banks’ deposits at the Federal Reserve.', 'e-balance'],
  ['Breadth', 'How many stocks take part in a move.', 's-breadth'], ['TICK', 'Upticking minus downticking stocks at an instant.', 's-tick'], ['TRIN', 'Arms Index: advance/decline ratio divided by volume ratio.', 's-tick'], ['Relative strength', 'Performance of one asset against another.', 's-rotation'],
  ['Iceberg order', 'Order that displays only part of its size.', 's-depth'], ['MOC imbalance', 'Unmatched market-on-close interest.', 's-auctions'], ['Spoofing', 'Orders placed with intent to cancel, to mislead.', 's-manipulation'],
  ['Put-call parity', 'Price link between European calls and puts.', 'o-parity'], ['Black-Scholes', 'Model pricing European options.', 'o-bs'], ['IV surface', 'Implied volatility by strike and expiry.', 'o-surface'], ['IV Rank', 'Current IV’s position within its past range.', 'o-ivrank'], ['IV Percentile', 'Share of past days with lower IV.', 'o-ivrank'], ['Realized volatility', 'Annualised volatility of actual returns.', 'o-ivrank'], ['Volatility cone', 'Historical range of realized volatility by horizon.', 'o-vrp'], ['VVIX', 'Implied volatility of the VIX.', 'o-vixterm'], ['0DTE', 'Option expiring the same day.', 'o-expiry'], ['OPEX', 'Options expiration day.', 'o-expiry'], ['Pin risk', 'Uncertainty when price expires near a strike.', 'o-expiry'],
  ['Acceptance', 'Price holding and building volume in a new area.', 'a-amt'], ['Overnight inventory', 'Price-location heuristic relative to prior settlement, not actual net positions.', 'a-overnight'], ['Naked POC', 'Old point of control not revisited.', 'a-developing'], ['LVN / HVN', 'Low and high volume nodes.', 'a-nodes'], ['Excess', 'Sharp rejection tail at an auction extreme.', 'a-nodes'], ['Anchored VWAP', 'VWAP started from a chosen event.', 'a-avwap'], ['Footprint', 'Bid and ask volume at each price within a bar.', 'a-footprint'], ['DOM', 'Depth of market price ladder.', 'a-dom'],
  ['R-multiple', 'Trade result divided by planned risk.', 'p-expectancy'], ['Profit factor', 'Gross profit divided by gross loss.', 'p-pf'], ['Drawdown', 'Fall from an equity peak.', 'p-pf'], ['Sharpe ratio', 'Excess return per unit of volatility.', 'p-ratios'], ['Sortino ratio', 'Return per unit of downside deviation.', 'p-ratios'], ['Risk of ruin', 'Chance of hitting a loss limit.', 'p-ruin'], ['MAE / MFE', 'Worst and best excursion during a trade.', 'p-excursion'], ['Monte Carlo', 'Repeated random resampling to show possible paths.', 'p-montecarlo'], ['Overfitting', 'Tuning rules to past noise.', 'p-overfit']
];

window.OLD_LABELS = {m0: 'Markets Basics', m1: 'Economy & Risk', m2: 'Bonds & Yields', m3: 'Price & Bond Types', m4: 'Inflation & Curve', m5: 'Fed Funds & Repo', m6: 'Rate Cycles', m7: 'Yield Curve', m8: 'Auctions & MOVE', m9: 'Central Banks', m10: 'Yen Carry & DXY', m11: 'Liquidity & Credit', m12: 'Monetary Policy', m13: 'Fed Rate & FOMC', m14: 'CPI Inflation', m15: 'PPI & Jobs', m16: 'News → NQ', m17: 'VIX, VXN & VRP', m18: 'Term & Range', m19: 'IV, Skew & OI', m20: 'Gamma & Dealers', m21: 'GEX & Walls', m22: 'Vanna & Squeeze', m23: 'Options Routine', m24: 'Volume Profile Mastery', m25: 'Market Profile Mastery', m26: 'Orderflow & 9:30', m27: 'Daily Routine', m28: 'Prop Firms & Risk', m29: 'Review & Quiz'};
