/* Level 1: Market foundations */
L('f-products', 1, 'Beginner', [], 'Futures, Stocks, ETFs', 'Futures vs Stocks vs ETFs', {
what: 'A stock is part-ownership of one company. An ETF is a fund share that trades like a stock and typically holds a basket of assets or tracks a strategy. A futures contract is an exchange-traded agreement whose value follows an underlying price and is settled in cash or delivery on a set date.',
how: ['A stock or ETF buyer pays for the asset (or borrows part of it on margin) and can hold it indefinitely. Distributions, if any, go to eligible holders.', 'A futures trader posts a performance bond, not the price. Gains and losses move between accounts every day (mark-to-market). The contract expires, so a long-term holder has to roll it.', 'Every futures trade has a long and a short. Selling first is as simple as buying first, with no share borrowing.'],
why: 'The product decides your capital need, leverage, trading hours, costs and what happens if you do nothing.',
math: ['Long stock or ETF price P/L = (exit − entry) × shares, before distributions and costs.', 'Long futures P/L = (exit − entry) × multiplier × contracts; reverse the sign for shorts.', 'Notional value = price × multiplier. MNQ at 21,000 = 21,000 × $2 = $42,000.'],
eg: 'To get about $42,000 of Nasdaq-100 exposure you could pay roughly $42,000 for a Nasdaq-100 ETF, or post margin for one MNQ. A 1% index move is about $420 either way, but the futures account is far smaller, so the percentage swing on it is far larger.',
nq: 'NQ and MNQ are futures on the Nasdaq-100. QQQ is the best-known ETF on the same index, at a very different price scale.',
use: 'Active traders use futures for long hours, easy shorting and capital efficiency. Longer-term investors usually use ETFs.',
myth: 'Thinking “cheap margin” means a small position. The notional value is what moves.',
limits: 'Comparisons of tax, fees and access depend on your country and broker. This lesson does not cover them; check them for India.',
fails: 'A futures position can be closed by the broker after a sharp move even if the idea later proves right. An unleveraged ETF holder could have waited.',
ex: 'MNQ is 20,000 and you hold 2 contracts. What is your notional exposure?', ans: '20,000 × $2 × 2 = $80,000.',
quiz: [['Which of these expires?', ['A stock', 'An index ETF', 'A futures contract'], 2, 'Futures have a contract month.'], ['Mark-to-market means', ['Gains and losses are settled daily', 'You pay the full price', 'Trading is halted'], 0, 'Cash moves every day.']],
read: ['cmeSpec', 'bonds'],
table: [['', 'Stock', 'ETF', 'Future'], ['What you hold', 'Company share', 'Fund share', 'Contract'], ['Expiry', 'None', 'None', 'Quarterly for index futures'], ['Money posted', 'Price (or margin loan)', 'Price (or margin loan)', 'Performance bond'], ['Short selling', 'Borrow shares', 'Borrow shares', 'Just sell']] });

