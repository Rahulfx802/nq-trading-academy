/* Level 5: Auction market theory and order flow */
L('a-amt', 5, 'Intermediate', ['m24'], 'Auction Theory', 'Auction Market Theory, Balance and Acceptance', {
what: 'Auction Market Theory treats the market as a continuous two-way auction that moves price to find trade. Market-generated information is what price, time and volume themselves reveal.',
how: ['Balance: price rotates in a range because both sides accept it. Imbalance: price moves directionally to find a new area.', 'Acceptance: price stays and volume builds outside the old area. Rejection: price returns quickly with little trade.', 'Price advertises opportunity, time regulates it, volume measures success.'],
why: 'It turns “up or down” into “is the market accepting this price?”.',
math: ['A measurable rule makes it testable, for example: acceptance = two consecutive 30-minute closes outside value.', 'Value area ≈ 70% of volume or TPOs around the busiest price.'],
eg: 'Price breaks value high 21,100, holds above for an hour and builds volume: acceptance. It pokes to 21,130 and is back inside in five minutes: rejection.',
nq: 'NQ overshoots often, so define acceptance by time and volume, not a few points.',
use: 'In balance, consider fading edges; in imbalance, consider following. Decide which first.',
myth: 'The 70% figure is a convention, not a law.',
limits: 'Judgment is needed; two traders can label a day differently.',
fails: 'News can flip balance into trend with no warning.',
ex: 'Write your own acceptance rule in one sentence.', ans: 'Any precise, checkable rule, such as two 30-minute closes beyond value.',
quiz: [['Acceptance is shown by', ['Time and volume at new prices', 'One tick beyond a level', 'A headline'], 0, 'Staying there.'], ['Balance means', ['Two-sided rotation', 'A crash', 'No trading'], 0, 'Range.']],
read: ['dalton', 'mind'] });

L('a-overnight', 5, 'Intermediate', ['f-sessions', 'm26'], 'Overnight Inventory', 'Overnight Inventory, Overnight High and Low', {
what: 'Overnight inventory is an auction-market heuristic describing trade above or below prior settlement; it does not measure net futures positions (every contract has a long and a short). Overnight high and low are its extremes.',
how: ['If nearly all overnight trade sat above the prior settlement, inventory is described as net long.', 'At the open, one-sided inventory may be taken off, pushing price back, or it may be supported by new buyers.', 'The overnight extremes are obvious reference prices where orders gather.'],
why: 'It frames the first minutes of the cash session.',
math: ['Share of the overnight PRICE RANGE above settlement (not volume or position share) = (overnight high − settlement) ÷ (overnight high − overnight low), limited to 0–100%.'],
eg: 'Settlement 21,000, overnight 20,990–21,150: share = 150 ÷ 160 = 94% of the range lies above settlement; actual volume and net trader positions are unknown.',
nq: 'With wide overnight ranges, the NQ open often tests one extreme early.',
use: 'Ask: does the open liquidate the inventory or build on it?',
myth: 'Long inventory does not require a selloff.',
limits: 'It is inferred from price, not from real positions.',
fails: 'On strong news days, inventory never corrects.',
ex: 'Settlement 100, range 95–105. Share of price range above settlement?', ans: '50%, neutral.',
quiz: [['Inventory is measured against', ['Prior settlement', 'Last year', 'VIX'], 0, 'Common reference.'], ['It is', ['An estimate', 'Exchange-reported positioning', 'A guarantee'], 0, 'Inferred.']],
read: ['dalton'] });

L('a-developing', 5, 'Advanced', ['m25'], 'Composites & Naked POC', 'Composite Profiles, Developing POC and Value, Naked POCs', {
what: 'A composite profile combines several sessions. The developing POC and value area are today’s values as they change. A naked POC is an earlier session’s POC not traded at since.',
how: ['Composites reveal larger balance areas that one day hides.', 'A migrating developing POC shows value following price; a static one while price moves suggests the move is not yet accepted.', 'Naked POCs are reference prices some traders expect to be revisited.'],
why: 'Longer context prevents trading a one-day level into a much bigger one.',
math: ['Volume POC = price with maximum volume; TPO POC = price with most TPOs.', 'Value area: start at the POC and add the larger neighbouring prices until about 70% of volume is included.'],
eg: 'Price rallies 100 points but developing POC stays at the morning level until 1 PM, then jumps: that is when value moved.',
nq: 'Roll adjustments change old NQ profile prices.',
use: 'State the composite period before using it.',
myth: 'Naked POCs need not be revisited.',
limits: 'Results depend on chosen start date and data.',
fails: 'After a regime shift, old composites matter little.',
ex: 'Volumes: 100→20, 101→50, 102→30. POC?', ans: '101.',
quiz: [['A naked POC is', ['Untested since it formed', 'Always a reversal', 'A news event'], 0, 'Not revisited.'], ['Developing POC moving up means', ['Heaviest volume price is shifting up', 'Guaranteed rally', 'Nothing traded'], 0, 'Value migration.']],
read: ['dalton'], demo: 'devpoc' });

