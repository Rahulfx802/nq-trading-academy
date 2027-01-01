// One additional application per stable lesson ID. Answers are shuffled by the quiz renderer.
(() => {
  const rows = `m0|Short two MNQ at 20,000. Cover at 20,005.25. Gross P&L?|−$21|−$42|−$10.50|A 5.25-point rise costs the short $2 per point per contract.
m1|Earnings rise 10% and P/E contracts from 20 to 18. Price change?|−1%|0%|+1%|Multiply 1.10 by 18/20.
f-products|Which holding is marked to daily cash settlement?|A long NQ future|A fully paid QQQ share|A fully paid tech stock|Futures are marked to settlement daily.
f-family|What offsets the point exposure of three long NQ contracts?|Short 30 MNQ|Short 12 MNQ|Short 60 MNQ|Three times $20 equals thirty times $2. Match expiries.
f-margin|Equity $2,500, maintenance $2,000, one long MNQ loses 300 points. Where is equity?|$100 below maintenance|$200 above maintenance|$300 below maintenance|The $600 loss leaves $1,900. House requirements may differ.
f-basis|Spot 20,000 and simple annual net carry 4%. Approximate fair basis for 90/360 years?|+200|+800|+50|Multiply spot by net carry and one quarter.
f-sessions|An NQ move at 08:30 ET conflicts with yesterday’s NDX close. First check?|Futures versus contemporaneous futures|Futures versus the stale index level|Cash closing auction order totals|The cash index close predates the announcement.
f-roll|Front closes at 20,000 and next month at 20,050. A raw splice switches contracts. What is known?|There is a 50-point calendar spread|Holders earned a 50-point return|The index rose 25 basis points|Changing the instrument can create an apparent return.
f-liquidity|Offer 10 at 100 and 20 at 100.25. A buy limit for 15 at 100 arrives. Assume unchanged quotes.|10 fill, 5 may rest|15 fill, 5 at 100.25|15 rest at the bid|The limit can cross but sets a ceiling.
s-auctions|Buy imbalance shrinks while matched quantity rises. Must buyers have cancelled?|No, new sellers could match|Yes, matched buys must fall|Yes, price must have dropped|Unpaired interest can fall as offsetting orders enter.
m2|A one-year zero-coupon bond pays 105 and costs 100. Annual effective yield?|5.00%|4.76%|5.25%|Divide the gain by the price paid.
m3|DV01 $120. Yield falls 7 bp. Approximate long P&L?|+$840|−$840|+$84|A long fixed-rate bond gains as yield falls.
m4|Nominal 10Y +12 bp, comparable real 10Y +17 bp. Breakeven change?|−5 bp|+5 bp|+29 bp|Nominal minus real is a spread with risk and liquidity components.
m5|Secured overnight rates jump at quarter-end while effective funds is stable. First investigate?|Dealer balance sheet capacity|A confirmed policy rate rise|A change in the CPI basket|Secured and unsecured markets can diverge.
m9|ECB surprises dovishly while the Fed holds. EURUSD falls. What could explain DXY strength?|The euro weight in the basket|A US surprise is necessary|A higher euro policy path|DXY can move from non-US news.
e-global|The yen rises and tech falls. What would strengthen a deleveraging interpretation?|Broader forced sales and funding stress|The same two closes on a weekly chart|A dollar index move measured in euros|Co-movement alone cannot identify liquidation.
e-conditions|Policy rate unchanged, borrowing spreads +80 bp, stocks down. Financial conditions?|Can tighten despite the hold|Must stay flat until the next hike|Must ease as asset prices fall|Private funding and wealth channels also matter.
m12|Expected inflation falls 50 bp with the nominal policy rate flat. Ex ante real rate?|Approximately +50 bp change|Approximately −50 bp change|Approximately zero change|Subtract expected inflation for a matching horizon.
m13|A 25 bp hike was fully priced. Futures now price fewer subsequent hikes. Which surprise matters?|A softer future policy path|An unexpected current increase|A lower current policy target|Separate the current action from guidance.
m14|Index 100 last January, 102 last February, 106 this January and 107 now. Annual rate now?|4.90%|6.00%|0.94%|Compare 107 with 102. Monthly prices can rise as annual inflation slows.
e-pce|A shelter shock lifts CPI more than PCE. Is that inconsistent?|Weights and scope can explain it|Both must have equal contributions|Core PCE excludes all housing costs|Compare relative importance and scope on like horizons.
e-gdp|Real GDP rises 1% quarter over quarter. Approximate compounded annual rate?|4.06%|1.00%|3.00%|Compound 1.01 over four quarters.
e-ism|A diffusion index rises from 42 to 48. Best reading?|Contraction became less widespread|Output rose by six percent|Activity returned to expansion|Under the conventional 50 threshold the balance remains negative.
m15|Jobs surprise +35k with −60k prior revisions. What is today’s surprise?|+35k|−25k|−60k|Earlier months affect the level path separately.
e-labour|60 employed and 4 searching. Two stop searching with no hires. New unemployment rate?|3.23%|3.13%|6.25%|Two unemployed divided by 62 in the labor force.
e-recession|Three-month average unemployment is 4.2%, trailing benchmark low 3.8%. Gap?|0.4 percentage point|0.5 percentage point|10.5 percentage points|The indicator uses a difference between rates.
m16|NQ moves at 08:29 before an 08:30 release. First attribution check?|Align release and exchange timestamps|Use the full closing return instead|Assume the surprise leaked early|Clock and bar-label conventions can mislead.
e-reaction|Surprise +0.20, prior surprise mean +0.05 and SD 0.10. Standardized surprise?|+1.5|+2.0|+2.5|Subtract the historical mean before scaling.
m6|Yields fell before the first cut but rose on the day. What would reconcile this?|Less easing than priced ahead|An unanticipated larger easing|A mechanical drop in all forwards|A cut can still deliver a hawkish surprise.
m7|2Y rises 15 bp and 10Y rises 5 bp. Curve shift?|Bear flattening|Bull steepening|Bear steepening|The 10Y minus 2Y spread narrows as yields rise.
m8|Auction high 4.512%, when-issued 4.500%. Result?|1.2 bp tail|1.2 bp stop-through|12 bp tail|The clearing yield was 0.012 percentage points higher.
e-fiscal|Primary deficit 2% of GDP plus net interest 3%. Overall deficit?|5%|1%|2%|Add interest to the primary shortfall.
e-term|10Y yield +20 bp and estimated expected-rate component −5 bp. Implied premium change?|+25 bp|+15 bp|−25 bp|The residual depends on the model.
m10|USDJPY drops from 160 to 152. Dollar value of unchanged yen liability?|Rises about 5.26%|Falls exactly 5%|Rises exactly 5%|The reciprocal rate matters for the liability.
m11|Treasury yield −40 bp, credit spread +25 bp. Approximate all-in yield change?|−15 bp|+15 bp|−65 bp|Add the spread change to the underlying rate change.
e-balance|Fed assets unchanged, TGA +40bn, ON RRP −15bn. Proxy change?|−25bn|−55bn|+25bn|Assets minus both liabilities is a proxy with omitted items.
e-stir|Fed funds future 95.10. Half the month at 5%. Implied second half?|4.80%|4.90%|5.10%|The month averages 4.90% under this simplified split.
m17|VXN 24, NDX 20,000. Rule of 16 daily scale?|300 points|240 points|480 points|Multiply 20,000 by 0.24 divided by 16.
m18|Same annualized IV. Approximate 4-day move relative to one day?|2 times|4 times|1.4 times|Square-root scaling assumes stable variance accumulation.
o-parity|European options, no dividends, zero rates, S=102, K=100, call=5. Put price?|3|7|5|Call minus put equals spot minus strike here.
o-bs|Spot jumps across several strikes. Which local approximation is least reliable?|Keeping starting delta fixed|Repricing at updated spot|Checking changed volatility|Gamma changes the slope and jumps can defeat continuous hedges.
m19|Calls trade 1,000 contracts. How much new open interest is certain?|No positive minimum|At least 500 contracts|Exactly 1,000 contracts|Trades can close, open or transfer exposure.
o-surface|25-delta put IV 28, call IV 21. Put minus call skew?|+7 vol points|−7 vol points|+33 vol points|A difference in volatility levels is distinct from a relative change.
o-ivrank|IV low 10, high 40, current 16. Rank within range?|20%|40%|60%|Six divided by the 30-point range. Percentile needs the full sample.
o-vrp|IV 25%, realised 20%. Implied minus realised variance in decimals?|0.0225|0.0500|0.0025|Subtract squared volatilities using matched horizons.
o-expiry|An index finishes near a high-OI strike on expiry. What is established?|Proximity at the close|Net dealer ownership|A causal pinning trade|Open interest and one price cannot establish hedge motives.
o-vixterm|VIX spot 24, first future 21, second 22. Front two futures?|Contango|Backwardation|Flat term spread|The stated comparison is second future against first.
f-limits|A stop to sell sits below a locked lower limit. What risk remains?|Execution can be delayed|The stop guarantees its price|The limit settles the account|Triggering an order cannot create a buyer.
s-breadth|620 advances, 380 declines and 40 unchanged. Net advances?|240|200|280|Subtract declines only.
s-tick|600 stocks on upticks and 460 downticks. TICK?|+140|+1.30|+1,060|This is a difference of counts.
s-rotation|A 10%-weight stock gains 4%, rest flat. Approximate index contribution?|40 bp|4 bp|400 bp|Multiply return by starting weight.
s-accum|Large volume and rising price identify which buyer?|Identity remains unknown|The largest index fund|An options market maker|Reported activity is compatible with multiple participant types.
s-depth|Displayed 50, then 300 trade at the price. Does this prove one iceberg?|No, other orders can replenish|Yes, the hidden reserve was 250|Yes, priority must have stayed fixed|Several participants can add orders.
s-manipulation|A large order disappears when approached. What is still missing for a spoofing claim?|Evidence of deceptive intent|The price of the cancelled order|The side of the cancelled order|Cancellation alone is insufficient.
s-confirm|NDX up, equal weight down and breadth weak. First check?|Contributions by security|Another cap-weighted chart|Only the futures close|Concentration can explain the divergence.
o-oi|Both counterparties close 40 existing contracts. Change in OI?|−40|−80|0|Each matched contract is counted once.
m24|100 contracts at 20 and 300 at 22. VWAP?|21.50|21.00|22.00|Sum price times volume and divide by 400.
a-amt|Rule requires two closes outside and over half of volume outside. Two closes and 50% exactly?|Fails the volume condition|Passes both conditions|Proves rejection back inside|A strict threshold excludes equality. Failure to pass is not proof of reversal.
m25|One price trades in three brackets, another has 600 lots in one bracket. Which has more TPOs?|First price|Second price|Need lot sizes|Each bracket contributes at most one mark at a price row.
a-developing|A 10:00 test uses the full day’s final POC. What is wrong?|The POC includes future trades|The chart must use smaller bins|The profile excludes prior value|Use the developing POC available at decision time.
a-nodes|A thin node becomes busy on a revisit. Best response?|Update the developing distribution|Keep the old label for both periods|Infer a guaranteed reversal there|History is fixed while current volume develops.
a-avwap|Anchor volume 200 at VWAP 100. Another 100 trade at 103. New AVWAP?|101|101.5|102|New trades carry one third of total weight.
m26|Price breaks VAH with positive delta and immediately rotates inside. What is established?|The break failed to hold so far|Buy stops are now exhausted|The POC will trade next|Measure the reaction separately from the next target.
a-overnight|Nearly all overnight trade was above settlement. What can you infer?|Trade location was one-sided|Open contracts are net long|All overnight longs must exit|The location heuristic cannot reveal individual inventory.
a-footprint|Ask at 100.25 trades 120, bid at 100 trades 30, bid at 100.25 trades 60. Diagonal ratio?|4 to 1|2 to 1|3 to 1|Use the bid one tick lower for this convention.
a-absorb|Aggressive buys fall from 500 to 15 in matched windows. Both stall. Which better fits exhaustion?|The second window|The first window|Both prove absorption|The pace of aggressive demand collapsed in the second.
a-dom|Best bid size 90, offer 60. Normalized depth imbalance?|+0.20|+0.50|+0.33|Divide the difference by the sum.
m20|A delta-neutral long-gamma book gains positive delta as spot rises. Restoring neutrality requires what?|Sell some underlying|Buy more underlying|Leave delta unchanged|The hedge offsets the delta change.
m21|Two models reverse all inventory signs but share OI. What happens to total GEX at fixed spot?|Its sign reverses if nonzero|Its absolute value doubles|Its sign must remain positive|Signed contributions reverse together.
m22|IV changes at fixed spot and time. Which sensitivity measures the delta effect?|Vanna|Charm|Vomma|Vanna measures change of delta with volatility.
m23|NDX strike 20,000, NQ minus NDX basis +35. Approximate mapped level?|20,035|19,965|20,000|Add the current basis and recheck timing.
o-dealer|A model estimates a hedge of $8m with NQ at 20,000. Approximate absolute number of NQ contracts?|20|200|400|Each contract has about $400,000 notional at this price.
m27|A release is due in two minutes and the clock shows local time. First control?|Check the ET event timestamp|Reduce the planned target|Use yesterday’s release time|Verify the calendar and time zone first.
m28|Budget $100, MNQ stop 25 points, two ticks slippage, $1 fees per contract. Maximum?|1|2|0|Each costs $52 at the planned exit.
p-expectancy|40% win 2R, 60% lose 1R, costs 0.1R per attempt. Expectancy?|+0.1R|+0.2R|−0.1R|0.8 minus 0.6 minus 0.1.
p-pf|Equity falls from 100 to 80. Recovery to peak requires what return?|25%|20%|16%|The recovery starts at 80.
p-ratios|Occasional large positive returns dominate volatility. Which measure uses downside deviation?|Sortino|Sharpe|Profit factor|Specify the minimum acceptable return.
p-ruin|A loss floor follows intraday highs. What breaks in a fixed-boundary ruin model?|Distance to failure changes|Win sizes must double|Losses become independent|The boundary depends on the path.
p-excursion|Long 100, stop 96, lowest 98, highest 108 before exit. Absolute MAE in R?|0.5R|2R|1R|Adverse excursion is two points on four points of risk.
p-montecarlo|Bad trades cluster by session. What preserves within-day dependence?|Resample intact trading days|Shuffle all fills individually|Sort outcomes by return|Session blocks retain local clusters.
p-testing|Signal uses a bar ending 10:05. Earliest credible simulated fill?|Executable quote after processing|The bar’s 10:00 opening print|The lowest price during the bar|The signal did not exist at the earlier prices.
p-sample|12 of 20 signals win. Baseline is 60%. Observed improvement?|0 percentage points|12 percentage points|20 percentage points|Compare 12 divided by 20 with the baseline.
p-overfit|Choose the best of 100 rules using the holdout. What next?|Evaluate on another untouched period|Report that holdout as final proof|Reoptimize on the identical sample|Selection used the holdout.
p-execution|Buy two NQ 0.5 points above arrival price. Dollar shortfall before fees?|$20|$10|$40|Two times $20 times half a point.
p-scaling|One MNQ at 100 and two at 103. Average entry?|102|101.5|101|Weight each price by size.
p-biases|A rule breach makes money. How should process scoring treat it?|Record the breach separately|Pass the process because it won|Exclude the event from review|Outcome and rule adherence are different observations.
p-review|Nine trades earn +1R each, one loses 5R. Mean across attempts?|+0.4R|+0.8R|−2R|Divide the combined four units by ten.
m29|A dashboard compares today’s NQ with yesterday’s yield close. First correction?|Align both observation windows|Compare raw level magnitudes|Use a longer chart without dates|Different timestamps can create spurious divergence.`;
  for (const row of rows.split('\n')) {
    const [id, t, a, b, c, e] = row.split('|');
    LAB.byId[id].quiz.push({ t, o: [a, b, c], a: 0, e });
  }
})();