L('f-family', 1, 'Beginner', ['f-products'], 'NQ ES RTY YM', 'The Index Futures Family and Contract Specs', {
what: 'The main US equity index futures are NQ (Nasdaq-100), ES (S&P 500), RTY (Russell 2000) and YM (Dow Jones Industrial Average), each with a Micro version one tenth the size.',
how: ['A specification fixes the underlying index, the multiplier, the minimum price step (tick), the contract months and how settlement works.', 'All four trade the March, June, September and December cycle on CME Group markets, and final settlement is in cash.', 'NQ is weighted to large technology and growth companies, ES is broad large-cap, RTY is small-cap and YM is 30 price-weighted blue chips.'],
why: 'The same number of points is worth different money in each contract. Mixing them up is an expensive mistake.',
math: ['Tick value = tick size × multiplier.', 'NQ: 0.25 × $20 = $5. ES: 0.25 × $50 = $12.50. RTY: 0.10 × $50 = $5. YM: 1.00 × $5 = $5.', 'Dollar risk = stop in points × multiplier × contracts.'],
eg: 'A 20-point stop costs $400 on one NQ, $40 on one MNQ, $1,000 on one ES.',
nq: 'Compare NQ with ES for relative strength and with RTY for how broad a move is.',
use: 'Size by dollar volatility, not by contract count: one NQ and one ES are not equal risk.',
myth: 'Assuming Micros behave differently. They follow the same index; only size, liquidity and fees per notional differ.',
limits: 'Specifications can be changed by the exchange. The CME contract page is the authority.',
fails: 'Index-to-index comparisons mislead when one sector has its own news.',
ex: 'Which risks more: 2 MES with an 8-point stop, or 3 MNQ with a 15-point stop?', ans: 'MES: 8 × $5 × 2 = $80. MNQ: 15 × $2 × 3 = $90. The MNQ trade.',
quiz: [['One ES tick is worth', ['$5', '$12.50', '$50'], 1, '0.25 × $50.'], ['A Micro contract is what fraction of the E-mini?', ['One half', 'One fifth', 'One tenth'], 2, '1/10.']],
read: ['cmeSpec', 'cmeFaq'],
table: [['Index', 'E-mini', '$ per point', 'Micro', '$ per point', 'Tick'], ['Nasdaq-100', 'NQ', '$20', 'MNQ', '$2', '0.25'], ['S&P 500', 'ES', '$50', 'MES', '$5', '0.25'], ['Russell 2000', 'RTY', '$50', 'M2K', '$5', '0.10'], ['Dow', 'YM', '$5', 'MYM', '$0.50', '1.00']] });

L('f-margin', 1, 'Intermediate', ['f-family'], 'Margin & Leverage', 'Initial Margin, Maintenance Margin and Leverage', {
what: 'Initial margin is the money required to open a futures position. Maintenance margin is the level your equity must stay above. Leverage is notional value divided by the money backing it.',
how: ['The exchange sets minimums from recent volatility and changes them when conditions change. Brokers can require more, and many offer lower day-trading margin that disappears near the close.', 'If equity falls below maintenance you get a margin call: add money back to the initial level or positions are reduced. Many retail brokers liquidate automatically.', 'Funded and evaluation accounts add their own limits, which usually bind long before margin does.'],
why: 'Margin decides how many contracts you can open. It says nothing about how many you should.',
math: ['Leverage = notional ÷ account equity.', 'Percentage change of equity ≈ index percentage change × leverage.', 'Points to lose an amount = amount ÷ (multiplier × contracts).'],
eg: 'Hypothetical: $5,000 equity and 2 MNQ at 21,000 is $84,000 notional, 16.8× leverage. A 2% index fall (420 points) loses $1,680, or 34% of the account.',
nq: 'NQ moves of 1–2% in a day are not unusual, so high leverage leaves little room.',
use: 'Professionals choose leverage from a volatility and drawdown budget, then check margin is satisfied.',
myth: 'Margin is not a down payment and not a maximum loss.',
limits: 'No margin figures are quoted here because they change often. Read the current number from CME and your broker.',
fails: 'In fast markets margins are raised and liquidation prices can be much worse than the maintenance level implies, including a negative balance.',
ex: 'Equity $2,000, 4 MNQ at 20,000. Leverage?', ans: '4 × 20,000 × $2 = $160,000, so 80×. Far too high for almost any plan.',
quiz: [['Falling below maintenance margin causes', ['A margin call or liquidation', 'A bonus', 'Nothing'], 0, 'The position must be supported.'], ['Leverage equals', ['Margin ÷ price', 'Notional ÷ equity', 'Ticks × contracts'], 1, 'Exposure relative to your money.']],
read: ['cmeSpec', 'cmeFaq'], demo: 'margin' });

