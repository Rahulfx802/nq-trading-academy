/* Level 4: Options and volatility */
L('o-parity', 4, 'Intermediate', ['m17'], 'Put-Call Parity', 'Put-Call Parity', {
what: 'For European options with the same strike and expiry, the prices of a call and a put are tied together through the underlying and the interest rate.',
how: ['A long call plus a short put behaves like owning the underlying at the strike (a synthetic forward).', 'If the two sides drift apart, arbitrageurs trade them back into line, after costs.', 'On options on futures the relation uses the futures price discounted to today.'],
why: 'It shows calls and puts at one strike carry the same volatility information.',
math: ['C − P = S·e^(−qT) − K·e^(−rT).', 'On a future: C − P = e^(−rT)·(F − K).', 'S = 100, K = 100, r = 5%, q = 0, T = 0.5: C − P = 100 − 97.53 = 2.47.'],
eg: 'If that call is 8.00, parity puts the put at 5.53.',
nq: 'Use the futures form for European premium-paid options on NQ futures; check the particular listing’s exercise and margin convention. NDX index options are European-style.',
use: 'Sanity-check quotes and understand synthetics.',
myth: 'A call costing more than a put is not bullish evidence; carry explains much of it.',
limits: 'Exact only for European options and ignores spreads, borrow costs and early exercise.',
fails: 'With wide or stale quotes, apparent arbitrage is usually not tradable.',
ex: 'F = 21,000, K = 20,900, r = 0 for simplicity. C − P?', ans: '100.',
quiz: [['Parity links options of the same', ['Strike and expiry', 'Colour', 'Volume'], 0, 'Both must match.'], ['Long call + short put resembles', ['A long forward', 'A bond only', 'Cash'], 0, 'Synthetic.']],
read: ['occ'], demo: 'parity' });

L('o-bs', 4, 'Advanced', ['o-parity', 'm18'], 'Black-Scholes', 'The Black-Scholes Model', {
what: 'Black-Scholes gives a theoretical price for a European option from five inputs: underlying price, strike, time, interest rate and volatility (plus dividend yield).',
how: ['It assumes the price moves continuously with constant volatility, no jumps, no trading costs and constant rates.', 'N(x) is the probability a standard normal variable is below x.', 'Four inputs are observable. Volatility is not, so the market price is inverted to find implied volatility.'],
why: 'It is the common language for quoting and comparing options.',
math: ['d1 = [ln(S/K) + (r − q + σ²/2)T] ÷ (σ√T), d2 = d1 − σ√T.', 'Call = S·e^(−qT)·N(d1) − K·e^(−rT)·N(d2).', 'S = K = 100, r = 5%, q = 0, σ = 20%, T = 1: d1 = 0.35, d2 = 0.15, call ≈ 10.45, put ≈ 5.57.'],
eg: 'Raise σ to 25% and the same call is worth about 12.34: volatility alone changed the price.',
nq: 'Black’s 1976 version is the standard form for options on futures such as NQ.',
use: 'Read implied volatility and greeks from it rather than treating its price as truth.',
myth: 'N(d2) is a risk-neutral probability, not the real-world chance of finishing in the money.',
limits: 'Real markets have jumps, changing volatility and a skew the model cannot produce with one σ.',
fails: 'Its constant-volatility lognormal assumptions can understate real-world tail risk; a risk-neutral model is not a physical forecast.',
ex: 'If the market price is above the model price at your σ, is implied volatility higher or lower than σ?', ans: 'Higher.',
quiz: [['The unobservable input is', ['Strike', 'Volatility', 'Time'], 1, 'It must be implied or estimated.'], ['The model assumes volatility is', ['Constant', 'Random', 'Zero'], 0, 'A key limitation.']],
read: ['bsm', 'occ'], demo: 'bs' });

