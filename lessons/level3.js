/* Level 3: Institutional market structure */
L('s-breadth', 3, 'Intermediate', ['f-family'], 'Breadth & A/D', 'Market Breadth and the Advance/Decline Line', {
what: 'Breadth measures how many stocks take part in a move. The Advance/Decline (A/D) line is the running total of advancing minus declining stocks.',
how: ['For the conventional daily A/D line, count stocks above and below their prior close once each day. Intraday net advances can be tracked separately; do not repeatedly add cumulative snapshots to the daily line.', 'A rising index with a rising A/D line is broad participation. A rising index with a falling line is carried by a few large names.', 'Related measures: percentage of stocks above a moving average, new highs minus new lows.'],
why: 'Narrow advances depend on a handful of stocks and can be fragile.',
math: ['Net advances = advancers − decliners.', 'A/D line_t = A/D line_t−1 + net advances_t.', 'Breadth ratio = advancers ÷ (advancers + decliners).'],
eg: 'Index up 0.8% with 35 Nasdaq-100 advancers and 65 decliners: the gain is concentrated.',
nq: 'For NQ look at Nasdaq-100 breadth itself, not only the whole exchange.',
use: 'Confirmation: breadth agrees with price. Warning: repeated divergence.',
myth: 'Divergence is not a sell signal by itself; it can last for months.',
limits: 'Exchange-wide A/D includes many instruments unrelated to NQ.',
fails: 'Mega-cap earnings can drive the index far while breadth stays weak.',
ex: 'Advancers 70, decliners 30, previous line 500. New value?', ans: '540.',
quiz: [['Index up, A/D line down suggests', ['Narrow leadership', 'Broad strength', 'A data error'], 0, 'Few stocks carry it.'], ['A/D line is', ['Cumulative net advances', 'Volume only', 'An interest rate'], 0, 'A running total.']],
read: ['nasdaqidx'], demo: 'internals' });

L('s-tick', 3, 'Intermediate', ['s-breadth'], 'TICK, TRIN, Volume', 'NYSE and Nasdaq TICK, TRIN and Up/Down Volume', {
what: 'TICK is the number of stocks whose last trade was higher minus those whose last trade was lower, right now. TRIN (Arms Index) compares the advance/decline ratio with the up/down volume ratio.',
how: ['NYSE TICK and Nasdaq TICK are separate, with different typical ranges.', 'Extreme TICK readings show many stocks being hit in the same instant, often by basket programs.', 'Up/down volume usually sums volume in advancing versus declining issues, rather than identifying trade aggressors.'],
why: 'They describe what the stocks underneath the future are doing this minute.',
math: ['TICK = upticking issues − downticking issues.', 'TRIN = (advancers ÷ decliners) ÷ (up volume ÷ down volume).', 'TRIN above 1: declining stocks get more volume per stock than advancers.'],
eg: 'Advancers 2,000, decliners 1,000, up volume 1.5bn, down volume 1.5bn: TRIN = 2.0 despite more advancers.',
nq: 'Nasdaq TICK includes thousands of small stocks, so confirm with Nasdaq-100 breadth.',
use: 'On trend days TICK stays mostly one side of zero; on balance days it swings both ways. Treat thresholds as things to calibrate, not constants.',
myth: 'An extreme reading is not automatically a reversal; it can start a trend.',
limits: 'Values differ between data vendors, and TICK is noisy.',
fails: 'Thin midday trade produces swings with little meaning.',
ex: 'Advancers 1,500, decliners 1,500, up volume 2bn, down volume 1bn. TRIN?', ans: '1 ÷ 2 = 0.5, volume favours advancers.',
quiz: [['TRIN of 0.6 indicates', ['Volume favouring advancing stocks', 'Volume favouring decliners', 'No trading'], 0, 'Below 1.'], ['TICK measures', ['Instant upticks minus downticks', 'Futures tick value', 'Daily close'], 0, 'A snapshot.']],
read: ['nasdaqidx'], demo: 'trin' });