L('f-basis', 1, 'Intermediate', ['f-family'], 'Basis & Fair Value', 'Basis, Fair Value, Contango and Backwardation', {
what: 'Basis is futures price minus spot index. Fair value is the futures price justified by the cost of carrying the basket until expiry. A future above spot trades at a premium, below it at a discount.',
how: ['Holding the stocks ties up cash that could earn interest, and pays dividends. Buying the future frees capital that may earn interest, but gives up the dividends; the future itself pays no interest.', 'If futures stray far from fair value, arbitrage desks sell the expensive side and buy the cheap side, pulling them back.', 'When later-dated futures are priced above nearer ones the curve is in contango. The reverse is backwardation. For equity indices, interest above dividend yield normally produces contango.'],
why: 'It explains why NQ and the Nasdaq-100 show different numbers, and why levels must be converted before use.',
math: ['F ≈ S × (1 + (r − q) × days ÷ 360), with r the financing rate and q the dividend yield.', 'S = 21,000, r = 4.2%, q = 0.6%, 80 days: F ≈ 21,000 × 1.008 = 21,168.', 'Premium above fair value = actual futures − F.'],
eg: 'If NQ trades at 21,200 while fair value is 21,168, it is 32 points rich. Before 9:30, “futures up” in the news usually means relative to fair value and the prior close.',
nq: 'The basis converges toward zero against the contract’s final settlement index at expiry, so a converted options or index level drifts over the quarter.',
use: 'Recalculate NQ-minus-NDX each morning and apply it to index-based levels.',
myth: 'A futures premium is not a bullish forecast. It is mostly interest minus dividends.',
limits: 'The simple formula ignores dividend timing, funding spreads and taxes.',
fails: 'In stressed markets arbitrage capital is scarce and futures can stay far from fair value.',
ex: 'S = 20,000, r = 5%, q = 0.5%, 90 days. Fair value?', ans: '20,000 × (1 + 0.045 × 0.25) = 20,225.',
quiz: [['Backwardation means', ['Later prices below nearer ones', 'Later prices above nearer ones', 'No basis'], 0, 'Downward-sloping curve.'], ['Higher interest rates, all else equal, make index futures premium', ['Smaller', 'Larger', 'Unchanged'], 1, 'Carry cost rises.']],
read: ['cmeSpec', 'sofr'], demo: 'fair' });

L('f-sessions', 1, 'Beginner', ['f-family'], 'Sessions, Open & Close', 'Globex Sessions, Cash Open and Closing Auction', {
what: 'Index futures trade on CME Globex almost around the clock from Sunday evening to Friday afternoon, with a daily one-hour break. Regular trading hours (RTH) are the 9:30 AM–4:00 PM ET stock market session; the rest is the overnight session.',
how: ['Globex opens at 6:00 PM ET and halts 5:00–6:00 PM ET. Asia and Europe trade during the US night.', 'At 9:30 the stock exchanges run opening auctions: orders collected beforehand are matched at one price. Nasdaq publishes imbalance data from 9:25 ; order-entry and cancellation deadlines vary by order type and exchange rule.', 'Nasdaq begins closing imbalance dissemination at 3:50 ET. NYSE’s general MOC/LOC cutoff is 3:50 ET with exceptions for offsetting significant imbalances. Consult current exchange rules.'],
why: 'Participation and liquidity differ by hour, so the same pattern can mean different things.',
math: ['IST = ET + 10 h 30 m in US winter, + 9 h 30 m in US summer.', 'Overnight range = overnight high − overnight low.'],
eg: 'In winter the cash open is 8:00 PM IST and the close 2:30 AM IST. The daily halt is 3:30–4:30 AM IST.',
nq: 'Index funds and many institutions transact at the cash open and close, so NQ volume clusters there.',
use: 'Mark overnight high and low and the prior RTH close before 9:30, and treat the two sessions separately in your statistics.',
myth: 'Overnight moves are not “fake”. They reflect real trades, only with thinner liquidity.',
limits: 'Holiday and early-close schedules differ. Check the CME calendar.',
fails: 'Big news can make an overnight level irrelevant the moment cash trading starts.',
ex: 'What IST time is 3:50 PM ET in US summer?', ans: '1:20 AM the next day.',
quiz: [['The closing auction', ['Matches many orders at one price', 'Is a continuous market only', 'Happens at noon'], 0, 'A single-price cross.'], ['Globex daily halt is', ['5–6 PM ET', '12–1 PM ET', 'None'], 0, 'One hour.']],
read: ['cmeSpec', 'cross'],
fig: { type: 'flow', title: 'One trading day (ET)', steps: ['6:00 PM Globex opens', 'Asia', 'Europe', '8:30 data', '9:30 cash open', '3:50 imbalances', '4:00 cash close', '5:00 halt'] } });