L('o-surface', 4, 'Advanced', ['o-bs', 'm20'], 'Surface, Smile, Skew', 'IV Surface, Volatility Smile and Skew', {
what: 'The IV surface is implied volatility across strikes and expiries. A smile is higher IV away from the money on both sides. A skew is a tilt, with one side higher.',
how: ['Slice by strike for skew; slice by expiry for term structure.', 'Equity indexes usually show downside skew: out-of-the-money puts carry higher IV than equivalent calls, reflecting demand for protection and crash risk.', 'Skew is often quoted as 25-delta put IV minus 25-delta call IV.'],
why: 'One volatility number hides where the market is paying for risk.',
math: ['Skew (25Δ) = IV_put25 − IV_call25.', 'Total variance = σ²T, used to compare and interpolate expiries.'],
eg: 'Put 25Δ at 24% and call 25Δ at 17% gives 7 points of skew.',
nq: 'NDX skew steepens when hedging demand rises.',
use: 'Compare today’s skew and term structure with their own history.',
myth: 'Steep skew is not a timing signal for a fall.',
limits: 'The surface is fitted from quotes; illiquid strikes are unreliable.',
fails: 'Skew can flatten during a selloff as hedges are monetised.',
ex: 'Put IV 20, call IV 22. Skew?', ans: '−2: calls richer.',
quiz: [['Equity index skew usually means', ['Downside puts have higher IV', 'Calls always cost more', 'Flat IV'], 0, 'Protection demand.'], ['Term structure is IV across', ['Expiries', 'Brokers', 'Strikes only'], 0, 'Time.']],
read: ['vix', 'occ'],
fig: { type: 'line', title: 'Illustrative index skew (not market data)', x: ['90%', '95%', '100%', '105%', '110%'], series: [['30-day', [27, 22, 18, 15.5, 15]], ['90-day', [24, 21.5, 19, 17, 16]]] } });

L('o-ivrank', 4, 'Intermediate', ['m19'], 'IV Rank & Realized', 'IV Rank, IV Percentile and Realized Volatility', {
what: 'IV Rank places current IV within its past low-high range. IV Percentile is the share of past days with lower IV. Realized volatility is how much price actually moved.',
how: ['Rank uses only the two extremes, so one spike distorts it.', 'Percentile counts every day in the window.', 'Realized volatility is the standard deviation of returns, annualised by √252 for daily data.'],
why: '“IV is 20” means nothing without history and actual movement.',
math: ['IV Rank = (IV − low) ÷ (high − low) × 100, undefined if high = low.', 'IV Percentile = days below current ÷ total days × 100.', 'RV = stdev(daily log returns) × √252.'],
eg: 'Range 15–45, IV 24: rank 30. If IV was below 24 on 189 of 252 days, percentile is 75.',
nq: 'Apply these to VXN, not VIX.',
use: 'State which measure and window you used.',
myth: 'High rank does not mean IV must fall now.',
limits: 'The result depends on the look-back window.',
fails: 'After a regime change, old ranges are a poor guide.',
ex: 'Low 10, high 30, IV 25. Rank?', ans: '75.',
quiz: [['Which is distorted by one spike?', ['IV Rank', 'IV Percentile', 'Neither'], 0, 'It uses the maximum.'], ['Realized volatility is', ['Backward-looking', 'A forecast', 'A rate'], 0, 'What happened.']],
read: ['vxn'], demo: 'ivrank' });

L('o-vrp', 4, 'Advanced', ['o-ivrank'], 'Cones & Risk Premium', 'Volatility Cones and the Volatility Risk Premium', {
what: 'A volatility cone shows the historical range of realized volatility for different horizons. The variance risk premium is implied expected variance minus expected future realized variance (under the stated sign convention). A common practical volatility-point proxy is implied volatility minus subsequently realized volatility.',
how: ['For each horizon compute many rolling realized values and plot percentiles. Short horizons vary far more, giving the cone shape.', 'Compare the current IV of each expiry with its cone.', 'Option sellers are compensated, on average, for bearing crash risk.'],
why: 'It gives a disciplined way to say options look rich or cheap.',
math: ['Ex-post volatility-point proxy = IV now − RV over the matching following period. The variance version uses IV² − RV²; neither equals IV minus past RV.', 'Expected move over n trading days ≈ price × σ × √(n ÷ 252).'],
eg: 'IV 18% followed by RV 14% gives +4 points; IV 18% followed by RV 35% gives −17.',
nq: 'Compare VXN with subsequent 21-day Nasdaq-100 realized volatility.',
use: 'Treat the premium as compensation for tail risk, not income.',
myth: 'A positive average does not make selling options safe.',
limits: 'The realized ex-post proxy is known only afterwards; the ex-ante expected premium is unobservable; overlapping windows overstate sample size.',
fails: 'Losses cluster in crashes and can exceed years of small gains.',
ex: 'Price 20,000, σ 20%, 5 days. One-standard-deviation move?', ans: '20,000 × 0.2 × √(5/252) ≈ 563 points.',
quiz: [['The cone is wider at', ['Short horizons', 'Long horizons', 'Never'], 0, 'More variation.'], ['The ex-post proxy is measured using', ['Later realized volatility', 'Only today’s price', 'Dividends'], 0, 'Known afterwards.']],
read: ['vix', 'vxn'],
fig: { type: 'line', title: 'Illustrative volatility cone (not market data)', x: ['5d', '10d', '21d', '63d', '126d'], series: [['90th pct', [38, 34, 30, 27, 25]], ['Median', [16, 17, 18, 19, 19.5]], ['10th pct', [8, 9.5, 11, 13, 14]]] } });

