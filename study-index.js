// Use original chapter numbers only as lookup keys. Display and sort by the canonical course roster.
window.Study = (() => {
  const {MODS} = window.NQ, {FORMULAS, FLASHCARDS, QUIZ_BANK} = window.P3_DATA;
  const ids = new Map(MODS.map(m=>[m.id,m]));
  const code = n => courseNumbers[n];
  const label = id => ids.get(id).label;
  const related = id => `<button type="button" class="inline-link" data-open="${id}">Related lesson → ${label(id)}</button>`;
  const normalize = t => t.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[‑–—\-/·]+/g,' ').replace(/\s+/g,' ').trim();
  const display = t=>t.replace(/\bChapter (\d+)\b/g,(text,n)=>code(n)?label(code(n)):text);
  const order = (a,b)=>ids.get(a.lesson).step-ids.get(b.lesson).step;
  const topics = new Map();
  const glossary = new Map(LAB.glossary.map(g=>[normalize(g[0]),g]));
  function term(n,t,definition){
    const old=glossary.get(normalize(t));
    glossary.set(normalize(t),[t,definition||old[1],code(n)]);
  }
  // Short lookup entries. Each equation below also adds a corresponding glossary entry.
  [
    [13,'Real return','Return adjusted for realized inflation over the same period. Divide the nominal growth factor by the inflation factor and subtract one.'],
    [11,'Coupon','The contractual periodic bond payment. Annual coupon rate times face value divided by payments per year gives the regular coupon.'],
    [41,'Signed turnover','Trade value grouped by inferred aggressor side. Large signed turnover does not establish institutional ownership.'],
    [81,'Walk-forward testing','Freeze the model on earlier observations and evaluate later observations without using future information.'],
    [86,'Outcome bias','Mistaking a favorable result for proof that a decision process was sound.'],
    [88,'Data vintage','The release or revision available at a specific decision timestamp. Later revisions cannot be used to reconstruct the original surprise.'],
    [28,'SOFR futures','Futures referencing realized SOFR over a stated period. Contract settlement conventions depend on tenor.'],
    [4,'Point value','Dollar change for one index point per contract. NQ $20, MNQ $2, ES $50 and MES $5.'],
    [55,'Dealer inventory','An assumed signed fraction of open interest. Reversing ownership reverses modeled GEX and DEX.'],
    [12,'Modified duration','Macaulay duration divided by one plus yield per period. It estimates sensitivity to a small parallel yield change.'],
    [12,'Macaulay duration','Average payment time in years, weighted by present value divided by dirty price.'],
    [48,'Greeks','Local option price sensitivities to spot, time, volatility and rates. Other inputs are held fixed.'],
    [4,'NQ'],[4,'MNQ'],[4,'ES','E-mini S&P 500. $50 per point, $12.50 per 0.25-point tick.'],
    [4,'MES','Micro E-mini S&P 500. $5 per point, $1.25 per 0.25-point tick.'],
    [5,'SPAN','Portfolio margin methodology using scenario losses, offsets and additional charges. Broker requirements can differ.'],
    [6,'Basis','Observed NQ futures price minus synchronized NDX cash. Theoretical basis uses the fair futures price instead.'],
    [6,'Contango'],[6,'Backwardation'],[8,'Rollover'],[10,'IOC','Immediate or cancel fills what it can immediately, then cancels the remainder.'],
    [10,'FOK','Fill or kill requires an immediate complete fill.'],[10,'Post-only','Avoids taking liquidity by cancellation or repricing under venue rules.'],
    [10,'Pegged order','Follows a reference quote where supported. Check the broker and venue.'],
    [15,'Repo','Sale and agreed repurchase of securities, economically a secured loan.'],
    [15,'Tri-party repo','A third-party agent handles collateral and settlement.'],
    [15,'SOFR','Secured Overnight Financing Rate. Volume-weighted median of eligible overnight Treasury repo transactions after New York Fed filters.'],
    [15,'Dirty price','Invoice price including accrued interest.'],[15,'Clean price','Quoted price excluding accrued interest.'],
    [16,'Breakeven inflation','Matched nominal Treasury yield minus the TIPS real yield. Includes risk and liquidity premia.'],
    [22,'Mundell–Fleming','Small open economy model. With perfect capital mobility, defending a peg limits independent monetary policy.'],
    [24,'TGA'],[24,'QE / QT'],[25,'DXY','Fixed-weight geometric US dollar index. The euro has the largest weight.'],
    [26,'r*','Neutral real interest rate consistent with sustainable output and stable inflation. Estimated, not directly observed.'],
    [29,'OER','Owners’ equivalent rent estimates the rental service of owner-occupied homes using rental observations.'],
    [30,'PCE'],[33,'ADP','Private employment estimate from payroll records. Late data can revise it independently of BLS payrolls.'],
    [48,'Delta (options)','Option price change per underlying point, holding other inputs fixed.'],
    [48,'Gamma','Change in delta per underlying point. Long vanilla calls and puts both have positive gamma.'],
    [48,'Theta','Option value sensitivity to elapsed calendar time at fixed spot and IV.'],
    [48,'Vega','Option value sensitivity to volatility. Divide the derivative in decimal volatility by 100 for one vol point.'],
    [48,'Rho','Option value sensitivity to rates. Divide the decimal-rate derivative by 100 for a one-percentage-point move.'],
    [48,'European exercise','Exercise at expiry only.'],[48,'American exercise','Exercise allowed before expiry as well, subject to the contract rules.'],
    [54,'VIX ETP roll decay','Long VIX futures exposure can lose value as contracts converge lower in contango. Rolling itself is not an immediate loss.'],
    [56,'GEX','Modeled change in delta notional per 1% move at fixed spot scale. Dealer signs and fractions are assumptions.'],
    [55,'DEX','Estimated signed delta exposure per point or scaled by spot for notional. Open interest alone cannot identify dealer positions.'],
    [57,'Vanna','Delta sensitivity to implied volatility in decimal units. Scale a one-vol-point move by 0.01.'],
    [59,'Charm','Change in delta as calendar time passes at fixed spot and IV. Intraday positions may change, particularly on 0DTE.'],
    [59,'OI inference','Open interest counts contracts once. It reveals neither dealer side nor all intraday opening and closing activity.'],
    [58,'Falsifiability','State what would invalidate a setup in advance. Compare a fixed rule with a matched baseline out of sample.'],
    [62,'Value area','Expand from POC toward the heavier neighboring row, adding both on a tie, until at least 70% is included. This is not a confidence interval.'],
    [64,'TPO','A time-price opportunity counts one visit per time bracket and price row. Volume Profile counts traded contracts.'],
    [68,'CVD','Cumulative volume delta sums aggressive buy volume minus aggressive sell volume. A CVD reset restarts the sum at a specified time.'],
    [69,'Overnight high and low','Maximum and minimum NQ prices over a defined overnight session. State the contract and time zone.'],
    [71,'Absorption'],[42,'LOC','Limit-on-close participates only if the closing price respects the specified limit.'],
    [75,'Expectancy'],[75,'Fractional Kelly','Use a chosen fraction of the theoretical log-growth optimum. Estimates are sensitive to sampling error.'],
    [78,'CVaR','Conditional value at risk or expected shortfall. Average the worst tail mass with partial weight at ties.']
  ].forEach(row=>term(...row));
  const extra = [
    [2,'Present value','PV = Σ CFₜ/(1+k)ᵗ','Discount dated cash flows at a matching rate. Constant k assumes a flat curve for that risk.'],
    [3,'ETF premium','Premium = fund price / NAV − 1','Match timestamps for price and net asset value per share.'],
    [5,'Variation margin','VM = signed contracts × multiplier × (settlement − prior settlement)','For a newly opened position use entry price in place of prior settlement.'],
    [18,'Treasury financing need','Gross financing ≈ deficit + maturing principal + target cash increase','Adjust for other financing sources and reinvestments.'],
    [19,'Treasury gross basis','Cash clean price − futures quote × conversion factor','Use consistent dollar units per $100 face. This is distinct from NQ futures-minus-cash basis.'],
    [20,'Monetary policy stance','Stance gap ≈ policy rate − expected inflation − r*','Use comparable horizons and remember that the neutral real rate is estimated.'],
    [23,'Credit spread','Corporate yield − matched Treasury yield','Match maturity and currency. Credit spreads can include default, liquidity and risk compensation.'],
    [28,'Fed funds futures','Implied calendar-month average EFFR (%) = 100 − price','Separate days before and after the meeting. FedWatch probabilities depend on assumed policy outcomes.'],
    [37,'Abnormal return','Window return = 100 ln(end/start). Abnormal return = window return − matched baseline.','Compare the same time of day and exclude overlapping events or flag them.'],
    [39,'TRIN','(Advancers / decliners) / (advancing volume / declining volume)','Use the same stock universe, time window and positive denominators.'],
    [45,'Confirmation test','Mean return with divergence − mean return on matched controls','Freeze the trigger and horizon in advance. Compare equivalent market conditions.'],
    [47,'Forward variance','(σ₂²T₂ − σ₁²T₁)/(T₂ − T₁)','Use consistent annual volatilities and time units with T₂ greater than T₁.'],
    [53,'Variance risk premium','Ex post proxy = implied variance − subsequent realized variance','Use the same asset and horizon. IV minus RV is instead a volatility-point spread.'],
    [60,'Option expiry payoff','Call = max(Sₜ−K,0). Put = max(K−Sₜ,0).','Use the official settlement value and strike. Subtract premium and costs separately.'],
    [61,'Effective spread','2 × side × (fill − arrival midpoint)','Use +1 for a buy and −1 for a sell. Match the option series and quote time.'],
    [67,'Anchored VWAP','Σ(price × quantity) / Σquantity from the chosen anchor','Fix the start timestamp and contract in advance. A calculation requires positive traded volume.'],
    [69,'Overnight inventory proxy','Share above settlement = volume above settlement / overnight volume','Specify a fixed overnight interval. Volume cannot identify how many positions remain open.'],
    [70,'Diagonal imbalance','Ask volume at p / bid volume one tick below p','Compare executed volume in the same bar. A zero denominator leaves the ratio undefined.'],
    [73,'Process adherence','Rules followed / applicable rules','Exclude inapplicable checks. No score is available if no rule applies.'],
    [74,'Risk per contract','Point value × (stop points + slippage ticks × 0.25) + round-trip fees','For NQ and MNQ, compare the planned loss to the smallest remaining risk limit. A gap can exceed it.'],
    [82,'Standard error of win rate','SE = √(p̂(1−p̂)/n)','A binomial approximation for independent trials. Clustered trades reduce the effective sample size.'],
    [85,'Average entry','Σ(fill price × quantity) / Σquantity','Weight same-direction additions by contract count. Crossing zero opens a different position.'],
    [87,'Weighted session mean','Σ(group count × group mean) / total count','Use non-overlapping groups. Changes in the mix can hide poorer performance within a group.'],
    [4,'Tick value','Tick dollars = point value × tick size','NQ and MNQ both trade in 0.25-point increments. Their tick values are $5 and $0.50.'],
    [15,'Yield to maturity (YTM)','Dirty price = Σ CFⱼ / (1+y/m)^(j−a)','Solve for annual yield y. There are m coupons per year and fraction a of the current coupon period has elapsed.',1],
    [15,'Accrued interest','Accrued = coupon per period × elapsed fraction. Clean price = dirty price − accrued.','A regular bond earns a fraction of its coupon between payment dates.',1],
    [15,'GC vs special repo','Specialness (bp) = 100 × (GC % − special %)','A general collateral (GC repo) loan accepts a basket of eligible securities. A special repo specifies a security that can finance at a lower rate.'],
    [15,'SOFR methodology','Sort eligible rates by value. Find the rate where cumulative eligible volume reaches 50%.','A volume-weighted median across eligible tri-party, GCF and cleared bilateral DVP trades after filtering specials.'],
    [16,'TIPS breakeven','Breakeven (bp) = 100 × (nominal % − TIPS real %)','Match maturity and observation time. This spread includes more than expected inflation.'],
    [17,'Auction tail and bid-to-cover','Tail (bp) = 100 × (high yield % − when-issued %). Bid-to-cover = tenders / accepted.','Use the same note or bond immediately before cutoff and matching bid categories. A negative tail is a stop-through.'],
    [22,'Balance of payments (BoP)','CA + KA + net errors and omissions = FA','Under BPM6, financial account FA is net asset acquisition less net liability incurrence. CA and KA are current and capital accounts.'],
    [22,'Purchasing power parity (PPP)','S = Pₕ/P𝒻. Relative change in S ≈ domestic inflation − foreign inflation.','Quote home currency per foreign unit. Comparable baskets matter.'],
    [22,'Interest rate parity (IRP)','F/S = (1+iₕT)/(1+i𝒻T)','Covered parity compares matched hedged deposits with simple rates. A forward is not a forecast.'],
    [24,'Net liquidity proxy','Fed assets − Treasury General Account − ON RRP','Match units and timestamps. This market proxy differs from actual reserve balances.'],
    [26,'Taylor rule','i = r* + π + 0.5(π−π*) + 0.5g','Use inflation π, inflation target π*, neutral real rate r* and output gap g in percentage units.'],
    [29,'CPI weights and seasonality','Contribution ≈ weight × component change. Adjusted index = raw index / seasonal factor.','Use fractional prior relative importance and a multiplicative seasonal factor. Shelter includes OER.'],
    [33,'Payroll revisions','Revision = updated estimate − initial estimate','Keep the first release vintage. Never add a revision to ADP private employment to NFP.'],
    [34,'U-3 vs U-6','U-3 = 100U/L. U-6 = 100(U+A+H)/(L+A).','U is unemployed, L labor force, A marginally attached, H part-time for economic reasons.'],
    [35,'Sahm Rule','m = 3-month average of U-3. Trigger when m − minimum of preceding 12 monthly averages ≥ 0.50 pp.','Use seasonally adjusted unemployment and the appropriate data vintage.'],
    [36,'Surprise Z-score','s = actual − consensus. z = (s − historical mean of s) / sample SD of s.','Use earlier first prints in matching units. Require at least two historical observations and positive dispersion.'],
    [42,'MOC / LOC auction imbalance','Eligible buys − eligible sells at the reference price','Market-on-close and limit-on-close auction orders differ in price protection. Imbalance can change before clearing.',1],
    [48,'Binomial tree','p = (exp((r−q)Δt)−d)/(u−d). V = exp(−rΔt) × [pVᵤ+(1−p)V𝒹].','Up and down factors must bracket forward growth. For American exercise compare continuation and immediate payoff.',1],
    [48,'Parkinson volatility','σ = √[252 Σ ln²(H/L) / (4n ln 2)]','High-low range estimator for n matching daily bars. It misses overnight jumps.',3],
    [48,'Garman–Klass volatility','σ = √[(252/n) Σ (0.5 ln²(H/L) − (2 ln 2−1) ln²(C/O))]','Use positive, session-matched open, high, low and close prices. Intraday ranges miss opening gaps.',3],
    [48,'Risk reversal and butterfly','RR = σ₂₅C − σ₂₅P. BF = (σ₂₅C + σ₂₅P)/2 − σATM.','Compare equal absolute delta wings at one expiry. ATM is the forward strike here.',4],
    [52,'IV rank and percentile','Rank = 100(IV−min)/(max−min). Percentile = 100 × count below IV / count.','Use a fixed historical window. A constant range makes rank undefined.'],
    [54,'VIX methodology','VIX = 100 × √(annualized 30-day implied variance)','Interpolate total variance from eligible SPX expiries. VXN uses Nasdaq-100 options.'],
    [57,'Vanna and hedging','Δdelta ≈ ΓΔS + vanna Δσ + charm Δt','Use decimal volatility changes and consistent time units. Hold inventory fixed for this local estimate.'],
    [59,'Charm and 0DTE noise','Charm = ∂Δ/∂t = −∂Δ/∂T','Use elapsed calendar time and fixed spot and IV. Intraday dealer positions may differ from published OI.'],
    [68,'CVD reset','CVD = Σ (buy-initiated volume − sell-initiated volume) since reset','A 09:30 ET reset excludes overnight trading. Compare the same feed, symbol and starting time.'],
    [70,'Lee–Ready classification','Midpoint = (bid + ask)/2. Above → buy. Below → sell. At midpoint use last nonzero price change.','Prefer exchange flags. Align quotes and trades and exclude unresolved prints.'],
    [75,'Kelly criterion','f* = p − (1−p)/b. Fractional Kelly = αf*, 0 < α < 1.','For independent binary outcomes, p is win probability and b is win per unit lost. Clamp to [0,1] for long-only unleveraged exposure.'],
    [77,'Deflated Sharpe ratio','Φ[(SR−SR₀)√(T−1) / √(1−skew × SR + (kurtosis−1)SR²/4)]','Use nonannualized Sharpe, raw kurtosis and a trial-adjusted null hurdle SR₀. Account for dependence.'],
    [78,'Optimal f','Maximize Π(1 + f × P&Lᵢ/W) with positive wealth factors','W is the largest absolute historical loss. The fitted optimum does not bound future losses.'],
    [78,'Value at risk (VaR)','VaRα = inf{x : Pr(loss ≤ x) ≥ α}','The loss quantile at confidence α is not a worst-case bound.'],
    [78,'Expected shortfall (CVaR)','ESα = ∫α¹ VaRᵤ du / (1−α)','Average the worst 1−α fraction of losses, using fractional weight at the boundary.'],
    [83,'Probability of backtest overfitting (PBO)','ω = test rank/(strategies+1). PBO = fraction with ln[ω/(1−ω)] ≤ 0.','Select the training winner on each half-block split. Rank it from worst to best on the complement.'],
    [84,'Almgren–Chriss market impact','Cost + λ variance = γQ²/2 + εQ + η∫v²dt + λσ²∫x²dt','For one-way selling, Q is size, v speed, x remaining inventory. γ and η model permanent and temporary impact. ε is crossing cost.']
  ];
  extra.forEach(([n,name,eq,def,block=0])=>{
    const lesson=code(n),l=LAB.byId[lesson], b=l.blocks[block];
    const [refName,ref]=l.refs[0];
    if(!['TIPS breakeven','SOFR methodology','CVD reset','Vanna and hedging','Charm and 0DTE noise','Expected shortfall (CVaR)','Variance risk premium'].includes(name))
      term(n,name,def+' '+eq);
    FORMULAS.push({name,cat:['Futures','Macro','Bonds','Options','Order Flow','Options','Risk'][l.phase],eq,vars:[def],eg:b.simple,ref,refName,lesson,block});
  });
  // Preserve precise legacy definitions alongside any simpler explanation.
  for(const {id} of MODS){
    for(const [word,meaning] of TUTORS[id].terms){
      const key=normalize(word),prev=glossary.get(key);
      if(!prev) glossary.set(key,[word,meaning,id]);
      else if(prev[2]===id) glossary.set(key,[word,meaning+(prev[1]!==meaning?' '+prev[1]:''),id]);
      else glossary.set(key+' '+id,[word+' · '+ids.get(id).short,meaning,id]);
    }
  }
  for(const [t,,id] of glossary.values()){
    if(!ids.has(id)) throw Error('Orphan glossary entry '+t);
    if(!topics.has(id)) topics.set(id,[]);
    topics.get(id).push(t);
  }
  LAB.glossary.splice(0,LAB.glossary.length,...glossary.values());
  for(const list of [FLASHCARDS,QUIZ_BANK,FORMULAS]){
    for(const item of list) if(!ids.has(item.lesson)) throw Error('Unmapped study item '+(item.name||item.id));
    list.sort(order);
  }
  return {label,code,display,related,normalize,topics,points:{NQ:20,MNQ:2,ES:50,MES:5}};
})();