L('f-roll', 1, 'Intermediate', ['f-basis'], 'Rollover & Settlement', 'Rollover, Continuous Contracts and Settlement', {
what: 'Rollover is moving from the expiring contract to the next. A continuous contract is a charting series that stitches contracts together. Settlement is the official price used to mark or close positions.',
how: ['Liquidity migrates to the next quarter in the days before expiry. Traders roll by trading the calendar spread or closing one and opening the other.', 'The new contract trades at a different price because it carries more time of basis. Unadjusted series show a jump; back-adjusted series shift old prices to remove it.', 'Expiring equity index futures settle in cash to a Special Opening Quotation on the third Friday, calculated from each stock’s opening price. CME also calculates a lead-month fixing from the 30-second VWAP ending at 3:00 PM CT, which anchors price limits; daily settlement is a separate exchange procedure.'],
why: 'Old levels, indicators and backtests can be wrong if the roll is handled badly.',
math: ['Roll gap = new contract price − old contract price at the same moment.', 'Difference back-adjustment: adjusted old price = old price + roll gap.'],
eg: 'March trades 21,000 and June 21,210: the gap is 210. A support level of 20,800 on March is about 21,010 in June terms.',
nq: 'NQ roll gaps are large in points because the index price is large.',
use: 'Switch charts when the new month has the most volume, and re-mark levels.',
myth: 'A roll jump on an unadjusted chart is not a real market gap.',
limits: 'Back-adjusted prices are not prices that actually traded, so round numbers and old profiles lose meaning.',
fails: 'Ratio-adjusted and difference-adjusted data can give different backtest results.',
ex: 'Old contract 18,500, new 18,650. An old high was 18,900. Adjusted level?', ans: '18,900 + 150 = 19,050.',
quiz: [['Final settlement of NQ is', ['Physical delivery', 'Cash, to a Special Opening Quotation', 'At the prior close'], 1, 'Cash settled.'], ['Back-adjustment', ['Shifts history to remove roll gaps', 'Deletes history', 'Changes the multiplier'], 0, 'Keeps series continuous.']],
read: ['cmeSpec', 'settle'] });

