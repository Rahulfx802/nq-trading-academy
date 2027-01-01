// Teaching paths. Every number is a worked illustration, never a live quote.
Object.assign(window.REPLAYS,{
'm0':[
 'Who gains on the very same tick?', 'Gross result ($)',
 'One person buys two MNQ contracts at 20,000. Another sells two at that price. Each point is $2 per contract. What does each side see as the quote moves?',
 ['20,000','20,001','19,999.50','20,003'],
 ['Buy first',[0,4,-2,12],['At entry the price difference is zero.','One point higher pays 1 × $2 × 2 = $4.','Half a point below entry now means a $2 loss. The change since the previous screen was −$6.','Selling both here books $12 before costs. Count three points from entry.']],
 ['Sell first',[0,-4,2,-12],['Selling first creates a short position. A buy closes it.','A one-point rise makes buying back two contracts $4 more expensive.','A half-point fall from entry puts the short $2 ahead.','Buying both back three points higher costs $12 before fees. The same quote produced opposite outcomes.']],
 ['The round trip','One trade opens an exposure. The opposite trade for the same quantity, contract and expiry closes it. After closing, further moves leave that result alone. If both participants pay a $1 fee per completed round trip in total, the two results become +$11 and −$13. Their combined loss is the $2 cost.']
],
'm1':[
 'Walk one payment back through time','Value at that date ($)',
 'A business promises a single $133.10 payment in three years. Follow the calendar backward. How much could earn that amount at each required annual return? Ignore default and taxes.',
 ['Year 3','Year 2','Year 1','Today'],
 ['10% return',[133.1,121,110,100],['Start with the promised payment on its due date.','Divide by 1.10. A year earlier $121 could grow into $133.10.','Repeat once to reach $110. Each step removes a year of growth.','Divide once more. At 10%, $100 today can grow into the promised $133.10.']],
 ['0% return',[133.1,133.1,133.1,133.1],['Keep the date and promised amount identical.','Divide by 1.00. No growth is required.','Waiting another year still makes no difference under this assumption.','Today’s equivalent is the full $133.10. The $33.10 difference between paths comes entirely from the discount rate.']],
 ['Matching the rate to the promise','A real cash flow measures purchasing power. A nominal cash flow uses the dollars expected on the payment date. If the figures already include price inflation, use a nominal discount rate. Discounting inflation-adjusted amounts at that same nominal rate would penalize inflation twice. Keep currency and payment dates consistent too.']
],
'f-products':[
 'The fund rises. Why is the buyer behind?', 'Gross gain per share ($)',
 'An ETF holds a basket worth $100 per share. Compare buying at that value with paying $102. Both positions are marked at the same later market prices. Ignore distributions and fees.',
 ['Entry','Next quote','Later','Sale'],
 ['Pay fair value',[0,0,1,2],['Pay $100 for the $100 basket.','The market quote is $100. You break even so far.','At $101 your share has gained $1.','At $102 you sell for a $2 gain. The underlying basket has also risen $2.']],
 ['Pay a premium',[0,-2,-1,0],['Buy at $102 while the basket is worth $100. You paid a 2% premium.','The premium disappears and the quote falls to $100 even though the underlying basket held steady.','At $101 the basket has gained $1 since entry. Your purchase is still down $1.','Selling at $102 leaves you flat. The rise in the basket just covered your initial premium.']],
 ['Why an ETF price can reconnect','Large authorized participants can exchange a specified basket or cash with the fund for blocks of ETF shares, or redeem blocks in reverse. When the premium exceeds costs, creating shares and selling them may help narrow the gap. Trading disruptions, stale holdings prices and expensive hedges can keep that gap open.'],
 ['Investor.gov · ETF creation, redemption and market price','https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-2']
],
'f-family':[
 'What does an equal percentage move cost?', 'Gross gain ($)',
 'Start one long MNQ at 20,000 and one long MES at 5,000. Apply the same cumulative percentage change to each contract. Which has more dollars exposed?',
 ['Start','+0.1%','−0.2%','+0.5%'],
 ['One MNQ',[0,40,-80,200],['At $2 per point the starting exposure is $40,000.','A 0.1% rise equals 20 points. Multiply by $2.','A 0.2% decline from entry equals 40 points down, costing $80.','A 100-point rise pays $200. One half percent of $40,000 gives the same answer.']],
 ['One MES',[0,25,-50,125],['At $5 per point the starting exposure is $25,000.','A 0.1% rise equals just five points here.','Ten points below entry means −$50. The percentage move matches MNQ.','At +25 points the gain is $125. A larger dollar multiplier coexists with smaller total exposure.']],
 ['Whole contracts leave a gap','If the goal is $40,000 exposure, one MES at these prices is $15,000 short of the goal. Two exceed it by $10,000. These futures come in whole units. Even perfectly matching the dollar amounts would leave differences in index composition, weights and the way the two baskets respond to news.']
],
'f-margin':[
 'A margin call with no new loss', 'Cushion over maintenance ($)',
 'A hypothetical position begins with $3,000 equity. After a $300 loss, price stays flat. What happens if maintenance margin changes while the position remains open?',
 ['Open','Loss','New schedule','After funding'],
 ['Stable requirement',[500,200,200,200],['The $2,500 maintenance requirement leaves $500 of room.','Equity falls to $2,700. Subtract $2,500 again.','Maintenance stays at $2,500, leaving the same $200.','No extra cash is added in this path. The $300 trading loss remains.']],
 ['Higher requirement',[500,200,-100,400],['Start with the same equity and required amount.','The identical $300 loss leaves a $200 cushion.','Maintenance rises to $2,800. Equity of $2,700 is now $100 below it.','Assume a call to a new $3,200 initial level is met with $500 cash. The cushion over $2,800 becomes $400.']],
 ['A deposit changes the balance','Account equity after a deposit can look like a profitable trading day. Here $3,200 ending equity minus $3,000 starting equity minus the $500 deposit gives −$300 trading performance. Track outside money separately. The example assumes a chance to meet the call. A broker can instead liquidate under its own rules.'],
 ['CME Group · Performance bond and margin FAQ','https://www.cmegroup.com/solutions/risk-management/performance-bonds-margins/faq-performance-bonds-margins.html']
],
'f-basis':[
 'Where does the premium go?', 'Fair basis (points)',
 'Hold the index at 20,000 and financing at 4% per year. Use simple interest on a 360-day basis and subtract dividend points proportional to time. Compare two hypothetical dividend rates.',
 ['90 days','60 days','30 days','Settlement'],
 ['1% dividends',[150,100,50,0],['Financing costs 200 points over 90 days. Subtract 50 dividend points to get +150.','With 60 days left, 20,000 × 3% × 60 ÷ 360 gives 100.','Half the remaining time halves this simple carry estimate to 50.','At settlement no financing time remains. Use the same official index reference on both sides.']],
 ['5% dividends',[-50,-33.33,-16.67,0],['Over 90 days, subtract 250 dividend points from 200 financing points.','The annual gap is −1%. For 60 days the fair discount is about 33.33 points.','For 30 days the gap shrinks to about −16.67.','The discount also ends at zero. Its starting sign came from dividends exceeding financing.']],
 ['The calendar can add steps','Real dividends arrive on particular dates. A contract expiring just after a large ex-dividend date can reflect a payment that an earlier contract excludes. For example, adding eight expected dividend points while holding everything else fixed reduces simple fair value by eight points. A smooth daily illustration hides these calendar effects.']
],
'f-sessions':[
 'Is that a fresh high?', 'Points above or below reference high',
 'NQ reached 20,050 overnight. Its first five minutes after the stock open reached 20,020. Freeze those two highs and compare the same later prices. All times are New York time.',
 ['09:35','09:40','09:45','09:50'],
 ['First five minutes',[-5,10,25,35],['At 20,015 subtract the opening high of 20,020. Five points remain.','At 20,030 the first five-minute high has been exceeded by ten.','At 20,045 the move is 25 points above that opening reference.','At 20,055 price stands 35 points above the opening high. The second snapshot was the first of these four observations above it.']],
 ['Overnight high',[-35,-20,-5,5],['At 20,015 the overnight reference is still 35 points away.','At 20,030 it is still 20 points overhead, even as the opening range breaks.','At 20,045 it is only five points away.','At 20,055 price finally clears both references. Among these observations only the last clears the overnight high.']],
 ['A reference must exist before you use it','Define the opening range using trades from 09:30 inclusive until just before 09:35. A trade stamped exactly 09:35 begins the next window under that rule. Chart platforms can stamp bars at either end. Verify the raw timestamps and the chart settings before counting a break at the boundary.']
],
'f-roll':[
 'Mind the time between the two fills','Gross result ($)',
 'You own one June MNQ from 20,000. You sell June at 20,010. September trades at 20,040 then 20,050 and ends at 20,045. Compare two roll timings, ignoring fees.',
 ['June entry','June exit','Sep 20,050','Sep 20,045'],
 ['Replace immediately',[0,20,40,30],['The June position starts flat.','June earns 10 × $2. Buy September at 20,040 at the same moment.','September adds another ten points. Both legs together are up $40.','September ends five points above its entry. The combined result is $20 + $10.']],
 ['Replace later',[0,20,20,10],['Use the same June contract and entry.','Close June for $20 and remain flat.','September rose ten points before you bought it at 20,050. That rise earned nothing while you were flat.','The later purchase loses five points. The combined result is $20 − $10.']],
 ['Leg risk','Placing the two orders separately leaves an interval with a different exposure. Closing first leaves no position during that gap. Buying the new month first temporarily doubles the number of long contracts. An exchange-listed calendar spread can link the two legs in one transaction, though a chosen spread price may never fill.'],
 ['CME Group · Equity index calendar spreads','https://www.cmegroup.com/articles/faqs/faq-globex-implied-equity-index-calendar-spreads.html']
],
'f-limits':[
 'Who can actually get out at the boundary?', 'Contracts still held',
 'Two long contracts need selling at a hypothetical lower price limit. Assume no trades below it are permitted during the example, ordinary matching is active and your sell order waits at the limit.',
 ['Submit','First buyer','Next update','Last update'],
 ['Buyers arrive',[2,1,1,0],['Both contracts still need a buyer. An accepted order is only a request.','One contract buys directly from your order. One remains open.','A different sell order appears. More supply cannot fill your remaining sale.','Another buyer reaches you for one contract. Only now is the position closed.']],
 ['Queue stalls',[2,2,2,2],['Submit the identical order.','A buyer takes one contract ahead of you in the queue. Neither of yours fills.','Another seller cancels, but no new buyer takes your offer. No trade reaches you.','No more buyers trade at the permitted price. Both contracts still carry risk.']],
 ['A frozen quote and a frozen market','A last-traded price can stay unchanged while many contracts change hands at the permitted boundary. It can also stay unchanged because there is no match or because trading is paused. Check the exchange status, recent trade count and actual order acknowledgments before deciding which situation applies.'],
 ['CME Group · Price limits and circuit breakers','https://www.cmegroup.com/trading/price-limits.html']
],
'f-liquidity':[
 'The price traded. Did your order fill?', 'Contracts filled from your order',
 'Your resting buy for three contracts joins a first-in, first-out queue with four ahead. Sellers hit this exact price in three waves of two. What changes if three contracts ahead cancel before the first wave?',
 ['Join','2 sold','4 sold','6 sold'],
 ['Queue stays',[0,0,0,2],['Four contracts have priority over yours.','Two sell into the older orders. Two are still ahead.','The next two remove the remaining queue ahead. None of yours has traded.','The final two reach you. You filled two of three despite six sales at your price.']],
 ['Three cancel',[0,1,3,3],['Four are ahead initially. Three of them cancel before sellers arrive.','One sale clears the lone contract ahead. The second reaches you.','Two more sales complete your three.','The next sales go to others. A completed order cannot take a fourth fill.']],
 ['Where cancellations happen matters','A cancellation from behind your order shrinks displayed size without moving you forward. A cancellation in front improves your place without generating a trade. A price-level total alone can hide the difference. Confirm the product’s allocation rule before using this exercise to model historical fills.'],
 ['CME Group · Order-level market data and queue position','https://www.cmegroup.com/articles/faqs/market-by-order-mbo.html']
],
'm27':[
 'When should the observation stop?', 'Price relative to the opening high (points)',
 'Freeze the opening high at 20,000. This paper exercise requires two consecutive five-minute closes strictly above it by 09:45. A later close cannot qualify today’s attempt. Which path meets the plan?',
 ['09:35','09:40','09:45','09:50'],
 ['Before cutoff',[-2,1,3,-4],['At 19,998 the count is zero.','20,001 starts a run of one.','20,003 gives the second close just in time. Record a qualified example now.','The fall to 19,996 is later information. It does not erase the earlier qualification.']],
 ['After cutoff',[-2,0,3,9],['Again the first close misses.','20,000 is exactly equal. The strict rule keeps the count at zero.','20,003 supplies only one close by the deadline. Record no qualification.','20,009 looks persuasive afterward. Extending the test now would create a different experiment.']],
 ['Keep the no-decision rows','Suppose a routine qualified on two mornings out of ten. A journal containing only those two cannot tell you that the rule was available just 20% of the time. Record all eligible days, the first point of failure and any data outage separately. This reveals whether the routine is rare or simply hard to follow.']
],
'm28':[
 'Can the same stop still fit?', 'Whole MNQ contracts within the limit',
 'One simulated MNQ loss is $50 including costs. Your starting allowance is $200, already net of a reserve. Subtract outstanding risk and realized losses only once. How many additional contracts fit?',
 ['Start','Open risk','Fill','Second loss'],
 ['Planned exit',[4,2,2,1],['$200 divided by $50 gives four whole units.','Two open units reserve $100. Only $100 remains for additional risk.','Both close for a combined $100 loss. Release the $100 reservation as you record the loss.','Another $50 realized loss leaves $50. One new unit fits under these simplified rules.']],
 ['Exit slips',[4,2,1,0],['The same starting allowance gives four units.','Two open units reserve the same $100.','They close for a $135 loss. The $65 left supports only one whole unit.','Another $50 loss leaves $15. Rounding this up to a contract would exceed the limit.']],
 ['Keep a single risk ledger','An outstanding stop is a planned loss. Once the position closes, replace that reservation with the actual result. Keeping both understates room and ignoring both overstates it. If the dashboard already subtracts open losses from equity, estimate only the extra move from the current mark to the stop, plus remaining costs.']
],
'p-expectancy':[
 'Same predictions, different costs','Running average (R per attempt)',
 'One R is $100 of planned risk. Four gross results arrive in order as +1R, −1R, +1R and 0R. Compare two round-trip costs. Can a flat trade move the average below zero?',
 ['Trade 1','Trade 2','Trade 3','Trade 4'],
 ['$5 each',[0.95,-0.05,0.2833,0.2],['Subtract $5 from the $100 win. Net profit is 0.95R.','The second result is −1.05R. Total −0.10R divided by two gives −0.05R.','Add another 0.95R. Divide the 0.85R total by three.','The gross scratch costs 0.05R. The final 0.80R divided by four gives 0.20R per attempt.']],
 ['$30 each',[0.7,-0.3,0.0333,-0.05],['Higher friction leaves 0.70R on the first win.','The loss costs 1.30R. Divide the −0.60R total by two.','Another 0.70R lifts the average just above zero.','The flat trade loses 0.30R after costs. Four attempts now average −0.05R.']],
 ['The break-even cost','Take the total gross result of 1R and divide by all four trades. The sample can absorb 0.25R or $25 per trade on average before net profit vanishes. If slippage is concentrated on losing days, estimate costs for each trade individually. Four observations illustrate the arithmetic and offer little evidence about future averages.']
],
'p-pf':[
 'How long does recovery take?', 'Equity ($)',
 'Start with $1,000 and take the same three net results of −$100, +$50 and +$100 in different orders. Profit factor is 150 ÷ 100 = 1.5 either way. When is the initial peak recovered?',
 ['Start','Trade 1','Trade 2','Trade 3'],
 ['Slow recovery',[1000,900,950,1050],['The opening peak is $1,000.','A $100 loss produces a 10% drawdown.','A $50 gain leaves equity $50 below the peak.','The last $100 gain clears the old peak. Two successive trade-end observations were underwater.']],
 ['Quick recovery',[1000,900,1000,1050],['The opening peak stays the same.','The identical loss creates the same depth of drawdown.','The larger win comes first. Equity immediately regains the peak.','The last $50 gain brings equity to the same finish. Only one trade-end observation was underwater.']],
 ['Time under water','Drawdown depth asks how far the account fell. Duration asks how long it took to regain the old peak. Decide whether touching the peak counts as recovery and whether to count observations, trades or calendar days. If a series ends below its peak, report that recovery is still open instead of silently dropping it.']
],
'p-ratios':[
 'Does a small gain count as a miss?', 'Accumulated squared shortfall (% points squared)',
 'Daily returns are +2%, +0.5%, −1% and +1%. For each target, add the squared distance of each below-target day. What is the downside deviation after four days?',
 ['+2%','+0.5%','−1%','+1%'],
 ['Target 0%',[0,0,1,1],['A positive day contributes zero shortfall.','A smaller gain also clears zero.','One point below target contributes 1 squared.','The last gain adds zero. Divide 1 by all four days and take the square root for 0.5 percentage point.']],
 ['Target 1%',[0,0.25,4.25,4.25],['The first return beats the target.','A positive day misses by half a point. Its square adds 0.25.','The loss misses by two points. Add four to reach 4.25.','Meeting the target adds nothing. The square root of 4.25 ÷ 4 is about 1.031 percentage points.']],
 ['A target changes both halves','Mean daily return is 0.625%. With a zero target the daily Sortino ratio is 0.625 ÷ 0.5 = 1.25. At a 1% daily target the numerator becomes −0.375 and the ratio falls to about −0.36. Check which target and denominator convention the report uses before comparing two funds.']
],
'p-ruin':[
 'Can a positive ending hide a failure?', 'Room above the stopping floor ($)',
 'Start with $150 of room and replay three outcomes in different orders. The exercise ends the first time room reaches zero. Could the order change which gains you actually receive?',
 ['Start','Attempt 1','Attempt 2','Attempt 3'],
 ['Losses together',[150,50,0,0],['The fixed floor sits $150 below starting equity.','A $100 loss leaves $50.','Another $50 loss touches the floor. The exercise stops.','The possible $200 gain is unavailable. Zero remains zero because there is no further participation.']],
 ['Gain between losses',[150,50,250,200],['Begin with the same cushion.','Take the same first loss.','The $200 gain arrives while the account is still eligible. Room grows to $250.','The final $50 loss leaves $200. A positive ending was possible only on a surviving path.']],
 ['First passage','A breach statistic should inspect the lowest room reached along the entire path. Looking only at the last date misses accounts that would have stopped earlier. Intraday marks can reveal breaches hidden by closing balances. These two paths demonstrate a mechanism. They give no estimate of how likely either ordering is.']
],
'p-excursion':[
 'Which price came first inside the candle?', 'Change from entry (points)',
 'A hypothetical long starts at 100. A stop sits at 98 and a target at 103. Both paths close at 101 with the same high and low. The line follows the market even after the first exit. Assume fills at the first touch.',
 ['Entry','First turn','Second turn','Close'],
 ['Low first',[0,-2,3,1],['Measure every price from the 100 entry.','Price touches 98. The assumed stop closes the position for −2 points.','The market reaches 103 after the exit. This gain was never available while holding.','The close is one point higher than entry. The completed trade still lost two points.']],
 ['High first',[0,3,-2,1],['Start at the identical entry.','Price reaches 103 first. The target closes the trade for +3 points.','The later 98 print occurs after the trade ended. It does not count as adverse excursion.','The same candle now contains a winner. A bar summary alone cannot tell you which path happened.']],
 ['A rule for ambiguous bars','If both exit prices fall inside a single historical candle, look for time-ordered trades or smaller bars. When the order remains unclear, flag those cases. Report results under both possible sequences and count how many trades depend on that choice. A price touching a resting limit also leaves queue priority unresolved.']
],
'p-montecarlo':[
 'Can the worst trade appear twice?', 'Cumulative simulation result (R)',
 'A sample contains three outcomes of −2R, +1R and +2R. R is one unit of planned risk. Compare a shuffle with one possible bootstrap draw. Size stays constant throughout.',
 ['Start','Draw 1','Draw 2','Draw 3'],
 ['Shuffle',[0,-2,-1,1],['Put one slip for each outcome on the table.','Draw −2R and leave that slip out.','Draw +1R. Only the +2R slip remains.','Add +2R. Any complete shuffle of this fixed set finishes at +1R, though the drawdown can change.']],
 ['With replacement',[0,-2,-4,-3],['Begin with the same three slips.','Draw −2R and put the slip back.','Draw −2R again. Reuse is possible, so the running loss reaches four units.','Draw +1R. The +2R trade never appeared. The new mix finishes at −3R.']],
 ['What repetition cannot teach','In an ordinary bootstrap of these individual trades, a single loss worse than −2R can never be drawn. Running a million paths still leaves that gap. Add a separately identified stress scenario for larger losses, then compare its effect on survival. Keep the invented stress assumption visible alongside the historical sample.']
],
'p-testing':[
 'What happened to the companies that vanished?', 'Portfolio value ($)',
 'A toy test begins with $100. Stock A moves from $50 to $55, $60 and $65. Stock B goes from $50 to $40, $20 and zero, then disappears. Ignore costs and dividends. Which list was available at the start?',
 ['Start','Month 1','Month 2','Month 3'],
 ['Original list',[100,95,80,65],['Buy one share of each original company for $50 apiece.','The portfolio now holds $55 plus $40.','Stock A rises again, but $60 plus $20 leaves $80.','Only $65 remains after stock B is wiped out. The portfolio lost 35%.']],
 ['Survivors only',[100,110,120,130],['Use the ending list to buy two shares of A at the start. This choice uses future knowledge.','At $55 each the selected shares are worth $110.','At $60 each the total reaches $120.','The apparent 30% gain depends on knowing the survivor beforehand. The comparison is biased.']],
 ['Survivorship bias','Reconstruct the eligible list as it existed on each decision date. Preserve delisted securities and their actual final payouts. A merger can pay cash or deliver shares, so treating every disappearing company as worthless creates another distortion. For index studies, archive additions, removals and the dates when changes became effective.'],
 ['CFA Institute · Backtesting and simulation','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/backtesting-and-simulation']
],
'p-sample':[
 'Are 100 entries really 100 separate tests?', 'Estimated standard error (percentage points)',
 'The observed win rate stays at 50%. Compare independent trades with batches of five identical outcomes driven by one event. Assume different batches are independent. How much uncertainty remains?',
 ['20 trades','40 trades','80 trades','100 trades'],
 ['Independent',[11.18,7.91,5.59,5],['Use 100 × √(0.5 × 0.5 ÷ 20). This is about 11.18 percentage points.','Doubling the count reduces the error to about 7.91 points.','At 80 the sample is four times as large as at the start. The error halves.','With 100 independent observations the estimate falls to five percentage points.']],
 ['Five per event',[25,17.68,12.5,11.18],['Twenty trades now represent only four independent events. Use four in the denominator.','Forty entries are eight events. The estimated error remains nearly 18 points.','Eighty entries give 16 events and 12.5 points of estimated error.','One hundred entries contain only 20 independent outcomes. Compare the first point on the other path.']],
 ['Effective sample size','Perfectly matching groups are a special teaching case. In real data several trades from one announcement can share some risk without being identical. Preserve event labels and examine results by day or announcement. Resampling whole groups can respect that shared exposure. With few groups, even the uncertainty estimate itself is unstable.']
],
'p-overfit':[
 'What did the winning setting learn?', 'Cumulative net result (R)',
 'Two versions start a four-week evaluation. R means one fixed unit of risk. Version A was selected after trying 80 settings. Version B was specified beforehand. Freeze both before seeing these weeks.',
 ['Week 1','Week 2','Week 3','Week 4'],
 ['Selected winner',[3,1,0,-2],['A first gain of 3R looks encouraging. Keep the evaluation window intact.','A 2R loss leaves just one unit.','A further 1R loss erases the initial gain.','The final 2R loss leaves −2R. Its development ranking did not carry over to this sample.']],
 ['Fixed comparison',[0,1,1,2],['The comparison starts flat under exactly the same cost model.','A 1R gain brings both paths level.','A flat week keeps the comparison at +1R.','Another gain leaves +2R. The four-unit difference in these weeks still needs independent evidence.']],
 ['Spending the holdout','Suppose you inspect this graph and change version A to skip week four. These weeks have now influenced the design. Label them development data and set aside genuinely new observations for the altered rule. Likewise, declaring B the new champion after viewing both paths makes the next fresh test especially important.']
],
'p-execution':[
 'What did the unfilled half cost?', 'Total shortfall ($)',
 'The decision is to buy four MNQ at a benchmark of 20,000. Two fill at 20,001. The rest remain unfilled. Value the missed units at each new quote. Ignore fees and use $2 per point.',
 ['Decision','Partial fill','Next quote','Deadline'],
 ['Price runs away',[0,8,16,24],['At the decision benchmark no price difference has accrued.','The two fills cost $4 extra. At 20,001 the missed pair also costs $4 relative to the paper order.','At 20,003 the missed pair costs 3 × 2 × $2 = $12. Add the fixed $4.','At 20,005 the missed pair costs $20. Total shortfall is $24, even though only $4 came from executed prices.']],
 ['Price falls',[0,8,0,-8],['Start with the same decision.','The same half fill and immediate mark produce $8 of shortfall.','At 19,999 the unfilled pair avoided a $4 loss. That offsets the $4 paid on fills.','At 19,997 the unfilled pair avoided $12. Net shortfall is −$8, meaning the actual outcome beat the paper order.']],
 ['The deadline is part of the measurement','Choose the time for marking the missed quantity when you define the benchmark. Waiting to pick a favorable price afterward can make an execution look better or worse. Track fill rate separately. A lucky negative shortfall can accompany an order that achieved only half the exposure requested.'],
 ['CFA Institute · Trading costs and electronic markets','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/trading-costs-and-electronic-markets']
],
'p-scaling':[
 'Does taking half off always help?', 'Total marked profit or loss ($)',
 'Buy two MNQ at 20,000. Sell one at 20,010. From there compare a rally with a reversal. Combine booked dollars and the changing value of the remaining contract. Ignore costs.',
 ['Entry','Sell one','Next quote','Final exit'],
 ['Continued rise',[0,40,50,60],['Both units open at the same price.','The first sale books $20. The remaining unit is also up $20.','At 20,015 the open unit has gained $30. Add the booked $20.','At 20,020 the last unit earns $40. Total $60. Holding both throughout would have made $80.']],
 ['Reversal',[0,40,20,0],['Begin with the same two contracts.','One closed unit and one open unit still add to $40.','Price returns to entry. Only the booked $20 remains.','At 19,990 the last contract loses $20, leaving zero overall. Holding both throughout would have lost $40.']],
 ['Measure the trade-off against the same path','At the moment of scaling out, transferring profit from open to booked leaves total equity unchanged before costs. The important change comes next. Dollar sensitivity falls from $4 to $2 per point. A partial exit therefore changes both the remaining upside and the remaining downside. Track extra execution costs separately.']
],
'p-biases':[
 'Does the entry price control the decision?', 'Distance below entry (points)',
 'A paper long starts at 20,000. The written rule ends the exercise on the first observation at least four points below entry. The market prints 19,998, 19,996 and 19,991. Track the loss, freezing it at exit. Assume exact fills.',
 ['Entry','19,998','19,996','19,991'],
 ['Written rule',[0,2,4,4],['State the four-point condition before the replay begins.','Two points down leaves the original condition unmet.','The loss reaches four. The simulated position closes as specified.','The market falls again. The booked loss stays at four because the position already closed.']],
 ['Wait for entry',[0,2,4,9],['Use the same initial plan.','At two points down, the phrase “I just want my money back” begins to dominate.','The four-point condition arrives. The participant discards it solely to wait for a return to 20,000.','The open loss is now nine points. The process error was visible at the previous step, regardless of this ending.']],
 ['Anchoring and a clean comparison','An entry price is essential for accounting. It can also become an arbitrary anchor for a forecast. Cover your entry line on a saved chart and write what the current evidence says. Then uncover the line and compare. If your interpretation changes, identify what information the line added about the market.'],
 ['CFA Institute · Behavioral biases in investment decisions','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/the-behavioral-biases-of-individuals']
],
'p-review':[
 'Where did the monthly gain disappear?', 'Average dollars per completed trade',
 'Compare two monthly reports for the same setup and the same mix of session types. Each starts with a $40 theoretical average. Subtract distinct costs in stages. Which component changed the most?',
 ['Paper','Delay','Fill cost','Fees'],
 ['Earlier month',[40,36,30,26],['The paper model uses decision prices for entry and exit.','Waiting for orders to reach the market costs $4 on average.','Execution prices cost another $6 relative to arrival prices.','Round-trip fees cost $4. The average remaining gain is $26.']],
 ['Later month',[40,25,15,11],['The theoretical average is unchanged.','Delay now costs $15. The gap between months has already reached $11.','A further $10 is lost between arrival and fills.','The same $4 fees leave $11. Delay accounts for $11 of the $15 deterioration.']],
 ['Use a reconciliation check','Start with theoretical profit and subtract each cost exactly once. Compare the reconstructed net result with the broker record on the same trades. A mismatch can reveal missing partial exits, different timestamps or a fee counted twice. Review missed and rejected trades separately since a report of completed trades excludes them.'],
 ['CFA Institute · Measuring total trading costs','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/trading-costs-and-electronic-markets']
],
'm29':[
 'One surprise, two explanations','NQ change from 08:29 (points)',
 'At 08:30 New York time, a fictional inflation release shows 0.4% monthly growth against 0.2% expected. NQ began at 20,000. Follow yields and stock participation before explaining the move.',
 ['08:29','08:35','09:35','10:00'],
 ['Pressure persists',[0,-60,-90,-120],['Freeze the forecast and the two-year Treasury yield of 4.00%.','The upside surprise is 0.2 percentage point. The yield rises to 4.08% and NQ drops to 19,940.','After the stock open, 75 of 100 tracked names are down against their previous closes. NQ is at 19,910.','At 19,880 with the yield still at 4.08%, continued rate pressure fits the observations. Other news could also matter.']],
 ['Initial move fades',[0,-60,-15,30],['Start with the same forecast and 4.00% yield.','The identical surprise, yield increase and 60-point decline give no clue yet about which ending follows.','The yield eases to 4.02%. NQ trades at 19,985 and only 35 of 100 names are down against their previous closes. The initial story is weakening.','NQ reaches 20,030 as the yield returns to 4.00%. The release stayed the same while the response changed.']],
 ['Keep an evidence clock','Write the timestamp and comparison price beside each claim. The futures change here starts at 08:29 while stock breadth uses previous closes. Those windows differ. A stronger test compares stocks and futures from a common cash-session timestamp, then checks whether the initial explanation survives the aligned comparison.']
],
'a-developing':[
 'Can the busiest row change back?', 'Developing point of control (price)',
 'Today only two grouped price rows trade, 100 and 101. Add each new batch to that row’s earlier volume. The row with the highest cumulative count is the point of control. Which row leads at each snapshot?',
 ['09:35','09:40','09:45','09:50'],
 ['Lead returns',[100,101,101,100],['At 100, volume is 40 contracts. At 101 it is 20. The lower row leads.','Thirty more trade at 101. Its total rises to 50 and overtakes 40.','Five trade at 100, lifting its total to 45. The upper row still leads by five.','Ten more trade at 100. Its 55 beats 50. The final line hides the earlier change of leader.']],
 ['Lead holds',[100,101,101,101],['Use the same starting volumes of 40 and 20.','The same extra 30 at 101 produces an upper lead of ten.','The lower total rises to 45. The two histories still match.','Now ten more trade at 101 instead. Its total of 60 beats 45. Both paths traded 105 contracts in total.']],
 ['A thin lead can be fragile','Record the gap between the busiest row and the runner-up alongside the winning price. With totals of 50 and 45, just six more contracts on the quieter row would reverse the ranking. A change of leader can therefore reflect a close contest. If totals tie, document the platform’s tie-breaking rule.']
],
'a-nodes':[
 'Can a valley fill during the session?', 'Volume at 100 as % of neighbor average',
 'The price rows immediately above and below 100 each start with 100 contracts. The middle starts with 20. For this exercise only, call the middle thin when it has less than half the neighbors’ average volume.',
 ['Start','Batch 1','Batch 2','Batch 3'],
 ['Middle fills',[20,40,60,110],['Twenty divided by the neighboring average of 100 gives 20%.','Add 20 at the middle. Its 40% share still meets the thin-row rule.','Add another 20 at the middle. At 60% it is still smaller than its neighbors but no longer thin by this rule.','Add 50 at the middle. It now has 110 against 100 on either side, turning a trough into a local peak.']],
 ['Everything grows',[20,20,20,20],['Start with the same 20 against 100.','The middle doubles to 40 while both neighbors double to 200. The ratio stays at 20%.','The middle reaches 60 and the neighbors reach 300 each. The valley persists.','Even with 110 contracts in the middle, each neighbor now has 550. The same middle volume describes a completely different shape.']],
 ['Absolute volume and relative shape','A busy session can have more contracts in its quietest region than another session has at its peak. Always specify the neighboring rows, price grouping and comparison window. This ratio uses neighboring volume as its denominator, so it can exceed 100%. With zero volume in both neighboring rows it is undefined.']
],

});
