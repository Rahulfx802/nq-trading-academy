// Illustrated practice for market foundations, trading process and statistics.
// The figures are teaching scenarios. Contract specifications are for outright futures.
(() => {
const nq = ['CME Group · E-mini Nasdaq-100 specifications','https://www.cmegroup.com/markets/equities/nasdaq/e-mini-nasdaq-100/specs'];
const micro = ['CME Group · Micro E-mini equity index contracts and tick values','https://www.cmegroup.com/articles/faqs/micro-e-mini-equity-index-futures-frequently-asked-questions.html'];
const margins = ['CME Group · How initial and maintenance margin work','https://www.cmegroup.com/education/courses/introduction-to-futures/margin-know-what-is-needed'];
const orders = ['CME Group · Futures order types and protection ranges','https://www.cmegroup.com/education/courses/things-to-know-before-trading-cme-futures/futures-order-types'];
const calendar = ['NYSE · Trading hours, holidays and market-wide pauses','https://www.nyse.com/trade/trading-information'];
const sizing = ['CME Group · Position and risk management','https://www.cmegroup.com/education/courses/things-to-know-before-trading-cme-futures/position-and-risk-management'];
Object.assign(window.TUTORS, {
'm0': {
plain:'A futures quote is a score in points. The contract tells you how many dollars change hands for each point. If you buy first, rising points help you. If you sell first, falling points help you.',
story:'Imagine two friends watching one scoreboard. Each point is worth $2 to one friend and $20 to the other. They see the same move, yet their dollar results differ tenfold. A futures account also has fees, collateral requirements and daily cash transfers.',
steps:[
['Separate the three things','Owning a share means owning a piece of a company. The Nasdaq-100 index combines many share prices into one number. A Nasdaq-100 future is a contract linked to that index. It expires and settles in cash. Holding it gives you no company votes or dividend cheques.'],
['Read the ticket aloud','“Long two June MNQ” means you bought two Micro E-mini Nasdaq-100 futures expiring in June. Each is worth $2 per point. The larger E-mini with symbol NQ pays $20 per point. Closing requires the opposite trade in the same contract month and quantity.'],
['Count the steps','For either contract, one tick is 0.25 point. Walk from 100.00 to 100.25, 100.50, 100.75 and 101.00. You just moved four ticks, or one point. Multiply by dollars per point once.'],
['Find your result','For a long, subtract entry from exit. For a short, subtract exit from entry. Multiply by dollars per point and contracts, then subtract costs. If the position spans days, daily settlements already transferred part of that total.']
],
cases:[
['A small rise','Two long MNQ go from 20,000 to 20,001.50. What changed?','The rise is 1.50 points, or six ticks. Each contract gains 1.50 × $2 = $3. Two gain $6 gross. If total fees are $2, the net gain is $4.','The quote, tick count and cash result describe one move in three units.'],
['Sell first','One short NQ goes from 20,000 to 20,001.50. Same outcome?','Entry minus exit is −1.50 points. Multiply by $20 to get −$30 before costs. Buying a different expiry would leave two open contracts.','Get the direction and month right before calculating.']
],
chart:['One rise of 1.50 points','gross dollars',[['Long 1 MNQ',3],['Long 2 MNQ',6],['Long 1 NQ',30],['Short 1 NQ',-30]],'Compare the two NQ bars. Changing direction flips the result. Switching to a single Micro shrinks its size tenfold.'],
flow:[['Ticket','Long 2 MNQ'],['Move','Up 6 ticks'],['Convert','6 × 0.25 = 1.5 points'],['Cash','1.5 × $2 × 2 = +$6 gross']],
trap:['A quote of 20,000 means I paid $20,000.','The quote is in points. One MNQ there represents $40,000 of exposure. The collateral required to hold it is a separate figure.'],
memory:'Say the month, side and size. Then turn points into dollars.',
terms:[['Multiplier','Dollars gained or lost on one contract for a one-point move.'],['Short position','A position opened by selling first. It benefits from a lower repurchase price.'],['Tick size','The smallest allowed change in the quoted price.']],
check:['Three short MNQ drop four ticks. What is the gross result?','A $6 gain','A $24 gain','A $6 loss','Four quarter-point ticks equal one point. A fall helps a short, so 1 × $2 × 3 = +$6.'],
refs:[nq,micro]
},
'm1': {
plain:'Price is what someone pays today. Value depends on how much cash they expect to receive, how long they must wait and what return they require for taking the risk.',
story:'A shop offers you $110 next year instead of $100 today. If $100 can grow safely to $110 in that time, the two are equivalent at that rate. A company can disappoint or surprise you, so its future cash is a much less certain promise.',
steps:[
['Start at the counter','Selling 100 cups at $4 brings in $400 of revenue. If ingredients cost $150 and every other expense totals $200, profit is $50. A price increase can lift sales dollars without increasing the number of cups sold. Inflation measures a broader rise in prices.'],
['Find the share’s slice','If ten identical shares divide those earnings, earnings per share are $5. A $75 share price means a price-to-earnings ratio of 75 ÷ 5 = 15. Buyers pay $15 per dollar of annual earnings. Earnings can be reinvested, so this is no promise of a cash payout.'],
['Bring future money back','At 10% per year, $100 grows to $110, then $121. Undo the growth one year at a time. Divide $121 by 1.10 twice to get $100 today. For several payments, discount each for its own waiting time and add the results.'],
['Ask what else changed','A central bank can influence borrowing rates. Government taxes and spending can affect customers’ budgets. A higher required return lowers present value if projected cash stays fixed. Better expected sales may change that projection at the same time.']
],
cases:[
['The discount rate changes','A single $121 payment is due in two years. The required return rises from 10% to 12%.','Its value falls from $100 to $121 ÷ 1.12 ÷ 1.12 ≈ $96.46. The larger growth rate means fewer dollars today can reach $121.','Longer waits compound this effect.'],
['The payment changes too','What if the forecast improves to $130 as the rate rises to 12%?','Compute $130 ÷ 1.12² ≈ $103.64. That exceeds the original $100 despite the higher rate. An index contains many companies with different responses.','A rate headline alone cannot settle the direction of Nasdaq futures.']
],
chart:['Today’s value of one payment in two years','dollars today',[['$121 at 0%',121],['$121 at 10%',100],['$121 at 12%',96.46],['$130 at 12%',103.64]],'Read the first three bars to isolate the rate. Compare the last two to isolate the future payment.'],
flow:[['Sales','$400 from customers'],['Costs','Subtract $350'],['Profit','$50 for 10 shares'],['Per share','$5 in earnings']],
trap:['A lower price-to-earnings ratio always means a bargain.','Current earnings may be temporarily high. If they fall from $5 to $2.50 while price stays $75, the ratio doubles to 30.'],
memory:'Ask how much, how late and how uncertain.',
terms:[['Present value','The amount today equivalent to a future payment at a chosen required return.'],['Discount rate','The return used to convert future money to its equivalent today.'],['P/E','Share price divided by earnings per share for a stated period.']],
check:['A single $105 payment is due one year from now. What is its value at 5%?','$100','$110.25','$99.75','Divide by 1.05 to reverse one year of growth. Multiplying would go forward in time.'],
refs:[['OpenStax · Principles of Finance, chapter 7 on the time value of money','https://openstax.org/books/principles-finance/pages/7-summary'],['OpenStax · Principles of Finance, timing of cash flows','https://openstax.org/books/principles-finance/pages/9-1-timing-of-cash-flows']]
},
'f-products': {
plain:'A stock is a piece of one business. A share in an exchange-traded fund, or ETF, is a piece of a fund. A future is an agreement whose dollar outcome follows a quoted price.',
story:'Picture apples. You can own a share of one orchard, a share of a fund that owns several orchards, or a contract tied to a published apple price. The contract can change in value without giving you a single tree. Nasdaq index futures settle in cash.',
steps:[
['Look through the label','A company can suffer a setback even while its industry grows. A broad fund spreads that company risk across holdings. A narrow fund may concentrate it. Check the biggest weights, the strategy, fees and whether the same companies appear in several funds.'],
['Value one fund share','Subtract what the fund owes from what it owns, then divide by all fund shares. This gives net asset value per share, or NAV. The price buyers and sellers agree on can sit above or below NAV. Compare prices measured at the same time.'],
['Compare equal exposure','A fully paid $40,000 fund holding and one Micro Nasdaq future at 20,000 both represent about $40,000 if the fund closely follows that index. The future requires collateral and settles gains and losses daily. Different cash deposits can produce similar dollar swings.'],
['Test where the match breaks','An offsetting position is a hedge. Estimate how strongly the portfolio tends to move with the index, its beta. Multiply portfolio value by that beta and divide by dollars represented by one future. This estimate changes as holdings and relationships change.']
],
cases:[
['A premium on the screen','A fund has $510,000 in assets, $10,000 in liabilities and 10,000 shares. It trades at $51.','Net assets are $500,000. Divide by 10,000 to get $50 NAV. The $1 extra is $1 ÷ $50 = 2% above NAV. A stale valuation could explain part of the gap.','A fund’s market price and its holdings’ current value need separate checks.'],
['A hedge that leaves a loss','A $50,000 portfolio has estimated beta 0.8. One short MNQ represents $40,000. Both the portfolio and the future fall 1%.','Expected sensitivity was 0.8 × $50,000 = $40,000. Actual portfolio loss is $500. The short earns $400 before costs, leaving a $100 loss.','An estimate of sensitivity can fail in the very session you are studying.']
],
chart:['When the hedge falls short','gross dollars',[['Portfolio',-500],['Short MNQ',400],['Combined',-100]],'Add the first two signed amounts to find the third. The remaining loss measures the mismatch in this example.'],
flow:[['Fund assets','$510,000'],['After debts','$500,000'],['Per share','$50 NAV'],['Exchange price','$51, a 2% premium']],
trap:['One ETF share and one future are comparable units.','The share price sets one share’s exposure in a plain fund. A futures quote needs its multiplier. Compare dollars and underlying risks first.'],
memory:'Company, fund or contract? Identify the claim before comparing the price.',
terms:[['Net asset value per share','Fund assets less liabilities divided by shares outstanding.'],['Beta','An estimate of how strongly returns change with a benchmark over a chosen sample.']],
check:['A fund share trades at $48 when its current NAV is $50. What is the gap?','A 4% discount','A 4% premium','A 2% discount','The $2 shortfall is $2 ÷ $50 = 4% of NAV. Below NAV means a discount.'],
refs:[['Investor.gov · Exchange-traded funds, holdings and market price','https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-2'],micro]
},
'f-family': {
plain:'An index chooses which shares count toward a score. The futures contract sets the cash value of each point of that score. Two contracts can move equally many points and produce very different dollar changes.',
story:'Think of a map with a scale printed in the corner. One centimetre means a kilometre on one map and ten on another. Read the scale before comparing distances. In markets you must also check how often and how far each index usually moves.',
steps:[
['Choose the right scoreboard','NQ follows the Nasdaq-100, which includes large nonfinancial companies listed on Nasdaq. ES follows the S&P 500, a broad US large-company index. RTY follows smaller US companies in the Russell 2000. YM follows the Dow Jones Industrial Average, whose 30 stock prices carry weight according to their price levels.'],
['Read the dollar scale','Each full index point is worth $20 for one NQ, $50 for ES, $50 for RTY and $5 for YM. Their Micro versions are MNQ, MES, M2K and MYM. Each pays one tenth as much per point as its larger counterpart.'],
['Find the smallest step','For an outright future, meaning one contract month on its own, NQ and ES move in quarter points. RTY moves in tenths and YM moves in whole points. Multiply each smallest step by that contract’s point value to find its tick value.'],
['Compare like with like','For a percentage move, first turn the percent into points using the starting quote. For dollar exposure, multiply the quote by the point value and quantity. Equal numbers of contracts rarely create equal dollar exposure.']
],
cases:[
['A three-tick rise','One long ES and one long RTY each gain three ticks. Which earns more?','ES moves 3 × 0.25 = 0.75 point, worth $37.50. RTY moves 3 × 0.10 = 0.30 point, worth $15. Both pay $50 per full point.','The tick size explains the difference.'],
['A ten-to-one match','Compare one long NQ with ten long MNQ on a 12.5-point decline.','One NQ loses 12.5 × $20 = $250. Ten Micros lose 12.5 × $2 × 10 = $250. Ten tickets can carry different total fees and fills.','Matching gross point exposure does not ensure identical net results.']
],
chart:['One tick on one outright E-mini','dollars per tick',[['NQ · 0.25 pt',5],['ES · 0.25 pt',12.5],['RTY · 0.10 pt',5],['YM · 1 pt',5]],'NQ and ES have the same price increment but different cash values. NQ, RTY and YM match in dollars despite different tick sizes.'],
flow:[['Symbol','ES'],['Tick size','0.25 point'],['Point value','$50'],['Tick value','0.25 × $50 = $12.50']],
trap:['ES and NQ each fell 1%, so one contract lost the same amount.','At 5,000 ES represents $250,000. At 20,000 NQ represents $400,000. A 1% fall costs those longs $2,500 and $4,000 respectively.'],
memory:'Read the symbol, the step and the dollars per point.',
terms:[['Outright future','A single futures contract month quoted on its own.'],['Notional exposure','Quote times multiplier times contract count, measuring the dollar scale of the position.']],
check:['Two long MNQ rise three ticks. What is the gross change?','+$3','+$12','+$30','Three ticks are 0.75 point. Multiply by $2 per point and two contracts.'],
refs:[micro,nq,['CME Group · E-mini S&P 500 specifications','https://www.cmegroup.com/markets/equities/sp/e-mini-sandp500/specs'],['CME Group · Russell 2000 contract guide','https://www.cmegroup.com/education/courses/learn-about-e-mini-russell-2000-futures/introduction-to-e-mini-russell-2000'],['CME Group · E-mini Dow overview','https://www.cmegroup.com/education/lessons/e-mini-dow-product-overview']]
},
'f-margin': {
plain:'Futures margin is collateral that supports your promise to cover losses. Leverage compares the size of the position with your account. A small deposit can support a large position and a much larger loss than you expected.',
story:'A rental company may hold a deposit while you use a car worth much more. Damage can exceed the deposit. A futures account has a further complication. The required deposit can change, and your account is credited or charged as prices change.',
steps:[
['Separate three amounts','Suppose one MNQ at 20,000 represents $40,000 because each point is worth $2. Your account equity is $4,000. A hypothetical broker asks for $2,500 to open the contract. Exposure, equity and collateral answer three different questions. The collateral is still part of equity.'],
['Measure the sensitivity','Divide $40,000 by $4,000 to get ten times leverage. For a fixed long position, a 1% fall in the future is 200 points. The loss is $400, or 10% of the original account. Lowering the broker’s deposit requirement would leave this calculation unchanged.'],
['Follow the cash','At daily settlement the clearing process transfers changes in value. For a new long, use settlement minus entry. On later days use the change between settlements. A broker may also check equity during the day and close positions before settlement.'],
['Check the moving minimum','Maintenance margin is the minimum under the applicable schedule. Below it, the broker may require funds or liquidate. Broker terms can be stricter than exchange minimums. Portfolio offsets depend on losses under scenarios and can change when positions stop offsetting each other.']
],
cases:[
['Trace two settlements','One long MNQ opens at 20,000. It settles at 19,900 and then at 20,025.','Day one debits 100 × $2 = $200. Day two credits 125 × $2 = $250. Together they produce +$50 before fees, exactly the 25-point overall gain.','Adding another $50 at the end would double count.'],
['When a recovery comes too late','Start with $2,600 against hypothetical $2,500 initial and $2,300 maintenance. The future drops 175 points.','The loss is $350. Equity falls to $2,250, below maintenance. Restoring initial margin would take $250. The broker could liquidate before a rebound.','The path determines whether you can stay in the simulation.']
],
chart:['The same 1% fall on a $4,000 account','equity change in %',[['1 MNQ',-10],['2 MNQ',-20],['3 MNQ',-30]],'Each additional contract adds $400 of loss in this stress test. The chart ignores eligibility to open those positions.'],
flow:[['Account','$2,600 equity'],['Market loss','−$350'],['New equity','$2,250'],['Compare','$50 below maintenance']],
trap:['The broker let me open it, so I can afford the loss.','Opening checks use a margin schedule. A gap, forced sale or fee can push losses past the original collateral and even the account balance.'],
memory:'Margin lets you hold it. The multiplier tells you what a move costs.',
terms:[['Initial margin','Collateral required under the opening schedule.'],['Variation margin','Cash transfers reflecting the change in contract value.'],['Leverage','Position exposure divided by account equity in this example.']],
check:['One MNQ at 20,000 is backed by $5,000 equity. What is the leverage?','8 times','4 times','40 times','Exposure is 20,000 × $2 = $40,000. Divide by $5,000 of equity.'],
refs:[margins,micro,sizing]
},
'f-basis': {
plain:'The cash index measures a basket of stocks now. The future is tied to a later settlement. Their price gap is called basis. Here we always subtract cash from futures, so a positive number means the future is higher.',
story:'Suppose two shops offer the same fruit basket. One hands it over today, the other delivers later. Buying today ties up your money, but you get any fruit the basket produces in the meantime. For shares, the comparable benefits are dividends. Exact market pricing also depends on funding and trading costs.',
steps:[
['Synchronize the clocks','Compare a specific NQ futures month with the Nasdaq-100 cash index, NDX, at the same instant. Before US shares open, the displayed index may still describe yesterday. A current futures quote minus a stale index mixes new information with the time gap.'],
['Estimate the cost of waiting','Buying the shares today ties up cash or requires borrowing. Financing tends to lift the fair futures price relative to cash. Expected dividends go to eligible shareholders and reduce that difference. Their net effect over time is called carry.'],
['Use a simple model','For a short interval, approximate fair basis as cash index × (annual financing rate − annual dividend yield) × year fraction. Enter 5% as 0.05. Use one stated day convention. A precise model can include actual dividend dates and compound interest.'],
['Ask which gap you see','Futures minus cash gives observed basis. Futures minus estimated fair price gives a model discrepancy. Comparing a later future with a nearer one gives the calendar spread. An upward sequence is called contango, a downward one backwardation.']
],
cases:[
['A premium with a reason','Cash is 20,000. Financing is 5%, dividend yield 1%, and 90 days remain on a 360-day convention. NQ trades at 20,215.','Fair basis ≈ 20,000 × 0.04 × 0.25 = 200 points. Fair price is 20,200. Observed basis is 215, leaving only 15 points above the model.','Investigate inputs, timing and costs before treating a difference as meaningful.'],
['A discount without a bearish forecast','Keep cash and time unchanged. Financing falls to 2% and expected dividends rise to 3%.','Fair basis ≈ 20,000 × (−0.01) × 0.25 = −50 points. The model gives 19,950 even with no prediction about stock returns.','The sign can change just because carry changed.']
],
chart:['Build a 215-point observed basis','index points',[['Financing',250],['Dividends',-50],['Fair basis',200],['Observed basis',215]],'Add the first two signed estimates to get 200. The last bar extends 15 points beyond that model estimate.'],
flow:[['Cash','20,000'],['Add carry','+200 points'],['Fair future','20,200'],['Actual future','20,215, or +15 vs fair']],
trap:['A 200-point premium predicts a 200-point rally.','A premium can reflect the economics of holding shares until settlement. Neither today’s cash price nor the future locks in the eventual index level.'],
memory:'Match the clocks. Subtract cash. Explain the carry.',
terms:[['Basis','Futures price minus simultaneous cash index in this course. Some sources reverse the sign.'],['Cost of carry','Financing cost less income earned while holding the underlying basket.']],
check:['Cash is 15,000, model fair value is 15,080 and the futures quote is 15,070. What is the discrepancy?','10 points below fair','70 points above fair','10 points above fair','The quote minus the model is −10. The +70 figure compares the future with cash.'],
refs:[['CME Group · Calculating fair value','https://www.cmegroup.com/trading/equity-index/fairvalue.html'],['CME Group · Equity index basis','https://www.cmegroup.com/education/courses/introduction-to-equity-index-products/what-is-equity-index-basis']]
},
'f-sessions': {
plain:'The futures market can be trading while the companies inside its index are still waiting for their regular opening auction. Two charts labelled “today” can start hours apart.',
story:'Think of an airport that operates through the night while its shops open in the morning. The first customer at a shop is hardly the first person through the terminal. In markets, a new group of orders can arrive at the stock open even after a busy futures night.',
steps:[
['Find the exchange clock','Use New York time, called ET, as the common clock here. A normal NQ trading day begins on CME Globex at 18:00 ET on the preceding evening. Daily maintenance is normally 17:00 to 18:00 ET. Weekends, holidays and other scheduled pauses require the exchange calendar.'],
['Locate the cash session','US stocks generally enter the core session at 09:30 ET and close at 16:00 ET. Opening and closing auctions match collected orders at a price for each stock. Individual stocks may open at different times. A futures chart can print right through these events.'],
['Set a precise boundary','For this replay, call 18:00 up to but excluding 09:30 the overnight window. The cash window begins at 09:30. Check whether a bar is labelled by its starting or ending time. A five-minute bar ending at 09:30 mostly describes trading before the open.'],
['Translate to your clock','India Standard Time stays at UTC+5 hours 30 minutes. During US daylight time add 9 hours 30 minutes to ET. During US standard time add 10 hours 30 minutes. Carry the date forward whenever the total crosses midnight.']
],
cases:[
['Two valid highs','Overnight NQ ranges from 19,960 to 20,070. Core hours range from 20,005 to 20,045. Which high belongs on the chart?','The overnight range spans 110 points. The core range spans 40. The high for both windows together is 20,070, while a chart filtered to core hours correctly shows 20,045.','Write down the window before comparing levels.'],
['A day changes in India','When is a Monday 16:00 ET stock close in India?','During US daylight time, add 9 hours 30 minutes to get Tuesday 01:30. During standard time, add 10 hours 30 minutes to get Tuesday 02:30.','Group your review by the exchange trading date to keep the session together.']
],
chart:['Two windows around the 20,000 reference','points from 20,000',[['Overnight high',70],['Overnight low',-40],['Core high',45],['Core low',5]],'The gap between the first pair is 110. Both core readings are above 20,000 even though the overnight low was below it.'],
flow:[['18:00 ET','Prior evening starts'],['08:30 ET','Example data release'],['09:30 ET','Core stock open'],['16:00 ET','Core stock close']],
trap:['The 08:30 news reaction is missing, so the data feed failed.','A chart that resets at the regular stock open intentionally leaves earlier futures trades outside its calculations. Check filters and time zones first.'],
memory:'Date, time zone, start, end. Give every high and low an address.',
terms:[['Globex','CME Group’s electronic trading platform.'],['Core session','The regular stock trading window, usually 09:30 to 16:00 ET.'],['Opening auction','A matching process that determines the opening price of a security.']],
check:['An 08:30 ET release arrives during US daylight time. When is that in India?','18:00 IST','19:00 IST','19:30 IST','Add nine hours and thirty minutes. The release precedes the usual stock open by one hour.'],
refs:[nq,calendar]
},
'f-roll': {
plain:'Futures contracts expire. Rolling means closing the old month and opening a later one to keep similar exposure. Your chart can switch months automatically while your actual position stays exactly where it was.',
story:'Imagine switching from the price of a March train ticket to a June ticket. June costs more even when neither fare has changed in the last minute. A graph that switches tickets can show a sudden jump. Futures contracts also have separate buyers, sellers and order books.',
steps:[
['Read the expiry','For the usual quarterly NQ contracts, H means March, M June, U September and Z December. The year matters too. Check the exchange calendar for the specific last trading time. The customary roll date is when attention typically shifts, not an instruction to transfer your position.'],
['Watch both books','Volume counts contracts traded during an interval. Compare it alongside the spread and available size in both months. A long March position is rolled by selling March and buying June. Trading the two legs together as a spread can reduce the risk of a price move between fills.'],
['Inspect the seam','Subtract the old month’s quote from the new month’s quote at the same instant. An unadjusted continuous chart stitches those different quotes together. A difference-adjusted chart adds the gap to earlier prices to remove the step. The historical adjusted numbers may never have traded.'],
['Separate the settlements','Daily settlement helps transfer each day’s gain or loss. Final settlement ends the expiring contract. For quarterly NQ, the final cash calculation uses a Special Opening Quotation built from component opening prices. The first index number on the screen can still include previous closes.']
],
cases:[
['A false breakout','March stays at 20,000 and June stays at 20,080. Your chart switches at noon. How much did a March long gain at noon?','The stitched line jumps 80 points. March itself moved zero. A March line at 19,950 translates to roughly 20,030 in June using the simultaneous gap. That gap can later change.','Chart stitching creates no cash profit.'],
['A real move after a roll','A long Micro closes March at its original 20,000 and opens June at 20,080. June later falls to 20,060.','March made zero. June lost 20 points × $2 = $40 before costs. Comparing the June exit with the March entry would falsely suggest a gain.','Calculate each leg using its own contract month.']
],
chart:['Three ways to measure the roll','points',[['Chart switch',80],['March move',0],['June after roll',-20]],'The first bar compares two instruments at one time. Only the other two compare one instrument across time.'],
flow:[['March long','Own 1 March'],['Close','Sell 1 March'],['Reopen','Buy 1 June'],['Verify','0 March, 1 June']],
trap:['My continuous chart changed symbols, so my position rolled.','Check actual contracts in the position and order records. The chart is a display choice.'],
memory:'Compare months at one time. Calculate profit within one month at a time.',
terms:[['Roll gap','New month minus old month at the same time.'],['Continuous contract','A chart constructed by joining different expiries.'],['Special Opening Quotation','An index value calculated under exchange rules from component opening prices.']],
check:['The old month is 20,040 and the new month is 20,015. Where does a 20,000 old level land under difference adjustment?','19,975','20,025','20,015','The gap is −25. Add that signed gap to the original level.'],
refs:[['CME Group · Equity index roll dates','https://www.cmegroup.com/trading/equity-index/rolldates.html'],['CME Group · Final settlement procedures','https://www.cmegroup.com/trading/equity-index/settlement.html'],micro]
},
'f-limits': {
plain:'A price limit marks where trading is allowed. A halt pauses matching. A price can be allowed but still have nobody willing to take the other side of your order.',
story:'A lift can be parked on the lowest floor with its doors open, or it can be out of service. Being on that floor says where it is. Whether anyone can get in is a separate question. At a market limit you also need a willing counterparty.',
steps:[
['Identify the instrument','One US stock may pause under Limit Up–Limit Down rules based on that security’s recent prices. A futures contract has separate exchange bands. A broad market halt uses the S&P 500 cash index. An NQ percentage change alone cannot tell you that all stocks have stopped.'],
['Read the overnight rule','For NQ, CME’s overnight band uses the 15:00 Chicago time futures fixing as its middle. Its width on either side is 7% of the underlying index value at that time. These two inputs can differ. Use the published levels for actual sessions, including exchange rounding.'],
['Distinguish a touch from a pause','A futures contract can trade at its limit if an opposing order arrives. During the day, a sustained offer at a downside boundary can start a monitoring and expansion process under CME rules. The applicable band changes with the time of day.'],
['Check the wider market','On a normal full US stock day, the first S&P 500 falls of 7% and 13% from the prior close before 15:25 ET trigger 15-minute stock pauses at those levels. A 20% decline ends the stock session. Check separate reopening notices for futures.']
],
cases:[
['Two reference prices','The NQ fixing is 20,100. The cash index is 20,000. What are the illustrative overnight edges?','Width = 0.07 × 20,000 = 1,400. Subtract from 20,100 to get 18,700. Add to get 21,500. Using 7% of the futures fixing would misplace both edges by seven points.','Find the midpoint and the width separately.'],
['A stop meets a gap','A simulated long MNQ at 20,000 has a sell stop at 19,980. A pause intervenes and the eventual fill is 19,940.','The planned loss was 20 × $2 = $40. The fill costs 60 × $2 = $120 before fees. A protected or limit order might still be waiting instead.','Price restrictions cannot ensure execution at your planned price.']
],
chart:['A planned exit and the later fill','gross dollars on one MNQ',[['Planned',-40],['Actual',-120],['Extra loss',-80]],'The extra loss is the 40-point difference between planned price and fill, multiplied by $2.'],
flow:[['Check scope','Stock, future or market?'],['Find boundary','Which clock and reference?'],['Check status','Matching or halted?'],['Check order','Filled, working or rejected?']],
trap:['An NQ decline of 7% automatically closes the entire stock market.','The broad trigger uses the S&P 500. A qualifying first-level stock halt is temporary. Individual futures limits follow their own timetable.'],
memory:'A boundary tells you where. A halt tells you when. A fill tells you what traded.',
terms:[['Fixing','An exchange-calculated reference price at a specified time.'],['Limit offered','Sellers remain at the lowest allowed price without sufficient buying to clear them.']],
check:['NQ sits at its overnight lower edge and trading is enabled. Can a seller count on an immediate fill?','No, a buyer must be available','Yes, the exchange always buys','No, every touch ends the session','The band restricts prices. It cannot supply missing demand or move an order ahead of the queue.'],
refs:[['CME Group · US equity index futures limits, sections 2 to 6','https://www.cmegroup.com/trading/equity-index/us-based-equity-index-futures-price-limits-faq.html'],calendar,orders]
},
'f-liquidity': {
plain:'Liquidity means being able to trade the size you want promptly without giving up much on price. A screen may show a good price for one contract and a worse one for the rest.',
story:'A ticket stall offers two seats for $100 each, then three at $105. If you need five seats now, the first price does not describe the bill. In a live order book even those seats can disappear while your request is travelling.',
steps:[
['Read the two queues','The bid is the highest displayed price someone will pay. The ask, or offer, is the lowest displayed selling price. Ask minus bid is the spread. The quantities waiting at and beyond those prices form displayed depth. Executions are completed trades. Quotes can be changed or cancelled.'],
['Follow an urgent order','A buyer willing to cross the spread first meets available sellers. Once the cheapest level runs out, further fills may occur higher. Multiply each fill price by its quantity, add the products and divide by total quantity filled to find the average.'],
['Choose what the order controls','A buy limit caps your acceptable price. A sell limit sets a floor. A marketable limit can fill immediately within that boundary. A resting order may wait behind others. CME market orders with protection restrict how far execution can go, leaving some size unfilled.'],
['Separate trigger from fill','A stop waits for a qualifying event. A triggered stop-limit becomes a limit order and can miss a fast market. A stop with protection can fill across several prices within its permitted range. Check what your exchange and broker actually support.']
],
cases:[
['Four contracts in a thin book','Two MNQ are offered at 100.25 and two at 100.75. An urgent buy fills all four.','Average = (2 × 100.25 + 2 × 100.75) ÷ 4 = 100.50. Compared with the first offer, the extra 0.25 point on four contracts costs 0.25 × 4 × $2 = $2.','The best quote described half the order.'],
['Same book, tighter limit','What if the buyer caps the price at 100.25 and asks to cancel any unfilled remainder immediately?','With no changes to this book, two fill and two cancel. A fill-or-kill instruction would instead require all four immediately and fill none. These are examples of execution conditions where supported.','A better average fill may come with less completed quantity.']
],
chart:['How much could the buyer get?','contracts filled',[['Urgent within range',4],['Immediate or cancel',2],['Fill or kill at 100.25',0]],'Both limited orders cap the price at 100.25. The last bar vanishes because partial execution is forbidden.'],
flow:[['Best offer','2 at 100.25'],['Next offer','2 at 100.75'],['Total','402 price × quantity'],['Average','402 ÷ 4 = 100.50']],
trap:['A trade at my limit guarantees my fill.','Earlier orders may consume all matching volume before your turn. A chart touch alone reveals little about queue position.'],
memory:'Price, speed, size. Ask which one the instruction protects.',
terms:[['Spread','Best ask minus best bid.'],['Slippage','The difference between a chosen expected price and the actual fill.'],['Marketable buy limit','A buy limit at or above an available ask, eligible to execute within the cap.']],
check:['One fills at 100 and three at 101. What is the average buy price?','100.75','100.50','101.00','The larger fill gets three times the weight. Add 100 and 303, then divide by four.'],
refs:[orders,['Larry Harris · Trading and Exchanges, order books and liquidity','https://academic.oup.com/book/52292']]
},
});
const plan = ['CME Group · Building a trade plan','https://www.cmegroup.com/education/courses/building-a-trade-plan'];
const expectation = ['CME Group · The mathematics of trading, expected outcomes','https://www.cmegroup.com/education/courses/trading-psychology/the-mathematics-of-trading-success'];
const stats = ['NinjaTrader · Trade performance statistics and calculation conventions','https://static.ninjatrader.com/support/helpGuides/nt8/statistics_definitions.htm'];
const overfit = ['Bailey, Borwein, López de Prado and Zhu · The Probability of Backtest Overfitting','https://scholarworks.wmich.edu/math_pubs/42/'];
const deflated = ['Bailey and López de Prado · The Deflated Sharpe Ratio','https://davidhbailey.com/dhbpapers/deflated-sharpe.pdf'];
const execution = ['CFA Institute · Trade strategy, execution and transaction costs','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/trade-strategy-execution'];
const proportion = ['OpenStax · Introductory Statistics, estimating a population proportion','https://openstax.org/books/introductory-statistics/pages/8-3-a-population-proportion'];
Object.assign(window.TUTORS, {
'm27': {
plain:'A routine tells you what to observe, when to decide and how to check yourself afterward. Write the rule while the future is hidden. That gives you something fair to grade later.',
story:'Imagine a goalkeeper replaying penalties. Freeze the video just before each kick and write down the clues. After the ball lands, every clue looks obvious. A market replay has the same trap, plus changing costs and conditions from one day to the next.',
steps:[
['Prepare the clock and chart','Before the replay, record the date, futures month, chart time zone and any scheduled announcements. Mark only levels visible at the time. A 09:30 New York open is 19:00 in India during US daylight time and 20:00 during US standard time.'],
['Write an observable question','Replace “will buyers look strong?” with “will the first two complete five-minute bars after 09:30 both close above yesterday’s regular-session high?” Define how to treat a close exactly on the line. Save your rule and the reference price before revealing the next bar.'],
['Decide what makes the test invalid','A missing bar, a contract switch or an unexpected data delay can invalidate the measurement. Decide in advance whether a scheduled news window belongs in a separate group. Keep each skipped observation with its reason. No simulated order is required.'],
['Score what you controlled','Save a second screenshot and a timestamped explanation. Divide the number of applicable rules followed by the number that applied. At week’s end review repeated mistakes, then change one procedure for the next batch. Preserve the old version and its results.']
],
cases:[
['A dramatic near miss','Yesterday’s high was 20,050. Bars close at 20,053 and 20,050, then price jumps to 20,100. Was the condition met?','The first close cleared the reference. The second only matched it. Under a strict “above” rule, record no. The later rally cannot change the earlier observation.','A missed rally can coexist with perfect rule adherence.'],
['Score a short day','Six checks are listed. Two only apply if an order was entered. None was. You followed three of the remaining four.','The adherence rate is 3 ÷ 4 = 75%. Counting the unused checks as failures gives an unfair 50%. If none apply, leave the rate unscored.','Exclude inapplicable checks, and keep genuine omissions.']
],
chart:['Five-minute closes against yesterday’s high','points above reference',[['09:35 ET',3],['09:40 ET',0],['Later close',50]],'Read only the first two bars when scoring the condition. The tallest bar arrived too late to qualify.'],
flow:[['Before','Save the rule'],['During','Mark closed bars'],['After','Grade the record'],['Weekly','Choose one revision']],
trap:['If I do nothing, there is nothing to journal.','A dated reason for skipping lets you distinguish a valid rejection from a missed observation. Both matter to the review.'],
memory:'Freeze the screen. Write the rule. Then press play.',
terms:[['Trigger','An observable condition specified before seeing the outcome.'],['Invalidation','Evidence that defeats a proposed interpretation or makes a test unusable.'],['Adherence','The fraction of applicable rules actually followed.']],
check:['A replay has eight checks. Three do not apply and one required check was missed. What is adherence?','80%','87.5%','50%','Five checks apply. Four were followed. Divide four by five.'],
refs:[plan,calendar]
},
'm28': {
plain:'A simulated $50,000 account might be only $300 away from failing its rules. Position sizing starts with the nearest enforceable limit and the estimated loss on one contract.',
story:'A car’s fuel tank can hold 50 litres, but the gauge says only three remain. The tank label cannot tell you how far you can drive today. In an evaluation, even the minimum fuel level can rise as your account reaches new highs.',
steps:[
['Translate the agreement','Write down which value the provider monitors. A closed balance excludes open results. Equity usually includes them. A fixed floor stays still. A trailing floor follows a highest recorded balance or equity according to a specific schedule. Check resets, caps and whether touching the floor counts.'],
['Calculate what remains','Measure the distance to the account floor and the unused daily allowance. Allow for open positions, costs and a reserve without counting losses already reflected in equity twice. Compare these figures with the exercise’s per-attempt cap. Keep the smallest available amount.'],
['Price one possible loss','A 15-point adverse move on one MNQ costs 15 × $2 = $30. Add two extra ticks of adverse execution in total at $0.50 each, then an illustrative $1 in round-trip fees. The estimate is $32 per contract. A price gap can make it much larger.'],
['Keep whole contracts only','Divide remaining allowance by estimated loss per contract. Round down, allowing zero. Check any separate contract limit and margin requirement. This arithmetic gives a simulation ceiling under assumptions. It cannot ensure the account survives a gap.']
],
cases:[
['Which limit binds?','A mock account has $300 above its floor, $90 left for the day and a $75 cap per attempt. Estimated loss is $32 per Micro.','The smallest allowance is $75. Two Micros model $64. Three model $96 and violate both the daily and attempt limits. One larger NQ loses $300 on the price move alone.','Always include zero contracts as a possible result.'],
['A floor that follows you','A mock floor trails peak equity by $500 without a cap. Equity peaks at $50,700 and falls to $50,230.','The new floor is $50,200. Only $30 remains. A $32 estimate already exceeds that distance, even if the daily allowance looks generous.','The original floor becomes irrelevant once this rule raises it.']
],
chart:['Allowances in the first exercise','dollars available',[['Above floor',300],['Daily remainder',90],['Per attempt',75],['Two MNQ loss',64],['Three MNQ loss',96]],'Find the shortest of the first three bars. Compare each proposed loss with that $75 ceiling.'],
flow:[['Distance','$300 to floor'],['Tighter caps','$90 and $75'],['One contract','$32 loss estimate'],['Whole units','75 ÷ 32 → 2 maximum']],
trap:['A protective stop guarantees that $32 is the worst possible loss.','A trigger starts an execution process. A halt or gap can delay or worsen the fill. Test a worse fill and an unfilled order separately.'],
memory:'Find the closest floor. Price one loss. Round down.',
terms:[['Trailing drawdown floor','A minimum allowed account value that rises with defined account peaks.'],['Slippage allowance','Extra adverse price movement assumed when simulating a fill.']],
check:['The available allowance is $50. A 24-point MNQ loss plus $3 total costs is estimated. How many whole contracts fit?','Zero','One','Two','24 × $2 + $3 = $51 per contract. Even one exceeds the assumed allowance.'],
refs:[sizing,micro,orders]
},
'p-expectancy': {
plain:'Win rate counts how often you win. Expectancy asks how much you gain or lose on average after including every win, loss, flat result and trading cost.',
story:'A fairground game pays $5 on a win and costs $1 on a loss. Winning twice in ten turns can still leave you ahead. Markets add a complication. The odds and payouts must be estimated, and both can change while you are playing.',
steps:[
['Give every attempt a ruler','Call the positive dollar loss planned at entry one R. If planned risk was $50 and the actual net loss was $75, the result was −1.5R. Keep the original denominator even when the exit slips. A zero or missing plan cannot supply a meaningful R.'],
['Find the average two ways','Add all net R outcomes and divide by attempts. Alternatively multiply each possible result by its share of the sample and add the signed contributions. Include flat trades in the denominator. When outcomes already include costs, leave fees out of the second calculation.'],
['Find the break-even rate','Suppose winners gain 2R and losers lose 1R before a cost of 0.2R on every attempt. Three losses for every two wins leave 4R − 3R = 1R over five attempts. Five costs total 1R. That makes 40% wins the break-even rate for these assumptions.'],
['Distinguish average from growth','The Kelly model studies compound growth under specified odds and payouts. With equal wins and losses its idealized fraction is win probability minus loss probability. Changing estimated wins from 52% to 48% flips that sign. No tiny sample can establish a dependable sizing fraction.']
],
cases:[
['Win less often, finish ahead','Ten attempts include four +2R wins and six −1R losses before costs. Each costs 0.1R.','Wins add 8R. Losses subtract 6R. Costs subtract another 1R. The total is +1R, or +0.1R per attempt. With constant $50 planned risk, that is +$5 on average.','The next attempt can still lose.'],
['Win often, finish behind','Nine net winners earn $10 each. One gap loses $150 net.','The nine gains total $90. Subtract $150 to get −$60 over ten attempts, or −$6 per attempt despite 90% wins.','A single large loss can dominate many small gains.']
],
chart:['Build the first ten attempts','R across ten attempts',[['Winners',8],['Losers',-6],['Costs',-1],['Total',1]],'Combine the first three bars. Divide the final bar by ten to obtain the average per attempt.'],
flow:[['Plan','$50 = 1R'],['Actual','Loss of $75 net'],['Divide','−75 ÷ 50'],['Record','−1.5R']],
trap:['An average of +0.1R means every ten attempts will earn 1R.','The average describes a sample. Future outcomes and their order can differ, especially after a change in conditions.'],
memory:'Frequency times size, summed across all outcomes.',
terms:[['R-multiple','Net result divided by the initial planned dollar loss.'],['Expectancy','The probability-weighted average outcome, estimated here from observed results.']],
check:['Three net outcomes are +2R, −1R and 0R. What is the average?','About +0.33R','+0.50R','+1R','The net total is +1R. The flat attempt still belongs in the count of three.'],
refs:[expectation,['Stanford · Robust Kelly Gambling, uncertain odds and growth','https://web.stanford.edu/~boyd/papers/pdf/robust_kelly.pdf']]
},
'p-pf': {
plain:'Profit factor compares dollars won with dollars lost. Drawdown measures the fall from a previous high. One measures totals, the other remembers the order of events.',
story:'Two hikers climb the same total distance and descend the same total distance. One takes every descent in a row, while the other alternates climbs and descents. Their final altitude can match even though one endured a much longer downhill stretch. Account floors make that difference matter.',
steps:[
['Sort the outcomes','Use comparable net dollar results after allocating fees. Put gains in one pile and losses in another. Divide total gains by the positive magnitude of total losses. A factor of 1.5 means $1.50 won for each dollar lost. With zero losses the ratio has no finite denominator.'],
['Keep a running high','Begin with starting equity. After each result, update the highest value seen so far. Subtract current equity from this running high. A fresh high resets the decline to zero. The largest decline encountered is maximum dollar drawdown.'],
['Calculate the percentage','Divide each decline by the peak that preceded it. Find the largest of these percentages separately. A $200 drop from $1,000 is worse proportionally than a $300 drop from $3,000. State whether balances are sampled at trade exits or include fluctuations while trades are open.'],
['Work out the recovery','After a 20% loss, $100 becomes $80. Getting the missing $20 back requires $20 ÷ $80 = 25% on what remains. The worse the decline, the larger the required recovery percentage becomes.']
],
cases:[
['Two losses together','Start at $1,000. Net results are +$150, −$100, −$100, +$150.','The balances are $1,150, $1,050, $950 and $1,100. The $200 fall from $1,150 is about 17.39%. Profit factor equals $300 ÷ $200 = 1.5.','A profitable sample can pass through a large decline.'],
['Same results, different order','Alternate +$150, −$100, +$150, −$100 from the same start.','Balances are $1,150, $1,050, $1,200 and $1,100. Maximum dollar drawdown is now $100. Profit factor stays at 1.5 and the ending balance still equals $1,100.','Totals cannot tell you whether a $150 trailing loss limit would survive.']
],
chart:['Distance below the running peak in the first path','dollars below peak',[['After 1',0],['After 2',100],['After 3',200],['After 4',50]],'The longest bar shows the worst decline. The last gain recovered $150 but still left $50 to regain the high.'],
flow:[['High','$1,150'],['Trough','$950'],['Decline','$200 ÷ $1,150'],['Recovery needed','$200 ÷ $950 ≈ 21.05%']],
trap:['Drawdown is just how far I am below my starting balance.','A fall from $1,500 to $1,200 is a 20% drawdown even if you began at $1,000.'],
memory:'Profit factor stacks the outcomes. Drawdown keeps them in order.',
terms:[['Profit factor','Sum of profitable results divided by the magnitude of losing results.'],['Running peak','Highest account value observed up to each moment.']],
check:['A peak of $2,000 falls to $1,500. What gain restores the peak?','About 33.33%','25%','50%','The $500 needed is one third of the remaining $1,500. The preceding decline was 25% of $2,000.'],
refs:[stats,['CME Group · Controlling risk and recovering from losses','https://www.cmegroup.com/education/courses/trade-and-risk-management/controlling-risk']]
},
'p-ratios': {
plain:'Two strategies can have the same average gain and very different bad days. Sharpe compares extra return with all its ups and downs. Sortino compares return above a target with the size of shortfalls below that target.',
story:'Imagine timing your commute. One measure cares about any departure from the usual travel time. Another cares only about how late you arrive after a deadline. With investment returns, the unwelcome direction is usually below a threshold, and the size of each miss matters.',
steps:[
['Prepare comparable returns','Use the same periods and include costs. Divide net daily gains by the relevant starting capital after accounting for cash deposits and withdrawals. For Sharpe, subtract each day’s benchmark return. For Sortino, specify the daily target. An annual rate needs conversion before comparison with daily observations.'],
['Calculate Sharpe','Average the extra returns. Measure their spread by subtracting the mean from each return, squaring the differences, adding them, dividing by the observation count minus one and taking the square root. This sample standard deviation is the denominator. Divide the mean by it.'],
['Calculate Sortino','Subtract the target from every return. Replace each positive difference with zero. Square what remains, average across all periods including the zeros, then take the square root. This is downside deviation under our convention. Divide average return above target by this figure.'],
['Check what the ratio hides','A zero denominator leaves either ratio undefined. Neither describes the order of losses. Converting daily Sharpe to annual Sharpe by multiplying by the square root of 252 assumes suitable stable, uncorrelated returns. Searching many strategies can inflate the best ratio through luck.']
],
cases:[
['Work both by hand','Three daily returns are −1%, +1%, +3%. Benchmark and target are zero. What do the ratios say?','Mean is 1%. Deviations in percentage points are −2, 0, +2. Sample spread is √(8 ÷ 2) = 2. Daily Sharpe = 1 ÷ 2 = 0.50. Downside deviation is √(1 ÷ 3) ≈ 0.577. Daily Sortino ≈ 1.73.','The positive surprise affects total spread but contributes zero downside.'],
['Change only the target','Keep the three returns and set the daily target to 1%.','Shortfalls become −2, 0 and 0 percentage points. Downside deviation rises to √(4 ÷ 3) ≈ 1.155. The mean now equals the target, so Sortino becomes zero.','Check the target before comparing reports. Three days teach arithmetic only.']
],
chart:['Which days count as shortfalls at a zero target?','daily return in %',[['Day 1',-1],['Day 2',1],['Day 3',3]],'Only day one extends below zero. Sortino’s downside calculation still divides by three under this convention.'],
flow:[['Returns','−1, +1, +3%'],['Below zero','−1, 0, 0'],['Square and average','1 ÷ 3'],['Square root','0.577% downside']],
trap:['The larger ratio always identifies the safer strategy.','A rare crash may be absent from a short sample. Compare losses, dependence, benchmark, trial count and drawdowns on the same dates.'],
memory:'Sharpe counts the whole spread. Sortino measures misses below a chosen line.',
terms:[['Excess return','Return minus the matching benchmark for that period.'],['Downside deviation','Root mean square of shortfalls, including zero for periods that reached the target here.'],['Deflated Sharpe ratio','A measure that adjusts evidence for multiple trials and the shape of returns.']],
check:['Returns are 1%, 2% and 3%. The target is zero. What is downside deviation and the resulting Sortino?','Zero deviation, undefined ratio','Zero deviation, zero ratio','Two percent deviation, ratio of one','Every day met the target. Dividing the positive mean by a zero denominator gives no finite ratio.'],
refs:[['William Sharpe · The Sharpe Ratio','https://web.stanford.edu/~wfsharpe/art/sr/SR.htm'],['CFA Institute · The Sortino Ratio','https://rpc.cfainstitute.org/-/media/documents/code/gips/the-sortino-ratio.pdf'],deflated]
},
'p-ruin': {
plain:'Ruin means hitting the boundary that ends the exercise. It can happen while the account still shows thousands of dollars. The probability depends on the boundary, position size, time horizon and how losses arrive.',
story:'You have six tickets for a game. Each round can win or cost tickets. If security sends you home the moment you run out, a win on the next round cannot rescue you. Some trading rules also raise the exit threshold after a new high.',
steps:[
['Define the boundary precisely','A fixed floor might end a simulation when equity touches $9,000. A trailing floor could instead follow the highest equity by $1,000. Specify whether the test sees open losses, when the floor moves and how many attempts you simulate.'],
['Convert distance to loss units','If $600 remains and one ordinary loss is $100, six such losses reach the boundary. With $200 losses, three do. This count assumes equal losses, no gains, no gaps and a fixed floor. A losing streak is only one possible route to failure.'],
['Ask the right probability question','If losses occur independently with probability one half, three losses starting now have probability 0.5 × 0.5 × 0.5 = 12.5%. Across an entire year there are many possible starts. Overlapping streaks share outcomes, so simply multiplying by the number of starts overcounts.'],
['Measure the bad tail','Value at risk gives a loss threshold at a chosen percentile. Expected shortfall measures the average in the worst remaining probability mass. With repeated values at the cutoff, take just enough of the tied group. A historical worst loss may be exceeded by the next gap.']
],
cases:[
['Same trades, different floor','Start at $10,000. Gain $400, then lose $1,100. Compare a $9,000 fixed floor with a $1,000 trailing distance.','The peak is $10,400. Equity ends at $9,300, above the fixed floor. The trailing floor rose to $9,400, so this same path breaches it.','A strategy’s breach rate cannot be separated from its rulebook.'],
['A threshold hides severity','In 20 equally likely loss scenarios, the largest three losses are $100, $400 and $900. All others are smaller.','Using the first value covering 90% of cases, the 18th sorted loss is $100. The worst 10% consists of two cases, averaging ($400 + $900) ÷ 2 = $650.','A $100 threshold says little about the damage beyond it.']
],
chart:['How many ordinary losses consume $600?','losses to reach floor',[['$50 per loss',12],['$100 per loss',6],['$200 per loss',3],['$300 per loss',2]],'Doubling the assumed loss halves the number of losses the same cushion covers. This chart shows counts, not probabilities.'],
flow:[['Peak','$10,400'],['Trail','$1,000 below peak'],['Floor','$9,400'],['Equity','$9,300 breaches it']],
trap:['A positive average result rules out ruin.','A sequence of early losses can hit the boundary before gains arrive. A model fitted to past results can also miss larger future losses.'],
memory:'Name the floor and the horizon before asking for a probability.',
terms:[['Risk of ruin','Chance that a specified boundary is reached during a stated period under a stated model.'],['Expected shortfall','Average loss in a chosen worst fraction of modeled outcomes.']],
check:['A floor follows the highest equity by $750. The high is $20,900 and current equity is $20,300. What remains?','$150','$600','$750','The floor is $20,150. Subtract it from current equity to get $150.'],
refs:[['Stanford · Probability and statistics, gambler’s ruin','https://stanford.edu/~lanhuong/refresher/notes/prob-stats-refresher-2014.pdf#page=97'],['Bank for International Settlements · Market risk terminology','https://www.bis.org/committees/bcbs/basel-framework/standard/mar/10/inforce/2022-01-01/published/2019-12-15'],sizing]
},
'p-excursion': {
plain:'The exit tells you where you finished. An excursion tells you how far the trade went for or against you while you were in it. Record both distances from entry, even if you eventually broke even.',
story:'You leave home, walk three blocks west, then five blocks east of home and finish two blocks east. Your endpoint is two blocks east. Your furthest excursion each way was different. In a trade, which direction helps depends on whether you bought or sold first.',
steps:[
['Mark the exact holding window','Start at the entry fill and stop at the exit fill. Exclude earlier and later prices, even when they appear inside the same chart candle. Decide whether you use trades or executable quotes. To estimate an immediate sale of a long, inspect bids and available quantity.'],
['Measure the worst move','Maximum adverse excursion, or MAE, is a positive distance here. For a long, subtract the lowest price seen from entry. For a short, subtract entry from the highest price. Set a negative result to zero if no adverse movement occurred.'],
['Measure the best move','Maximum favourable excursion, or MFE, reverses the directions. For a long, highest minus entry. For a short, entry minus lowest. Record zero if price never moved favourably. Multiply points by contract count and multiplier for a fixed-size dollar comparison.'],
['Compare the exit carefully','Gross capture here means signed realized points divided by favourable points when MFE is positive. It can be negative if a trade turned into a loss. The best observed price was unknown at the time and may have been available only for someone ahead in the queue.']
],
cases:[
['A long that almost failed','One MNQ enters at 20,000, reaches 19,992, later touches 20,020 and exits at 20,005.','MAE is eight points or $16. MFE is twenty points or $40. The exit earns five points or $10 gross. Capture is 5 ÷ 20 = 25%.','The $40 peak was an observation. It never became a booked gain.'],
['A profitable short','Sell at 100. Price rises to 104, drops to 90 and ends the trade at 96.','The rise hurt the short, so MAE is four. The fall helped, so MFE is ten. Entry minus exit gives four points earned and 40% gross capture.','Reverse the helpful direction before using the formulas.']
],
chart:['A long measured from its 20,000 entry','signed points',[['Worst point',-8],['Best point',20],['Exit',5]],'The first bar points left to show direction. Enter its magnitude, eight, in a positive-distance MAE field.'],
flow:[['Entry','20,000'],['Low','19,992 · 8 against'],['High','20,020 · 20 for'],['Exit','20,005 · 5 earned']],
trap:['The candle reached my target and stop, so I can choose the winning exit.','High and low alone cannot establish which came first. Use finer records or report both paths as uncertain.'],
memory:'Measure from entry. Label against, for and finished.',
terms:[['MAE','Largest adverse distance from entry while the position was open.'],['MFE','Largest favourable distance from entry while the position was open.'],['Capture','Signed realized result divided by maximum favourable excursion in matching units.']],
check:['A short enters at 250, reaches 252 and 244, then exits at 251. What are MAE and MFE?','2 against, 6 favourable','6 against, 2 favourable','1 against, 0 favourable','The short suffers above entry and benefits below. The exit loss of one does not erase the six-point favourable excursion.'],
refs:[stats,orders]
},
'p-montecarlo': {
plain:'Monte Carlo means running many imaginary histories and counting how often an event happens. It answers a question about the assumptions you put in. The future may contain events those assumptions missed.',
story:'Write each past result on a slip of paper. Shuffle all slips and read them once, or put each slip back after drawing. The first method changes the order. The second can repeat a bad slip several times. Neither method invents a crash that was never on a slip.',
steps:[
['State what would count as failure','For example, start every path $300 above a fixed floor, use 30 attempts, and stop if the cushion reaches zero or less. Define whether results already include costs, how position size changes and how any moving floor is updated.'],
['Choose how to draw','Shuffling without replacement uses every historical outcome once. With fixed dollar size and no early stopping, the final sum stays constant. Bootstrap sampling draws with replacement, so a win can appear twice or disappear entirely. This changes both ending results and drawdowns.'],
['Keep related events together','Drawing individual trades independently can break up a string of losses from one volatile morning. Draw groups of consecutive observations, or whole days, to preserve some nearby dependence. Try different group lengths and run a separate scenario with worse fills than the historical sample.'],
['Count and report uncertainty','For every path record its minimum cushion and largest decline. Divide paths breaching the floor by total paths. More independent runs reduce random simulation noise. They cannot repair unrealistic rules or a sample that contains only calm markets.']
],
cases:[
['Same slips, different survival','Begin $200 above a fixed floor. Draw −$100, −$100, +$150, +$150. Then replay those slips in reverse.','Path one reaches zero after two losses and stops. Path two climbs to $500 and ends at $300. If both could finish freely, each would gain $100.','A boundary makes order important even with identical slips.'],
['Read a breach estimate','A simulation reports 90 failures in 1,000 independent paths. How precise is 9%?','Estimated simulation error is √(0.09 × 0.91 ÷ 1,000) ≈ 0.009, or 0.9 percentage point for one standard error. Four times as many paths roughly halves this noise.','The input sample and model remain sources of uncertainty.']
],
chart:['Remaining room above the floor','dollars',[['Start',200],['Losses first · step 2',0],['Wins first · step 2',500],['Wins first · end',300]],'The zero bar ends one history. No later recovery belongs in that stopped path.'],
flow:[['Draw','One block of outcomes'],['Update','Equity and floor'],['Record','Minimum room left'],['Repeat','Count paths that failed']],
trap:['The 95th percentile drawdown is the most I can lose.','Roughly 5% of model paths may exceed it, depending on ties. Real conditions can be worse than every simulated path.'],
memory:'Shuffle changes order. Replacement changes the mix. Assumptions shape both.',
terms:[['Bootstrap','Drawing repeatedly from observed data with replacement.'],['Block bootstrap','Drawing whole groups of neighbouring observations to retain some local dependence.'],['Percentile','A value at or below which a stated fraction of outcomes lies, under a chosen convention.']],
check:['You use each net dollar result once in a random order, without early stopping or resizing. What must stay fixed?','The ending dollar total','The maximum drawdown','The longest loss streak','Addition gives the same sum in any order. Peaks, troughs and streaks depend on the path.'],
refs:[['CFA Institute · Backtesting and simulation','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/backtesting-and-simulation'],['SciPy · Bootstrap sampling with replacement','https://docs.scipy.org/doc/scipy-1.10.1/reference/generated/scipy.stats.bootstrap.html'],proportion]
},
'p-testing': {
plain:'A backtest runs a rule through historical data. A forward test records what the frozen rule would do as fresh data arrives. Both are useful only if each decision uses information actually available at that moment.',
story:'Practising with old exam papers helps you learn. Repeating a paper until you remember the answers tells you little about tomorrow’s exam. A fresh paper is more revealing. Market tests also have to recreate when you could see a question and what it would have cost to answer.',
steps:[
['Write instructions someone else can follow','Specify the contract, time zone, session, indicator inputs, decision time, earliest permitted fill, order type, exits, fees and treatment of missing data. Save an example that qualifies and a near miss that fails. Give the rule a version number before running it.'],
['Protect an unseen period','Build on early dates, compare versions on a later validation period, then check the chosen version once on untouched dates. If a training trade ends inside evaluation time, remove that overlap. Use a gap where needed to keep information from crossing the boundary.'],
['Recreate the available information','A signal based on a completed candle can only be used once the candle has closed. Keep the original release of economic data rather than today’s revised number. Check that index members, contract rolls and transaction costs match the historical period.'],
['Run the clock forward','Log each new eligible observation on paper, including rejected orders, missing fills and skipped signals. Compare results with the historical test over similar conditions. If you revise a rule after seeing these outcomes, start a fresh evaluation for the new version.']
],
cases:[
['A profitable time mistake','A five-minute bar opens at 100, closes at 103 and triggers a buy only at its close. The next available ask is 103.25. Exit is 104.','A backtest buying at the bar open claims four points. The first available ask leaves 104 − 103.25 = 0.75 point before costs. The earlier fill used knowledge from five minutes later.','Write separate timestamps for the signal and fill.'],
['An overlap hidden by dates','A training signal appears Friday but its outcome uses the next two trading days. Evaluation starts Monday.','The Friday result includes Monday and Tuesday. Remove that training example or redesign the split so outcomes cannot overlap. A weekend alone does not isolate the samples.','Check when each label becomes known.']
],
chart:['What was left after the timing correction?','index points',[['Impossible early fill',4],['First available ask',0.75],['After 0.5 pt costs',0.25]],'The first two bars are gross. The final bar subtracts an illustrative half point of additional costs from the feasible result.'],
flow:[['Develop','Write the rule'],['Validate','Compare versions'],['Hold out','Check untouched dates'],['Forward','Log fresh paper signals']],
trap:['I can improve my rule repeatedly on the same test period and keep calling it unseen.','Every revision informed by that period turns it into development data. Reserve fresh dates for an independent check.'],
memory:'What did I know, when did I know it, and where could I actually fill?',
terms:[['Look-ahead bias','Using data that became available after the decision being simulated.'],['Holdout','Data reserved for evaluating a rule after development.'],['Data vintage','The version of a data series available on a particular date.']],
check:['A signal needs the complete 10:00–10:05 candle. Which simulated fill is defensible?','An available quote after the signal is calculated','The 10:00 opening price','The candle’s most favourable price','The signal depends on the completed bar. A realistic simulation must also allow for order transmission and execution.'],
refs:[['CFA Institute · Backtesting and simulation','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/backtesting-and-simulation'],['St. Louis Fed · ALFRED historical data vintages','https://alfred.stlouisfed.org/help'],['scikit-learn · Chronological test splits and gaps','https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html']]
},
'p-sample': {
plain:'A sample is the set of observations you actually collected. Even a fair process produces winning and losing streaks. Statistical uncertainty asks how much the answer might bounce around just because you observed one particular sample.',
story:'Taste one spoonful from a soup pot. A second spoonful from the same salty corner adds less information than a sample from a well-stirred pot. Fifty trades during one announcement may repeat the same market shock. Fifty separate days can tell a different story.',
steps:[
['Specify what you are counting','Define the observation and the comparison before looking. A win rate counts profitable cases divided by all eligible cases under a fixed rule. A mean net return also includes the size of each outcome. A higher win rate can coexist with worse returns.'],
['Estimate the wiggle room','For comparable independent wins and losses, call the observed win fraction p and count n. The estimated standard error is √[p × (1 − p) ÷ n]. Multiply by 100 for percentage points. Four times as many independent observations roughly halve this uncertainty.'],
['Read an interval correctly','A rough 95% interval extends 1.96 standard errors either side of the estimate when counts are adequate. The Wilson interval behaves better for small samples or rates near zero or one. In repeated suitable samples, a 95% method aims to cover the underlying rate about 95% of the time.'],
['Allow for repeated searches','A p-value measures how surprising results this extreme or more would be under a specified baseline model. For ten planned tests, Bonferroni divides a 5% family error budget by ten. Holm instead checks sorted p-values against successive thresholds, stopping at the first failure.']
],
cases:[
['Equal win rates, unequal evidence','Compare 12 wins in 20 attempts with 120 in 200. Both show 60%.','For 20 observations, √(0.24 ÷ 20) ≈ 0.110. For 200, √(0.24 ÷ 200) ≈ 0.035. Approximate 95% Wilson ranges are 39–78% and 53–67%.','The larger independent sample narrows the range. It cannot guarantee future conditions.'],
['A result after ten trials','One of ten planned comparisons returns a p-value of 0.012. Does it pass a 5% Bonferroni family threshold?','Compute 0.05 ÷ 10 = 0.005. The observed 0.012 exceeds that threshold. The evidence falls short under this procedure.','Record the unsuccessful searches too.']
],
chart:['Same 60% win estimate, more observations','standard error in percentage points',[['20 attempts',10.95],['80 attempts',5.48],['200 attempts',3.46],['800 attempts',1.73]],'Compare 20 with 80, then 200 with 800. Quadrupling independent observations halves each bar.'],
flow:[['Count','120 wins in 200'],['Fraction','120 ÷ 200 = 0.60'],['Variance estimate','0.60 × 0.40 ÷ 200'],['Square root','0.0346, or 3.46 points']],
trap:['A p-value of 0.03 means a 97% chance my strategy works.','The calculation assumes a baseline and rates an outcome under it. It does not assign a probability to profitability or future performance.'],
memory:'Count independent opportunities, then count how many questions you asked.',
terms:[['Standard error','Estimated spread of a statistic across comparable repeated samples.'],['Confidence interval','Range produced by a procedure with stated repeated-sampling coverage.'],['Multiple testing','Examining several hypotheses, increasing opportunities for a chance discovery.']],
check:['A 50% win estimate from 100 independent attempts has what estimated standard error?','5 percentage points','0.5 percentage point','25 percentage points','Compute √(0.5 × 0.5 ÷ 100) = 0.05. This is one standard error, not a 95% interval.'],
refs:[proportion,['NIST · Confidence intervals for proportions','https://itl.nist.gov/div898/handbook/prc/section2/prc241.htm'],['NIST · Bonferroni method','https://www.itl.nist.gov/div898/handbook/prc/section4/prc463.htm'],['R statistics manual · Holm and Bonferroni adjustments','https://stat.ethz.ch/R-manual/R-devel/RHOME/library/stats/html/p.adjust.html']]
},
'p-overfit': {
plain:'Overfitting happens when a rule learns accidental quirks of the history you tested. It can look brilliant on those dates and lose its advantage as soon as the dates change.',
story:'Ask a hundred people to predict ten coin flips. Someone may look unusually talented by luck. If you show only that person’s score, the prediction seems extraordinary. Testing many trading rules and reporting one winner creates the same selection problem.',
steps:[
['Count the real search','Suppose you tried five entry times, four exit rules and three volatility filters in every combination. That is 5 × 4 × 3 = 60 candidates. Count discarded ideas and manual revisions too. Similar settings share data, so 60 candidates need not mean 60 independent trials.'],
['Inspect the neighbourhood','Compare nearby settings using the same market dates, execution assumptions and fees. One profitable setting surrounded by losses deserves scrutiny. Check whether a single release or erroneous fill explains the peak. Broad agreement is encouraging but still needs fresh evaluation.'],
['Ask how winners travel','A backtest-overfitting diagnostic splits synchronized strategy histories into blocks. Choose the best strategy on one collection of blocks. Rank that same choice on the remaining blocks. Repeat and count how often the selected winner lands in the lower half. State how ties and a middle rank are handled.'],
['Keep the final check independent','A deflated Sharpe calculation raises the evidence required after searching many strategies and considers the shape of returns. It needs defensible assumptions about the number and dependence of trials. Preserve a later untouched period since rearranged blocks cannot recreate trading forward through change.']
],
cases:[
['A lucky discovery','Twenty independent tests each have a 5% false-alarm probability and all baseline hypotheses are true. How often does any alarm appear?','One test stays quiet with probability 0.95. All stay quiet with probability 0.95²⁰ ≈ 35.85%. Subtract from 100% to get about 64.15% for at least one alarm.','The calculation changes if the tests are correlated.'],
['A winner that keeps slipping','Across six evaluation splits, the selected strategies rank 1, 2, 4, 1, 3 and 2 among four candidates. Rank 1 is worst.','Ranks 1 and 2 fall in the lower half. They occur four times, giving 4 ÷ 6 ≈ 67% on this diagnostic. These splits can overlap.','This describes selection instability in the tested history. It cannot predict the next six sessions.']
],
chart:['One suspiciously precise setting','net R per attempt',[['16 points',-0.08],['17 points',-0.02],['17.25 points',0.48],['17.5 points',-0.05],['18 points',-0.04]],'The positive spike disappears a tick either way. Inspect those particular fills and test the rule on unseen dates.'],
flow:[['Search','60 combinations'],['Select','Best on training dates'],['Check','Rank on other dates'],['Repeat','Count lower-half results']],
trap:['I only published one strategy, so I only ran one test.','The chance of finding a flattering result depends on everything you tried while choosing it. Keep a dated list of candidates.'],
memory:'Every discarded version belongs in the evidence.',
terms:[['Selection bias','Distortion caused by evaluating the winner as though it had been chosen in advance.'],['Out-of-sample rank','How a chosen strategy compares with its alternatives on separate evaluation data.']],
check:['You test four windows and five thresholds in every combination. How many candidates did you search?','20 candidates','9 candidates','One, because only one won','Each of four windows gets five thresholds. Their results may be dependent even though all twenty were examined.'],
refs:[overfit,deflated]
},
'p-execution': {
plain:'The chart shows where prices traded. Your execution record shows what you received, how much actually filled and what it cost. The gap between the two can consume an apparent advantage.',
story:'You see a fare on a travel site. By the time you confirm, one seat is available at that fare, another costs more and a booking fee appears. The original quote was real. It simply was not the total price of completing your order.',
steps:[
['Choose the measuring point','Record the decision time and the best bid and ask when the order arrives. Their average is the arrival midpoint. A buy above that midpoint costs extra. A sale below it also costs extra. The midpoint is a benchmark and may sit between valid price ticks.'],
['Price every fill','For a buy, subtract the midpoint from each fill price. For a sale, subtract each fill price from the midpoint. Multiply each difference by its quantity and dollar multiplier, then add fees. A negative cost indicates a better fill than the benchmark.'],
['Separate delay from trading','Implementation shortfall compares an intended position at the decision price with what actually happened. A price move before the order arrives is delay. A partial fill leaves missed exposure whose effect depends on a stated later price. Missing a losing trade can help.'],
['Recognize the timing trade-off','Faster execution can consume more depth and temporarily worsen the price. Slower execution leaves more time for the market to move against the unfilled quantity. Execution models balance those costs under simplifying assumptions about market impact and volatility.']
],
cases:[
['Two fills and one fee','MNQ is bid at 100 and offered at 100.50 on arrival. One buy fills at 100.50 and one at 101. Total fees are $1.','Midpoint = 100.25. Price costs are 0.25 and 0.75 point. Together they cost 1 × $2 = $2. Add $1 fees to obtain $3.','Adding another half-spread would count the crossing twice.'],
['A sale with a missed unit','A planned sale of three MNQ uses 200 as its decision benchmark. Two sell at 199.50. At review, the remaining unit is worth 198.','The filled pair cost (200 − 199.50) × 2 × $2 = $2. The missed sale cost (200 − 198) × 1 × $2 = $4. Combined shortfall is $6 before fees.','Reporting only completed quantity hides the larger missed portion.']
],
chart:['Cost of the first buy relative to arrival','dollars',[['First fill',0.5],['Second fill',1.5],['Fees',1],['Total',3]],'The second fill consumed most of the price cost. Add the first three bars once to reconcile the total.'],
flow:[['Decision','Record intended size'],['Arrival','Save bid and ask'],['Fills','Price each quantity'],['Review','Fees and missing size']],
trap:['Subtract spread, slippage and fees again from my net brokerage result.','Actual fills already include price effects. Check whether the reported result already includes fees before making any adjustment.'],
memory:'One clock, one benchmark, every fill, each cost once.',
terms:[['Arrival midpoint','Average of the best bid and ask when an order arrives.'],['Implementation shortfall','Difference between a hypothetical decision-price result and the actual result, including relevant costs and missed quantity.']],
check:['A sale of two MNQ fills at 100.25 against a 100.50 midpoint. What is the price cost before fees?','$1 cost','$1 improvement','$0.25 cost','For a sale, a lower fill hurts. The 0.25-point shortfall × $2 × two contracts gives $1.'],
refs:[execution,orders,micro]
},
'p-scaling': {
plain:'Scaling in means adding to a position in stages. Scaling out means closing it in pieces. Each fill changes either your exposure, your booked result, or both. The average entry alone cannot tell you how much you might lose.',
story:'Suppose you buy two tickets at $100 and a third at $106. The average is $102 because two of the three came at the cheaper price. Selling one brings in cash while two remain exposed to changing prices. Futures add a dollar multiplier and trading costs.',
steps:[
['Weight each entry','For additions in the same direction, multiply each price by its quantity. Add the products and divide by total quantity. Use the same contract and month. An average can sit between valid tick prices even when every individual fill was valid.'],
['Reprice the whole downside','For a long position, subtract a hypothetical exit from the new average entry. Multiply an adverse difference by all open contracts and dollars per point. Compare the total with the previous position at that same exit. A lower average can still mean a larger possible loss.'],
['Separate booked and open amounts','When part closes, calculate the realized result on that part. Under average-cost bookkeeping the rest retains its average entry. Another matching method can allocate gains differently, but fully closed totals agree before accounting adjustments. Deduct actual and estimated remaining costs once each.'],
['Check whether you crossed zero','Selling three contracts while long two closes both longs and starts one short. Keep the new short separate. Also inspect other positions tied to the same index. A second symbol can increase the same exposure in a market decline.']
],
cases:[
['A better average, a worse loss','Two long MNQ at 20,000 face a simulated exit at 19,990. Add one at 19,994. What changes?','The original loss would be 10 × 2 × $2 = $40. The new average is (40,000 + 19,994) ÷ 3 = 19,998. Eight points × three contracts × $2 = $48.','The average improved two points, but another contract added $8 of exposure to that exit.'],
['A partial win turns flat','Two long MNQ open at 100. One closes at 106, the other at 94.','The first gains 6 × $2 = $12. The second loses $12. Together they break even gross. Total fees of $3 would leave −$3.','The first profitable exit is only one part of the result.']
],
chart:['Loss at the same 19,990 exit','gross dollars',[['Original two',-40],['Added contract',-8],['All three',-48]],'Add the two component losses. The average entry fell, but the combined bar grew longer.'],
flow:[['Enter','2 long at 100'],['Sell one','+$12 realized at 106'],['Sell last','−$12 at 94'],['Reconcile','$0 gross, −$3 net']],
trap:['After taking half off, the rest is risk-free.','The open part can lose more than the amount already earned. Calculate a worse exit for all remaining units before judging the combined result.'],
memory:'Count what closed, count what remains, then add the two results.',
terms:[['Weighted average entry','Total of entry price times quantity divided by total quantity for same-direction entries.'],['Realized result','Gain or loss booked on the portion already closed.']],
check:['One MNQ is bought at 100 and three more at 104. What is the combined average?','103','102','101','One at 100 plus three at 104 gives 412. Divide by four contracts.'],
refs:[micro,sizing,execution]
},
'p-biases': {
plain:'A bias is a repeatable way judgment can drift. You can follow a sound process and lose, or ignore your rules and get lucky. To tell them apart, first grade the decision with its outcome hidden.',
story:'A driver runs a red light and gets home safely. The safe arrival does not make the choice sensible. Markets are harder to grade because the rules themselves may need testing. Keep separate records for following a rule and for whether the rule has worked across many cases.',
steps:[
['Catch selective attention','Confirmation bias makes evidence supporting an existing idea easier to notice. If you expect a breakout, you may remember aggressive buying and overlook a price that never advances. Write one observation that would weaken your idea before looking for more support.'],
['Separate recent from representative','Recency bias gives the last few outcomes too much influence. A loss can also create an urge to recover money immediately, often called revenge trading. Look for a measurable change such as a shorter delay, greater size or omitted checks after losses.'],
['Hide the ending','Outcome bias judges the choice by what happened afterward. Hindsight bias makes the result feel predictable once known. Cover the right side of the chart. Grade only what was visible at the decision time. Then reveal the outcome and record it separately.'],
['Test a safeguard','Choose one procedure, such as requiring a fresh written trigger before the next paper attempt. Compare similar sessions before and after the change. Record skipped decisions too. A decrease in violations can be useful even when a small profit sample remains noisy.']
],
cases:[
['Two decisions, opposite grades','A checklist requires a completed bar. Attempt A ignores it and earns $90. Attempt B waits, meets every rule and loses $40.','The combined result is +$50. The process score is one compliant attempt out of two, or 50%. The profitable violation still counts as a violation.','Two observations cannot establish whether the rule itself helps.'],
['Are errors clustered after losses?','Four of twelve attempts after losses break a rule. Three of thirty other attempts do.','Rates are 4 ÷ 12 ≈ 33.3% and 3 ÷ 30 = 10%. The gap is about 23.3 percentage points. Check whether the first group included more fast news periods.','An association suggests a question to investigate. It cannot diagnose your motive.']
],
chart:['Compare violation rates using their own denominators','percent of attempts',[['After a loss',33.33],['Other attempts',10]],'Raw counts of four and three look close. The rates use different numbers of opportunities and tell a different story.'],
flow:[['Pause','Hide the future'],['Predict','Write what would change your mind'],['Grade','Score applicable checks'],['Reveal','Log the outcome separately']],
trap:['I felt calm, so I could not have been biased.','A reasoning error can happen without strong emotion. Compare the timestamped rule with the action rather than guessing from mood alone.'],
memory:'Grade the choice before revealing the score.',
terms:[['Confirmation bias','Giving more attention or weight to evidence that fits your existing view.'],['Outcome bias','Letting the result distort your assessment of the original decision.'],['Overtrading','Taking more attempts than the tested process or your capacity allows.']],
check:['After seeing a profitable exit you change an earlier rule violation to “good decision”. Which bias best fits?','Outcome bias','Recency bias','A change in market liquidity','The known result changed the grade even though the evidence available when deciding stayed the same.'],
refs:[['Baron and Hershey · Outcome Bias in Decision Evaluation','https://pubmed.ncbi.nlm.nih.gov/3367280/'],['CFA Institute · The behavioral biases of individuals','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/the-behavioral-biases-of-individuals'],plan]
},
'p-review': {
plain:'A review asks where the results came from. Compare similar sessions, setups and costs before deciding that your process has improved or deteriorated. A change in the mix alone can reverse the overall result.',
story:'A café sells more iced drinks in summer. If it serves mostly hot-drink customers this week, total sales may drop even though both customer groups buy exactly as much as before. A trading sample also changes when your mix of quiet and event-heavy mornings changes.',
steps:[
['Define groups before you see results','Choose one observation, such as the first eligible paper signal per session. Define event days with a calendar available before that session. A volatility label must use data already visible then. Calling a morning a “trend day” from its eventual closing price leaks future information.'],
['Build a compact scorecard','For each distinct group, record opportunity count, fills, skipped signals, average result after costs, spread and worst decline. Express results in a consistent unit such as R, the original planned risk. Compare both the fraction filled and the result per eligible opportunity.'],
['Rebuild the overall mean','Multiply each group average by the number of observations it represents. Add these totals and divide by the combined count. A group of two observations has far less weight than a group of eighty. Use mutually exclusive groups so no observation enters twice.'],
['Change only the mix','Apply the earlier group averages to the later group counts. This estimates what the earlier process might have achieved with the later mix. Then compare actual within-group changes. Check sample sizes, execution and rule adherence before proposing a cause.']
],
cases:[
['A strong first month','Quiet sessions average +0.30R. Event sessions average −0.20R. Month one has 80 quiet observations and 20 event observations.','Quiet observations contribute +24R. Events contribute −4R. Divide the total +20R by 100 for +0.20R per observation. The simple average of the two group means would be +0.05R.','The groups have unequal weight.'],
['A reversal without deterioration','Keep the two group averages exactly the same. Month two has 20 quiet observations and 80 event observations.','Quiet contributes +6R and events −16R. Total −10R across 100 gives −0.10R. Reweighting month one using the new mix predicts that exact change.','The aggregate fell 0.30R even though neither group changed performance.']
],
chart:['Same group results, different mixes','average R per observation',[['Quiet group',0.3],['Event group',-0.2],['Month one',0.2],['Month two',-0.1]],'Each month’s bar lies between the two group averages and closer to its most common group.'],
flow:[['Classify','Use known conditions'],['Count','Keep each group size'],['Weight','Count × group mean'],['Compare','Hold the mix constant']],
trap:['The best weekday in my last ten trades deserves a permanent rule.','Small groups and repeated searches produce unstable winners. Write the proposed rule down and evaluate it on fresh dates.'],
memory:'Compare within groups, then compare the mix.',
terms:[['Market regime','A condition defined by observable criteria such as recent volatility or a scheduled event.'],['Weighted mean','An average that gives each group influence proportional to a stated weight.']],
check:['Nine observations average +1R and one averages −3R. What is the overall mean?','+0.6R','−1R','+0.8R','Nine gains total +9R. Subtract 3R, then divide the remaining 6R by ten observations.'],
refs:[['UC Berkeley · How changing group weights changes a summary','https://www.stat.berkeley.edu/~rgiordano/imgs/JSM-2013-MH.pdf#page=13'],['Bureau of Labor Statistics · CPI release calendar','https://www.bls.gov/schedule/news_release/cpi.htm'],overfit]
},
'm29': {
plain:'A dashboard is a set of clues recorded at different times. Your final exercise is to tell a short, testable story about one session, show what could make it wrong and say which parts you actually observed.',
story:'Imagine investigating why a train arrived late. A weather report, platform clock and passenger account each reveal something different. Three copies of one report still count as one source. Market indicators can also repeat the same underlying information or use different clocks.',
steps:[
['Freeze the starting picture','Record the date, time zone, contract month and key reference levels. Save the expected release number before it arrives and the first published number afterward. The consumer price index, or CPI, measures consumer prices. Separate a surprise relative to expectations from a change since last month.'],
['Read rates and the index together','A basis point is 0.01 percentage point. Measure the change in a Treasury yield and the percentage change in NQ over matching windows. Higher yields can lower today’s value of future earnings, but changes in expected profits can push the other way.'],
['Ask who participated','Breadth counts how widely stocks joined the move. Volume delta compares buyer-initiated and seller-initiated executed quantity. Check the price response. An options screen estimating dealer hedges relies on position assumptions. Label those estimates separately from trades you could directly observe.'],
['Test a rival explanation','Write what would weaken your first interpretation. Compare similar non-release mornings using the same window. For a paper trade include spread and fees. For a skipped decision record why it failed to qualify. Afterwards explain one missed quiz item without looking at the choices.']
],
cases:[
['The first move','A fictional monthly CPI reading is 0.4% versus 0.3% expected. The two-year yield rises from 4.10% to 4.17%. NQ falls from 20,000 to 19,940.','The surprise is +0.1 percentage point. The yield rises seven basis points. NQ falls 60 ÷ 20,000 = 0.30%. A discount-rate explanation fits this window, although it cannot establish causation.','Write the time window beside every number.'],
['The later evidence','NQ recovers to 20,020. Advancing shares in a fixed 100-stock sample rise from 32 to 68. The two-year yield remains at 4.17%.','The index now stands 20 points, or 0.10%, above its start. Participation broadened despite the higher yield. Check company news, the stock open and fresh executions before attributing the recovery to hedging.','A good account preserves the earlier decline and explains why the first story became incomplete.']
],
chart:['One session, three snapshots','NQ points from 20,000',[['Before release',0],['First reaction',-60],['Later check',20]],'The recovery spans 80 points from the low, but the net gain from before the release is only 20. Always name the baseline.'],
flow:[['Expectation','Monthly CPI 0.3%'],['Release','0.4%, above forecast'],['Response','Yield +7 basis points'],['Recheck','NQ recovers with breadth']],
trap:['A correct quiz answer or a winning replay proves I can predict the next release.','Test transfer by changing one number or reversing the order. Explain what would change, what stays uncertain and which data you would need.'],
memory:'What changed, when, compared with what, and what would change my mind?',
terms:[['Release surprise','Actual published value minus the prior expectation in matching units.'],['Disconfirming evidence','An observation that weakens a specific explanation or prediction.'],['Baseline','The reference level or comparison group used to judge a change.']],
check:['NQ falls from 20,000 to 19,900 and rebounds to 19,980. What is its return from the starting level?','−0.10%','+0.40%','−0.50%','The net change is −20 points. Divide by 20,000 and multiply by 100. The bounce and the first decline use different windows.'],
refs:[['Bureau of Labor Statistics · CPI release calendar','https://www.bls.gov/schedule/news_release/cpi.htm'],['St. Louis Fed · Data vintages and revisions','https://alfred.stlouisfed.org/help'],['OpenStax · Principles of Finance, chapter 7 on the time value of money','https://openstax.org/books/principles-finance/pages/7-summary'],plan]
},
'a-developing': {
plain:'A volume profile sorts completed trades into price rows. The busiest row is the point of control, or POC. A developing profile keeps counting as today unfolds. A composite adds matching rows across several chosen sessions.',
story:'Imagine a café keeping a tally beside each menu item. Tea leads at breakfast, coffee leads by noon and sandwiches lead across the whole week. You could see only the breakfast tally at 09:45. The final daily winner was still unknown. Unlike menu items, price rows also depend on how finely you group trades.',
steps:[
['Choose the counting rule','Use one contract month, one session definition and one row size. Here each row represents one quarter-point price and the count is contracts traded. A time-price opportunity profile instead counts time brackets that visited a row. The two busiest prices can differ.'],
['Pause the clock','At 09:45, save the volume totals so far. Highlight the largest. When more trades arrive, add them to their rows and compare again. The marker can jump several rows in a single update even though all the earlier trades remain in the count.'],
['Build the area around the winner','For this exercise, begin at the busiest row and repeatedly add the larger immediately adjacent row until at least 70% of volume is included. Use whole rows, so overshoot is possible. Chart platforms can use different expansion and tie rules. Keep the settings visible.'],
['Keep old references honest','An earlier POC is often called naked while later sessions have not traded there. Decide whether overnight touches count and whether a trade must occur at the exact price. A jump over a row can leave it untouched. Recheck contract rolls and chart adjustments before carrying an old level forward.']
],
cases:[
['Watch the lead change','At 09:45 the 100.00 row leads with 60 contracts. The 100.50 row has 10. By 10:30 another 85 trade at 100.50 and none at 100.00. All other rows have at most 75.','At 10:30 the higher row has 10 + 85 = 95 contracts, ahead of 60. The lead changed somewhere between snapshots. You cannot claim that 100.50 was the POC at 09:45.','A later profile cannot explain an earlier decision unless the earlier snapshot supports it.'],
['Combine two profiles','Today’s rows at 100.00, 100.25 and 100.50 contain 60, 75 and 95. Yesterday they had 75, 70 and 20. Other rows have smaller combined totals.','Add corresponding rows to get 135, 145 and 115. The composite POC is 100.25 even though neither profile alone had its largest count there.','Add the underlying counts. Averaging two POC prices is not a composite method.']
],
chart:['The developing profile at 10:30','contracts per price',[['100.75',15],['100.50',95],['100.25',75],['100.00',60],['99.75',5]],'Read prices vertically. The longest row is 100.50. The 250 contracts give a 175-contract target. Start with 95, add 75, then 60 to reach 230 under our whole-row rule.'],
flow:[['09:45','100.00 leads with 60'],['New prints','85 more at 100.50'],['10:30','100.50 leads with 95'],['Save','Keep both snapshots']],
trap:['An untouched POC must attract price back to it.','Untouched describes the history under your chosen session rule. Count references never revisited as well as the memorable returns.'],
memory:'Today develops. Sessions combine. Yesterday stays frozen.',
terms:[['Developing POC','The busiest row measured only through a given moment in the current session.'],['Composite profile','A profile formed by summing aligned rows over a defined set of sessions.'],['Naked POC','A prior point of control still untouched under a stated revisit rule.']],
check:['A prior POC is 100.25. Later trades jump from 100.00 to 100.50 with no trade between. Under an exact-trade rule, what happened?','The prior POC is still untouched','The price jump automatically counts as a touch','The current POC must now be 100.50','Crossing the line on a chart differs from recording a trade at the exact price. Current volume totals would be needed for today’s POC.'],
refs:[['Sierra Chart · Volume by Price, developing profiles and extensions','https://www.sierrachart.com/index.php?ID=141&Name=Volume_by_Price&page=doc%2FStudiesReference.php'],['Sierra Chart · Point of control and value area calculations','https://www.sierrachart.com/index.php?l=doc%2FStudiesReference%2FTimePriceOpportunityCharts.html']]
},
'a-nodes': {
plain:'Look for bulges and narrow spaces on a price profile. First check what the bars count. A long volume bar means many contracts traded there. A long row of letters means many time periods visited. Those are different kinds of activity.',
story:'A station might unload a thousand people from one train in ten minutes. A small rural stop might receive twenty people over five separate hours. Passenger totals resemble volume. Counting the hours with any arrivals resembles a time profile. Neither tells you why people chose that station.',
steps:[
['Read the shape locally','A high-volume node, or HVN, is a local bulge in traded quantity. A low-volume node, or LVN, is a thinner patch between busier regions. Compare nearby rows. A profile can have several bulges while its point of control marks the largest row under the platform’s tie rule.'],
['Make the label testable','Here call a row a peak only if it exceeds both immediate neighbours by at least 20 contracts. Call it a valley if it falls short of both by at least 20. This is an exercise rule. Changing the row width, session start or threshold can change the label.'],
['Switch from contracts to letters','In a time-price opportunity chart, each letter represents a time bracket, such as 30 minutes. With this convention an interior row showing only B is a single print. Twenty separate trades and one huge trade in B both leave one letter. Some platforms apply stricter highlighting rules.'],
['Look at the extremes','At a session high or low, multiple letters at the same edge make a flat end often called a poor high or poor low. A narrowing tail of single-letter rows at an extreme is often called excess. It can suggest rejection. Confirm the sequence and later response before claiming that interpretation.']
],
cases:[
['Find two peaks and a valley','Five consecutive rows from highest to lowest have 40, 120, 30, 100 and 45 contracts. Apply the 20-contract rule.','The 120 row beats 40 and 30. The 100 row beats 30 and 45. The middle 30 falls short of both adjacent peaks by 90 and 70. It is the valley.','A local high-volume node can exist below the largest row.'],
['One letter, huge volume','At 100.50, 900 contracts trade during bracket B alone. At 100.25, 25 contracts trade in each of A, B and C. Both prices are interior rows.','The first shows B and 900 contracts. The second shows ABC and only 75 contracts. The first has twelve times the volume with one third as many occupied brackets.','One letter gives no upper bound on quantity.']
],
chart:['Read this as a miniature volume profile','contracts per price',[['101.00',40],['100.75',120],['100.50',30],['100.25',100],['100.00',45]],'Start at 100.50 and compare the bars directly above and below it. The short middle row separates two bulges. The chart alone cannot show how fast price crossed.'],
flow:[['Top row','C only'],['One tick down','C only'],['Two ticks down','B and C'],['Further down','A, B and C']],
trap:['A thin row will always be crossed quickly next time.','Old volume describes past trading. New orders may build volume there. Compare the next visit with the prior one using the same row size and clock.'],
memory:'Volume counts contracts. Letters count visits by period. Shape suggests a question.',
terms:[['High-volume node','A local concentration of traded quantity relative to nearby price rows.'],['Low-volume node','A relatively thin region between higher-volume areas.'],['Single print','An interior price row visited in only one time bracket under this convention.'],['Excess','A taper at a profile extreme that traders may interpret as rejection.']],
check:['The highest row shows A, C and D. The adjacent lower rows also have several letters. What does the top resemble?','A poor high','An interior single print','Proof of a coming breakout','Several periods reached the same extreme, producing a flat edge. The profile does not determine what happens next.'],
refs:[['Sierra Chart · Volume peaks, valleys and sensitivity settings','https://www.sierrachart.com/index.php?ID=141&Name=Volume_by_Price&page=doc%2FStudiesReference.php'],['TradingView · Time price opportunity, single prints and poor highs','https://in.tradingview.com/support/solutions/43000713306-time-price-opportunity-tpo-indicator/'],['TradingView · Volume profile nodes and calculations','https://www.tradingview.com/support/solutions/43000502040-volume-profile-indicators-basic-concepts/']]
}
});
})();