L('f-limits', 1, 'Intermediate', ['f-sessions'], 'Halts & Price Limits', 'Circuit Breakers and Price Limits', {
what: 'Price limits are the furthest a futures contract may trade from a reference price. Circuit breakers are market-wide halts triggered by large index falls.',
how: ['Overnight from 5:00 PM to 8:30 AM Chicago time (CT), the NQ band is centred on the 3:00 PM CT futures fixing. Each side spans 7% of the cash Nasdaq-100 index at that time. A separate dynamic circuit breaker can interrupt trading inside that band.', 'From 8:30 AM to 2:25 PM CT, successive downside limits apply at 7%, 13% and 20%. From 2:25 to 3:00 PM CT only the 20% limit applies. From 3:00 to 4:00 PM CT the ±7% band resumes, subject to the 20% downside floor.', 'The stock market uses the S&P 500 decline from the previous close. On a normal full day the first 7% and 13% crossings before 3:25 PM Eastern time trigger 15-minute stock pauses. A 20% drop ends the session. Futures can have a different reopening time.'],
why: 'At a limit you may be unable to exit at any price you expect.',
math: ['Overnight NQ edges ≈ futures fixing ± (0.07 × cash index). Use published exchange levels for the actual session.', 'If both numbers are 21,000, the width on each side is 1,470 points. The band runs from 19,530 to 22,470.'],
eg: 'If the futures fixing and the index are both 20,000, the illustrative day-session downside levels are 18,600, 17,400 and 16,000.',
nq: 'A broad S&P 500 cash market halt can pause NQ too. NQ can separately reach its own price limits.',
use: 'In replay, test how a gap after a halt changes your assumed exit price.',
myth: 'A limit is not a support level or a guaranteed bounce.',
limits: 'The exact reference and rounding rules are in the CME rulebook.',
fails: 'A stop order cannot protect you through a locked-limit market or a weekend gap.',
ex: 'Both reference values are 19,000. Where is the first day-session downside limit before rounding?', ans: '19,000 − (0.07 × 19,000) = 17,670.',
quiz: [['How far does the NQ overnight band extend either side of the fixing, as a percentage of the cash index?', ['±7%', '±2%', 'None'], 0, 'Each side spans 7% of the 3 PM CT index level.'], ['A Level 3 stock market breaker (20%)', ['Pauses 15 minutes', 'Ends trading for the day', 'Does nothing'], 1, 'The S&P 500 decline triggers a market-wide closure.']],
read: ['limits'] });

L('f-liquidity', 1, 'Beginner', ['f-family'], 'Liquidity & Orders', 'Liquidity, Spreads, Slippage and Order Types', {
what: 'Liquidity is how much can trade without moving price much. The bid-ask spread is the gap between the best buy and sell quotes. Slippage is the difference between expected and actual fill.',
how: ['A limit order states the worst price you accept and may execute immediately if marketable, or rest in the book. It may never fill.', 'A market order takes the best available prices until complete. Neither exact fill price nor complete execution is guaranteed, especially with exchange protections.', 'A stop order sleeps until a trigger price trades, then becomes a market-style order (CME stop-with-protection uses a price band) or a limit order for a stop-limit, which can remain unfilled.'],
why: 'Costs you cannot see on a chart come from here, and they decide whether a small edge survives.',
math: ['Round-trip spread cost ≈ one full spread × multiplier × contracts, assuming unchanged midprice and crossing half the spread on each side.', 'Average fill = Σ(price × quantity) ÷ total quantity.', 'Slippage = average fill − expected price (for a buy).'],
eg: 'Buy 10: book offers 4 at 100.25, 3 at 100.50, 5 at 100.75. Fill 4, 3 and only 3 of the remaining 5 lots: average = (4×100.25 + 3×100.50 + 3×100.75) ÷ 10 = 100.475, 0.225 worse than the best offer.',
nq: 'Liquidity thins around major releases and overnight, so MNQ and NQ stops can slip several points.',
use: 'Use limits when patient, stops for protection, and count slippage in every backtest.',
myth: 'A stop price is not a fill price.',
limits: 'Visible depth can be cancelled, and hidden orders are not shown.',
fails: 'During gaps and news spikes, fills can be far from the trigger.',
ex: 'Sell stop at 21,000 fills at 20,995.50 on 2 MNQ. Slippage in dollars?', ans: '4.5 points × $2 × 2 = $18.',
quiz: [['Which guarantees price but not fill?', ['Market', 'Limit', 'Stop'], 1, 'Limit orders.'], ['A triggered stop-market', ['Can fill worse than the stop', 'Fills exactly at the stop', 'Is cancelled'], 0, 'A stop with protection may also leave unfilled quantity.']],
read: ['cmeFaq'], demo: 'book' });
