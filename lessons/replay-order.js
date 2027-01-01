// Each record tracks a named quantity in two comparable four-stage examples.
Object.assign(window.REPLAYS,{
'a-absorb':[
 'What happens when the bid keeps coming back?', 'Last trade · NQ points',
 'A bid is a waiting order to buy. Sellers hit the bid for 150 contracts every five seconds. Who keeps price from falling, and for how long?',
 ['Start','5 sec','10 sec','15 sec'],
 ['Buyers refill',[20000,20000,20000,20000],[
 'The highest visible buying price is 20,000. The last trade is there too. Just 150 contracts are showing on the bid.',
 'Sellers take all 150 at 20,000. Another 150 appear at the same price. The last trade has moved zero ticks.',
 'A second burst takes 150. More bids appear. Buyers have met 300 contracts of selling without requiring a lower price.',
 'Another 150 trade here. Sellers initiated 450 in total and the price has barely budged. This fits absorption by buyers. There is still no evidence of a bounce.']],
 ['Bid runs out',[20000,20000,19999.75,19999.25],[
 'Begin with the identical quote. There are 150 contracts at 20,000 and more bids below it.',
 'The first 150 trade at 20,000. No new buyer replaces them there. The last trade still says 20,000 even as the next bid drops.',
 'The next 150 trade at 19,999.75. The last trade is now one tick lower.',
 'Only 50 are available at 19,999.50. The last 100 sell at 19,999.25. The same 450 sells now move the price three ticks. Available bids made the difference.']],
 ['The last trade can lag behind the quote','A last-traded price stays on screen until another execution occurs. Watch the best bid and ask between fills. In the second path the original bid disappeared before the next trade printed lower. For evidence of absorption, look for continued executions near the level and replacement orders. A frozen last price during silence tells you very little.']
],
'a-dom':[
 'Did the queue trade or disappear?', 'Contracts displayed at the 100 bid',
 'You see 200 contracts waiting to buy at 100. Compare two recordings of the same order book. Both end with 20 left. Did the same amount trade?',
 ['Snapshot','Update 1','Update 2','Update 3'],
 ['Sells hit the bid',[200,130,70,20],[
 'A bid for 200 is the starting queue. Assume you see all updates and no new orders join.',
 'A seller trades 70 with waiting buyers. The tape reports 70 and the queue falls to 130.',
 'Another 60 trade, leaving 70. The tape now accounts for 130 executed contracts at this level.',
 'The final 50 trade, leaving 20. Here the tape explains all 180 contracts that disappeared.']],
 ['Buyers cancel',[200,190,45,20],[
 'The same 200 contracts are displayed. No new orders join on this path either.',
 'Only 10 sell into the bid. The tape shows 10 and the book shows 190.',
 'Orders for 145 are withdrawn. The bid falls from 190 to 45 with no corresponding trade.',
 'Five trade and 20 more are withdrawn. The tape shows just 15 executed. Cancellations explain the other 165. The same final depth hid a different history.']],
 ['Queue accounting','Write down starting size, add new displayed orders, then subtract cancellations and executions at that same price. The result should match the final visible quantity if the feed captured every event. A snapshot feed can merge changes, and hidden size may refresh during a burst. Treat any unexplained difference as a reason to inspect the data.']
],
'a-footprint':[
 'How a footprint cell changes as fills arrive','Running delta · contracts',
 'Watch one price inside one bar. The left count is volume sold at the bid. The right count is volume bought at the ask. How can both bars trade 200 contracts and finish with opposite signs?',
 ['First fill','Second fill','Third fill','Close'],
 ['Late buyers',[ -20,-50,40,100],[
 'Read 20 × 0. A seller initiates 20. Delta is right minus left, so 0 − 20 = −20.',
 'Another 30 sell here. The row is 50 × 0 and the net is −50.',
 'The quote moves and buyers lift 90 offers here. At 50 × 90 the running difference becomes +40.',
 'Another 60 buy. The row ends 50 × 150. Its 200 total contracts carry +100 delta. Earlier selling is still in the count.']],
 ['Late sellers',[-20,-50,-100,-100],[
 'The first 20 contracts were sold at the bid. There is no way to infer the final sign from one fill.',
 'Another 30 sell here. Both paths have exactly the same 50 × 0 row so far.',
 'A further 50 sell. The row reads 100 × 0. Delta falls to −100.',
 'The last burst adds 50 to each side at different moments. The row ends 150 × 50. Volume doubled from 100 to 200, yet the net stayed at −100.']],
 ['Delta as a share of volume','For a row with classified volume, divide its delta by the sum of the two sides. The first close is +100 ÷ 200 = +50%. The second is −50%. A tiny 0 × 2 row scores +100% on only two contracts. Check both the fraction and the amount before comparing rows. Skip empty rows.']
],
'a-avwap':[
 'How much can one new price move the average?','Anchored VWAP · price points',
 'The same four prices print in both markets. Change the number of contracts in the last trade. How far can that one trade move the average?',
 ['At 100','At 102','At 101','At 105'],
 ['Small final fill',[100,101,101,101.1],[
 'Start the anchor here. Thirteen contracts trade at 100. The first average is exactly 100.',
 'Thirteen contracts trade at 102. Equal quantities give those two prices equal weight. Their average is 101.',
 'Thirteen more trade at 101. There are now 39 contracts with an average of 101. A trade at the average leaves it unchanged.',
 'Only one trades at 105. It represents 1 of 40 contracts and sits 4 points above 101. The average rises by 4 ÷ 40 = 0.10.']],
 ['Large final fill',[100,101,101,103],[
 'Start at the identical anchor with 13 contracts at 100.',
 'Add 13 at 102. The combined price times quantity is 2,626. Divide by 26 to get 101.',
 'Add 13 at 101. The sum becomes 3,939 across 39 contracts, still averaging 101.',
 'This time 39 trade at 105. They have exactly the same weight as the entire earlier history. The average lands halfway between 101 and 105, at 103.']],
 ['Update VWAP in your head','Take the old average and add the gap from that average to the new price multiplied by the new quantity’s share of the updated total. With a lower new price the gap is negative. The updated average must sit between the old average and the new price. This gives you a quick way to catch arithmetic errors.']
],
'a-amt':[
 'Can two breakouts close at the same prices and mean different things?','Volume above 100 · % of total so far',
 'Price tests the old upper boundary at 100. Each interval trades 100 contracts. Use two five-minute closes above 100 and more than half of cumulative volume above it as a classroom acceptance rule.',
 ['2 min','5 min','7 min','10 min'],
 ['Business builds',[20,45,60,65],[
 'Only 20 of the first 100 contracts trade above 100. There is no completed five-minute bar yet.',
 'Another 70 trade above. That makes 90 of 200, or 45%. The first bar closes at 100.25.',
 'Of the next 100, 90 trade above. We have 180 of 300, or 60%. The second close is still unknown.',
 'A final 80 trade above. The second bar closes at 100.50. Both closes qualify and 260 of 400 contracts traded above, passing the example rule.']],
 ['Thin closes',[20,45,35,30],[
 'Again only 20 of the first 100 contracts trade above the boundary.',
 'Another 70 trade above. The first close is also 100.25. Nothing separates the two observations yet.',
 'Only 15 of the next 100 trade above. The cumulative count is 105 of 300, or 35%.',
 'Just 15 more trade above, yet the bar ends at 100.50. Identical closes hide that only 120 of 400 traded above. The evidence is mixed.']],
 ['What a close leaves out','A closing price records the last trade of a bar. A few contracts can determine it even if most activity took place somewhere else. For cumulative volume, add the counts before dividing. When intervals contain different quantities, a simple average of their percentages gives each interval the same weight and can reverse your conclusion.']
],
'm26':[
 'Where did the missing delta go?','Cumulative delta · contracts',
 'Both screens reset at the cash open and display the same trades. One feed cannot classify some executions. Watch the running total split apart.',
 ['09:30','09:31','09:32','09:33'],
 ['All classified',[0,60,-30,10],[
 'Reset both charts to zero at 09:30 New York time. The two charts cover the same contract.',
 '160 buy at the ask and 100 sell at the bid. Add 160 − 100 = +60.',
 'Now 50 buy and 140 sell. Add −90 to +60. The cumulative reading falls to −30.',
 'A final 100 buy and 60 sell. Add +40 to finish at +10. All 610 contracts were classified.']],
 ['Some unclassified',[0,60,30,70],[
 'The second screen also begins at zero. It leaves trades with unknown direction out of delta.',
 'All 260 contracts are identified. Both paths start with +60.',
 'The feed classifies 50 buys and only 80 of the 140 sells. Sixty trades have unknown direction. It subtracts just 30, leaving +30.',
 'The next +40 agrees on both feeds. This chart ends at +70. The missing 60 sells still affect the running total even though the latest minute matches.']],
 ['How to check classification coverage','Here 550 of 610 contracts had known direction on the second feed, about 90%. With only that feed, all 60 unknown contracts could have been buys or sells. The final +70 could represent a fully classified value anywhere from +10 to +130. Bound the uncertainty before treating two feeds as evidence of different trading.']
],
'a-overnight':[
 'Does a higher open hold its ground?','Last price · NQ points',
 'Settlement was 20,000. Overnight the low was 19,990 and the high 20,040. Both mornings open above that high at 20,045. Follow the next 15 minutes of New York trading.',
 ['09:30','09:35','09:40','09:45'],
 ['High holds',[20045,20040,20048,20055],[
 'The first price is 45 points above settlement and 5 above the overnight high. Those are different comparisons.',
 'Price returns exactly to 20,040. That is a test of the high. One touch tells us little about whether it will hold.',
 'The next observation is 20,048. Look for repeated trades above the old high and how much volume they carry.',
 'The last price is 20,055, up 10 from the open and 55 from settlement. This path weakens the idea of an immediate return into the old range.']],
 ['Back inside',[20045,20040,20015,19998],[
 'The same opening price is above the entire overnight range. It says nothing about who still holds positions.',
 'Price touches the overnight high. Both paths have lost five points from the opening print.',
 'The next price is 20,015, back inside the range. It is still 15 above settlement.',
 'At 19,998, price is down 47 from the open but only 2 below settlement. It remains 8 above the overnight low. Returning inside never required a test of the low.']],
 ['Separate the overnight gap from the opening move','Take the change from yesterday’s settlement to the cash open and add the change from that open to the latest price. Together they give the full change since settlement. On the second morning +45 and −47 combine to −2. A near-flat daily change can conceal substantial movement since the opening bell.']
]
});
