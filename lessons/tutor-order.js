// All prices and executions in these examples are hypothetical.
(() => {
const book = ['Dalton, Jones & Dalton · Mind Over Markets, 2nd edition, the auction framework', 'https://www.wiley-vch.de/en?isbn=9781118531730&option=com_eshop&view=product'];
const micro = ['Larry Harris · Trading and Exchanges, order-driven markets and liquidity', 'https://academic.oup.com/book/52292'];
const mbo = ['CME Group · Market by Order, queue data and iceberg refreshes', 'https://www.cmegroup.com/articles/faqs/market-by-order-mbo.html'];
const prints = ['Sierra Chart · Numbers Bars and diagonal comparisons', 'https://www.sierrachart.com/index.php?page=doc%2FNumbersBars.php'];
const delta = ['Sierra Chart · Cumulative delta by volume and reset settings', 'https://www.sierrachart.com/index.php?ID=292&Name=Cumulative_Delta_Bars_-_Volume&page=doc%2FStudiesReference.php'];
const profile = ['Sierra Chart · Time brackets, point of control and value area calculations', 'https://www.sierrachart.com/index.php?page=doc%2FStudiesReference%2FTimePriceOpportunityCharts.html'];
Object.assign(window.TUTORS, {
'a-absorb': {
 plain:'Imagine 500 contracts bought in a hurry at 20,000. The last buyer pays exactly what the first one paid. How? Sellers kept offering enough at 20,000 to fill those orders. Traders call that possible absorption. The clue is lots of urgent trading with very little movement.',
 story:'Picture a fruit stall with 30 apples on display at ₹10 each. A queue buys 30, the seller puts out 30 more, and another queue buys those too. Sixty apples changed hands at the same price. Now imagine other stalls bringing apples to that table. From the receipts alone you cannot tell whether one seller had a huge stock or several sellers contributed. A trading screen has the same limitation.',
 terms:[['Aggressive buyer','A buyer willing to take a price that a seller is already offering. A buy limit order can do this too if its limit allows the price.'],['Passive seller','A seller whose order was waiting at the offer when someone bought from it. Passive describes this particular fill.'],['Absorption','Repeated urgent trades meet substantial opposing orders around one price, with unusually little progress in the urgent side’s direction.'],['Exhaustion','The flow of urgent trades itself dwindles. Compare quantities over equal lengths of time.'],['Trapped long','A buyer who may be under pressure after price falls back below a breakout. Their entry and decision to exit are usually unknown.']],
 steps:[
 ['Name both sides of one trade','The bid is the highest price someone is showing to buy. The ask, also called the offer, is the lowest price someone is showing to sell. Say they are 19,999.75 and 20,000. A buyer who pays 20,000 takes an offer. A seller fills the other side. Every one of those contracts has a buyer and a seller. The word aggressive tells you who crossed the gap.'],
 ['Measure the effort','A footprint groups completed trades by price. Suppose 500 contracts traded at the ask and 40 at the bid across a ten-second test. Subtract 40 from 500 to get a volume delta of +460. That means 460 more contracts were initiated by buyers than by sellers. It says nothing about how many people bought or whether they opened new positions.'],
 ['Measure the result separately','Mark the price before the burst, its furthest advance and where it ends. One tick in NQ, the E-mini Nasdaq-100 future, is 0.25 point. If similar bursts earlier moved six ticks but this one cannot lift the offer even one tick, ask what met those buyers. Look for actual fills and the offer refilling. A large resting quote can disappear without trading.'],
 ['Say who absorbed whom','When eager buyers repeatedly pay the ask and price stalls at a high, passive sellers may be absorbing the buying. At a low, eager sellers hit the bid and waiting buyers may absorb the selling. People sometimes name the pattern after different sides. Say the whole sentence so the direction stays clear.'],
 ['Wait for the next piece of evidence','If price breaks above the high and keeps trading there, the supply may have run out or been cancelled. Earlier absorption can still have occurred. If price falls back under the high and a second attempt fails, recent buyers may be under pressure. A chart alone cannot prove who is trapped, who closed, or what comes next.']
 ],
 cases:[
 ['A ceiling that holds for now','NQ reaches yesterday’s high of 20,000. Only 30 contracts show for sale. Over three bursts buyers take 80, 120 and 300 there. The offer keeps returning. How can the trades exceed 30?','Add the fills to get 500. The original screen showed the amount visible at one instant. More sell orders arrived or previously hidden quantity became visible. At least 470 contracts beyond the initial 30 were needed to fill those buys at this price. Price then drops to 19,999.00, four ticks below the high. A late buyer still holding from 20,000 is down one point.','This is consistent with sellers absorbing buying, followed by rejection. A single large institution is only one possible explanation.'],
 ['A floor that gives way','At 19,980, sellers hit a replenishing bid for 420 contracts in ten seconds. Only 20 trade at the ask. Ten seconds later trades continue at 19,978.50. Was the first buyer guaranteed a bounce?','Delta in the first window is 20 − 420 = −400. Buyers initially filled the sells at the floor. The later price is 1.50 points, or six ticks, lower. The bid was used up or withdrawn and sellers could reach lower bids.','The first interval can show absorption and the second can show a break. Separate the observation from the prediction.'],
 ['A quiet second push','Two attempts touch the same high. On the first, 360 contracts buy at the ask in ten seconds. On the second only 36 do. No offer repeatedly refills. Why did the second attempt stall?','The second buying rate is 36 ÷ 10 = 3.6 contracts a second, down from 36 a second. Buying slowed by 90%. There is little evidence that substantial new selling had to meet it. Check whether the entire market went quiet too.','Waning buying makes exhaustion plausible. The same flat price can be caused by very different activity.']
 ],
 chart:['Three waves buy at the same 20,000 offer','contracts bought at the ask',[['First wave',80],['Second wave',120],['Third wave',300]],'Read the bar lengths as quantities. Buyers took 500 in total, yet every fill shown here cost 20,000. A longer bar means more business at this price.'],
 flow:[['Buyers arrive','They take the offer at 20,000.'],['Sellers refill','More sells meet the next wave.'],['Price stalls','Buying is heavy. The high stays put.'],['Check the sequel','Does price return below or build above?']],
 trap:['A huge positive delta at the high means price must go up.','Positive delta measures urgency on the buying side. It also means someone sold to those buyers. Compare the effort with actual movement, then test whether trading holds above the high.'],
 memory:'Big push, tiny move? Look for absorption. Tiny push, tiny move? Check for exhaustion.',
 check:['A bid holds while 600 contracts sell into it in ten seconds. On a usual test only 90 trade. The bid repeatedly refills. What is the most careful description?','Waiting buyers may be absorbing urgent selling.','Sellers are exhausted because price stopped falling.','A single buyer has guaranteed a reversal.','The selling rate is unusually high and progress is small. Buyers are meeting those sells. Identity and the next move remain unknown.'],
 refs:[micro,mbo,['Bookmap · How its absorption indicator groups executions by price, time and size','https://bookmap.com/knowledgebase/docs/KB-Indicators-Absorption'],prints]
},
'a-footprint': {
 plain:'A candle tells you where price went. A footprint opens the candle and counts how many contracts traded at each price, split by which side demanded an immediate fill.',
 story:'Think of two checkout lanes. One lane is for people who accept the shop’s selling price. The other is for people who sell back to the shop at its buying price. The receipts reveal which lane was busier. They cannot tell you whether the same customer came back ten times.',
 terms:[['Footprint','A table of completed trades grouped by price inside a candle or other interval.'],['Bid × ask','In this display the left count is seller-initiated quantity and the right count is buyer-initiated quantity. The × separates the columns.'],['Diagonal imbalance','A comparison between buying at one offer and selling one tick below, or the mirror comparison for selling.']],
 steps:[
 ['Read one row out loud','On a bid × ask screen, 25 × 90 at 100.25 means sellers initiated 25 contracts there and buyers initiated 90. These are recorded trades. Since the best prices change during the bar, both kinds of fills can occur at the same price at different moments.'],
 ['Add before you subtract','The row traded 25 + 90 = 115 contracts. Row delta is 90 − 25 = +65. Volume counts the amount traded once. Delta tells you the difference between the two initiators. Every one of those 115 contracts had both a buyer and a seller.'],
 ['Move your eye diagonally','For a buying comparison, start on the right at 100.25 and move to the left at 100.00. This pairs prices one tick apart as they might be quoted across a one-tick spread. For selling, compare the left number with the right number one tick higher. A row-by-row summary loses the exact sequence of quotes.'],
 ['Check the coloring rule','A platform might highlight ratios of at least three to one with a minimum of 30 contracts on the larger side. Other settings produce other colors. A stack means adjacent rows met the chosen rule. Check the session, tick grouping, feed and minimum quantities before comparing charts.']
 ],
 cases:[
 ['Read an entire bar','From low to high the rows are 25 × 30, 25 × 90, and 20 × 60. How much traded?','The left column totals 70. The right totals 180. Volume is 250 and delta is +110. The middle ask divided by the lower bid is 90 ÷ 25 = 3.6. The top ask divided by the middle bid is 60 ÷ 25 = 2.4.','Only the middle comparison clears a three-to-one buying threshold. A positive bar delta alone could not tell you which row stood out.'],
 ['A dramatic ratio on tiny volume','One row shows 8 bought at the ask. One tick lower, 1 sold at the bid. Another row shows 70 bought with zero sold below. Which ratio is trustworthy?','Eight divided by one is eight, yet only nine contracts enter that comparison. A minimum size of 30 would filter it out. Seventy divided by zero has no defined finite ratio. Software may substitute a denominator or flag this separately.','Inspect the raw counts. A bright cell may reflect the settings as much as the market.']
 ],
 chart:['Net buying by row in the first example','contracts of delta',[['100.50',40],['100.25',65],['100.00',5]],'Subtract the left count from the right on each row. The longest bar belongs to the middle price. Add all three differences to recover +110.'],
 flow:[['Pick a bar','Keep one interval and contract.'],['Read across','Add for volume. Subtract for delta.'],['Read diagonally','Compare with the opposing side a tick away.'],['Check movement','Did price advance or stall?']],
 trap:['The 90 at the ask means 90 contracts are still for sale.','Those 90 have already traded. The current offer belongs on the order book.'],
 memory:'Across for delta. Diagonally for imbalance. Along the timeline for the result.',
 check:['At 101.00 the row is 40 × 120. At 100.75 it is 60 × 20. What is the buying diagonal ratio at 101.00?','2 to 1','3 to 1','6 to 1','Use 120 bought at 101.00 divided by 60 sold one tick below. Forty is on the same row and 20 is the wrong column.'],
 refs:[prints,micro]
},
'a-dom': {
 plain:'The depth of market, or DOM, is a live list of prices and the orders waiting there. A heatmap saves how that list looked over time. The tape tells you which trades actually happened.',
 story:'Imagine a station board listing seats currently available on each train. A screen recording shows when seats appeared or disappeared. Ticket receipts tell you what sold. The operator can withdraw seats too, so an empty row alone cannot tell you how many people boarded.',
 terms:[['Displayed liquidity','The quantity currently advertised for trading in the part of the order book you can see.'],['Tape','A time-ordered record of completed trades, often called time and sales.'],['Replenishment','New visible quantity appears around a price after trades consume orders there.']],
 steps:[
 ['Find the gap','Arrange prices from high to low. The highest waiting buy is the best bid. The lowest waiting sell is the best ask. At 100.00 bid and 100.25 ask the gap, or spread, is one NQ tick. A buyer seeking an immediate fill starts at the ask.'],
 ['Walk up the offers','A marketable order trades against available prices as far as its terms and exchange protections allow. If quantity at the first price is too small, the remaining part may trade at worse prices. Orders already in the queue and changes during transmission matter.'],
 ['Read time on the heatmap','Each horizontal band follows one price through time. A brighter band often means more displayed size according to the chosen color scale. Compare the tape as price reaches the band. Trades, cancellations and new orders can occur between successive pictures.'],
 ['Compare like with like','A snapshot of the nearest three levels answers a different question from a full book. Use identical level counts on both sides. Missing depth, delayed updates, partly hidden orders or another feed’s aggregation can change what you infer.']
 ],
 cases:[
 ['An order takes two prices','There are 30 offered at 100.25 and 50 at 100.50. A buyer takes 50 contracts while the book stays otherwise unchanged. What is the average fill?','Thirty fill at 100.25. The remaining 20 fill at 100.50. The weighted average is (30 × 100.25 + 20 × 100.50) ÷ 50 = 100.35. That is 0.10 point above the first offer.','Actual trades use valid ticks. Their average can fall between ticks.'],
 ['A bright band vanishes','A displayed bid falls from 200 to 20. Only 15 contracts sell at the bid in that interval. Was the whole 180 traded?','Assuming complete records and identical price levels, a net 180 disappeared. Only 15 are explained by executions. Other changes removed a net 165, possibly more cancellations offset by fresh orders.','A disappearing quote can have ordinary explanations. Intent cannot be determined by a band alone.']
 ],
 chart:['Offers before the buy order arrives','contracts displayed',[['100.75',20],['100.50',50],['100.25',30]],'Start at the bottom, the cheapest offer. A buy for 50 needs the whole first row and 20 from the second if nothing changes.'],
 flow:[['Snapshot','What can I see now?'],['Heatmap','How long was it there?'],['Tape','How much actually traded?'],['Next quote','Was the size replaced?']],
 trap:['The larger side of the book tells me where price will go.','Displayed orders can change or cancel. A smaller side may also refill repeatedly. Measure subsequent executions and price movement independently.'],
 memory:'Book for waiting orders. Tape for fills. Heatmap for the book’s history.',
 check:['The nearest three bids total 90 and offers total 60. What is displayed imbalance using difference divided by total?','+20%','+50%','+30%','The difference is 30 contracts. Divide by the full 150, giving +0.20. This describes one snapshot.'],
 refs:[mbo,micro,prints]
},
'a-amt': {
 plain:'An auction lets buyers and sellers try prices until they find places where both will do business. A new high tells you that someone tried a higher price. Acceptance asks whether trading continued there.',
 story:'A café tries a higher menu price. One visitor buys a coffee. That proves somebody paid it once. A steady queue ordering all morning gives stronger evidence that customers accept it. A futures auction is faster, and both buyers and sellers can revise their prices.',
 terms:[['Balance','Price repeatedly returns to a familiar area as trading goes back and forth.'],['Initiative activity','Trading that pushes out of a previously established region.'],['Responsive activity','Trading against an excursion that tends to bring price back toward the prior region.'],['Acceptance','Sustained activity in a new region under a stated time and volume rule.']],
 steps:[
 ['Draw yesterday’s region','Choose the same contract and session on both days. Suppose yesterday’s main trading area was 19,980 to 20,000. The upper edge gives us a precise line to study. A different start time could move the line.'],
 ['Set a fair test in advance','For this exercise, require two consecutive five-minute bars to close above 20,000 and more than half of the contracts across those bars to trade strictly above it. A close is the last trade of a bar. The rule is a classroom choice. You can test other rules separately.'],
 ['Distinguish time from quantity','A few very large trades can produce lots of volume within seconds. A quiet market can sit at a new price for minutes on almost no volume. Our two checks stop either one from making the whole decision by itself.'],
 ['Allow an unresolved answer','Treat a brief probe followed by a return and sustained business inside as evidence of rejection. If just one condition passes, record mixed evidence. Do not silently label every failure of the acceptance test a rejection.']
 ],
 cases:[
 ['A small move that lasts','Two bars close at 20,001 and 20,002. Of 900 contracts, 540 trade above the boundary. Does the new area pass?','Both closes clear 20,000. Divide 540 by 900 to get 60%. That exceeds half, so it passes even though the second close is only two points above the line.','Persistence can matter more to this definition than the height of the highest trade.'],
 ['A spectacular wick','NQ trades as high as 20,012. The next two closes are 19,999 and 19,997. Only 90 of 900 trade above the line.','The high records an excursion of 12 points. Just 10% of volume traded above and neither bar closed there. Continued business inside would strengthen a rejection interpretation.','A picture of the high alone loses the return journey.']
 ],
 flow:[['Balance','Mark the familiar region.'],['Probe','Watch price cross its edge.'],['Evidence','Count closes and contracts outside.'],['Classify','Accepted, rejected or unresolved?']],
 chart:['How much business stayed outside?','% of two-bar volume above 20,000',[['Small move',60],['Tall wick',10]],'The smaller price move had six times the share of volume above the boundary. Compare the closing prices as a separate test.'],
 trap:['Any trade above the value area confirms an upside breakout.','One trade only proves that level was reached. Record what happened over the next fixed interval.'],
 memory:'A visit is one print. Acceptance means doing business there.',
 check:['Both bars close above the line, but exactly 500 of 1,000 contracts trade above it. Does the example rule pass?','No. The volume condition needs more than half.','Yes. Two closes are enough.','It proves rejection.','Exactly 50% misses the strict threshold. The two closes still argue against declaring a clear rejection.'],
 refs:[book,profile]
},
'a-avwap': {
 plain:'Anchored VWAP is the average price paid per contract from a moment you choose. The anchor tells you when to start counting. A price where many contracts traded has more influence than a price visited once.',
 story:'Buy one mango for ₹100 and three for ₹80 each. Your bill is ₹340 for four mangoes, or ₹85 each. The average of the two price tags is ₹90, which ignores how many you bought. The market version includes everyone’s recorded trades, even trades that closed old positions.',
 terms:[['Anchor','The precise starting event or timestamp included in the average.'],['VWAP','Volume-weighted average price. Add price times quantity across trades, then divide by total quantity.'],['Price proxy','A substitute, such as an average of a bar’s high, low and close, used when individual fills are unavailable.']],
 steps:[
 ['Define the question','To study trading after an 08:30 New York release, use the correct contract and include trades from 08:30 onward. To study the cash open, a 09:30 anchor answers a different question. Specify the time zone and how the first partial bar is handled.'],
 ['Keep two running totals','For each trade multiply its price by the number of contracts. Add this to the running price-times-quantity total. Add the quantity to a separate counter. Divide the first total by the second only after there is volume. The result is in price points.'],
 ['Watch the weight shift','A new trade above the average raises it. How far depends on the new trade’s share of all quantity since the anchor. One contract can shift a young average a lot and an old, busy average hardly at all.'],
 ['Know what you cannot see','Each fill has two sides. The average cannot identify the holders, their costs or whether they still have a position. A line crossed repeatedly in a range can be an ordinary consequence of averaging.']
 ],
 cases:[
 ['Build the line from scratch','From 08:30, 100 contracts trade at 100, then 300 at 102. What price represents the average contract?','The contributions are 10,000 and 30,600. Divide their sum, 40,600, by 400 to get 101.50. Three quarters of the quantity traded at the higher price, so the line is closer to 102.','The simple midpoint of 101 treats the two groups as equally large.'],
 ['Move the anchor, keep the tape','Another 100 contracts trade at 99 after 09:30. Compare the 08:30 average with one starting at 09:30.','The earlier calculation becomes (40,600 + 9,900) ÷ 500 = 101.00. The later one contains only 100 contracts at 99, so it equals 99.','Both lines are correct. Their two-point gap reflects the history included. Choosing a start after seeing a bounce introduces hindsight.']
 ],
 chart:['How many contracts influence the line?','contracts traded',[['At 100',100],['At 102',300],['At 99 later',100]],'For the first calculation use only the first two rows. For the earlier anchor after 09:30 use all three. For a fresh 09:30 line use only the last row.'],
 flow:[['Anchor','Start both totals at zero.'],['Multiply','Price times contracts for each fill.'],['Accumulate','Sum the products and the quantities.'],['Divide','Total products ÷ total quantity.']],
 trap:['A close above anchored VWAP means every recent buyer is profitable.','A buyer who paid more than the close could still be losing. Fees and position changes also matter.'],
 memory:'Choose the start. Weight every price by how much traded.',
 check:['Two contracts trade at 100 and eight at 105 after your anchor. Where is anchored VWAP?','104','102.50','105','The total is 200 + 840 = 1,040 price-contracts. Divide by ten. Eight units pull the result toward 105.'],
 refs:[['TradingView · Anchored VWAP and choosing the starting point','https://www.tradingview.com/support/solutions/43000669764-anchored-vwap-drawing-tool/'],['TradingView · VWAP calculation and bar inputs','https://www.tradingview.com/support/solutions/43000502018-volume-weighted-average-price-vwap/']]
},
'm26': {
 plain:'Order flow tells you who accepted the available price to trade right away. At the New York cash open, compare that urgency with how far price actually travelled and where it stayed.',
 story:'Suppose you count people pushing through a revolving door in each direction. Subtract exits from entries each minute. A running sum tracks the difference since you started counting. It cannot tell you how many people were already inside. In trading, even a positive running sum says nothing definite about the positions left open.',
 terms:[['Volume delta','Buyer-initiated quantity minus seller-initiated quantity during one interval.'],['CVD','Cumulative volume delta. Add each interval’s delta from a declared starting time.'],['Aggressor','The side whose incoming order immediately trades with a waiting order.']],
 steps:[
 ['Start with the clock','The regular US equity session normally starts at 09:30 New York time. NQ futures can already have traded for hours. Note the specific expiry, overnight range, yesterday’s main trading area and whether your cumulative chart starts overnight or at the cash open.'],
 ['Give each execution a sign','A trade lifting the offer adds its quantity. A trade hitting the bid subtracts it. Use an exchange aggressor flag when supplied. Otherwise the feed may infer direction from quotes and trade prices. Treat uncertain prints separately. A ten-contract fill counts ten, even though it appears on one line.'],
 ['Calculate a bar and then the running sum','If the opening minute includes 160 bought at the offer and 100 sold at the bid, volume is 260 and delta is +60. If the next minute has delta −90, the running sum from 09:30 becomes +60 − 90 = −30.'],
 ['Read the price response','Choose a reference before the open. Mark a push beyond it, how much traded on each side and whether price remained outside. Strong positive delta with a stalled high can fit replenishing sell orders. The same delta with continued higher prices is a very different outcome.'],
 ['Review without hindsight','Save your first observation before revealing the next bar. Record one result that would weaken it. A grade based on several versions of the same price move can count one piece of evidence repeatedly. Treat a checklist as a description of process.']
 ],
 cases:[
 ['Two screens disagree at 09:32','One chart shows −180 and a second shows −30. Both used the opening deltas of +60 and −90. Is a feed broken?','The first chart carried −150 into the open. Add +60 and subtract 90 to get −180. Resetting at the cash open starts the other at zero and gives −30. Their changes match.','Compare starting times, contract and classification before suspecting an error.'],
 ['One buying burst, two endings','Across two sample mornings, 300 contracts buy at the offer and 100 sell at the bid. On Monday price moves from 100 to 102. On Tuesday it touches 100.25 and returns to 100.','Each day has +200 delta. Monday advances eight quarter-point ticks. Tuesday manages one tick at most and finishes flat. Only Tuesday invites a closer look for selling that met the buyers.','Identical signed volume can accompany different results. The price path is independent evidence.']
 ],
 chart:['Opening flow, one minute at a time','contracts of signed volume',[['First minute',60],['Second minute',-90],['Two-minute sum',-30]],'Bars right of zero mean more contracts initiated by buyers. The last bar combines the first two. Do not add it again.'],
 flow:[['Map','Select a reference before 09:30.'],['Count','Sign the fills and sum them.'],['Compare','Measure distance and time beyond the line.'],['Review','What outcome would change your view?']],
 trap:['A rising CVD means more people own long positions.','CVD counts initiated contracts. A buyer could be closing a short. The other side also traded, and neither account’s inventory is visible here.'],
 memory:'Who hurried? How far did price go? Did it stay there?',
 check:['CVD begins at +40. During the next bar 70 contracts lift offers and 125 hit bids. Where does CVD finish?','−15','−55','+95','The bar delta is 70 − 125 = −55. Add that to the starting +40 to get −15.'],
 refs:[delta,prints,micro,['NYSE · Core stock market trading hours and holidays','https://www.nyse.com/markets/hours-calendars']]
},
'a-overnight': {
 plain:'Overnight high and low are the most and least paid during a chosen interval before the cash open. Overnight inventory is a guess about who may feel pressure at the open. The price extremes are measurable. The guess needs testing.',
 story:'Picture a shop selling most tickets above yesterday’s price before the main doors open. Some early buyers might regret paying more if tickets become cheaper. Others have already resold or have another reason to hold. Receipts alone cannot identify who still owns a ticket.',
 terms:[['Overnight range','Highest minus lowest traded price over a named overnight window.'],['Settlement reference','An exchange-determined price for the previous trading day. It may differ from the last traded price.'],['Overnight inventory proxy','A repeatable measurement, such as the fraction of overnight volume above settlement, used to study a positioning hypothesis.']],
 steps:[
 ['Specify the boundaries','For this exercise start at 18:00 New York time on the prior evening and stop just before 09:30 the next trading morning. Use the same expiry throughout and check the actual trading calendar for holidays. A chart set to a different time zone can silently move your boundary.'],
 ['Mark the three reference prices','Draw the overnight high, low and prior settlement. Record the open relative to all three. A price can be above settlement and still sit near the bottom of a wide overnight range. These comparisons answer different questions.'],
 ['Count volume consistently','Keep separate counts above, below and exactly at settlement. Here, include equal-price trades in total volume only. Divide the above count by total contracts. If no contracts traded, the result is unavailable. Counting minutes would measure time instead.'],
 ['Compare two possible openings','An open that holds above the overnight high with continuing business there weakens the idea of an immediate return. A failed test and renewed trading below settlement could put some earlier buyers under pressure. Either path can occur after the same overnight distribution.']
 ],
 cases:[
 ['A high share above settlement','Settlement was 20,000. Overnight, 600 contracts traded above it, 160 below and 40 exactly on it. How much business was higher?','The denominator is 600 + 160 + 40 = 800. The share above is 600 ÷ 800 = 75%. Excluding equal prints would give about 78.95%, which is a different rule.','You can report where the volume occurred. You cannot report that 75% of traders remain long.'],
 ['A higher open near the low','The high is 20,080, the low 20,000, prior settlement 19,990 and opening price 20,008. How high is the open?','It is 18 points above settlement, yet only eight points above the low. Eight divided by the 80-point range is 10%. The open is in the bottom tenth of that range.','Specify the comparison before calling the open strong. The prior reference and range position tell different stories.']
 ],
 chart:['Where did the 800 contracts trade?','contracts by location',[['Above settlement',600],['At settlement',40],['Below settlement',160]],'All three bars form the denominator. The first bar accounts for three quarters of the total. Each contract traded has both sides.'],
 flow:[['Fix the clock','State the window and expiry.'],['Mark levels','High, low and settlement.'],['Count trades','Separate above, equal and below.'],['Test the idea','Track the open independently.']],
 trap:['Most overnight trading was above settlement, so the open must fall.','Positions can be hedged or already closed. New participants may also accept higher prices. Look for the subsequent response.'],
 memory:'You can locate the trades. You cannot see everyone’s remaining position.',
 check:['A session has 200 contracts above settlement, 100 equal and 100 below. Using all trades, what share traded above?','50%','66.7%','75%','Only 200 of 400 traded strictly above. The equal prints stay in the denominator.'],
 refs:[book,micro,['CME Group · NQ contract details and trading times','https://www.cmegroup.com/markets/equities/nasdaq/e-mini-nasdaq-100/specs.html']]
}
});
})();
