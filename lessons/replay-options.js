// Four snapshots per path. Every number illustrates a hypothetical scenario.
Object.assign(window.REPLAYS, {
's-breadth':[
 'Does a rising index have company?', 'Cumulative net advances', 'Each day 100 stocks rise or fall. The weighted index rises on all three days. What do you learn by counting each stock once?',
 ['Start','Day 1','Day 2','Day 3'],
 ['More stocks join',[0,10,40,90],['Start the running score at zero. This is a reference point.','55 up and 45 down add 10. A narrow majority participated.','65 up minus 35 down adds 30 to the previous 10.','75 up minus 25 down adds 50. The index has attracted much broader participation.']],
 ['Leaders stand alone',[0,10,0,-40],['Use the same starting point and group of stocks.','55 up and 45 down again add 10. The paths still agree.','45 up minus 55 down subtracts 10. A few large stocks kept the index rising.','30 up and 70 down subtract 40. The rising weighted index now hides widespread losses.']],
 ['What a flat line can hide','A zero change could mean 50 stocks up and 50 down, or just one up and one down with 98 unchanged. Keep a separate count of unchanged and missing stocks. An unchanged trade is an observation. A missing price means you cannot tell whether that stock participated.']
],
's-tick':[
 'One burst or persistent buying?', 'Upticks minus downticks', 'A feed classifies 100 stocks by their latest price change. In both paths 70 are above yesterday’s close throughout. Can the latest trades still turn negative?',
 ['Open','10 sec','20 sec','30 sec'],
 ['Repeated upticks',[0,40,60,20],['50 latest trades ticked up, 50 down. The snapshot balances.','70 up minus 30 down gives +40. This is a fresh count.','80 up and 20 down give +60. Do not add the previous +40.','60 up and 40 down give +20. The latest buying burst has softened.']],
 ['Quick reversal',[0,40,-40,-60],['Begin at the same 50 versus 50 split.','70 upticks give +40 after subtracting 30 downticks.','Now only 30 tick up. The other 70 tick down, producing −40.','20 tick up and 80 down. Many stocks can fall a little and still be above yesterday’s close.']],
 ['How share volume changes the story','Suppose 70 rising stocks traded 700,000 shares and 30 declining stocks traded 600,000. The average rising stock traded 10,000 shares and the average decliner traded 20,000. Dividing the second average by the first gives an Arms Index, or TRIN, of 2. Heavy volume can concentrate in the smaller group.']
],
's-rotation':[
 'Can the winner still lose money?', 'Relative strength, starting at 100', 'Both a sector and its benchmark start at 100. The sector falls to 99, 98 and 96. Divide sector by benchmark and multiply by 100. How does changing only the benchmark change leadership?',
 ['Start','Week 1','Week 2','Week 3'],
 ['Market falls faster',[100,101.02,102.08,106.67],['100 divided by 100 puts both on equal footing.','The benchmark falls to 98. The sector at 99 loses less.','98 divided by 96 times 100 gives 102.08. Relative strength grows.','96 divided by 90 gives a ratio near 1.067. The sector leads despite a 4% absolute loss.']],
 ['Market recovers',[100,101.02,98,94.12],['Both start at 100, just as before.','The sector is still ahead at 99 compared with 98.','The benchmark returns to 100. The sector at 98 falls behind.','The benchmark reaches 102. The same 4% sector loss now looks weak relative to the market.']],
 ['Compare an investment with an investment','A stock can pay a dividend and fall in price by roughly the dividend amount on the ex-dividend date. A price chart omits that cash. A total-return series includes reinvested distributions. Use the same return convention, currency and closing time on both sides before describing a change of leadership.']
],
's-accum':[
 'When an indicator disagrees with price', 'Accumulation/distribution line, share units', 'Each bar spans $90 to $110 and trades 100 shares. Score its close as (close − 100) ÷ 10, multiply by 100 and add to the running line. Can this identify a buyer?',
 ['Start','Bar 1','Bar 2','Bar 3'],
 ['Upper-half closes',[0,50,150,175],['Set the starting score to zero. The range midpoint is $100.','A $105 close scores 0.5. Add 50 weighted shares.','A $110 close is at the top. Add the full 100.','A $102.50 close adds 25. The line rises even as the close drops from $110.']],
 ['Lower-half closes',[0,50,-50,-75],['Keep the same high, low and volume. Only the closes change.','The first close at $105 again adds 50.','The close at $90 scores −1. Subtract 100.','The close rebounds to $97.50 but still scores −0.25. The line falls by another 25.']],
 ['Two different lines called A/D','Advance–decline counts rising and falling securities. Accumulation/distribution weights one security’s volume by where it closed within each bar. The second line can miss a gap between bars entirely. Before interpreting either chart, inspect the formula and ask whether it counts stocks or weights shares. Neither reveals the owner of a trade.']
],

's-depth':[
 'Does your order get filled?', 'Contracts still ahead of you', 'Your five-contract bid joins a strict first-in, first-out queue. Fifty contracts wait ahead and 40 behind. Watch what happens when the same size cancels from different places.',
 ['Join','20 fill','25 cancel','12 fill'],
 ['Cancellations ahead',[50,30,5,0],['Fifty must leave before your first contract can trade.','Sellers hit 20 bids at this price. That leaves 30 ahead.','Twenty-five ahead cancel. Only five remain between you and a fill.','The next 12 sell into five ahead, all five of yours, then two behind. Your order fills completely.']],
 ['Cancellations behind',[50,30,30,18],['You start with the same 50 ahead of you.','The same 20 contracts trade, leaving 30 ahead.','Twenty-five behind you cancel. The total displayed size drops just as much, but your place stays unchanged.','Twelve trade and 18 remain ahead. Your entire five-contract order is still waiting.']],
 ['Why touching a price can mislead a backtest','A chart shows the price traded but rarely tells you where your order stood in line. Even reaching the front only gives you priority for the next eligible execution. To model a limit fill, check the venue’s allocation rules and record how much quantity arrived after your simulated submission, allowing for delay.']
],
's-auctions':[
 'How can a buy imbalance turn into a sell imbalance?', 'Unmatched shares, buys positive', 'Hold the auction reference price at $50. Start with 1,000 eligible buys and 600 sells. Which orders qualify when new sellers arrive?',
 ['Initial','New sells','New buys','Last update'],
 ['Sellers accept $50',[400,100,200,-100],['1,000 minus 600 leaves 400 unmatched buys. At this price 600 could pair.','Another 300 sells qualify. Now 900 shares could pair and 100 buys remain.','Add 100 buys. Buy interest is 1,100, versus 900 sells.','Another 300 eligible sells bring their total to 1,200. Now 100 sells remain and 1,100 shares could pair.']],
 ['Sellers require $51',[400,400,500,500],['Begin with 400 excess buys at the same $50 reference.','The 300 arriving sellers require $51. They cannot sell at $50, so this count stays unchanged.','Add 100 eligible buys. The gap widens to 500 shares.','Another 300 sellers also demand $51. The $50 calculation still pairs only 600 shares.']],
 ['A moving reference can change the count','Repeat the calculation at $51. More sell limits may qualify while some buyers refuse to pay that much. This can change the imbalance even without another order message. Exchanges apply their own price selection and tie-breaking rules. Treat a published imbalance as a snapshot at its stated reference, before the final cross.']
],
's-manipulation':[
 'What did a disappearing quote actually do?', 'Displayed contracts at one bid', 'A bid for 200 contracts appears. Assume complete trade and quote records at one price, with no new bids added. Both paths end empty. Can you recover the reason from the final screen?',
 ['Posted','Update 1','Update 2','Empty'],
 ['Mostly executions',[200,150,40,0],['The order book shows 200 available. None have traded yet.','The tape records 50 sold into the bid. The remaining size falls to 150.','Another 110 sell at the bid. Only 40 remain.','The final 40 cancel. The tape explains 160 of the 200 removed contracts.']],
 ['Mostly withdrawals',[200,190,20,0],['The same size appears at the same price.','Ten contracts actually trade. The other 190 keep waiting.','A block of 170 cancels without trading. The visible bid shrinks sharply.','The final 20 cancel. Only ten of the original 200 traded, yet the final screen looks identical.']],
 ['The evidence you would still need','A cancellation can follow a change in fair value or a risk limit. A partial execution also cannot settle the question of intent. Exchange investigators can examine message timing, nearby orders and repeated behavior across accounts. A public chart supports a description of changes. It rarely reveals a participant’s intention when entering an order.']
],
's-confirm':[
 'Does a breakout attract more stocks?', 'Stocks above prior close, %', 'The same futures contract crosses a prior high at 10:00 in both replays. Track a fixed set of 100 related stocks. Can the wider market confirm that participation broadened?',
 ['09:55','10:00','10:05','10:15'],
 ['Broad support',[51,58,69,76],['51 stocks trade above yesterday’s close. Mark this starting count before the test.','58 are now higher as futures cross the high.','The count rises again to 69. Check whether multiple sectors joined.','76 finish the window above their prior closes. Participation broadened by 25 percentage points.']],
 ['Narrow support',[51,58,47,39],['Start with the same 51 stocks above their prior closes.','58 are higher on the break. So far the readings match.','The count falls to 47 even as futures hold near the high.','Just 39 remain higher. A few heavily weighted companies can sustain the index despite weaker breadth.']],
 ['Separate confirmation from predictive power','Breadth can confirm wider participation even if the next return is negative. To test prediction, fix the observation time at 10:15 and measure returns only afterward. Compare similar breakout days with different breadth readings. Using the move from 10:00 to 10:15 as the outcome would give your test information from its own future.']
],
'm17':[
 'One market shock, two volatility gauges', 'VXN minus VIX, volatility points', 'VXN comes from Nasdaq-100 options and VIX from S&P 500 options. Both are annualized measures for roughly the next 30 days. Which market sees the larger change in priced uncertainty?',
 ['Before','News','One hour','Close'],
 ['Technology shock',[3,9,7,5],['VXN is 19 and VIX is 16. Nasdaq volatility starts three points higher.','VXN jumps to 29 while VIX rises to 20. Subtract to get nine.','VXN cools to 26. VIX eases to 19. The difference narrows to seven.','VXN at 23 and VIX at 18 leave a five-point gap. The initial extra technology concern has partly faded.']],
 ['Broad shock',[3,1,0,-1],['Use the same starting values of 19 and 16.','VXN reaches 29 again, but VIX reaches 28. Uncertainty has risen sharply in both markets.','Both read 26. Their gap has disappeared while volatility remains elevated.','VXN is 23 and VIX is 24. The negative difference means the S&P measure is higher. Neither index has negative volatility.']],
 ['Why this is not a measure of isolated technology risk','The two stock indexes share major companies. Their different weights and changing co-movement also affect each index’s variability. Subtracting volatility readings gives a useful comparison in points, but it cannot isolate a single industry. Check constituent performance and sector participation before assigning the change to one event.']
],
'm18':[
 'How quickly does uncertainty grow?', 'Approximate move in index points', 'Start with a 20,000 index, assume independent returns and a constant annual volatility. Use 256 trading days for this rule-of-16 illustration. How does a longer horizon change the one-standard-deviation scale?',
 ['1 day','4 days','9 days','16 days'],
 ['16% annual',[200,400,600,800],['16% divided by 16 gives 1% per day. Multiply 20,000 by 1% to get 200.','Multiply 200 by the square root of four, or two.','Nine days give a multiplier of three. The scale reaches 600.','Sixteen days multiply the daily figure by four. The scale is 800 points in either direction.']],
 ['24% annual',[300,600,900,1200],['24% divided by 16 gives 1.5%. Multiply by 20,000 for 300.','The four-day scale is 300 times two, or 600.','The nine-day scale is 300 times three, or 900.','The 16-day scale reaches 1,200 points. A 50% rise in annual volatility lifted every estimate by 50%.']],
 ['What happens when one day matters more','Suppose an ordinary day contributes 100 points of standard deviation and an event day contributes 300. For independent changes, add their squared scales and take the square root. That gives about 316 points over both days. Multiplying a quiet day by the square root of two misses most of the event risk.']
],
'o-parity':[
 'Two different routes to the same payoff', 'Expiry value per share in dollars', 'Compare a European call plus cash paying $100 at expiry with a share plus a European put. Both options have a $100 strike. Ignore dividends and costs. Read the points as four possible final share prices.',
 ['$80','$95','$105','$120'],
 ['Call plus cash',[100,100,105,120],['The call expires worthless at $80. The cash still pays $100.','At $95 buying at $100 makes no sense. Keep the $100.','At $105 the call is worth $5 in addition to the $100.','The call contributes $20. Cash and call together deliver $120.']],
 ['Share plus put',[100,100,105,120],['The share is worth $80 and the right to sell for $100 adds $20.','The share rises to $95. The put supplies the missing $5.','The share alone is worth $105. The put expires unused.','The share delivers $120. The two paths coincide at every possible ending.']],
 ['Why the two prices on screen may differ','Parity compares the two packages today using the present value of $100. In practice you buy at offers and sell at bids. Compare the cost of buying the cheaper package with the proceeds from selling the dearer one, including stock borrowing, financing and fees. A small difference at quote midpoints can disappear immediately.']
],
'o-bs':[
 'Watch time value disappear', 'Call value in dollars per share', 'Hold the share at $100 throughout. A European call has a $100 strike, zero interest and no dividends. Compare rounded Black–Scholes values as time runs out at two constant volatility assumptions.',
 ['1 year','6 months','3 months','Expiry'],
 ['20% volatility',[7.97,5.64,3.99,0],['The call has no immediate exercise value. A year of uncertainty gives it about $7.97 of model value.','With half a year left, possible price changes have less time to build. Value falls to $5.64.','A quarter year leaves about $3.99, roughly half the original value.','At expiry the share equals the strike. The right to buy at the market price adds nothing.']],
 ['40% volatility',[15.85,11.25,7.97,0],['Greater assumed movement lifts the same one-year call to $15.85.','Six months remain. Its $11.25 value still exceeds the calmer call’s original price.','40% times the square root of 0.25 equals 20%. This matches the first path’s original one-year uncertainty.','Even this call ends at zero if the share finishes at $100. The premium was a price for possibilities.']],
 ['Why yesterday’s time decay can mislead','Theta estimates a small change in option value as time passes, holding other inputs still. In the first path the last three months cost $3.99, more than the first six months’ $2.33. An at-the-money option can lose time value faster near expiry. A price move away from the strike changes that pattern.']
],
'm19':[
 'Did the put become more expensive?', 'Put midpoint in dollars per share', 'Follow the same put from one quote update to the next. Compare the midpoint, halfway between bid and ask, when the ask rises from $2.10 to $2.40.',
 ['First quote','Update 1','Update 2','Final quote'],
 ['Both quotes rise',[2,2.1,2.2,2.3],['A bid of $1.90 and an ask of $2.10 place the middle at $2.00.','The bid reaches $2.00 and the ask $2.20. Both moved ten cents.','At $2.10 bid and $2.30 ask the midpoint is now $2.20.','At $2.20 by $2.40, the midpoint has risen 30 cents while the spread stayed 20 cents.']],
 ['Quotes pull apart',[2,2,2,2],['Begin with exactly the same $1.90 by $2.10 market.','At $1.80 by $2.20 the spread doubled but the center stayed at $2.00.','At $1.70 by $2.30 the center is still unchanged.','At $1.60 by $2.40 a buyer faces the same offer as in the other path. The midpoint never rose.']],
 ['How uncertain is a displayed implied volatility?','A chain can show volatility calculated from the last trade, the midpoint or a model mark. The last trade may be old. Try solving for implied volatility at both current quotes with the same inputs. When both prices allow a solution, the distance between them shows how much the estimate depends on price selection.']
],
'o-surface':[
 'Is the whole curve rising or just one wing?', 'Implied volatility, % annualized', 'At one expiry the underlying forward is 100. Read from lower to higher strikes. How does extra demand for downside protection appear in these hypothetical option quotes?',
 ['Strike 90','Strike 95','Strike 100','Strike 105'],
 ['Nearly flat',[21,20.5,20,20],['The 90 put is well below the forward. Its implied volatility is 21%.','At 95 the reading is only half a point above the center.','The central strike reads 20%. Use it as a reference.','The 105 call also reads 20%. The low-strike put is just one point above this upper strike.']],
 ['Steep downside',[30,25,20,20],['The same 90 strike now carries 30% implied volatility.','At 95 the reading falls to 25%. The extra premium is concentrated on the downside.','The central reading is still 20%. Looking only there would miss the entire change.','The 105 call stays at 20%. The two ends are ten points apart, consistent with a steeper downside skew.']],
 ['What happens when the forward moves?','A strike of 100 sits at the center when the forward is 100. If the forward rises to 110, the old strike now sits about 9% below it. Compare quotes at similar distances from the new forward to separate movement along the existing curve from a change in the curve itself.']
],
'o-ivrank':[
 'When a spike leaves the rolling window', 'Implied volatility rank, %', 'Current implied volatility stays at 20%. The five-day history begins at 60%, 10%, 15%, 30%, 20%. Each new day adds 20% and drops the oldest observation. Can rank move without today’s quote moving?',
 ['Today','Next day','Day 2','Day 3'],
 ['Rolling history',[20,50,33.33,0],['The low is 10 and high 60. The current 20 is ten points up a 50-point range.','The 60 rolls out. With limits of 10 and 30, the same quote is now halfway up.','The 10 leaves. Now 20 sits five points up a 15-point range, or 33.33%.','The 15 leaves. With a low of 20 and high of 30, today sits at the bottom.']],
 ['Fixed original range',[20,20,20,20],['Freeze the original low and high as a separate benchmark for this experiment.','Against 10 and 60, today still scores 20%. The reference did not change.','The 20% quote still sits ten volatility points above the original floor.','No change in the fixed comparison. The entire wiggle in rolling rank came from old observations leaving.']],
 ['When every reading ties','One more day at 20% removes the last 30. The new high and low are equal. The rank calculation would divide by zero, so report it as unavailable. A percentile based strictly on lower observations gives zero in this example. Counting ties as lower or equal would instead give 100%.']
],
'o-vrp':[
 'What became of the insurance premium?', 'Implied minus realized variance, decimal units', 'Each month begins with 20% annualized implied volatility. At month-end square 0.20 and subtract that month’s squared annualized realized volatility. Compare four separate monthly results.',
 ['Month 1','Month 2','Month 3','Month 4'],
 ['Four quiet months',[0.03,0.0175,0.0076,0.03],['Realized volatility was 10%. Subtract 0.01 from the implied variance of 0.04.','At 15% realized, subtract 0.0225 to leave 0.0175.','At 18% realized, subtract 0.0324 to leave just 0.0076.','A return to 10% leaves 0.03 again. All four hindsight differences were positive.']],
 ['One sudden shock',[0.03,0.0175,0.0076,-0.12],['The 10% realized month leaves the same 0.03 difference.','The 15% month again leaves 0.0175.','The 18% month leaves 0.0076. Three positive observations may feel reassuring.','At 40% realized, variance reaches 0.16. The resulting −0.12 outweighs the first three positive differences combined.']],
 ['Why a variance comparison differs from a trading return','The exercise compares two volatility measures in squared units. An actual option position also depends on strikes, entry prices, the path of the underlying, hedge timing and trading costs. At the start of the month the future realized number is unknown. Use a separate forecast to study what compensation was expected at the time.']
],
'o-vixterm':[
 'What happens to one VIX future near settlement?', 'VIX futures points', 'Follow one contract without rolling. Its price starts at 22 while the spot VIX is 18. What happens as uncertainty about the settlement morning clears?',
 ['15 days left','5 days left','1 day left','Settlement'],
 ['Quiet finish',[22,20,19,18],['The future is four points above spot. These refer to different starting dates for a volatility window.','The future falls to 20. Someone long from 22 has lost two quoted points so far.','The contract trades at 19. The final settlement value is still unknown.','The special opening calculation comes in at 18. The long loses four futures points before costs.']],
 ['Overnight surprise',[22,20,19,27],['Start with exactly the same four-point premium.','The contract eases to 20. It can still move either way.','The last pre-settlement observation is again 19. An overnight event then changes option prices.','The special opening calculation is 27. The same long gains five points from entry despite earlier losses.']],
 ['Why the morning number can surprise you','VIX futures settle to a special opening quotation derived from prices of eligible S&P 500 options. A regular VIX screen uses a different calculation process involving option quotes. The previous close, the first ordinary VIX reading and the futures settlement may all differ. Check the official settlement before calculating a final result.']
],
'm20':[
 'A hedge changes as the stock moves', 'Shares in the hedge, negative means short', 'Ten calls each represent 100 shares. Assume call delta moves from 0.50 to 0.60, then 0.65 and back to 0.50. What stock position offsets the options at each price?',
 ['$100','$102','$103','Back to $100'],
 ['Dealer owns calls',[-500,-600,-650,-500],['The calls behave locally like 500 shares. Short 500 in this model to offset them.','The target is now short 600. A dealer already short 500 would sell only 100 more.','Delta reaches 0.65. Sell another 50 shares to reach short 650.','The stock falls back. Buy 150 shares to return to short 500. This hedge traded against the price changes.']],
 ['Dealer sold calls',[500,600,650,500],['The short calls have exposure like minus 500 shares. A 500-share long offsets it.','The price rise pushes the hedge target to 600 shares. Buy 100 more.','The next rise requires another 50 shares under continuous adjustment assumptions.','Sell 150 as the stock falls back. The hedge now trades in the direction of price changes.']],
 ['Target versus actual order','Real hedgers may use a tolerance band. Suppose the target is 650 shares, the current position is 600 and the policy allows deviations up to 75. The gap of 50 is acceptable, so no order is needed. Hedging estimates describe potential pressure. Confirm actual trading separately and consider other positions in the portfolio.']
],
'm21':[
 'Does the gamma flip survive a different assumption?', 'Modeled gamma exposure, $ millions per 1% rise', 'Reprice a hypothetical option book at four possible index levels. One group contributes +2, +5, +8 and +10 million. A second group has the opposite sign. Where does the net change sign?',
 ['19,800','19,900','20,000','20,100'],
 ['Smaller offset',[-4,-1,2,4],['The other group contributes −6 million. Add it to +2 million.','At 19,900 the positive group reaches +5 million. Net exposure is still negative.','At 20,000 the net turns positive. A straight line between −1 and +2 puts the approximate crossing near 19,933.','At 20,100, +10 minus 6 leaves +4 million. The hedge response would generally have the opposite sign.']],
 ['Larger offset',[-10,-7,-4,-2],['Assume twice as much negative exposure, −12 million, at each level. The first net is −10 million.','Five minus twelve gives −7 million.','At the very same 20,000 level the model now reports −4 million.','Ten minus twelve gives −2 million. There is no crossing among these sampled points under the new assumption.']],
 ['No single guaranteed flip','The two component series are invented estimates at each price. Real option sensitivities can bend sharply near a strike. A finer grid can reveal more than one crossing, or a crossing between two points with the same sign. State the tested price interval, expiry set, time and ownership assumptions beside every estimated flip.']
],
'm22':[
 'When volatility offsets a price move', 'Approximate call delta', 'The stock rises $1 per step. Start at 0.40 delta. For this local model add 0.02 per $1 rise and 0.01 per volatility point gained. Ignore time passing and keep the sensitivities fixed.',
 ['$100','$101','$102','$103'],
 ['Volatility unchanged',[0.40,0.42,0.44,0.46],['Start with an option behaving like 40 shares per 100-share contract.','A $1 rise adds 0.02 through gamma. Volatility contributes zero.','A second dollar adds another 0.02.','The total change is +0.06. Someone short one call would need six more shares to restore this model hedge.']],
 ['IV falls each step',[0.40,0.39,0.38,0.37],['Use the same starting delta. Now implied volatility drops three percentage points per step.','The stock adds 0.02, but falling volatility subtracts 0.03 through vanna. The net is −0.01.','A second identical step lowers delta to 0.38 despite another price rise.','Delta ends at 0.37. A short-call hedger would reduce the share hedge by three from the starting position.']],
 ['Why a squeeze needs a second round','Suppose a price rise leads some hedgers to buy. For feedback to continue, their demand must move the underlying enough to create another meaningful hedge adjustment. Available sellers may absorb it. Changes in implied volatility, customer trades or an existing offsetting position can also interrupt the sequence. Reprice after large moves because the sensitivities themselves change.']
],
'm23':[
 'Why a mapped strike can drift', 'Mapped NQ futures level in points', 'An option strike on the Nasdaq-100 cash index stays at 20,000. Estimate its futures equivalent by adding the synchronized futures price minus the cash index. Can a changing gap move the line?',
 ['Morning','Midday','Afternoon','Close'],
 ['Gap narrows',[20060,20045,20030,20010],['Futures are 60 points above the cash index. Add 60 to the strike.','The gap narrows to 45. The mapped level drops 15 points without any change to the strike.','With a 30-point gap, the mapped level is 20,030.','The gap finishes at ten. The original morning line is now 50 points above the updated estimate.']],
 ['Gap widens',[20060,20065,20080,20090],['Begin with the same 60-point premium.','The premium increases five points. Add 65 to 20,000.','A premium of 80 puts the reference at 20,080.','The gap reaches 90. The estimate is now 30 points above the morning line and 80 above the other ending.']],
 ['What a stale cash quote can manufacture','If the cash index freezes at 20,000 while futures move from 20,060 to 20,100, the displayed gap grows 40 points. The missing cash move might explain part or all of it. Keep the same expiry, record both timestamps and label estimates made outside cash hours. Mapping a reference cannot establish a concentration of trading there.']
],
'o-dealer':[
 'A hedge moves while the stock stands still', 'Shares needed against ten short calls', 'The stock remains at $100 and implied volatility stays constant. Compare separate books of ten short calls, 100 shares per contract. The deltas below are illustrative snapshots as expiration approaches.',
 ['A week left','Two days','One day','Just before'],
 ['Strike $102',[300,180,100,10],['The stock is below the strike. Delta of 0.30 requires 300 shares to offset the short calls.','Delta slips to 0.18. Reducing the hedge to 180 means selling 120 shares.','With less time to rise above $102, delta falls to 0.10. The target becomes 100 shares.','A delta near 0.01 leaves ten shares. This modeled selling comes from time passing at unchanged spot.']],
 ['Strike $98',[700,820,900,990],['The stock starts above this strike. Delta of 0.70 gives a 700-share target.','Delta reaches 0.82. The dealer would add 120 shares to reach 820.','At 0.90 delta the hedge reaches 900 shares.','At 0.99 delta the target is 990 shares. The same clock now produces potential buying.']],
 ['Why one strike can hide another','Combine both hypothetical books. The first targets add to 1,000 shares. The next pair adds to 1,000 again, and so do the last two. Equal and opposite adjustments could cancel inside the same portfolio. Quoting the size of one strike alone can overstate how much needs to reach the market.']
],
'o-expiry':[
 'A morning fix or a closing fix?', 'Cash index level in points', 'Consider two illustrative Nasdaq-100 index calls with a 20,000 strike, each bought for 12 points. Compare an opening settlement with a closing settlement. One point is $100 per contract. Ignore fees.',
 ['Prior close','Opening fix','Midday','Closing fix'],
 ['Strong open',[20005,20025,20008,19990],['The index starts five points above the strike. This observation does not determine either final payoff.','The official opening value gives 25 points. After the 12-point premium the opening-settled buyer earns $1,300.','The midday decline cannot alter the completed opening settlement. The closing contract is still exposed.','The closing value falls below strike. The closing-settled buyer loses the full $1,200 premium.']],
 ['Late recovery',[20005,19990,20008,20025],['Begin with the same prior close and premium.','The opening value is below strike. The opening-settled buyer loses $1,200.','A recovery to 20,008 puts the remaining call eight points above strike. The premium cost was 12.','The closing value reaches 20,025. The closing-settled buyer nets 13 points, or $1,300.']],
 ['The last trade and the fixing','For Nasdaq-100 options, check the actual series. The opening calculation uses component opening prices, which may arrive at different times. The closing series uses closing values. The final opportunity to trade can precede the fixing. An overnight move may therefore affect settlement after trading in that option has ended. The illustrated premium is held equal only for comparison.']
],
'o-oi':[
 'Four trading days, the same activity', 'Open contracts after clearing', 'Begin with 200 contracts outstanding in one option series. Each of the next three days trades exactly 50 contracts. Does the volume tell you whether the outstanding count rose?',
 ['Initial','Day 1','Day 2','Day 3'],
 ['New positions',[200,250,300,350],['Each long has a short counterpart. Count each agreement once.','Both parties open positions for all 50 contracts. Add 50.','Another 50 contracts open on both sides, raising the count to 300.','Cumulative trading volume is 150 and the outstanding count has also grown by 150.']],
 ['Transfer then close',[200,250,250,200],['Start with the same 200 agreements.','The first 50 contracts again open on both sides.','One side closes while the other opens on all 50. Ownership changes hands, leaving the count unchanged.','Both sides close 50 existing agreements. The count returns to 200 despite the same 150 contracts traded.']],
 ['How to read an apparent mismatch','First align the reporting dates. Intraday volume may already include today’s trades while the open-interest column still reflects yesterday’s clearing. Exercises, assignments and expirations can also reduce open interest without an exchange trade in that option. Even a correct daily change cannot identify who took the long side or why.']
],
'm24':[
 'The busiest price moves in jumps', 'Volume point of control, price', 'The starting profile has 80 contracts at 100, 50 at 101 and 20 at 102. Track the price with the greatest cumulative quantity as three more batches trade. All three prices are one-point bins.',
 ['Initial','40 more','60 more','90 more'],
 ['Higher trade builds',[100,101,101,102],['The 80 contracts at 100 beat the other two rows.','All 40 trade at 101. Its total jumps from 50 to 90, taking the lead.','All 60 trade at 102. The top row now has 80, still ten behind the leader.','Another 90 trade at 102. With 170 contracts it overtakes 101. The busiest price moves only when the ranking changes.']],
 ['Trade rotates back',[100,101,100,100],['Use the same three starting rows.','The same 40 trades at 101 make it the leader with 90.','All 60 now trade at 100. That row reaches 140 and regains the lead.','All 90 trade at 102. Its 110 contracts still fall short of 140, even though the last trade is at 102.']],
 ['Why a rising average can leave the busiest price unchanged','In the second path the final row totals are 140, 90 and 110. Relative to 100, their weighted extra points are zero, 90 and 220. Divide 310 by 340 and add 100 to get a volume-weighted average near 100.91. The last trade is 102, the average is 100.91 and the busiest row is 100.']
],
'm25':[
 'What happened after the first hour?', 'Last price in each half-hour bracket', 'In both paths bracket A spans 100–104 and B spans 101–105. The first hour therefore covers 100–105. Track where the next two brackets finish after testing the upper edge.',
 ['A','B','C','D'],
 ['Trade holds above',[103,104,107,109],['The first half hour ends at 103. Its range reaches 104.','Bracket B reaches 105 and finishes at 104. The full initial range is five points wide.','C trades from 104 to 108 and finishes at 107. The upper boundary has been exceeded by three points.','D trades from 106 to 110 and finishes at 109. Repeated visits above 105 support a developing upward move.']],
 ['Trade returns inside',[103,104,104,102],['The first bracket is identical.','The initial range again ends at 100–105.','C reaches the same 108 high but comes back to 104. Both paths have so far extended the range by three.','D trades from 101 to 105 and closes at 102. The identical extension led to a very different distribution of time.']],
 ['Rebuild the letters, then name the day','Assume every whole price in each stated range traded. In the first path, 107 earns C and D. In the second it earns only C. A line of closing prices alone would miss that visit. Use actual bracket ranges to form the profile and revisit any day-type label as later brackets arrive.']
]
});
