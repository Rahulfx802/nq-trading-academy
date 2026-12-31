// Four reference rows per topic. Chapter cautions come from LAB.byId[id].fails.
// A fifth field supplies the caution for a standalone reference.
window.SkewGuides = {
  topics: {
    "m0": [
      "Before attributing an NQ move at the cash open to interest rates.",
      "Compare NQ, the Nasdaq-100 cash index, heavyweight earnings and the change in 10-year real yields.",
      "Higher discount rates reduce the present value of distant profits. Stronger earnings can offset that pressure.",
      "Mark the opening range. If yields rise but tech leaders hold above VWAP, wait for a failed retest before assuming weakness."
    ],
    "m1": [
      "When deciding whether an earnings or growth surprise justifies chasing an index move.",
      "Compare earnings estimates, P/E multiples, index weights and the distance to the next NQ resistance level.",
      "Higher earnings can support a higher price without multiple expansion. A higher P/E alone leaves more sensitivity to rates.",
      "Check which heavyweights explain the move, then compare remaining upside with the distance to structural invalidation."
    ],
    "f-products": [
      "When choosing how to express a Nasdaq view through a stock, QQQ or futures.",
      "Check component weights, ETF bid and ask versus portfolio value, futures basis, trading hours and margin.",
      "An ETF premium means shares trade above portfolio value. A futures premium can reflect carry. A single stock adds company risk.",
      "Compare equivalent dollar exposure and executable spreads during overlapping hours before choosing the instrument."
    ],
    "f-family": [
      "Before switching contracts or comparing a move in NQ with ES or their micros.",
      "Read the exchange tick size, dollar multiplier, contract count and stop distance in points.",
      "A tick is the minimum price increment. One NQ point is $20 per contract versus $2 for MNQ. Equal point moves produce different losses.",
      "Convert the stop to ticks, multiply by tick value and quantity, then check the order ticket against your budget."
    ],
    "f-margin": [
      "Before holding a leveraged futures position through a release or overnight margin change.",
      "Check initial and maintenance requirements, current equity, open P&L, variation margin and the broker’s cutoff time.",
      "A loss reduces available equity. Falling below maintenance can trigger a margin call or liquidation even before the planned stop.",
      "Stress the account with an adverse NQ gap, include other positions and cut size if the remaining cushion disappears."
    ],
    "f-basis": [
      "When futures differ from cash or a deferred NQ contract trades away from the front month.",
      "Compare simultaneous NQ and NDX quotes, financing rates, expected dividends and days to expiry.",
      "Positive basis means futures exceed spot. A rising futures curve is contango. Neither premium alone establishes bullish demand.",
      "Calculate fair carry first. Compare the residual with executable spreads and funding costs before treating it as unusual."
    ],
    "f-sessions": [
      "Before carrying an overnight NQ level into the cash open or closing auction.",
      "Mark the Globex extremes, prior cash close, opening range, session VWAP and volume by time of day.",
      "A break with sustained cash volume suggests acceptance. A quick return into the overnight range suggests rejection.",
      "Wait for the first retest after the opening surge. Rebuild the plan if cash trading establishes value on the opposite side."
    ],
    "f-roll": [
      "When the next quarterly contract starts attracting volume or a chart jumps across rollover.",
      "Compare both expiries, calendar spread, daily volume, open interest and the continuous chart’s adjustment method.",
      "A level shift matching the spread may be a splice. A simultaneous move in both contracts is more likely market repricing.",
      "Select the liquid contract on the chart and ticket. Translate prior levels using the contemporaneous spread before setting alerts."
    ],
    "f-liquidity": [
      "Before choosing a market, limit or stop order near a fast NQ level.",
      "Check the quoted spread, size across several book levels, recent trades and expected slippage for your quantity.",
      "A tight spread with thin depth can still produce poor fills. A resting limit controls price but may miss the trade.",
      "Estimate the cost of crossing the book both ways. Reduce quantity or wait if that cost consumes the planned edge."
    ],
    "s-auctions": [
      "Before the equity opening cross or when closing flows start moving index futures.",
      "Track indicative clearing prices, paired volume, eligible buy and sell imbalances and their revisions across large Nasdaq names.",
      "Excess buys suggest unmatched demand at the reference price. A shrinking imbalance suggests offsetting orders arrived. A sign change reverses the pressure.",
      "Compare successive updates with NQ price response. Cancel the imbalance thesis if the indicative price stops confirming."
    ],
    "m2": [
      "When Treasury prices move after economic data and you need to interpret the yield reaction.",
      "Check the coupon, maturity, quoted price, yield to maturity and whether the 2-year or 10-year moved more.",
      "Fixed cash flows become less valuable at higher required yields. A falling yield raises their present value. Longer cash flows generally respond more.",
      "Separate a policy surprise from long-end pressure before comparing the yield move with NQ’s opening range."
    ],
    "m3": [
      "Before estimating a bond holding’s response to a yield shock or comparing Treasury maturities.",
      "Use clean price, coupon frequency, time to maturity, modified duration, convexity and the proposed change in basis points.",
      "Longer duration magnifies the first price move. Positive convexity softens losses and increases gains relative to the linear estimate.",
      "Convert basis points to a decimal yield change. Reprice both upward and downward shocks before setting a hedge."
    ],
    "m4": [
      "After an inflation surprise when the front and long ends of the curve disagree.",
      "Compare core CPI against consensus, the 2-year yield, 10-year nominal yield, matching TIPS yield and breakeven.",
      "A rising nominal yield with flat real yields suggests more inflation compensation. Rising real yields imply a higher discount rate for earnings.",
      "Check which component persists through the first pullback before using the move to frame NQ valuation pressure."
    ],
    "m5": [
      "When overnight funding jumps or a Fed implementation change affects short rates.",
      "Compare SOFR, EFFR, the target range, repo collateral, settlement dates and reverse repo usage.",
      "A repo borrower raises cash against securities. The cash lender takes the reverse side. Secured rates can rise independently of unsecured funds.",
      "Check whether the spread persists after settlement. Seek confirmation from short Treasury yields before changing an NQ plan."
    ],
    "m9": [
      "Before a central bank decision that could move global rates or the dollar during US hours.",
      "Compare the announced rate, expected path, guidance, local two-year yields and the currency against USD.",
      "A decision above expectations can lift local yields. Unchanged rates with softer guidance can still ease the expected path.",
      "Watch the local market reaction first. Require follow-through in US yields or Nasdaq leaders before changing your NQ scenario."
    ],
    "e-global": [
      "When Asian or European trading leaves NQ far from the prior US close.",
      "Check China activity data, PBOC policy, Japanese yields, European equity futures, EUR/USD and US semiconductor premarket quotes.",
      "Broad moves across regions suggest common risk pressure. A move confined to local banks or exporters may reflect country-specific news.",
      "Identify the exposed Nasdaq names and wait for US cash volume to confirm the overnight direction."
    ],
    "e-conditions": [
      "During weekly preparation when financing costs and equity prices tell different stories.",
      "Compare real Treasury yields, DXY, high-yield spreads, bank lending surveys and the dates of financial conditions indexes.",
      "Higher real rates, a stronger dollar and wider credit spreads together suggest tighter financing. A single move gives weaker evidence.",
      "Flag tighter conditions in the risk plan. Require intraday price confirmation before acting on slow-moving credit data."
    ],
    "m12": [
      "Before judging whether policy is restrictive enough to affect borrowing and technology valuations.",
      "Compare the Fed target, expected inflation, estimated neutral real rate, lending rates and balance-sheet policy.",
      "A real policy rate above estimated neutral suggests restraint. Falling expected inflation can tighten the stance even with an unchanged nominal rate.",
      "Compare the estimate with the two-year yield reaction. Reconsider a rates-driven NQ setup if the front end reverses."
    ],
    "m13": [
      "Before an FOMC announcement and again when the press conference starts.",
      "Record the expected decision, new target range, statement changes, projections when available and two-year Treasury yield.",
      "An expected hike can have little impact. A higher projected path can tighten expectations even on a hold. Softer guidance can reverse that move.",
      "Mark the statement range and reassess after questions begin. Wait for spreads to normalize before testing a breakout."
    ],
    "m14": [
      "Before a CPI release and during the first repricing of US rate expectations.",
      "Record headline and core monthly consensus, actual releases, prior readings, shelter contribution and changes in two-year yields.",
      "Hot core inflation can raise the expected rate path. A headline beat driven by energy alone may have less persistence.",
      "Compare the first yield spike with its retest. If yields retrace and NQ reclaims the release range, abandon the initial bearish reading."
    ],
    "e-pce": [
      "When CPI and PCE inflation appear to send conflicting messages before a Fed meeting.",
      "Compare seasonally adjusted monthly changes, annual rates, headline versus core, shelter weights and healthcare contributions.",
      "A high annual rate can coexist with cooling monthly inflation as old observations leave the comparison. Different weights also separate the indexes.",
      "Compare like periods and identify the component driving the gap before revising the expected policy path."
    ],
    "e-gdp": [
      "When a GDPNow update or official growth release changes the soft-landing discussion.",
      "Compare annualized real growth, the forecast vintage, final domestic demand, inventory contributions and Treasury yields.",
      "Inventory accumulation can lift headline GDP despite weak final sales. A nowcast revision reflects incoming data and can differ from the official estimate.",
      "Check whether yields and cyclical stocks confirm stronger demand before treating better growth as constructive for NQ."
    ],
    "e-ism": [
      "Ahead of an ISM release during the US morning session.",
      "Compare manufacturing or services PMI against consensus, the 50 threshold, new orders, employment, deliveries and prices paid.",
      "Above 50 generally indicates expansion in the surveyed sector. Stronger orders with rising prices can lift both growth and inflation expectations.",
      "Separate the surprise from the level. Check two-year yields and NQ acceptance outside the pre-release range before acting."
    ],
    "m15": [
      "During payroll week when producer prices and employment reports may change rate expectations.",
      "Compare PPI components, ADP private hiring, nonfarm payrolls, prior revisions, wages, hours and unemployment against their own forecasts.",
      "Strong jobs with softer wages can reduce inflation concern. Downward revisions can offset a strong headline. ADP covers a different population.",
      "Read revisions and wage growth before interpreting the two-year yield response or chasing NQ."
    ],
    "e-labour": [
      "Between payroll reports when trying to distinguish weaker hiring from actual layoffs.",
      "Check job openings, hires, quits, initial and continuing claims, the four-week average and participation.",
      "Falling openings with stable claims suggests hiring demand is cooling. Rising continuing claims can indicate longer job searches. Broader underemployment may reveal additional slack.",
      "Compare several releases and the front-end yield response before changing a growth-risk scenario."
    ],
    "e-recession": [
      "When unemployment rises and the market starts pricing a sharper slowdown.",
      "Track the three-month average unemployment rate, its prior twelve-month low, payroll revisions, credit spreads and curve slope.",
      "A rise of at least half a percentage point in the Sahm measure flags deterioration. Falling yields alongside widening spreads can reflect growth stress.",
      "Check credit and market breadth before interpreting lower yields as support for NQ."
    ],
    "m16": [
      "Just before a scheduled release when you need a baseline for the NQ reaction.",
      "Save consensus and the previous range. Track the first print, two-year yield, DXY, VXN and NQ together.",
      "A positive surprise means actual exceeded consensus. Its market effect depends on the indicator. Reversing yields can invalidate the first equity move.",
      "Mark the release high and low. Wait for price to hold outside that range with cross-market confirmation."
    ],
    "e-reaction": [
      "After a surprise when Nasdaq futures respond differently from the broader market.",
      "Measure NQ and ES returns over the same window, the expected benchmark response, real yields and dollar movement.",
      "A positive abnormal return means NQ outperformed the model even if both indexes fell. A negative residual indicates relative weakness.",
      "Check whether heavyweight earnings explain the residual. Require persistent relative strength before relying on a bullish divergence."
    ],
    "m6": [
      "When deciding whether the market is pricing further tightening, a pause or sustained easing.",
      "Compare the last policy decisions, near and deferred rate futures, two-year yields and changes in inflation momentum.",
      "Higher implied rates across meetings suggest tightening expectations. A flat path suggests a pause. Lower rates can reflect disinflation or recession risk.",
      "Write down the priced path in advance and compare the new curve with it before interpreting NQ."
    ],
    "m7": [
      "When the Treasury curve changes shape around data, supply announcements or policy decisions.",
      "Read the 2-year and 10-year yields, their individual changes in basis points, the 10Y minus 2Y spread and real yields.",
      "A negative spread is inverted. A rising spread steepens the curve, whether long yields rise faster or short yields fall faster.",
      "Identify which maturity led. Check real yields before treating steepening as a valuation headwind."
    ],
    "m8": [
      "Before a Treasury auction and immediately after the results reach the market.",
      "Compare the stop-out yield with the when-issued yield just before bidding closes, bid-to-cover, dealer allocation and MOVE.",
      "A higher stop is a tail. A lower stop is a stop-through. Weak coverage relative to comparable auctions can reinforce a tail.",
      "Wait for the auctioned maturity to hold its move and check NQ’s response before changing the trade plan."
    ],
    "e-fiscal": [
      "Around Treasury refunding announcements when markets are adjusting expected supply.",
      "Check projected borrowing, maturing debt, the Treasury cash target, bill versus coupon issuance and dealer allocations.",
      "Refinancing replaces maturing debt. Additional long-dated issuance increases duration that buyers must absorb. Heavy bill supply affects shorter funding markets differently.",
      "Compare announced sizes with dealer expectations and watch long yields after the announcement before attributing NQ weakness to supply."
    ],
    "e-term": [
      "When Treasury futures diverge from cash bonds or long yields rise despite stable policy expectations.",
      "Check the deliverable bond, conversion factor, futures quote, repo cost, delivery date and estimated term premium.",
      "A widening gross basis means cash has richened versus converted futures. Funding and delivery options determine whether the difference survives carry.",
      "Calculate the financed spread through delivery. Stress a repo spike and margin call before assuming convergence will be profitable."
    ],
    "m10": [
      "When a rapid yen rally coincides with pressure on US growth stocks.",
      "Compare USD/JPY, US and Japanese yields at matching maturities, Nikkei futures, VXN and Nasdaq breadth.",
      "Falling USD/JPY means yen appreciation. A narrowing yield gap reduces carry income. Simultaneous equity weakness is consistent with deleveraging but cannot identify sellers.",
      "Wait for NQ to confirm below its reference range. Stand down if the currency move reverses alone."
    ],
    "m11": [
      "When equity prices and corporate funding markets disagree about risk appetite.",
      "Compare high-yield and investment-grade spreads, underlying Treasury yields, dollar strength and Nasdaq breadth over matching dates.",
      "Wider spreads mean investors demand more compensation over government debt. Falling corporate yields can hide deterioration if Treasury yields fall even faster.",
      "Check whether widening reaches several credit tiers before assigning a credit-stress explanation to an NQ decline."
    ],
    "e-balance": [
      "When a large Fed balance-sheet change appears to contradict equity performance.",
      "Compare Fed assets, Treasury General Account, overnight reverse repo balances and actual reserve balances in matching units.",
      "Asset purchases can add reserves. Treasury cash rebuilding can drain them. Falling reverse repo balances may cushion that drain. The proxy omits other liabilities.",
      "Align reporting dates and verify the change against reserves and SOFR before adjusting a weekly liquidity scenario."
    ],
    "e-stir": [
      "Before quoting meeting odds or comparing the rate path before and after a release.",
      "Check contract month, futures price, effective funds rate, meeting date and days before and after the decision.",
      "Higher short-rate futures prices imply lower rates. A meeting-month average blends days under different rates. SOFR and fed funds track different funding markets.",
      "Separate the known days from the remaining days, then compare implied outcomes with two-year yields before acting."
    ],
    "m17": [
      "When deciding whether option prices imply a wider trading range than recent sessions.",
      "Compare VIX, VXN, recent realized volatility, the event calendar and each index’s own historical range.",
      "VIX reflects SPX options and VXN reflects Nasdaq-100 options. Rising readings imply more priced variation. A widening VXN premium can indicate concentrated technology risk.",
      "Use VXN for Nasdaq context. Recheck contract size if the normal price swing now exceeds the planned stop."
    ],
    "m18": [
      "Before setting an NQ range for an event, session or option expiry.",
      "Use the underlying price, annualized IV, days remaining, day-count convention and volatility for neighboring expiries.",
      "Higher IV or more time widens the estimated move. Elevated front volatility can reflect a scheduled event. The estimate gives no directional bias.",
      "Convert the percentage range into points and compare it with nearby levels. Recalculate size if structural invalidation lies farther away."
    ],
    "o-parity": [
      "Before pricing a synthetic position or checking European NDX calls and puts against the forward.",
      "Match strike, expiry, settlement and underlying. Compare executable call and put quotes, spot or futures, dividends, financing rates and bid-ask spreads.",
      "A long call and short put replicate forward exposure. A gap can reflect stale prices, incorrect carry assumptions or different exercise terms.",
      "Price both legs at the sides you can trade. Use the appropriate index or futures convention and subtract fees before treating a difference as an opportunity."
    ],
    "o-bs": [
      "Before comparing a European option quote with a theoretical premium or testing a hedge.",
      "Use spot, strike, time to expiry, interest rate, implied volatility and the dividend convention supported by the model.",
      "A higher assumed volatility raises vanilla option values. A quote above model value can indicate different volatility or carry assumptions. Deep intrinsic value can mask time value.",
      "Reprice at the bid and ask assumptions and stress spot before classifying a quote as expensive."
    ],
    "m19": [
      "When comparing option quotes across strikes ahead of a Nasdaq catalyst.",
      "Read bid and ask premiums, underlying price, strike, expiry, implied volatility, volume and the latest open interest date.",
      "Higher IV means a richer premium with other inputs fixed. A wide market creates a range of plausible IVs. Heavy open interest identifies outstanding positions.",
      "Solve for IV at both sides of the market. Ignore apparent differences smaller than that uncertainty."
    ],
    "o-surface": [
      "When a downside hedge looks unusually expensive relative to upside or another expiry.",
      "Compare 25-delta put and call IV, at-the-money IV and the same delta points across neighboring expiries.",
      "Richer puts indicate downside skew. Both wings above the center indicate curvature. A negative call-minus-put reversal means puts carry higher IV.",
      "Check the sign convention, then compare executable quotes at equal deltas. Isolate event expiries before judging a change in skew."
    ],
    "o-ivrank": [
      "When current IV looks extreme and you want to compare it with its own history.",
      "Check current IV, the rolling high and low, fraction of observations below today and realized volatility over a comparable horizon.",
      "Rank measures distance within the range. Percentile counts observations. A single crisis high can depress rank even when most readings were lower.",
      "Inspect the distribution and upcoming events before assuming a high percentile makes premium attractive to sell."
    ],
    "o-vrp": [
      "Before comparing the cost of option protection with the variation the underlying may deliver.",
      "Match the implied horizon, realized return window, annualization and whether the series uses volatility or squared volatility.",
      "Positive implied-minus-realized variance means pricing exceeded subsequent realized variance. A negative result means the market moved more. Future realized variance is unknown at entry.",
      "Use only earlier observations for the pre-trade estimate. Stress a jump before considering any premium exposure."
    ],
    "o-expiry": [
      "Before holding an option into its last session or carrying futures near a crowded strike.",
      "Check the exact expiration time, settlement reference, exercise rules, distance to strike, premium paid and remaining time value.",
      "At expiry a call pays intrinsic value above strike and a put below it. Near strike, a small move can change exercise status abruptly.",
      "Calculate net payoff after premium and fees on both sides. Resolve unwanted exercise exposure before the applicable cutoff."
    ],
    "o-vixterm": [
      "When short-term volatility jumps and you need to distinguish an isolated event from broader stress.",
      "Read spot VIX, first and second VIX futures, their expiry dates, VVIX and VXN.",
      "An upward futures curve is contango. A front contract above the next is backwardation. High VVIX means volatility options price more variation in volatility itself.",
      "Check whether stress extends beyond the nearest expiry and reaches Nasdaq options before adjusting NQ risk."
    ],
    "f-limits": [
      "Before trading a disorderly index session or holding across an overnight price-limit boundary.",
      "Verify current exchange limits, the reference settlement, halt notices, reopening rules and the distance from NQ to its active boundary.",
      "Near a limit, available depth can shrink. A locked book may prevent exits. A trading halt suspends matching until the exchange resumes.",
      "Calculate loss at a worse reopening price and reduce exposure beforehand if that gap would breach the account floor."
    ],
    "s-breadth": [
      "When NQ makes a new high or low and you want to test participation.",
      "Compare advancing and declining Nasdaq constituents, the cumulative advance-decline line, equal-weight performance and stocks above VWAP.",
      "A matching breadth high suggests broader participation. A new index high with fewer advancers suggests dependence on a smaller group.",
      "Watch the next pullback. Require breadth to recover alongside price before treating the rebound as a broad continuation."
    ],
    "s-tick": [
      "During a cash-session breakout when you need to separate broad buying from a brief basket order.",
      "Read exchange-specific TICK, advancing and declining issues, up and down volume, and TRIN versus its usual intraday range.",
      "Positive TICK means more upticks. TRIN below one indicates relatively more volume per advancing issue. Repeated readings matter more than one extreme.",
      "Compare several bursts with progress through the NQ level. Pause if aggressive activity repeatedly fails to move price."
    ],
    "s-rotation": [
      "When Nasdaq outperforms the S&P or large technology names diverge from the rest of the market.",
      "Compare NQ versus ES percentage returns, equal-weight versus cap-weight indexes, semiconductor leadership and sector breadth.",
      "Rising relative strength with broader participation supports expansion. A handful of large winners can lift the weighted index while most components weaken.",
      "Identify which names explain the gap. Wait for those leaders to defend VWAP before relying on continued outperformance."
    ],
    "s-accum": [
      "When unusually heavy trading occurs inside a narrow range near a prior high or low.",
      "Compare volume on advances and declines, closing location, repeated tests, CVD and movement of the volume point of control.",
      "Heavy selling without lower prices suggests absorption. Heavy buying without progress suggests supply. Neither pattern reveals who holds inventory.",
      "Mark both edges and wait for acceptance outside one edge before labeling the range accumulation or distribution."
    ],
    "s-depth": [
      "When an NQ order repeatedly trades at the same price without clearing visible size.",
      "Watch displayed quantity, executed volume, replenishment speed, cancellations, spread and the next price traded.",
      "More executed volume than initially displayed can indicate replenishment. A level that disappears before contact provides little evidence of absorption.",
      "Wait for actual trades at the level and check whether price rebounds or passes through before relying on displayed liquidity."
    ],
    "s-manipulation": [
      "When unusually large orders appear and vanish near a breakout or stop cluster.",
      "Compare order lifetime, repeated cancellations, distance from the best bid or ask and actual prints at that price.",
      "Size withdrawn before contact may reflect repricing or deceptive activity. Repeated executions with replenishment show real trading at the level. Intent remains unknown.",
      "Base the setup on executed volume and price response. Discard a level supported only by fleeting quotes."
    ],
    "s-confirm": [
      "Before taking an NQ breakout when internal market readings disagree with price.",
      "Define the level, confirmation window, relevant Nasdaq breadth series, TICK behavior and minimum price follow-through in advance.",
      "A break with expanding participation meets the confirmation test. A price-only break remains unconfirmed. Failed acceptance back inside the range weakens the setup.",
      "Wait through the specified window and log every qualifying and rejected signal before judging whether the filter helps."
    ],
    "o-oi": [
      "Before relying on an option strike as a barrier or entering a multi-leg position.",
      "Check dated open interest, current volume, two-sided depth, spread, trade size and fill distance from the contemporaneous midpoint.",
      "High open interest means many contracts remain outstanding. It says little about available size. A large effective spread means the fill was costly relative to midpoint.",
      "Price the full order at executable quotes and reject a theoretical edge smaller than round-trip costs."
    ],
    "m24": [
      "When NQ returns to yesterday’s value area or tests a developing balance boundary.",
      "Mark volume by price, point of control, VAH, VAL, session VWAP and the session start used to build the profile.",
      "The POC is the busiest price bin. Sustained trading beyond value suggests acceptance. A quick return inside suggests rejection.",
      "Wait for a retest at the edge. Use new volume building outside value to distinguish continuation from a failed auction."
    ],
    "a-amt": [
      "When a balanced NQ auction begins exploring prices beyond a familiar trading range.",
      "Track prior value boundaries, time spent outside, traded volume, rotation size and developing value migration.",
      "Repeated movement through the center suggests balance. Sustained volume outside the edge suggests acceptance. A fast return with little volume suggests rejection.",
      "Define the range before the breakout. Avoid fading a move while new value continues to form beyond the edge."
    ],
    "m25": [
      "After the opening period when deciding whether the session is rotating or extending.",
      "Compare the initial balance, range extensions, time-price opportunities, developing value and overlap with the previous session.",
      "Two-sided extensions with overlapping value favor rotation. One-sided extension with migrating value supports a directional auction. Separate distributions can form after news.",
      "Reassess after each new period. Drop the rotational plan when pullbacks stop returning to the original balance."
    ],
    "a-developing": [
      "When deciding whether an older point of control still matters during today’s session.",
      "Compare an explicitly dated composite, untouched prior POCs, today’s developing POC, value edges and volume at each retest.",
      "A stationary POC suggests agreement near one price. A migrating POC suggests changing value. An untouched level has no current confirmation.",
      "Mark the composite window beforehand. Wait for fresh volume or rejection at the old level before using it for execution."
    ],
    "a-nodes": [
      "When planning the path between two established areas of NQ value.",
      "Compare high and low volume nodes, TPO single prints, repeated extremes and tapering volume near the auction boundary.",
      "High-volume nodes show prior agreement. Thin nodes can allow rapid travel. A tapered extreme suggests rejection, while repeated identical highs show limited excess.",
      "Check whether the first retest builds volume in the thin area. Abandon a fast-travel assumption if trade stalls there."
    ],
    "a-avwap": [
      "After a CPI release, opening drive or important swing changes who is holding inventory.",
      "Fix the anchor timestamp and compare cumulative price times volume, total volume, current price and the anchored line’s slope.",
      "Above the line, price exceeds the volume-weighted average since that event. A rising line suggests higher prices are gaining weight. Repeated crosses imply weak separation.",
      "Choose the anchor before entry. Require a retest to hold on the planned side before using it as support or resistance."
    ],
    "m26": [
      "At the US cash open when testing whether aggressive orders are moving NQ through a marked level.",
      "Compare price, executed bid and ask volume, CVD from a fixed reset, VWAP and the opening range.",
      "Rising CVD means more buy-initiated volume since reset. Rising price confirms progress. Flat price against strong buying can signal passive sellers.",
      "Keep the same feed and reset time. Wait for a break and defended retest before treating delta as confirmation."
    ],
    "a-overnight": [
      "Before the cash open when assessing whether overnight positioning could unwind.",
      "Mark prior settlement, overnight high and low, the fraction traded above settlement and the opening price relative to value.",
      "Mostly higher overnight trading suggests long inventory under the proxy. Returning below settlement can pressure those longs. Holding above overnight highs supports acceptance.",
      "Watch the first rotation against settlement and the overnight extreme. Wait for a failed hold before planning a correction."
    ],
    "a-footprint": [
      "When NQ trades through a prior extreme and you need to inspect aggression by price.",
      "Compare ask volume with bid volume one tick below, adjacent imbalances, minimum traded size, bar delta and the close.",
      "Stacked buying imbalances show repeated aggressive buying. A close back below that stack suggests poor progress. Tiny opposing volume can exaggerate ratios.",
      "Require the imbalance zone to hold on a retest and reject signals based on near-empty price rows."
    ],
    "a-absorb": [
      "When a burst of market orders fails to extend the current high or low.",
      "Track executed size, CVD, price progress per burst, book replenishment and the first move back through the level.",
      "Heavy activity without progress suggests absorption. Shrinking activity suggests exhaustion. A reversal through recent entries can trap late participants.",
      "Wait for price to reclaim the disputed level and hold the retest before acting against the original push."
    ],
    "a-dom": [
      "Before placing an order where a heatmap shows a large liquidity band.",
      "Watch bid and ask depth across levels, order additions and cancellations, time and sales, and the spread as price approaches.",
      "Persistent depth that actually trades can slow price. Pulled depth can leave a gap. A band left on the heatmap records past interest.",
      "Check the current queue and expected slippage. Cancel a depth-based entry if liquidity vanishes before contact."
    ],
    "m20": [
      "When deciding whether option hedging could dampen or amplify a move near a major strike.",
      "Check signed dealer gamma estimates, spot relative to strike, expiry, implied volatility and observed NQ follow-through.",
      "Long-gamma hedgers typically sell rallies and buy declines to rebalance. Short-gamma hedgers may trade with the move. Position signs are estimates.",
      "Confirm whether breaks actually revert or extend. Stop relying on a mean-reversion thesis if traded volume builds beyond the level."
    ],
    "m21": [
      "Before mapping a modeled gamma flip or concentrated option strikes onto NQ.",
      "Check strike gamma, open interest date, multiplier, assumed dealer side, expiry mix, spot and the provider’s GEX units.",
      "Positive modeled dealer gamma may dampen moves. Negative gamma may amplify them. A flip marks an estimated sign change, while walls mark concentrations.",
      "Translate levels with current basis. Wait for acceptance or rejection on the futures chart before using any line as a boundary."
    ],
    "m22": [
      "When spot and implied volatility move together around crowded short-dated option strikes.",
      "Compare spot changes, IV by strike, vanna, gamma, signed positions, remaining time and futures volume.",
      "Vanna measures how delta changes with volatility. A volatility decline can add to or offset the spot-driven delta change depending on the position.",
      "Estimate each effect separately and compare the combined hedge direction with real NQ flow before assuming a squeeze."
    ],
    "m23": [
      "Before transferring NDX or QQQ option levels to a live NQ chart.",
      "Record synchronized index, ETF and futures quotes, the source strike, contract month, cash-futures basis and conversion timestamp.",
      "A positive futures basis shifts an NDX level higher in NQ terms. ETF levels require a price ratio first. Different timestamps distort both steps.",
      "Convert one known reference and check it against current quotes. Refresh the mapping after a large basis move or rollover."
    ],
    "o-dealer": [
      "When estimating how dealer hedges might change as a short-dated option approaches settlement.",
      "Read signed delta exposure, gamma, vanna, charm convention, spot, IV and hours remaining on the same expiry.",
      "DEX describes existing directional exposure. Charm measures delta drift with time held apart from spot and IV changes. Time remaining and elapsed time have opposite signs.",
      "Recalculate the hedge change using the vendor’s time unit and confirm actual futures participation before acting."
    ],
    "m27": [
      "Before opening the order ticket and again during the end-of-session review.",
      "Check scheduled releases, active contract, overnight extremes, allowed trading window, entry criteria, remaining loss budget and the checklist timestamp.",
      "A complete checklist means every required condition was observed. A missing confirmation leaves the setup pending. A profitable rule break still counts as a process miss.",
      "Write the invalidation and size first. Keep the ticket closed until the final required condition appears."
    ],
    "m28": [
      "Before choosing NQ or MNQ quantity under a fixed budget or account drawdown rule.",
      "Check equity, current loss floor, remaining daily allowance, structural stop distance, dollar point value and estimated trading costs.",
      "A wider stop reduces affordable quantity. A trailing floor can shrink the usable buffer. Zero full contracts means even the smallest selected unit exceeds budget.",
      "Use the smaller risk allowance, round quantity down and skip the setup if one micro still exceeds it."
    ],
    "p-expectancy": [
      "Before increasing risk on a setup that appears profitable over a run of trades.",
      "Measure win rate, average win and loss in initial risk units, breakeven frequency and round-trip costs.",
      "Positive expectancy means average gains outweigh losses and costs in this sample. A high win rate can still lose money when occasional losses are large.",
      "Compare net results for the same entry model across sessions. Hold size steady until an independent sample supports the edge."
    ],
    "p-pf": [
      "When reviewing whether a profitable strategy could survive its worst losing stretch.",
      "Read gross winning dollars, absolute gross losses, the equity high-water mark, subsequent trough and recovery time.",
      "Profit factor above one indicates gains exceed losses on the selected cost basis. A larger peak-to-trough decline requires a disproportionately larger recovery.",
      "Remove the best trade and recalculate. Compare the remaining drawdown with your account floor before scaling."
    ],
    "p-ratios": [
      "When comparing two NQ strategies with different volatility or downside behavior.",
      "Use equally spaced net returns, the relevant benchmark or target, standard deviation, downside deviation and observation frequency.",
      "Sharpe penalizes variation in both directions. Sortino focuses on returns below target. A high Sortino with very few downside observations can be unstable.",
      "Compare identical periods and inspect the worst losing sessions before choosing which model gets more risk."
    ],
    "p-ruin": [
      "Before choosing a risk unit for a strategy with a hard loss boundary.",
      "Measure distance to the floor in risk units, estimated win probability, payout symmetry, costs and longest observed losing run.",
      "A smaller cushion increases the chance of reaching the boundary. A weaker edge can increase risk sharply. A symmetric fixed-bet model assumes equal wins and losses.",
      "Stress a lower win rate and a longer losing sequence. Reduce the unit if either scenario exhausts the buffer."
    ],
    "p-excursion": [
      "When reviewing repeated early stop-outs or winners that give back substantial open profit.",
      "Record entry, initial risk, worst adverse price and best favorable price before exit, normalized into R.",
      "Large adverse excursions among winners can indicate tight stops. Large favorable excursions with small realized gains point toward exit timing. Both depend on holding period.",
      "Separate setups before comparing distributions. Test one revised stop on later trades while keeping dollar risk fixed."
    ],
    "p-montecarlo": [
      "Before deciding whether a tested strategy can tolerate an unfavorable sequence of outcomes.",
      "Check sample returns or assumed win rate and payoff, risk per trade, costs, number of trades, simulations and drawdown percentiles.",
      "Similar average results can hide very different losing runs. A deep lower tail indicates meaningful downside under the chosen assumptions.",
      "Compare severe simulated drawdowns with the account floor. Repeat with weaker payouts and higher slippage before committing size."
    ],
    "p-testing": [
      "Before moving a discretionary setup from historical charts into forward simulation.",
      "Record signal timestamp, available information, exact entry and stop, spread, fees, missed fills and chronological test boundaries.",
      "Stable later results support transfer. Strong backtests followed by weak forward results can indicate leakage, unrealistic execution or a different regime.",
      "Freeze the rules before the next session and record every eligible signal, including trades you would rather skip."
    ],
    "p-sample": [
      "When a small set of NQ trades appears to show a strong weekday or setup advantage.",
      "Count independent observations, wins, losses, average payoff, uncertainty around win rate and clustering by session.",
      "A wide interval means several true win rates remain plausible. More independent observations improve precision. Repeated entries on one move add little independent evidence.",
      "Compare the lower plausible win rate with the cost-adjusted breakeven rate before increasing size."
    ],
    "p-overfit": [
      "When choosing between many session filters, stop distances or combinations of entry rules.",
      "Record the number of trials, training rank, held-out rank, neighboring parameter results and the untouched evaluation period.",
      "A training winner that repeatedly ranks below median in testing suggests selection bias. A broad region of stable results is less fragile than one sharp optimum.",
      "Freeze one version and evaluate it on later sessions without retuning after each loss."
    ],
    "p-execution": [
      "Before treating a simulated edge as executable in a fast futures market.",
      "Compare decision price, arrival midpoint, actual fills, order size, commissions, spread and elapsed time to completion.",
      "Paying more on buys or receiving less on sells is adverse slippage. Larger orders may consume depth. Waiting reduces urgency but adds price risk.",
      "Measure cost by session and order type. Skip the entry if the estimated round trip consumes the expected gain."
    ],
    "p-scaling": [
      "Before adding to an NQ position or deciding how much risk remains after a partial exit.",
      "Track quantity at each fill, weighted average entry, realized P&L, open quantity, common stop and costs.",
      "Adding changes average price and total exposure. Scaling out realizes part of the outcome but leaves the rest exposed. An improved average can conceal greater risk.",
      "Recalculate total loss at the stop after the proposed fill. Reject the addition if it exceeds the original budget."
    ],
    "p-biases": [
      "When you feel pressure to enter before confirmation or recover a recent loss.",
      "Compare the written trigger with the last completed candle, planned stop, current quantity, time since exit and remaining attempts.",
      "Anticipation means the trigger has yet to occur. Moving a stop inward solely to fit size changes the setup. Immediate re-entry may reflect loss chasing.",
      "Cancel the pending order, name the missing condition and require a fresh qualifying signal before reopening the ticket."
    ],
    "p-review": [
      "During a weekly review before assigning different budgets to opening, midday or event sessions.",
      "Group net R by entry time, setup, volatility regime known at entry, number of trades and session frequency.",
      "A strong subgroup can lift the average even when most sessions lose. Changing the mix changes the weighted result. Small groups have unstable averages.",
      "Reweight using the next planned schedule and verify on later sessions before allocating extra risk."
    ],
    "m29": [
      "Before a session when you need to translate several dashboard readings into one testable scenario.",
      "Check the data timestamp, two-year yield change, DXY, VXN, dealer assumptions, NQ location versus VWAP and breadth.",
      "Aligned pressure across rates, volatility and price supports a coherent scenario. Mixed readings leave competing explanations. A stale series cannot confirm a fresh move.",
      "Write one observable condition that would invalidate your reading. Use the quiz explanation to investigate any missing link before trading."
    ],
    "pv": [
      "Before attributing a technology stock’s valuation change to a discount-rate shock.",
      "Use projected cash flows, payment dates, a consistent discount rate and the change in real Treasury yields.",
      "A higher rate reduces present value, especially for distant payments. Higher expected cash flows can offset that effect.",
      "Reprice the same earnings path at two rates before comparing the modeled change with Nasdaq leaders.",
      "Never discount nominal cash flows at an unadjusted real rate."
    ],
    "convexity": [
      "When a large yield shock makes a straight duration estimate unreliable.",
      "Compare bond prices at the base yield and equal yield changes above and below it, holding cash flows fixed.",
      "Positive curvature means the gain from a yield fall exceeds the loss from an equal rise. Callable bonds can behave differently.",
      "Use symmetric decimal shocks and compare the adjusted estimate with a full repricing before hedging.",
      "Do not mix percentage points and decimal yields."
    ],
    "bop": [
      "When a currency weakens despite a strong trade balance ahead of the US session.",
      "Read the current account, financial flows, reserve changes and reporting sign convention for the same quarter.",
      "A current account deficit requires offsetting financing or other balancing entries. Large investment flows can outweigh trade-related currency demand.",
      "Check the release vintage and current yield differential before linking a dollar move to foreign demand for US assets.",
      "Quarterly flows cannot identify today’s marginal buyer."
    ],
    "ppp": [
      "When testing a long-run currency valuation argument behind a dollar or yen view.",
      "Compare equivalent price baskets, relative inflation, the base period and home currency per unit of foreign currency.",
      "Faster home inflation implies more home currency per foreign unit under relative PPP. A persistent gap can reflect productivity or nontradable costs.",
      "Check quote direction first. Use the estimate as valuation context and require a separate catalyst for an intraday trade.",
      "A valuation gap can persist for years."
    ],
    "irp": [
      "Before comparing the hedged return on US and foreign cash investments.",
      "Match spot, outright forward, borrowing and lending rates, currency quotation, maturity and day count.",
      "A forward premium in home currency terms generally accompanies higher home rates under covered parity. A residual may reflect funding basis or dealing costs.",
      "Calculate the hedged proceeds with executable prices on both legs before interpreting a US–Japan rate advantage.",
      "The forward rate is not a forecast of future spot."
    ],
    "taylor": [
      "When comparing the Fed’s policy rate with a rules-based estimate.",
      "Check the inflation measure, target, real neutral rate assumption, output gap and actual policy midpoint in consistent units.",
      "Inflation above target or a positive output gap lifts the modeled rate. An actual rate below the model suggests relatively easier policy under those assumptions.",
      "Vary neutral rate and output gap estimates before comparing the result with the futures curve.",
      "Potential output and neutral rates are unobservable and revised."
    ],
    "weights": [
      "When one CPI component appears to explain most of a monthly surprise.",
      "Read the component change, prior relative importance, seasonal adjustment and whether the item belongs to core CPI.",
      "A large move in a small category can contribute less than a modest shelter increase. Seasonal factors can reverse an unadjusted move.",
      "Multiply the fractional weight by the component change. Check other contributions and the two-year yield response before extrapolating.",
      "Rounded component contributions may not sum to the headline."
    ],
    "revisions": [
      "When a payroll headline surprises but earlier months also change materially.",
      "Compare the first estimate with consensus and the revised levels with each previously published payroll estimate.",
      "Positive revisions add employment relative to the prior vintage. Negative revisions can weaken the overall picture despite a strong current print.",
      "Record the headline surprise separately from the revision total. Check wages and the two-year response before changing the NQ plan.",
      "Never substitute revised payrolls into a historical first-release test."
    ],
    "unemployment": [
      "When headline unemployment is stable but hours or hiring are falling.",
      "Compare seasonally adjusted U-3 and U-6, participation, marginal attachment and part-time employment for economic reasons.",
      "U-3 counts unemployment within the labor force. U-6 adds broader underutilization. A widening gap can reveal stress beyond active job seekers.",
      "Check participation and involuntary part-time work before interpreting a lower U-3 as a stronger economy.",
      "Keep household survey measures separate from establishment payroll counts."
    ],
    "zscore": [
      "When comparing the size of today’s macro surprise with prior releases of the same series.",
      "Record the first print, consensus, historical mean surprise and sample standard deviation in matching units.",
      "Positive Z means the surprise exceeded its historical average. Negative Z means it fell short. A large absolute value flags an unusual observation.",
      "Verify the release vintage and denominator. Check how yields and NQ respond before assigning a directional interpretation.",
      "A zero standard deviation makes the score undefined."
    ],
    "ytm": [
      "Before comparing quoted bond yields or reconciling a clean price with promised cash flows.",
      "Check coupon, face value, payment dates, settlement, accrued interest, maturity and compounding frequency.",
      "For a conventional fixed coupon bond at a coupon date, a discount generally implies yield above coupon. A premium implies the reverse.",
      "Add accrued interest to clean price and solve against the remaining payments. Verify the resulting dirty price before comparing yields.",
      "Yield to maturity assumes promised payments occur."
    ],
    "accrual": [
      "When a bond settlement amount differs from the quoted clean price.",
      "Check the coupon payment, previous and next coupon dates, settlement date, day-count basis and ex-coupon rules.",
      "Accrued interest generally rises between payments and resets after a coupon. Dirty price includes the accrued amount. Clean price excludes it.",
      "Calculate the elapsed fraction of the coupon period and reconcile the invoice before estimating a gain or loss.",
      "Day-count rules differ across securities."
    ],
    "repo": [
      "When a particular Treasury becomes expensive to borrow or overnight funding jumps.",
      "Compare the security’s repo rate with general collateral, the SOFR fixing, delivery obligations and settlement dates.",
      "A security trading below the general collateral rate is special. The cash lender accepts less interest to obtain scarce collateral. Broad funding stress can instead lift general rates.",
      "Recalculate financing on the actual bond before pricing a Treasury basis position.",
      "A special issue does not establish system-wide stress."
    ],
    "sofr": [
      "When checking whether a funding move reflects secured overnight borrowing conditions.",
      "Compare the published SOFR fixing, transaction date, volume, distribution percentiles, EFFR and quarter-end calendar.",
      "SOFR summarizes eligible Treasury repo trades using a volume-weighted median. A rising median indicates higher typical secured funding costs. Wider tails may reveal uneven pressure.",
      "Align observation dates and compare the next fixing before reading a funding spike into the Fed path.",
      "A published overnight fixing is backward-looking."
    ],
    "effr": [
      "When checking how closely overnight unsecured trading follows the Fed’s policy target.",
      "Read EFFR, the target range, interest on reserve balances, trading volume and the effective date of any policy change.",
      "A rate inside the band is consistent with implementation. Persistent drift toward an edge can reflect funding pressure. A target change shifts the reference band.",
      "Compare the latest fixing with the correct day’s target before interpreting fed funds futures.",
      "Do not substitute the target midpoint for the actual fixing."
    ],
    "fisher": [
      "Before comparing a nominal return with purchasing power over the same horizon.",
      "Match the nominal yield or return, expected or realized inflation rate, compounding period and data vintage.",
      "A nominal rate above inflation implies a positive real return under the model. Subtraction approximates the exact ratio and can diverge at high inflation.",
      "Compute the exact growth-factor ratio. Compare expected inflation with current TIPS pricing before using it for valuation.",
      "Trailing CPI and forward inflation answer different questions."
    ],
    "tips": [
      "When nominal Treasury yields rise but technology shares show little reaction.",
      "Read same-maturity nominal and TIPS yields, their observation times and the change in the yield difference.",
      "Wider breakevens mean greater priced inflation compensation. Higher real yields with stable breakevens point toward tighter real discounting conditions.",
      "Decompose the nominal move into real yield and breakeven contributions before revising the NQ valuation scenario.",
      "Breakevens include liquidity and inflation risk premia."
    ],
    "move": [
      "Ahead of a refunding, inflation release or policy event that may destabilize Treasury trading.",
      "Compare MOVE with its recent range, changes in benchmark yields, Treasury market spreads and Nasdaq implied volatility.",
      "Rising MOVE indicates more interest-rate volatility priced into options. Falling readings suggest less priced uncertainty. Neither specifies whether yields will rise or fall.",
      "Check actual Treasury liquidity and reduce order size if cross-market swings make the planned NQ stop impractical.",
      "A daily index can lag intraday conditions."
    ],
    "forward": [
      "When separating volatility priced before a scheduled event from volatility priced afterward.",
      "Compare annualized IV for two expiries at comparable moneyness, time fractions and the difference in total implied variance.",
      "High forward variance locates more priced uncertainty between expirations. A negative result warrants checking quotes, interpolation and time conventions.",
      "Subtract the shorter total variance from the longer one and divide by the time gap. Match the interval to the catalyst.",
      "Do not subtract annualized volatilities directly."
    ],
    "vix": [
      "When translating S&P option prices into a broad volatility scenario before an NQ session.",
      "Compare VIX, VXN, index level, time horizon, relevant SPX option expiries and any scenario multiplier.",
      "VIX reflects annualized 30-day implied volatility from SPX options. Higher values widen a scaled range. The multiplier changes that estimate mechanically.",
      "Keep the SPX multiplier at one. Compare the result with a direct Nasdaq volatility estimate before sizing an NQ trade.",
      "An implied range is neither a limit nor a direction."
    ],
    "greeks": [
      "Before opening an option position or explaining why its premium changed despite little movement in NQ.",
      "Check signed quantity, multiplier, delta per underlying point, theta per day, vega per volatility point and rho units.",
      "Delta describes direction. Theta measures time sensitivity. Vega and rho measure exposure to IV and rates. Short positions reverse the corresponding long sensitivities.",
      "Apply a realistic shock to each input and total the position effects before accepting the premium risk.",
      "Large moves require repricing as sensitivities change."
    ],
    "tree": [
      "When early exercise or a discrete event makes a single terminal payoff inadequate.",
      "Check the up and down factors, time step, carry, discount rate, strike and permitted exercise dates.",
      "Risk-neutral weights must lie between zero and one. For American exercise, intrinsic value above discounted continuation favors exercising at that node.",
      "Work backward from terminal payoffs and increase the step count until the price stabilizes before comparing the quote.",
      "Risk-neutral weights do not predict actual market probabilities."
    ],
    "range": [
      "When estimating realized volatility from intraday trading ranges instead of closing returns alone.",
      "Use positive high and low prices for Parkinson, plus open and close for Garman–Klass. Match session boundaries and annualization.",
      "Wide ranges increase both readings. The open-to-close component changes Garman–Klass relative to a pure range measure. Overnight gaps can escape both.",
      "Compare estimates with close-to-close volatility and inspect gap days before using a range estimate for stop planning.",
      "Do not mix Globex bars with cash-session bars."
    ],
    "lee": [
      "When a trade feed lacks aggressor flags and you need an estimated signed volume series.",
      "Match each print to the prevailing bid, ask and midpoint. Keep the last nonzero price change available for ties.",
      "Above midpoint suggests buyer initiation, below suggests seller initiation. Midpoint prints need a tick test and can remain ambiguous.",
      "Align timestamps and compare inferred delta with exchange flags where available before treating a CVD divergence as meaningful.",
      "Stale or crossed quotes can reverse the inferred side."
    ],
    "dex": [
      "When assessing the directional hedge exposure of an option book at the current price.",
      "Check signed contracts or assumed dealer share, option delta, multiplier, spot and whether the provider reports units or dollar notional.",
      "Positive signed delta gains from a small rise before hedging. Negative delta loses. An offsetting hedge has the opposite direction.",
      "Reconcile one strike by hand and aggregate matching units. Compare exposure changes with futures activity before inferring fresh orders.",
      "Existing delta exposure does not reveal the next hedge trade."
    ],
    "charm": [
      "When same-day options approach expiry and positions may need rebalancing despite flat spot.",
      "Compare strike distance, time remaining, delta at two times, IV, signed inventory and the vendor’s time convention.",
      "Positive elapsed-time charm raises delta as time passes at fixed spot and IV. A derivative against remaining maturity reverses the sign.",
      "Hold spot and IV constant first. Estimate the opposing hedge adjustment, then check whether actual NQ volume supports it.",
      "Yesterday’s open interest misses new intraday positions."
    ],
    "vwap": [
      "When testing whether current NQ prices are holding above or below the session’s average traded price.",
      "Confirm the session reset, cumulative traded volume, price times volume, VWAP slope and distance from the line.",
      "Above a rising VWAP suggests buyers have sustained higher prices. Repeated crossings of a flat line suggest two-sided trade.",
      "Wait for a pullback to hold before using VWAP as support. Avoid chasing a stretched move without a nearby invalidation level.",
      "Different session resets produce different reference prices."
    ],
    "confirm": [
      "When testing whether an internal divergence adds information to an NQ entry rule.",
      "Compare forward returns after the signal with matched controls from similar sessions, volatility conditions and times of day.",
      "A positive difference favors the measured return after the signal. A negative one favors controls. Small groups can produce large accidental gaps.",
      "Freeze the divergence definition and return horizon. Check later sessions after costs before adding the filter.",
      "Overlapping windows can make one event look like several independent observations."
    ],
    "kelly": [
      "When evaluating how sensitive growth-based sizing is to an estimated trading edge.",
      "Use net win probability, average win divided by average loss and the proposed fraction of full Kelly.",
      "A nonpositive estimate provides no positive allocation under the binary model. A positive estimate can collapse when costs rise or the estimated win rate falls.",
      "Stress both assumptions and compare the reduced fraction with your hard loss limits. Apply the tighter constraint.",
      "A fitted Kelly fraction can imply intolerable drawdowns."
    ],
    "recovery": [
      "When an account falls below its peak or you are evaluating a historical equity curve.",
      "Track the running peak, subsequent low, current equity, withdrawal adjustments and remaining distance to any loss floor.",
      "Drawdown is measured from the peak. Recovery starts from the smaller balance. A 20% decline therefore needs a 25% gain to recover.",
      "Recalculate the remaining allowance using current equity before placing another order. Reduce exposure if the buffer has narrowed.",
      "Do not increase risk simply to recover faster."
    ],
    "deflated": [
      "When the best Sharpe ratio comes from a large search over strategies or trading windows.",
      "Check the nonannualized Sharpe, number of observations, skewness, raw kurtosis and hurdle adjusted for the effective number of trials.",
      "A high adjusted probability supports clearing that hurdle under the assumptions. More trials or adverse return moments can weaken the evidence.",
      "Include failed variants in the search count and verify the selected rule on later data before scaling.",
      "Correlated trials and serial dependence complicate the adjustment."
    ],
    "optimal": [
      "When comparing historical growth across fixed fractions of a trading strategy’s worst observed loss.",
      "Read the sequence of net trade outcomes, absolute worst loss, candidate fractions and minimum wealth factor.",
      "Higher terminal wealth indicates a better fit to this sample. A zero or negative factor means the proposed sizing cannot survive that loss.",
      "Recompute after inserting a larger loss and compare drawdowns around the optimum before considering a smaller fraction.",
      "The worst historical loss is not a future loss ceiling."
    ],
    "tail": [
      "When checking how much a bad session might consume from a drawdown buffer.",
      "Use comparable losses in consistent units, a confidence level, holding period, observation count and the largest tail outcomes.",
      "VaR marks the loss quantile. Expected shortfall averages the worst tail beyond that probability cutoff. A large gap indicates severe losses among the extremes.",
      "Compare both measures with the remaining buffer and stress a larger gap before approving exposure.",
      "Sparse tails can severely understate losses during a new regime."
    ],
    "impact": [
      "Before splitting a large futures order across a fixed execution window.",
      "Estimate order quantity, execution horizon, trading speed, volatility, spread, temporary and permanent impact and risk aversion.",
      "Faster execution raises temporary impact under the model. Slower execution leaves inventory exposed to price changes longer. Higher volatility increases that waiting risk.",
      "Compare two schedules at the same quantity and check predicted costs against actual depth before choosing a pace.",
      "Model coefficients can change abruptly around releases."
    ],
    "risk": [
      "Before converting a percentage allowance into a dollar limit for the next trade.",
      "Read usable capital or remaining drawdown cushion, chosen risk percentage, daily loss allowance and exposure already open.",
      "A higher percentage consumes the buffer faster. If one planned loss exceeds today’s remaining limit, the trade does not fit even if the account has margin.",
      "Deduct committed risk first and compare the proposed dollar loss with both limits before selecting quantity.",
      "Correlated positions can lose together."
    ],
    "stop": [
      "Before submitting a stop or checking the loss on one futures contract.",
      "Verify long or short direction, entry, structural invalidation, tick increment, point value, quantity and estimated fees and slippage.",
      "A protective sell stop sits below a long entry. A protective buy stop sits above a short entry. Wider distance increases dollar exposure linearly.",
      "Calculate the loss at the intended stop and add execution costs. Reduce quantity instead of tightening the stop to fit.",
      "A stop trigger cannot guarantee the execution price."
    ],
    "rmult": [
      "When comparing completed trades that began with different risk amounts.",
      "Use planned entry, initial stop, quantity, point value, net realized P&L and the original dollar risk.",
      "Positive R indicates profit relative to the original risk. Losing more than one R can reflect a gap, costs or an exit beyond the plan.",
      "Reconcile partial fills before dividing by initial risk. Review outsized losses separately before using the sample to set future size.",
      "Moving a stop does not reset the original denominator."
    ],
    "compound": [
      "When checking a projected account balance against a realistic sequence of trading returns.",
      "Compare starting equity, return per period, number of periods, reinvestment assumptions and any planned withdrawals.",
      "Positive reinvested returns increase the next period’s base. Losses shrink it. Equal percentage gains and losses leave the account below its starting point.",
      "Run a lower-return scenario and insert a drawdown before relying on the projected balance to fund a larger position.",
      "A constant growth path hides sequence risk and trading costs."
    ],
    "bonds": [
      "Before comparing a Treasury with a corporate, inflation-linked or callable bond.",
      "Check issuer, maturity, coupon structure, seniority, credit rating, inflation adjustment and any early redemption rights.",
      "A wider corporate spread adds credit compensation. TIPS adjust principal with inflation. A callable issuer may refinance when rates fall, limiting price gains.",
      "Compare like maturities and isolate credit or option exposure before using a yield change to explain a move in NQ.",
      "Two bonds with equal yields can carry very different risks."
    ],
    "ecb": [
      "When a European rate announcement moves the dollar before the US open.",
      "Compare the ECB deposit facility rate and guidance with market pricing, German two-year yields, EUR/USD and US yields.",
      "A higher expected European path can support the euro and weigh on DXY. Weaker growth guidance may instead pressure European shares.",
      "Check whether US yields and Nasdaq futures move with the currency reaction before treating a dollar decline as broad risk appetite.",
      "The euro’s index weight can dominate DXY."
    ],
    "pboc": [
      "When Chinese liquidity measures move Asian equities or US technology suppliers overnight.",
      "Track reserve requirement changes, policy operations, the yuan fixing, offshore USD/CNH and semiconductor futures or shares.",
      "Easier funding can support credit supply. A weakening yuan and weak equity response can signal persistent growth concerns despite stimulus.",
      "Check whether the announced tool changes funding or actual demand and wait for US supplier stocks to confirm the move.",
      "A liquidity injection does not guarantee new borrowing."
    ],
    "ppi": [
      "Ahead of producer inflation data when markets are assessing risks to upcoming consumer spending inflation.",
      "Compare final demand and underlying PPI surprises, service margins, relevant healthcare prices and the two-year yield reaction.",
      "A jump driven by energy may fade. Broader service pressure can affect inflation expectations. PPI components enter PCE with different weights.",
      "Identify the component carrying the surprise and check rate repricing before assigning the move to NQ.",
      "Do not translate a PPI change directly into CPI."
    ],
    "adp": [
      "When private payroll data arrive ahead of the official employment report.",
      "Compare ADP private job growth with its own consensus, pay measures, industry breadth, prior revisions and Treasury yields.",
      "Stronger hiring across industries supports labor demand. Concentration in one sector weakens that inference. Official payrolls include government employment and use different methods.",
      "Record ADP as a separate surprise. Reassess the yield move when official wages and payroll revisions arrive.",
      "Do not add the ADP change to an NFP forecast."
    ],
    "calendar": [
      "Before trading a US data window or converting New York release times to India time.",
      "Verify the official release date, Eastern time, daylight saving status, holiday changes, consensus and overlapping auctions or speakers.",
      "A shift in US daylight saving changes the India time for the same Eastern release. Simultaneous announcements complicate attribution.",
      "Set the alert from the verified timestamp and define a pause around the release until spreads and depth recover.",
      "A historical schedule is not today’s release calendar."
    ],
    "flip": [
      "When NQ is approaching a provider’s estimated zero-gamma level.",
      "Compare modeled net gamma at several nearby spot prices, included expiries, dealer sign convention and contemporaneous futures basis.",
      "A sign crossing separates two modeled hedge responses. Multiple crossings can exist. A near-zero reading with large offsetting strikes can be unstable.",
      "Map the crossing into NQ points and observe whether realized swings change after the retest before switching tactics.",
      "A flip is a model output, never a guaranteed reversal level."
    ],
    "call": [
      "Before treating a large call concentration above spot as resistance.",
      "Check call open interest, strike gamma, expiry, intraday volume, estimated dealer side and the converted NQ level.",
      "Repeated failures to extend above the strike suggest supply. Sustained buying and value building above it weaken the resistance thesis. Call count alone gives no hedge sign.",
      "Wait for a failed retest before considering a fade and cancel it if price holds above the strike.",
      "A crowded call strike can accelerate a breakout."
    ],
    "put": [
      "Before treating a large downside put concentration as support during an NQ selloff.",
      "Compare put open interest, signed gamma estimate, time to expiry, IV changes, futures basis and selling pressure at the strike.",
      "Heavy selling without further downside suggests absorption. Sustained trade below the strike suggests failed support. Short-gamma hedging can amplify declines.",
      "Require a reclaim and defended retest before using the strike as support. Reassess if downside IV keeps rising.",
      "Put open interest alone never guarantees buying."
    ],
    "squeeze": [
      "When price accelerates through nearby call strikes during a sharp Nasdaq rally.",
      "Compare spot, near-expiry call volume, modeled short gamma, IV, futures volume and underlying stock participation.",
      "A short-gamma hedger may buy as spot rises. Acceleration across successive strikes fits that mechanism. Flat price despite call buying suggests limited transmission.",
      "Wait for actual price extension and a defended breakout before assuming additional hedge demand. Avoid chasing if liquidity deteriorates.",
      "Volume cannot identify who is short the options."
    ],
    "tpo": [
      "When building a session profile to locate where the auction spent time.",
      "Check bracket length, price increments, the number of periods touching each price and the time-based point of control.",
      "More TPOs indicate repeated visits across periods. A single print marks a price visited in only one bracket. Volume concentration can occur elsewhere.",
      "Compare time and volume profiles using matching session hours. Check whether the first retest accepts or rejects the disputed area.",
      "One brief burst of large trades can separate the two POCs."
    ],
    "shape": [
      "After enough volume has accumulated to evaluate the developing profile shape.",
      "Compare upper and lower volume clusters, the POC, thin areas, opening location and movement of value.",
      "A D shape concentrates activity centrally. A P shape is top-heavy and a b shape bottom-heavy. Two distributions indicate separate areas of agreement.",
      "Mark the thin zone between clusters. Wait for fresh volume to build there before assuming the two auctions have merged.",
      "A silhouette alone cannot identify covering or liquidation."
    ],
    "opening": [
      "During the first rotations after the Nasdaq cash market opens.",
      "Mark the opening print, prior value edges, overnight extremes, first counter-move, volume and return to the open.",
      "An immediate extension suggests a drive. A brief probe before extension suggests a test-drive. A failed push through the open suggests rejection. Repeated crossings suggest auction.",
      "Wait for the first pullback to establish which pattern is developing before choosing continuation or rotation.",
      "The opening pattern can change after scheduled news."
    ],
    "feeds": [
      "Before comparing options levels, a footprint and an NQ futures chart from different platforms.",
      "Check symbol, contract month, feed delay, exchange timestamp, depth entitlement, session reset and delta classification.",
      "Matching prices with different CVD can reflect reset rules. A persistent price offset can indicate a different contract or delayed subscription.",
      "Align a known trade timestamp and compare bid and ask on both feeds. Disable any signal whose data cannot be reconciled.",
      "A fast screen refresh cannot remove a vendor delay."
    ],
    "monitor": [
      "Before the open and immediately after a scheduled macro release.",
      "Match observation dates across NQ, ES, two-year yields, real yields, DXY and VXN. Compare daily changes separately from the selected chart horizon.",
      "Higher yields and weaker technology shares suggest rate pressure. A mixed response can indicate stock-specific leadership or mismatched observation times.",
      "Select the same horizon across markets and verify fresh quotes before using the pattern to frame the opening range.",
      "Refreshing the monitor cannot turn a delayed series into live data."
    ],
    "fx": [
      "When the dollar or volatility jumps ahead of a planned NQ entry.",
      "Compare DXY, EUR/USD, USD/JPY, VIX, VXN and MOVE over the same observation window.",
      "Falling USD/JPY means yen strength. Falling EUR/USD means dollar strength. Rising VXN alongside MOVE suggests more uncertainty priced across equities and rates.",
      "Separate the currency driver from the volatility shock and recheck the planned stop against recent NQ swings before entry.",
      "Opposite quote conventions can reverse your interpretation."
    ],
    "study": [
      "Before choosing a topic for premarket preparation or revisiting a missed quiz question.",
      "Check the lesson number, phase, prerequisites, worked example and linked concepts for the specific decision you missed.",
      "An unfamiliar input points to a prerequisite gap. Correct arithmetic with the wrong interpretation points to a missing decision rule. A completed lesson records progress only.",
      "Pick one upcoming event, identify its observable inputs and explain what would invalidate your reading before opening the chart.",
      "Recognition is weaker evidence than unaided recall."
    ],
    "tools": [
      "When turning a trade idea into an explicit range, position size or funding scenario.",
      "Check instrument, point value, input units, quote timestamp, horizon, editable assumptions and whether costs are included.",
      "A valid numerical output means the arithmetic ran. A zero contract count means the budget cannot support a whole unit. A model estimate depends on the selected inputs.",
      "Change one input and verify the expected direction by hand before using a result on an order ticket.",
      "Defaults are illustrative and can differ from current conditions."
    ],
    "review": [
      "After a quiz or before revisiting a setup that produced repeated decision errors.",
      "Check the attempted question count, best result, explanations, weak topics and corresponding lesson examples.",
      "A low score suggests a gap worth isolating. A high best score after repeated attempts can reflect recognition. An unattempted topic gives no evidence of mastery.",
      "Rebuild a missed example with fresh yields or prices and state the trade condition that would change your answer.",
      "Never use a quiz score as permission to increase position size."
    ],
    "backup": [
      "Before importing a backup, resetting progress or changing the device used for your trading journal.",
      "Check the signed-in account, sync message, completed lesson count, bookmarks, recent notes and backup date.",
      "A saved status indicates the account accepted updates. A sync warning means local edits may still be pending. Restoring matching records can replace newer work.",
      "Export a fresh copy and verify the file before importing. Resolve sync warnings before closing the tab or clearing anything.",
      "Keep personal notes and backups private."
    ],
    "cards": [
      "During a short review before the session, especially after missing a quiz item.",
      "Check the due count, active topic filter, card prompt, related lesson and answer after reveal.",
      "Again or Hard indicates fragile recall. Good or Easy generally schedules a later review. A correct guess gives weaker evidence than explaining the mechanism.",
      "Say the rule aloud with an NQ example, reveal the answer and rate it honestly. Revisit the linked chapter if the sign was wrong.",
      "Resetting progress can erase the scheduling history you rely on."
    ],
    "lab": [
      "When testing how one market input changes a chart before applying the idea to a real setup.",
      "Read the axis units, starting values, instrument, simulation label and the parameter controlled by each slider.",
      "A steep response indicates sensitivity within the displayed range. A flat response can reflect scale or a model assumption. Random paths vary even with identical settings.",
      "Predict the effect of a yield or volatility shock first, then move one slider and compare with the result.",
      "Simulated paths cannot confirm a live entry."
    ],
    "formulas": [
      "Before using a calculation from a lesson in a trading worksheet or spreadsheet.",
      "Read the equation, sign convention, variable units, worked example and linked lesson definition. Check the underlying and time horizon.",
      "A sign reversal can reflect subtraction order. A result off by a factor of one hundred often indicates decimal versus percentage input. A zero denominator invalidates many ratios.",
      "Reproduce the example and change one variable before replacing the defaults with current quotes.",
      "A correctly evaluated formula can still use the wrong contract convention."
    ],
    "etf": [
      "When QQQ appears to trade away from its underlying basket during the cash session.",
      "Compare fund bid and ask, per-share NAV or a timely portfolio estimate, constituent trading status and quote timestamps.",
      "A positive gap means the share trades at a premium. A negative one means a discount. Stale component prices can create either appearance.",
      "Estimate the gap at the executable side and check whether the basket is trading normally before using the difference as a signal.",
      "Closing NAV cannot price a rapidly moving intraday basket."
    ],
    "variation": [
      "When reconciling the daily settlement cash flow on a futures account.",
      "Check signed contract count, multiplier, today’s official settlement and the prior settlement or entry for new trades.",
      "A rise credits a long position and debits a short. A decline reverses those flows. The settlement resets the reference for the next period.",
      "Reconcile each contract separately with the statement and update available margin before placing a new trade.",
      "A settlement debit can arrive while the position remains open."
    ],
    "gamma": [
      "Before estimating how fast an option hedge will need to change near a strike.",
      "Inspect delta, gamma per point, strike distance, time remaining, implied volatility and whether the position is long or short.",
      "Long vanilla calls and puts both have positive gamma. Their deltas increase as the underlying rises. Short contracts reverse the effect.",
      "Multiply signed gamma by a small spot move and compare the new delta with a fresh quote before adjusting quantity.",
      "Gamma itself changes quickly near expiry."
    ],
    "second": [
      "When a first-order hedge estimate fails as spot, volatility and time change together.",
      "Read signed gamma per point, vanna per decimal volatility change, charm per time unit and the original delta.",
      "Gamma captures the spot contribution to delta drift. Vanna captures the volatility contribution. Charm captures time passage. Effects can reinforce or cancel each other.",
      "Calculate each contribution with matching units, add the changes and compare with a full repricing before hedging.",
      "Check whether the vendor differentiates elapsed or remaining time."
    ],
    "park": [
      "When high and low prices are available for a consistent series of NQ sessions.",
      "Use each session’s positive high and low, sample length, bar boundaries and the annualization factor.",
      "Larger log ranges raise the estimate regardless of direction. A quiet intraday session after a large overnight jump can show surprisingly low range volatility.",
      "Inspect outlier bars and compare against close-to-close volatility before choosing a range assumption for the next session.",
      "A bad high or low can dominate the squared ranges."
    ],
    "gk": [
      "When estimating historical volatility from complete open, high, low and close bars.",
      "Check that all four prices refer to the same contract and session, and that the range contains both open and close.",
      "A wider high-low range raises the estimate. At a fixed range a larger absolute open-to-close return reduces the adjusted estimate relative to the range term.",
      "Compare the result with Parkinson volatility and separately measure overnight moves before setting a daily risk scenario.",
      "Mixing adjusted closes and unadjusted highs distorts the estimate."
    ],
    "sharpe": [
      "When comparing risk-adjusted performance across two strategies with the same return frequency.",
      "Use periodic net returns, matching risk-free returns, standard deviation of excess returns and observations per year.",
      "A positive ratio indicates positive average excess return. Higher dispersion reduces the ratio for the same positive mean. A zero denominator leaves it undefined.",
      "Compare rolling periods and inspect serial correlation before relying on square-root annualization to rank strategies.",
      "A smooth sample can hide rare gap losses."
    ],
    "sortino": [
      "When assessing how consistently a trading model meets a minimum acceptable return.",
      "Set the target per period, align net returns and calculate the squared shortfalls using the specified denominator convention.",
      "Positive excess return raises the ratio. Deep misses raise downside deviation. Large upside returns do not add downside penalty. No shortfalls can leave the ratio undefined.",
      "Compare strategies at the same target and inspect the largest misses before increasing risk.",
      "Few downside observations can make the ratio unstable."
    ],
    "var": [
      "When estimating a historical loss threshold for a specific holding period.",
      "Use signed losses, observation count, confidence level, sorting convention and comparable exposure across dates.",
      "The chosen quantile marks a loss threshold. Larger losses still occur beyond it. At higher confidence the result depends on fewer historical extremes.",
      "Compare the threshold with available risk capacity and separately inspect the losses beyond it before choosing position size.",
      "VaR does not cap the loss on a bad day."
    ],
    "cvar": [
      "When two strategies have similar VaR but very different worst trading days.",
      "Check the ordered losses, confidence level, tail probability and fractional weight assigned to the boundary observation.",
      "Higher expected shortfall means worse average loss in the selected tail. A large gap above VaR points to exceptional losses beyond the cutoff.",
      "Inspect each contributing session and compare tail losses with the account floor before accepting the same size in similar conditions.",
      "A short sample may contain no severe stress event."
    ],
    "rr": [
      "Before comparing the price of downside protection with upside participation for one expiry.",
      "Read 25-delta call and put IV, at-the-money IV, bid-ask ranges and the forward used to select strikes.",
      "A negative call-minus-put reversal means puts are richer. A positive butterfly means average wing volatility exceeds the center. Both can rise for different reasons.",
      "Hold expiry and delta convention fixed. Recheck both wings at executable prices before attributing the change to protection demand.",
      "Some platforms reverse the risk-reversal sign."
    ],
    "value": [
      "When transferring a volume profile’s value area onto an NQ session chart.",
      "Check the session boundaries, volume by price, bin size, POC, target volume fraction and tie-breaking method.",
      "The area expands from the highest-volume bin to capture the specified share. Above VAH and below VAL represent trade outside that historical band.",
      "Recreate the same range on your execution feed and watch the first retest for rejection or sustained new volume.",
      "The value-area percentage is not a probability of future containment."
    ],
    "basisrate": [
      "When comparing a theoretical NQ price with the quoted contract before rollover.",
      "Use synchronized index and futures prices, time to expiry, financing rate, dividend yield and the rate compounding convention.",
      "Financing above dividend yield generally creates positive fair basis. Richer futures than the model imply a positive residual. That gap normally narrows toward settlement under stable conditions.",
      "Estimate carry through the actual expiry and compare the residual with transaction costs before treating it as mispricing.",
      "Cash index quotes can be stale outside regular trading."
    ],
    "vixmethod": [
      "When comparing a published volatility index with a single near-the-money option quote.",
      "Check the underlying index, eligible option expirations around thirty days, forward level, out-of-the-money strike quotes and weighting convention.",
      "VIX combines SPX option prices into implied variance and converts it to annualized volatility. Changes in wing prices can move the index even with stable at-the-money IV.",
      "Match horizon and underlying first. Compare VXN before applying the broad volatility reading to Nasdaq exposure.",
      "The index cannot be replicated with one option strike."
    ],
    "gex": [
      "When converting a single option strike into estimated hedge sensitivity for a one percent spot move.",
      "Use the assumed dealer side, number of dealer contracts, positive long-option gamma, contract multiplier and underlying spot.",
      "Positive GEX indicates modeled long gamma. Negative GEX indicates modeled short gamma. The magnitude describes a local change in delta notional under fixed inventory.",
      "Reverse the position assumption and compare both estimates. Check underlying price response before relying on a strike as support.",
      "One strike cannot establish the whole market’s gamma regime."
    ],
    "budget": [
      "When converting a percentage of the usable account cushion into a whole contract count.",
      "Enter the actual buffer, percentage at risk, structural stop in points and the selected instrument’s dollar point value.",
      "Target risk is the allowance. Actual risk can be lower after rounding down. Zero contracts means the chosen instrument is too large at that stop.",
      "Compare micro and standard quantities without changing the stop. Reserve enough for fees and slippage before placing the order.",
      "Never substitute the advertised account size for a smaller loss buffer."
    ],
    "stats": [
      "When comparing groups of completed trades with different initial dollar risk.",
      "Enter outcomes in their original order, expressed as signed multiples of initial risk. Include losses and scratch trades consistently.",
      "A positive mean can coexist with a large drawdown. High dispersion means the average hides substantial variation. One extreme winner can dominate a short list.",
      "Recalculate without the largest winner, then split the sample by session before deciding whether the result supports a sizing change.",
      "Changing the trade order changes the drawdown path."
    ],
    "multiple": [
      "Before attributing a sharp move in technology valuations to a small change in rates.",
      "Check required return, assumed long-term growth, the spread between them and the proposed rate shock in basis points.",
      "A narrower positive spread raises the modeled multiple. Near zero, small changes produce extreme results. The constant-growth model breaks down when growth meets or exceeds required return.",
      "Stress a smaller growth assumption alongside a rate increase before comparing the result with NQ.",
      "A constant-growth multiple cannot capture changing earnings forecasts."
    ],
    "odds": [
      "When checking a simple hold-versus-hike interpretation of fed funds futures before a meeting.",
      "Use the effective rate before the decision, the price for a subsequent meeting-free month and the assumed 25 basis point hike.",
      "An implied rate near the starting rate favors a hold under this model. Halfway to the higher rate gives equal weights. Values outside both outcomes break the assumption.",
      "Verify the calendar and possible policy steps before quoting the result as a probability.",
      "Cuts or larger moves require a different set of outcomes."
    ],
    "leverage": [
      "Before adding an MNQ contract or carrying exposure through an overnight event.",
      "Check account equity, futures level, signed percentage move, contract count and the $2 multiplier per MNQ point.",
      "Notional divided by equity gives effective leverage. Higher leverage magnifies the percentage effect of a given index move on equity. A negative shock hurts a long position.",
      "Apply an adverse move and compare the dollar loss with your usable drawdown buffer before increasing quantity.",
      "Margin posted is not a maximum loss."
    ],
    "index": [
      "When deciding whether Nasdaq futures are moving independently of the broader US market.",
      "Compare NQ and ES percentage moves using the same start time, contract month, overnight range and daily change baseline.",
      "A positive NQ minus ES return means Nasdaq outperformance, even when both contracts are down. Similar moves suggest a broader equity driver.",
      "Check whether semiconductor and large technology shares confirm the difference before planning a relative-strength setup.",
      "Raw NQ and ES point changes are not comparable."
    ],
    "rates": [
      "When a large Treasury move coincides with unusual overnight funding conditions.",
      "Compare two-year and ten-year yield changes, curve slope, real yields, SOFR and EFFR using matching observation dates.",
      "A front-end jump points toward policy repricing. A larger long-end rise may reflect duration supply. Isolated repo pressure can occur around settlement.",
      "Separate the funding move from the yield-curve move and check whether technology shares confirm the proposed driver before entering.",
      "Daily fixings and intraday yields can refer to different times."
    ],
    "map": [
      "When NQ approaches an options concentration near a prior value boundary.",
      "Mark VAH, VAL, POC, session VWAP, CVD reset, converted strike and the assumed GEX and DEX signs.",
      "Price advancing with positive delta beyond value suggests acceptance. Positive delta without progress suggests absorption. Options concentrations provide a possible location for either response.",
      "Let price establish which side holds, then require a confirming retest before using the level for entry or invalidation.",
      "Never count three readings derived from the same price move as independent confirmations."
    ]
  },
  formulas: {
    "Present value": "pv",
    "ETF premium": "etf",
    "Tick value": "f-family",
    "Variation margin": "variation",
    "Futures Fair Value Basis": "basisrate",
    "Bond Price (Semi-Annual Coupon)": "m2",
    "Macaulay & Modified Duration": "m3",
    "Bond Convexity (Numeric Central Diff)": "convexity",
    "Monetary policy stance": "m12",
    "Balance of payments (BoP)": "bop",
    "Purchasing power parity (PPP)": "ppp",
    "Interest rate parity (IRP)": "irp",
    "Taylor rule": "taylor",
    "CPI weights and seasonality": "weights",
    "Payroll revisions": "revisions",
    "U-3 vs U-6": "unemployment",
    "Sahm Rule": "e-recession",
    "Surprise Z-score": "zscore",
    "Abnormal return": "e-reaction",
    "Yield to maturity (YTM)": "ytm",
    "Accrued interest": "accrual",
    "GC vs special repo": "repo",
    "SOFR methodology": "sofr",
    "Real Yield (Simple & Exact Fisher)": "fisher",
    "Yield Spreads (2s10s, 10Y−3M, 30Y−10Y)": "m7",
    "TIPS breakeven": "tips",
    "Auction tail and bid-to-cover": "m8",
    "Treasury financing need": "e-fiscal",
    "Treasury gross basis": "e-term",
    "Credit spread": "m11",
    "Net liquidity proxy": "e-balance",
    "Fed funds futures": "e-stir",
    "Expected Move (VIX / VXN / IV)": "m18",
    "Forward variance": "forward",
    "Put-Call Parity (European, No Div)": "o-parity",
    "First-order Greeks · Delta, Theta, Vega and Rho": "greeks",
    "Gamma, Vanna & Charm (2nd Order, no dividends)": "second",
    "Binomial tree": "tree",
    "Parkinson volatility": "park",
    "Garman–Klass volatility": "gk",
    "Risk reversal and butterfly": "rr",
    "Black-Scholes Option Pricing (European, no dividends)": "o-bs",
    "IV rank and percentile": "o-ivrank",
    "Variance risk premium": "o-vrp",
    "Option expiry payoff": "o-expiry",
    "VIX methodology": "vixmethod",
    "TRIN": "s-tick",
    "MOC / LOC auction imbalance": "s-auctions",
    "Confirmation test": "confirm",
    "Effective spread": "o-oi",
    "VWAP (Volume-Weighted Average Price)": "vwap",
    "Volume Profile Value Area (70%)": "value",
    "Anchored VWAP": "a-avwap",
    "CVD reset": "m26",
    "Overnight inventory proxy": "a-overnight",
    "Diagonal imbalance": "a-footprint",
    "Lee–Ready classification": "lee",
    "Delta Exposure (DEX)": "dex",
    "Gamma Exposure (GEX per 1% Move)": "gex",
    "Vanna and hedging": "m22",
    "Charm and 0DTE noise": "charm",
    "Process adherence": "m27",
    "Position Sizing (Futures)": "m28",
    "Risk per contract": "stop",
    "Trading Expectancy": "p-expectancy",
    "Kelly criterion": "kelly",
    "Profit Factor": "p-pf",
    "Maximum Drawdown & Recovery": "recovery",
    "Sharpe Ratio (Annualised)": "sharpe",
    "Sortino Ratio (Annualised)": "sortino",
    "Deflated Sharpe ratio": "deflated",
    "Risk of Ruin (Symmetric Bets)": "p-ruin",
    "Optimal f": "optimal",
    "Value at risk (VaR)": "var",
    "Expected shortfall (CVaR)": "cvar",
    "Standard error of win rate": "p-sample",
    "Probability of backtest overfitting (PBO)": "p-overfit",
    "Almgren–Chriss market impact": "impact",
    "Average entry": "p-scaling",
    "Weighted session mean": "p-review"
  }
};