L('o-vixterm', 4, 'Advanced', ['m19', 'f-basis'], 'VIX Term & VVIX', 'VIX Futures Term Structure and VVIX', {
what: 'VIX futures reflect risk-neutral pricing of the future VIX settlement, including risk premia. VVIX measures 30-day implied volatility of the VIX forward, using VIX options.',
how: ['An upward-sloping curve (contango) is common in calm markets; near-term futures are priced lower than later futures; this is not the same as the SPX option IV term structure.', 'In stress the front rises above later months (backwardation).', 'VIX futures and options usually expire on a Wednesday, settled from SPX option opening prices.'],
why: 'The curve’s shape says whether fear is immediate or distant.',
math: ['Ratio = front-month future ÷ second-month future. Above 1 is inverted.', 'Roll effect ≈ (future − spot) converging toward zero by expiry.'],
eg: 'Spot 15, front 16.5, second 17.5: contango, ratio 0.94. Spot 35, front 31, second 27: backwardation, 1.15.',
nq: 'A flip to backwardation usually accompanies wide NQ ranges.',
use: 'Use it as a regime filter for size.',
myth: 'Spot VIX cannot be bought; VIX futures and products can behave very differently from it.',
limits: 'It reflects S&P 500 options, not Nasdaq.',
fails: 'Inversion can persist or reverse within a day.',
ex: 'Front 22, second 20. State?', ans: 'Backwardation, ratio 1.10.',
quiz: [['VVIX is', ['Volatility of VIX', 'A Nasdaq index', 'Volume'], 0, 'Vol of vol.'], ['Calm markets usually show', ['Contango', 'Backwardation', 'No futures'], 0, 'Upward slope.']],
read: ['vixfut', 'vix'],
fig: { type: 'line', title: 'Illustrative VIX futures curves', x: ['Spot', 'M1', 'M2', 'M3', 'M4'], series: [['Calm', [14, 16, 17.2, 18, 18.6]], ['Stress', [35, 31, 27, 25, 24]]] } });

L('o-expiry', 4, 'Intermediate', ['m17'], 'Expirations & OPEX', '0DTE, Weekly, Monthly, Quarterly Expiry and Pin Risk', {
what: '0DTE means an option expiring today. OPEX is options expiration, usually meaning the monthly third Friday. Pin risk in physically settled American-style options includes uncertainty over exercise and assignment near the strike; cash-settled European index options have settlement-price risk, not unexpected stock assignment.',
how: ['Standard monthly SPX and NDX options expire on the third Friday and are settled from the opening calculation; last trading is Thursday.', 'Weekly SPXW and NDXP options are settled at the close. CME lists its own NQ weekly options.', 'March, June, September and December add futures and index option expiries together.', 'Near expiry, gamma of at-the-money options tends to be very high and time value disappears fast.'],
why: 'Hedging flows and positions can change sharply around these times.',
math: ['At-the-money value scales roughly with √T: with a quarter of the time left, about half the time value remains.', 'Physical-settlement example: short 1 stock call expiring near K; assignment may be uncertain. SPX/NDX cash settlement does not deliver shares.'],
eg: 'A 0DTE at-the-money option can lose most of its value in hours without any price move.',
nq: 'Check whether today is an expiry before trusting usual ranges.',
use: 'Mark expiry days and review your results on them separately.',
myth: 'Price does not have to pin to a big strike.',
limits: 'Claims that 0DTE flows drive a given day are hard to prove from public data.',
fails: 'News overwhelms any expiry effect.',
ex: 'Is a standard monthly SPX option settled at the Friday close?', ans: 'No, from the Friday morning opening calculation.',
quiz: [['Monthly OPEX is normally', ['Third Friday', 'First Monday', 'Month end'], 0, 'Third Friday.'], ['Near expiry, ATM gamma is', ['High', 'Zero', 'Negative for buyers'], 0, 'Delta changes quickly.']],
read: ['cboe0dte', 'occ'] });