L('a-nodes', 5, 'Intermediate', ['m25'], 'Nodes & Excess', 'HVN, LVN, Single Prints, Poor Highs/Lows and Excess', {
what: 'HVN and LVN are high and low volume areas. Single prints are prices touched by only one TPO period. A poor high or low is flat, with several TPOs at the extreme. Excess is a sharp rejection tail.',
how: ['An HVN records relatively heavy trading in a price region. Later reactions vary.', 'An LVN has relatively little volume. A single print records one time bracket, which can include many contracts.', 'Excess suggests the auction finished at that end; a poor extreme suggests it may not have.'],
why: 'They describe where trade was efficient and where it was not.',
math: ['A tail is usually counted when at least two single TPOs sit at an extreme.'],
eg: 'Low touched by three periods at exactly the same price: a poor low. Low with a 40-point single-print tail: excess.',
nq: 'NQ’s wide ranges make coarse TPO rows easier to read; fix the row size.',
use: 'Use as references and targets, with a stop based on the thesis.',
myth: 'Poor highs are not guaranteed to be taken out.',
limits: 'Row size changes what appears.',
fails: 'Some single prints remain unfilled for months.',
ex: 'Which suggests stronger rejection: a long tail or a flat top?', ans: 'The long tail.',
quiz: [['An LVN reflects', ['Little trade', 'Heavy agreement', 'A dividend'], 0, 'Thin volume.'], ['A poor high is', ['Flat with repeated prints', 'A long tail', 'A gap'], 0, 'Unfinished look.']],
read: ['dalton', 'mind'],
fig: { type: 'profile', title: 'Illustrative profile: two HVNs, one LVN, a tail', rows: [['21,140', 1], ['21,130', 1], ['21,120', 4], ['21,110', 8], ['21,100', 9], ['21,090', 5], ['21,080', 2], ['21,070', 5], ['21,060', 7], ['21,050', 4]], marks: { '21,100': 'HVN', '21,080': 'LVN', '21,060': 'HVN', '21,140': 'tail' } } });

L('a-avwap', 5, 'Intermediate', ['m4'], 'Anchored VWAP', 'Anchored VWAP', {
what: 'Anchored VWAP is the volume-weighted average price starting from an event you choose: a swing, a release, the week’s open.',
how: ['Same formula as VWAP, different start point.', 'It approximates the average price paid since the event.', 'Price above it means the current price is above the volume-weighted transaction average; actual open buyers’ cost basis and profit are unknown.'],
why: 'Events reset positioning, and a daily VWAP forgets them.',
math: ['AVWAP = Σ(price × volume) ÷ Σ volume from the anchor.', '100×10, 102×30, 101×10: (1000+3060+1010) ÷ 50 = 101.4.'],
eg: 'Anchored at a CPI release, price retests the line two hours later and holds: the level held in this hypothetical example; it does not identify who defended it.',
nq: 'Useful anchors: 8:30 data, FOMC 2:00, weekly open, earnings of heavyweights.',
use: 'Choose anchors before seeing whether they “work”.',
myth: 'It is not support by itself.',
limits: 'Any line can be made to fit by moving the anchor.',
fails: 'In chop, price crosses it repeatedly.',
ex: 'Trades 10×1 and 20×3. VWAP?', ans: '(10 + 60) ÷ 4 = 17.5.',
quiz: [['The anchor is', ['A chosen start point', 'The close always', 'A strike'], 0, 'Event-based.'], ['VWAP weights prices by', ['Volume', 'Time only', 'Spread'], 0, 'Volume.']],
read: ['dalton'], demo: 'avwap' });