L('s-rotation', 3, 'Intermediate', ['s-breadth'], 'Weighting & Rotation', 'Equal vs Cap Weight, Sector Rotation and Relative Strength', {
what: 'A cap-weighted index gives large companies more influence; an equal-weighted one treats each alike. Rotation is money moving between sectors. Relative strength compares one asset with another.',
how: ['Compare the Nasdaq-100 with its equal-weight version to see whether leaders or the average stock are driving.', 'Defensive sectors (utilities, staples, health) leading growth sectors suggests caution.', 'A ratio chart such as NQ/ES rises when NQ outperforms.'],
why: 'It shows what kind of risk appetite sits behind a move.',
math: ['Cap-weighted return = Σ weight × return.', 'Equal-weighted return = Σ return ÷ N.', 'Relative strength = price A ÷ price B.'],
eg: 'One 40% stock up 3% and four 15% stocks down 0.5%: cap-weighted +0.9%, equal-weighted +0.2%.',
nq: 'A few companies hold a large share of Nasdaq-100 weight, so check their charts.',
use: 'Prefer trading the stronger index long and the weaker short, in plans that call for it.',
myth: 'Relative strength can be positive while both assets fall.',
limits: 'Sector labels hide differences inside each sector.',
fails: 'Rotation signals reverse quickly around month-end rebalancing and news.',
ex: 'NQ −0.5%, ES −1.2%. Which shows relative strength?', ans: 'NQ, though both fell.',
quiz: [['Equal-weight lagging badly means', ['Large names are carrying the index', 'Small names lead', 'No difference'], 0, 'Concentration.'], ['A rising NQ/ES ratio means', ['NQ outperforming', 'ES outperforming', 'Both flat'], 0, 'Numerator stronger.']],
read: ['nasdaqidx'],
fig: { type: 'bars', title: 'Example: one day, five stocks (% return)', data: [['Big (40%)', 3], ['B', -0.5], ['C', -0.5], ['D', -0.5], ['E', -0.5], ['Cap-wt', 0.9], ['Equal-wt', 0.2]] } });

L('s-accum', 3, 'Advanced', ['m24'], 'Accumulation', 'Institutional Accumulation and Distribution', {
what: 'Accumulation is building a large position over time; distribution is reducing one. Large orders are usually split to limit market impact.',
how: ['Execution algorithms slice orders by time, volume (VWAP) or participation rate.', 'Clues include repeated defence of a price area, high volume with little progress, and closes near the high or low of the range.', 'Form 13F is a delayed snapshot of certain reportable long holdings, not the complete institutional book.'],
why: 'Large persistent flow can shape a range or a trend.',
math: ['Money flow multiplier = ((C − L) − (H − C)) ÷ (H − L).', 'Money flow volume = multiplier × volume; the A/D (accumulation) line is its running total.'],
eg: 'High 110, low 100, close 108: multiplier +0.6, so the indicator assigns +0.6 × volume as money-flow volume; this is not actual institutional buying.',
nq: 'Index futures flow mixes hedging, speculation and arbitrage, so intent is hard to read.',
use: 'Treat it as a hypothesis: note the area, then require acceptance above or below.',
myth: 'High volume does not reveal whether institutions bought or sold; every trade has both.',
limits: 'Public depth and prints do not reliably identify the beneficial owner or motivation.',
fails: 'A range that looks like accumulation can resolve downward.',
ex: 'High 50, low 40, close 41, volume 1,000. Money flow volume?', ans: 'Multiplier −0.8, so −800.',
quiz: [['13F filings are', ['Real time', 'Delayed quarterly snapshots', 'Daily'], 1, 'Due 45 days after quarter end.'], ['A close near the low gives a multiplier that is', ['Positive', 'Negative', 'Zero'], 1, 'Distribution side.']],
read: ['sec13f'] });

L('s-depth', 3, 'Advanced', ['f-liquidity'], 'Depth & Icebergs', 'Resting Liquidity, Market Depth, Iceberg and Hidden Orders', {
what: 'Resting liquidity is unfilled limit orders waiting in the book. Depth is how much rests at each price. An iceberg order shows only part of its size; hidden liquidity is size you cannot see.',
how: ['The exchange book updates as orders are added, changed, cancelled and filled.', 'Orders at a price are usually filled in time priority for CME equity index futures.', 'When the displayed part of an iceberg fills, another slice appears, so traded volume exceeds what was shown.'],
why: 'What you see is only part of what will trade.',
math: ['Book imbalance = (bid size − ask size) ÷ (bid size + ask size).', 'Refill clue: volume traded at a price much larger than the maximum displayed there.'],
eg: '5 lots offered, 80 bought at the offer with no price progress: replenishing or hidden sellers are one possible explanation.',
nq: 'NQ’s displayed depth per level is thin compared with ES, so it moves through levels faster.',
use: 'Watch what happens when price arrives, not where large orders sit beforehand.',
myth: 'A large resting order is not a guaranteed wall.',
limits: 'Level 2 shows aggregated size; identity and intent are unknown.',
fails: 'Orders can be pulled in milliseconds.',
ex: 'Bids 120, asks 80. Imbalance?', ans: '(120 − 80) ÷ 200 = +0.2.',
quiz: [['An iceberg order', ['Displays only part of its size', 'Is illegal', 'Cannot fill'], 0, 'Legal order type.'], ['Depth can', ['Be cancelled at any time', 'Never change', 'Guarantee fills'], 0, 'Orders are pulled.']],
read: ['cmeFaq'], demo: 'book' });