L('o-oi', 4, 'Intermediate', ['m21'], 'Options Liquidity & OI', 'Options Liquidity, Spreads and Open Interest Analysis', {
what: 'Volume is contracts traded today. Open interest is contracts still open. Option liquidity shows mainly in the bid-ask spread and size.',
how: ['Open interest updates once a day after clearing, so 0DTE positions barely show in it.', 'A trade can open or close positions; volume does not say which.', 'Far strikes and long expiries often have wide spreads.'],
why: 'Poor liquidity can cost more than the edge, and OI is often over-read.',
math: ['Spread % = (ask − bid) ÷ mid × 100.', 'Bid 4.80, ask 5.20: 8% of mid.', 'Both sides new: OI +1. Both closing: OI −1. One of each: unchanged.'],
eg: '5,000 volume with OI up only 200 implies net opening minus closing was 200; it does not identify the mix of openings, closings or position transfers.',
nq: 'Index option walls are context for NQ, not orders in the futures book.',
use: 'Use limit orders near mid; compare OI changes day to day.',
myth: 'High call OI does not show whether dealers are long or short those calls.',
limits: 'Public data lack customer versus dealer and buy versus sell detail.',
fails: 'Large spread trades can make a “wall” that carries little net risk.',
ex: 'Bid 1.00, ask 1.50. Spread percent?', ans: '0.50 ÷ 1.25 = 40%.',
quiz: [['Open interest updates', ['Every tick', 'Daily after clearing', 'Monthly'], 1, 'Overnight.'], ['Volume without OI change suggests', ['Offsetting openings/closings or transfers', 'Guaranteed bullishness', 'Error'], 0, 'No net new positions.']],
read: ['occ'] });

L('o-dealer', 4, 'Advanced', ['m22', 'm23'], 'Hedging & Charm', 'Dealer Hedging, Delta Exposure, Charm and Limits of the Data', {
what: 'Market makers often hedge option inventory with futures or stock. Delta exposure sums directional sensitivity. Charm is how delta changes as time passes. Gamma and vanna were covered earlier.',
how: ['A dynamically delta-hedged dealer long gamma tends to sell rises and buy falls, which tends to dampen moves. Short gamma does the opposite.', 'Charm can force gradual hedge adjustments into expiry even with a flat price.', 'Public models guess who is long and short, for example one heuristic assumes dealers long calls and short puts; actual positions vary. That guess can be wrong.'],
why: 'It separates a useful mechanism from confident claims the data cannot support.',
math: ['Signed dollar delta exposure = Σ delta × signed contracts × multiplier × underlying price (in compatible units).', 'Hedge change ≈ gamma × price move × contracts × multiplier (in underlying units).'],
eg: 'If the same open interest is assumed dealer-short instead of dealer-long, the estimated exposure flips sign: one assumption reverses the conclusion.',
nq: 'SPX, NDX, QQQ and NQ options all matter; a model using one product sees part of the picture.',
use: 'Treat levels as scenarios and wait for price to confirm.',
myth: '“Dealers must defend this level.” They hedge risk, not price levels.',
limits: 'No public data show dealer books, over-the-counter trades or intraday position changes accurately.',
fails: 'Large one-way flow or news swamps hedging.',
ex: 'Dealer is short gamma and price falls. Hedge direction?', ans: 'If rebalancing a delta-neutral hedge, they tend to sell, adding to the move.',
quiz: [['Charm is delta change due to', ['Time', 'Volume', 'Dividends only'], 0, 'Time decay of delta.'], ['Public GEX figures are', ['Model estimates', 'Audited dealer books', 'Exchange settlements'], 0, 'Assumption-based.']],
read: ['gme', 'occ'] });