L('a-footprint', 5, 'Advanced', ['m3'], 'Footprint & Imbalance', 'Footprint Charts, Bid/Ask Imbalance and Delta', {
what: 'A footprint chart shows volume traded at the bid and at the ask at each price inside a bar. Delta is ask volume minus bid volume; CVD is its running total.',
how: ['Trades at the ask are counted as aggressive buying, at the bid as aggressive selling.', 'A diagonal imbalance compares ask volume at one price with bid volume one tick below.', 'Stacked imbalances are several in a row.'],
why: 'It shows who was aggressive, which candles hide.',
math: ['Delta = ask volume − bid volume.', 'Imbalance ratio = ask(P) ÷ bid(P − tick); 3:1 is a common setting, not a rule.'],
eg: 'Ask 90 at 100.25 against bid 25 at 100.00: 3.6 to 1 buying imbalance.',
nq: 'NQ footprints are thin per price; many traders group ticks.',
use: 'Read it at a pre-chosen level, not everywhere.',
myth: 'Positive delta does not mean price must rise.',
limits: 'Every trade has a buyer and seller; delta only marks the initiator, and data feeds differ.',
fails: 'Passive sellers can absorb strong positive delta.',
ex: 'Ask 300, bid 420. Delta?', ans: '−120.',
quiz: [['Delta is', ['Ask volume − bid volume', 'Price change', 'Open interest'], 0, 'Aggressor difference.'], ['Diagonal imbalance compares', ['Ask with bid one tick lower', 'Two days', 'Calls and puts'], 0, 'Diagonal.']],
read: ['cmeFaq'], demo: 'footprint' });

L('a-absorb', 5, 'Advanced', ['a-footprint'], 'Absorption & Traps', 'Absorption, Exhaustion and Trapped Traders', {
what: 'Absorption is aggressive volume met by passive orders without price progress. Exhaustion is aggression drying up. Trapped traders may have entered a break that failed and may exit; identities and future actions are inferred.',
how: ['Absorption: large delta, little movement.', 'Exhaustion: each new extreme comes with less volume and delta.', 'A break and quick return may leave recent entrants under pressure. Their exits could add to a reverse move.'],
why: 'These describe the moment one side’s effort stops working.',
math: ['For equal windows, divide 100 times the absolute midpoint move in ticks by absolute delta. A smaller result means less movement per 100 net contracts. Skip small or nearly balanced samples.'],
eg: '1,500 net buy delta at the high adds 2 points, after 1,500 earlier moved 25. Then price drops below the break: some breakout buyers may be trapped.',
nq: 'In replay, compare tests at overnight extremes and value edges with equally active periods in the middle of the range.',
use: 'Require the price response, not only the footprint.',
myth: 'Big volume at a high is not always absorption; it can precede continuation.',
limits: 'A stall can be observed as it happens. Subsequent trading helps distinguish a pause from rejection.',
fails: 'The passive side can be overrun and the trend continues.',
ex: 'New high on much lower volume and delta. Which pattern?', ans: 'Possible exhaustion.',
quiz: [['NQ tests yesterday’s high. CVD rises sharply for three minutes but price barely moves. Which interpretation fits best?', ['Resting offers may be absorbing market buys', 'Buyers have established value above the high', 'Aggressive buyers are withdrawing as the high approaches'], 0, 'Buyers are still crossing the spread. Watch for replenishment and rejection before inferring a trap.'], ['Which observation most challenges the trapped-long thesis after a breakout?', ['Volume builds above the high and a retest holds', 'Price closes back inside the prior range', 'Heavy buying produces a second stalled push'], 0, 'Sustained acceptance is stronger counterevidence than a brief print.']],
read: ['dalton'],
fig: { type: 'line', title: 'Illustrative absorption: delta climbs, price stalls', x: ['1', '2', '3', '4', '5', '6', '7'], series: [['Price (scaled)', [10, 22, 34, 40, 41, 41, 33]], ['Cumulative delta (scaled)', [8, 18, 28, 38, 48, 58, 52]]] } });

L('a-dom', 5, 'Advanced', ['s-depth'], 'DOM & Heatmaps', 'DOM, Heatmaps and Reading Liquidity', {
what: 'The DOM (depth of market) is a price ladder of resting bids and offers. A heatmap plots that depth through time.',
how: ['Watch whether size is added, pulled or filled as price approaches.', 'Bright bands show persistent displayed orders.', 'Thin displayed areas can allow fast movement, but hidden or replenishing liquidity may intervene.'],
why: 'It is the closest view of orders before they trade.',
math: ['Stacking and pulling = change in resting size at a price, excluding fills.'],
eg: '200 offered at a level: 180 trade and price breaks (real, consumed). Or 200 vanish untouched (pulled).',
nq: 'NQ moves fast enough that DOM reading needs heavy practice; replay first.',
use: 'Confirm at your level; do not scalp every flicker.',
myth: 'A bright band is not a magnet or a wall by necessity.',
limits: 'Hidden orders are invisible and displayed ones can be fake intent.',
fails: 'During releases the book empties and reading is nearly useless.',
ex: 'Size disappears before price arrives. Traded or pulled?', ans: 'Pulled.',
quiz: [['A heatmap shows', ['Depth over time', 'Company revenue', 'Option greeks'], 0, 'Book history.'], ['Around 8:30 releases depth', ['Often thins', 'Always doubles', 'Freezes'], 0, 'Liquidity is withdrawn.']],
read: ['cmeFaq'], demo: 'book' });