L('s-auctions', 3, 'Advanced', ['f-sessions'], 'Open & MOC Imbalances', 'Opening Auction and Market-on-Close Imbalances', {
what: 'An auction imbalance is the excess of buy or sell interest that cannot be paired at the current reference price before a stock exchange auction.',
how: ['Exchanges publish paired shares, imbalance side and size and an indicative price, so others can offer the other side.', 'Nasdaq publishes from 9:25 for the open and 3:50 for the close; NYSE general MOC/LOC order-entry cutoff is 3:50 ET, with exceptions for offsetting significant imbalances.', 'Index rebalances, expirations and month-end create very large closing flows.'],
why: 'Big imbalances can move index heavyweights, and so NQ, in minutes.',
math: ['Imbalance = buy interest − sell interest at the reference price.', 'Relative size = imbalance value ÷ typical closing auction value.'],
eg: 'A $2bn net buy imbalance when $0.5bn is typical is four times normal and worth noting.',
nq: 'NQ often becomes more volatile from 3:50 to 4:00 ET.',
use: 'Reduce or manage size around the publication time unless the plan is built for it.',
myth: 'The first published imbalance is not the final one; offsetting orders arrive.',
limits: 'Full imbalance data needs a subscription; social-media figures may be late or wrong.',
fails: 'Price often moves before publication, then reverses on the news.',
ex: 'Why can a buy imbalance be followed by a fall?', ans: 'It may have been anticipated, or offsetting sellers arrived.',
quiz: [['Nasdaq closing imbalance data begin', ['3:50 ET', '2:00 ET', '4:05 ET'], 0, 'Ten minutes before the close.'], ['Indicative price is', ['A guide that can change', 'Final', 'Yesterday’s close'], 0, 'It updates.']],
read: ['cross'] });

L('s-manipulation', 3, 'Intermediate', ['s-depth'], 'Spoofing', 'Spoofing and Order-Book Manipulation', {
what: 'Spoofing is placing orders you intend to cancel before execution in order to mislead others. It is illegal in US futures and securities markets.',
how: ['A trader shows large size on one side to suggest pressure, fills a smaller genuine order on the other side, then cancels the large one.', 'Layering does this across several price levels.', 'The Dodd-Frank Act made spoofing in futures expressly unlawful; the CFTC and Department of Justice have brought cases with large penalties.'],
why: 'It teaches not to trust displayed size alone.',
math: ['Surveillance looks at measures such as cancel-to-fill ratios and order lifetime. A high ratio alone is not proof: market makers cancel constantly.'],
eg: '500 lots appear three ticks below, price lifts, the 500 vanish as price approaches: possibly spoofing, possibly an honest change of mind.',
nq: 'Electronic surveillance does not make every book honest in the moment.',
use: 'Weight executed volume above displayed volume.',
myth: 'Cancelling an order is not illegal; intent at entry is what matters.',
limits: 'You cannot determine intent from a heatmap.',
fails: 'Assuming every pulled order is manipulation leads to seeing plots everywhere.',
ex: 'Which is stronger evidence: large displayed bids, or large sells absorbed at that price?', ans: 'The absorbed trades, since they actually executed.',
quiz: [['Spoofing is defined by', ['Intent to cancel before execution', 'Order size', 'Trading fast'], 0, 'Intent.'], ['In US futures it is', ['Legal', 'Unlawful', 'Unregulated'], 1, 'Banned by statute.']],
read: ['cftc'] });

L('s-confirm', 3, 'Advanced', ['s-tick', 's-rotation'], 'Internals vs NQ', 'Using Internals to Confirm or Contradict NQ', {
what: 'Internals are measurements of the underlying stocks. Confirmation means they agree with NQ’s move; contradiction means they do not.',
how: ['Choose a few: Nasdaq-100 breadth, TICK, up/down volume, semiconductors or mega-caps versus the index, VXN.', 'At a price level, ask whether participation expanded on the break.', 'Record the reading before knowing the outcome, so you can test whether it helps.'],
why: 'It adds information that the NQ chart does not contain.',
math: ['A simple score: +1 per agreeing internal, −1 per disagreeing. With four internals the range is −4 to +4.'],
eg: 'Confirmed: NQ breaks the overnight high, 75 of 100 stocks advance, TICK holds above zero, VXN falls. Contradicted: NQ makes a new high, breadth is 45/100, semiconductors lag, VXN rises.',
nq: 'Heavyweights can lift NQ alone; check whether that is the case.',
use: 'Use confirmation to hold longer and contradiction to reduce size or demand more evidence.',
myth: 'Internals do not lead price reliably; often they move together.',
limits: 'Indicators overlap, so four readings are not four independent votes.',
fails: 'A divergence can resolve by internals catching up, not price falling.',
ex: 'Breadth +, TICK +, semiconductors −, VXN − (rising). Score?', ans: '0: mixed.',
quiz: [['A contradiction is best used to', ['Demand more evidence', 'Double size', 'Ignore risk'], 0, 'Caution.'], ['To know if internals help you', ['Log readings before outcomes and test', 'Trust memory', 'Count winners only'], 0, 'Evidence.']],
read: ['nasdaqidx'], demo: 'internals' });
