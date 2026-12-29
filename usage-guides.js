/* Independent, non-destructive study guides. No storage or lesson progress changes. */
(() => {
  'use strict';
  const labels = ['When to use it', 'What to look at', 'How to read / interpret', 'Practice example'];
  const open = new Set();
  const page = {
    lessons: ['Start here for a structured study session.', 'Six levels, prerequisites and completion status.', 'Study in sequence, explain the concept without notes, then attempt the quiz. Mark complete only when you can explain it.', 'Read the bond-yield lesson before studying curve inversion.'],
    concepts: ['When a term comes up in market commentary or another lesson.', 'Topic groups and linked concept chips.', 'Use the links to jump into the related lesson; review the prerequisites if the explanation is unfamiliar.', 'Search for duration when a Treasury selloff is mentioned.'],
    calculators: ['While working through numerical examples or testing assumptions.', 'Units, editable inputs, result, formula and limitations.', 'Change one input at a time; compare the result against manual arithmetic. Defaults are examples, not live market inputs.', 'Try a 25-point stop in both NQ and MNQ and compare dollar exposure.'],
    quizzes: ['After completing a lesson, then again during revision.', 'Question type, explanations, best scores and weaknesses.', 'Answer before looking at the explanation; record why an incorrect answer was wrong.', 'Retake a bonds quiz after reviewing the price–yield relationship.'],
    glossary: ['When you encounter a term you cannot explain in your own words.', 'Definition and linked lesson.', 'Use the definition as a starting point; follow the link for mechanics and examples.', 'Find basis, then explain the futures–cash difference.'],
    resources: ['When you want to verify a statistic or study a topic in more depth.', 'Primary-source links, reference books and release dates.', 'Prefer official methodology and dated observations; distinguish a source from an interpretation.', 'Check the Treasury source for the latest published yield.'],
    mylearning: ['At the end of each study session or at the start of a weekly review.', 'Completion, quiz performance, notes, bookmarks, goals and backups.', 'Focus on weak topics, not just completion percentages. Progress is stored on this browser; export a backup periodically.', 'Revisit a low-scoring quiz, then export your progress.'],
    flashcards: ['For short daily active-recall practice after studying a lesson.', 'Question, due count, category filters and answer reveal.', 'Think of an answer first, then Show answer. Again/Hard schedule earlier review; Good/Easy schedule later. Ratings become available after reveal. Reset review history clears the log only. Reset card clears the mistaken card’s rating; Reset flashcard progress clears all flashcard ratings and history. Undo restores the most recent reset.', 'Try explaining 1 basis point before revealing the answer. Rate honestly, not by guessing.'],
    visuallab: ['When a graph or mechanism in a lesson is difficult to picture.', 'Sliders, axes, simulated paths and chart legends.', 'Change one variable at a time. Simulated data illustrates mechanics, not current market conditions or guaranteed outcomes.', 'Raise the yield slider and observe what happens to bond price.'],
    formulas: ['When solving a numerical exercise or checking a calculator.', 'Formula, variable definitions, units, worked example and source.', 'Use matching units and reproduce the worked example before substituting new inputs.', 'Convert 0.25 percentage points into 25 basis points before using a spread formula.']
  };
  const macro = {
    'Index futures':['Before US equity sessions and macro events.','NQ and ES prices, daily and selected-period moves.','Compare percentage moves, not point changes; contracts roll and quotes can be delayed.','Compare NQ and ES weekly percentage changes.'],
    'Index leaders · top five by weight':['When studying index concentration.','Latest prices and dated weight ranks for the top five names in each index.','Overlapping companies appear once; the ranks are dated, not real-time holdings.','Compare the weekly moves of the shared four names.'],
    'China large caps':['When reviewing China equity conditions.','FXI price, observation date and return.','FXI is a listed equity proxy, not a PBOC policy rate or a direct measure of GDP.','Compare the weekly FXI move with EUR/USD and DXY.'],
    'Rates & funding': ['Before studying Fed decisions, inflation releases or rate-sensitive NQ sessions.', '2Y vs 10Y, curve slope, real 10Y, EFFR and SOFR.', 'Compare 1D and selected-period changes in basis points. Rising yields can reflect growth, inflation or policy repricing; context matters.', 'A move from 4.10% to 4.35% is +25 bp, not +25%.'],
    'Currencies & volatility': ['Before reviewing a dollar move, volatility shock or major macro event.', 'DXY, EUR/USD, USD/JPY, VIX, VXN and MOVE.', 'Currency pairs have a direction; rising VIX/VXN/MOVE suggests greater implied volatility, not necessarily a down market.', 'USD/JPY falling means yen strengthening against the dollar.'],
    'Commodities & global growth': ['During inflation, supply-shock or global-growth research.', 'WTI, gold, copper and FXI together with FX and yields.', 'Oil can respond to supply as well as demand; gold and copper can diverge. Futures rolls can create discontinuities; FXI is an equity proxy.', 'Compare oil and real yields around an energy-driven inflation surprise.'],
    'Global central banks & yen carry': ['Before central-bank meetings or when cross-market conditions change.', 'Fed target range, actual Japanese call rate, ECB deposit rate and cross-country yields.', 'Compare the dates and definitions; policy targets and actual overnight rates are not identical. Regional yield gaps are context, not a signal.', 'Check whether a wider US–Japan gap came from US yields rising or Japan yields falling.'],
    'Yen carry unwind monitor': ['When yen appreciation and risk-asset stress happen together.', 'USD/JPY daily and weekly moves, matched-date yield gap and 60-day return correlation.', 'A falling pair means yen strength. Thresholds are illustrative; correlation varies over time and neither measure proves forced liquidation.', 'Compare a falling USD/JPY and a changing NQ correlation with other risk indicators.'],
    'Upcoming policy decisions': ['When planning your study and event-watch calendar.', 'Next official meeting dates, days remaining and source links.', 'Meeting dates can change; verify the official calendar and convert to your timezone. A decision date is not a predicted outcome.', 'Open the Fed calendar to confirm the release date and time.']
  };
  const instruments = {
    NQ:['Nasdaq futures study','Price and chosen-period return','A front-month futures proxy can differ from the cash index.','Compare NQ’s daily percentage move with ES.'],
    ES:['S&P futures study','Price and chosen-period return','A front-month proxy can differ from cash SPX; expiry/roll matters.','Compare ES and NQ percentage changes.'],
    US02Y:['Fed expectation shifts','Change in 2Y yield','Higher 2Y can reflect a tighter expected policy path.','4.00% to 4.25% = +25 bp.'],
    US10Y:['Long-term rate moves','Nominal yield and direction','Higher yields can increase equity discount rates; growth and inflation effects can differ.','5.00% to 4.80% = −20 bp.'],
    '2s10s':['Yield-curve study','10Y minus 2Y in bp','Negative is inverted; an increasing spread is steepening.','10Y 4.5%, 2Y 4.8% = −30 bp.'],
    EFFR:['Fed policy monitoring','Published effective overnight rate','An actual transaction-based rate, not the target range.','Compare EFFR with the target range.'],
    TIPS:['Valuation and inflation study','10Y real yield','Real yields remove market-implied inflation compensation; liquidity matters too.','4.5% nominal minus 2.2% real = 2.3% breakeven.'],
    SOFR:['Funding-market study','Secured overnight rate','Compare with EFFR; quarter-end spikes can be technical.','A one-day spike need not imply a new policy rate.'],
    DXY:['Dollar-strength context','Index direction and selected return','Higher DXY is stronger against its weighted currency basket.','Compare DXY and EUR/USD, not as exact inverses.'],
    USDJPY:['Yen and carry study','JPY per USD','A falling quote is yen appreciation.','160 to 158 is −1.25% for the pair.'],
    EURUSD:['Europe/US rate comparisons','USD per EUR','A rising pair is euro appreciation versus USD.','1.0800 to 1.0900 = +100 pips.'],
    VIX:['Equity risk context','S&P 500 implied volatility','Higher VIX means wider implied moves, not guaranteed direction.','VIX 20 to 25 = +5 points.'],
    VXN:['Nasdaq volatility study','Nasdaq-100 implied volatility','Compare with VIX and recent range; not realized volatility.','A rise can accompany wider NQ swings.'],
    MOVE:['Bond-market risk study','Treasury option implied volatility','Higher MOVE reflects greater expected rate volatility, not direction.','Compare a MOVE jump with yield changes.'],
    CL:['Energy/inflation study','WTI futures in dollars per barrel','Supply and demand both matter; contract rolls can affect history.','$70 to $73 = +$3 per barrel.'],
    GC:['Real-yield and defensive-asset study','COMEX futures per troy ounce','Gold may respond to real yields, USD and risk demand; futures are not spot.','Compare gold with the real 10Y change.'],
    HG:['Industrial growth study','Copper futures per pound','Demand, supply and inventories can all move copper.','Compare copper with FXI during China news.'],
    FXI:['China equity context','ETF price and return','Equity proxy, not GDP or a direct PBOC policy indicator.','Compare the ETF’s weekly return with copper.']
  };
  const basic = {
    'c-size':['Before sizing a simulated futures position.','Dollar risk, stop distance in points and contract value.','Round down contracts; account for fees and slippage separately.','$200 risk / (25 × $2) = 4 MNQ before costs.'],
    'c-move':['When studying implied volatility and session ranges.','Index price, annualized IV and trading days.','The result is an approximate one-standard-deviation range, not a boundary.','20% annual IV / √252 ≈ 1.26% daily.'],
    'c-exp':['After collecting a sample of trades.','Win rate, average win and average loss in R.','Positive expectancy is an estimate and must survive fees and sampling uncertainty.','40% × 2R − 60% × 1R = +0.2R.'],
    'c-bond':['During bond-price and interest-rate lessons.','Coupon, yield, maturity, price, duration and convexity.','Raise yield while keeping coupon fixed; price generally falls.','Compare a 2-year and 10-year bond at the same coupon and yield.'],
    'c-real':['When separating nominal rate moves from inflation compensation.','Nominal and TIPS yields at the same maturity.','Nominal minus real gives approximate breakeven inflation, including premia.','4.5% − 2.0% = 2.5%.'],
    'c-liq':['When learning about central-bank balance sheets.','Fed assets, TGA and ON RRP in identical units.','The result is a simplified proxy, not official liquidity or a predictive signal.','6.7 − 0.8 − 0.1 = $5.8 trillion.']
  };
  const calcWhen = ['Compare contract sizes for a fixed simulated risk budget.','Check a hypothetical trade’s risk against account equity.','Translate a hypothetical stop distance into price and dollars.','Compare outcomes across different initial risks.','Assess sample expectancy after estimated trading costs.','Compare gross profits with gross losses in a sample.','Explore model sensitivity to risk, win rate and payoff assumptions.','Calculate the percentage gain needed to recover from a drawdown.','Explore S&P 500 implied move assumptions.','Explore Nasdaq implied move assumptions over different horizons.','Measure curve slope and changes in bp.','Study inflation compensation using matched maturities.','Estimate how a rate shift affects a bond’s value.','Check bond price and yield-to-maturity consistency.','Study option sensitivity to spot, time, volatility and rates.','Infer model volatility from an observed option price.','Study illustrative gamma exposure at a given strike.','Explore estimated delta exposure under defined assumptions.','Learn how fair-value basis connects derivatives with their underlying.','Translate ticks, points and contract count into dollars.','Study compounding under hypothetical returns.','Explore path and drawdown uncertainty from hypothetical trade distributions.'];
  const labs = {
    1:['Bond lessons','Yield slider, price curve','Increasing yield reduces the present value of fixed payments.','Raise yield by 1 percentage point.'],
    2:['Discussion of curve inversion','Yields by maturity and spread','A negative 10Y–2Y spread means inversion; it does not time a recession.','Compare normal, flat and inverted curves.'],
    4:['Options Greeks study','Spot, strike, time, IV and Greeks','Each Greek measures sensitivity to one input, holding others fixed.','Move spot near the strike and observe gamma.'],
    5:['IV term-structure study','Strike, expiry and color scale','Different IVs can reflect risk premia and demand; the surface is illustrative.','Compare short and long expiry at the same moneyness.'],
    6:['Dealer exposure study','Strike bars and assumed sign','GEX depends on position assumptions; it is not proof of dealer positioning.','Change exposure assumptions and compare the shape.'],
    7:['Options smile/skew research','IV against moneyness','A steeper downside skew means higher priced downside IV, not a crash forecast.','Compare ATM IV and an out-of-money put.'],
    8:['Auction and volume-profile lessons','POC, VAH and VAL','POC is the highest-volume price bin; value area encloses a chosen volume share.','Compare a concentrated and dispersed profile.'],
    9:['Time-price opportunity study','Periods and value-area structure','TPO counts time at price, not actual traded volume.','Compare the TPO POC with simulated Volume Profile.'],
    10:['Order-flow study','Price and cumulative delta','Divergence may indicate absorption or differing flows; not confirmation alone.','Observe CVD rising while price is flat.'],
    11:['Footprint lessons','Bid/ask volumes and imbalance','An imbalance describes aggressive trading, not the next price move.','Compare buying imbalance and the resulting price response.'],
    12:['Order-book lessons','Resting liquidity and market-order size','Displayed depth can disappear; modeled fills are illustrative.','Increase order size and observe levels consumed.'],
    13:['Market participation study','A/D, TICK and TRIN','Broad participation may support a move; conflicting measures need context.','Compare a rising index with weak breadth.'],
    14:['Risk and uncertainty study','Simulated paths, endings and drawdowns','Different sequences can produce very different outcomes; assumptions drive results.','Run the same inputs twice and compare dispersion.']
  };
  const sections = {
    'Learning statistics':['Weekly review','Completion, average best quiz score and bookmarks','Use the metrics to identify gaps, not just count lessons.','Compare completion with quiz scores.'],
    'Your statistics':['Weekly review','Completion, best scores and study days','A high completion rate does not prove retention.','Identify one topic to revisit.'],
    'Daily learning objective':['At the start of a session','Suggested unfinished lesson','Treat it as a study task; complete its quiz when ready.','Explain today’s concept in your own words.'],
    'Quick calculators':['For a numerical exercise','Calculator shortcuts','Open the relevant tool and check its units.','Calculate the dollar value of a 10-point NQ move.'],
    'Recently studied':['When resuming work','Last opened lessons','Opening a lesson is not the same as completing it.','Resume the lesson you left unfinished.'],
    'Bookmarked lessons':['When organizing revision','Saved lessons','Bookmark concepts you want to revisit.','Bookmark the yield curve lesson.'],
    'Bookmarks':['When organizing revision','Saved lessons','Bookmark concepts you want to revisit.','Review a saved lesson.'],
    'Important concepts':['When planning a targeted review','Linked topic shortcuts','Use the concept links to locate full explanations.','Review SOFR and EFFR together.'],
    'Recently added':['After a site update','New lessons','Check prerequisites before jumping into advanced topics.','Study futures mechanics before basis.'],
    'Completed lessons':['When auditing progress','Marked-complete list','Reopen completed material to check recall.','Explain a completed lesson without notes.'],
    'Reset':['Only if you intend to discard learning progress','The reset confirmation','Export a backup first. This is distinct from flashcard reset.','For a flashcard-only restart, use the Flashcards tab instead.'],
    'Learning Streak & Daily Goals':['Daily','Streak, goal and sessions','Use a manageable target; comprehension matters more than streak length.','Complete one lesson and its quiz.'],
    'Weak-Topic Identification':['After several quizzes','Low-scoring concepts','Revisit the relevant lesson and test again.','Review the lowest-score topic.'],
    'Revision Mode':['Before a review session','Filters and lesson status','Focus on unfinished or weak lessons.','Filter weak topics and choose one lesson.'],
    'Quiz Score History':['After quiz attempts','Scores over time','Compare your attempts, including missed concepts.','Check whether the second attempt improved.'],
    'Export & Import Learning Data (JSON Backup)':['Before changing browser/device or clearing storage','Exported JSON backup','Keep a private backup; importing may replace current records.','Export after a weekly review.'],
    'Recent Review History':['After reviewing flashcards','Ratings and dates','Use it to identify recall patterns. Reset review history clears the log; reset a specific card to remove its rating and review entries.','Find cards repeatedly rated Again.'],
    'Interactive Quiz System (Tiered, Scenario & Numerical)':['After studying a topic','Tier, prompts and explanations','Answer without notes and compare your reasoning.','Attempt a scenario question, then inspect the explanation.']
  };
  const make = (target, data, key, after) => {
    if (!target || !data || target.querySelector(':scope > .usage-guide')) return;
    const d = document.createElement('details'); d.className = 'usage-guide'; d.open = open.has(key);
    const s = document.createElement('summary'); s.title = 'How to use this'; s.setAttribute('aria-label','How to use this: '+key); const sr=document.createElement('span'); sr.className='usage-label'; sr.textContent='How to use this'; s.append(sr); d.append(s); target.classList.add('usage-anchor');
    const dl = document.createElement('dl');
    data.forEach((v,i) => {const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=labels[i];dd.textContent=v;dl.append(dt,dd);});
    d.append(dl); d.addEventListener('toggle',()=>{if(d.open)open.add(key);else open.delete(key);});
    if (after) after.after(d); else target.append(d);
  };
  function heading(el) {return el.querySelector('h2,h3,h4')?.textContent.trim() || '';}
  function enhance() {
    for(const [id,data] of Object.entries(page)) {const el=document.getElementById('page-'+id);if(el)make(el.querySelector(':scope > .page-header')||el,data,id);}
    const monitor=document.querySelector('.macro-header > div:first-child');
    if(monitor) make(monitor,['At the start of your market-study session and before macro releases.','Current prices, observation dates, 1D change, selected 1W/1M/3M/1Y change and historical ranges.','Compare the same horizon across related series. A 30-second check reads the latest published snapshot; it does not make daily or delayed data live.','Select 1W and compare 2Y yields, DXY and VXN.'],'monitor');
    document.querySelectorAll('.macro-section,.macro-global').forEach(el=>{const h=heading(el);make(el,macro[h],h,el.querySelector(':scope > h3'));});
    document.querySelectorAll('.macro-policy-card').forEach(el=>{const h=heading(el);make(el,macro[h],h);});
    document.querySelectorAll('.macro-card').forEach(el=>{const code=el.querySelector('.macro-card-code')?.textContent;if(!el.classList.contains('macro-stock-card'))make(el,instruments[code],code);});
    for(const [id,data] of Object.entries(basic))make(document.getElementById(id),data,id);
    document.querySelectorAll('.p3-calc').forEach(el=>{const d=el.querySelector('.p3-calc-meta');const n=parseInt(heading(el),10);if(!d||!calcWhen[n-1]||d.querySelector('.usage-when'))return;const p=document.createElement('p');p.className='usage-when';const b=document.createElement('strong');b.textContent='When to use: ';p.append(b,calcWhen[n-1]);d.querySelector('summary').textContent='How to use · Formula, example & limitations';d.querySelector('summary').after(p);});
    document.querySelectorAll('.p3-lab-card').forEach(el=>{const n=parseInt(heading(el),10);make(el,labs[n],'lab'+n);});
    document.querySelectorAll('#dash .card,#learnBody .card,#p3LearningWrap .card,#p3FlashBody .card,#p3QuizHub .card').forEach(el=>{const h=heading(el);make(el,sections[h],h+':'+el.closest('.page')?.id);});
    document.querySelectorAll('.p3-formula-card').forEach(el=>{const h=heading(el),cat=el.querySelector('.badge')?.textContent||'this topic';make(el,['While solving an exercise in '+cat+'.','Variables, units and the worked numerical example above.','Reproduce the example; keep units consistent and check the source for assumptions.','Substitute a different input, calculate by hand and compare with the related calculator.'],'formula'+h);});
  }
  let queued=false;
  const queue=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;enhance();});};
  enhance();
  // Dynamic cards are rebuilt after a snapshot, filter, or study action.
  ['macroCards','dash','learnBody','page-mylearning','p3FlashBody','p3LabBody','p3FormBody','page-quizzes','page-calculators'].forEach(id=>{const el=document.getElementById(id);if(el)new MutationObserver(queue).observe(el,{childList:true,subtree:true});});
  document.addEventListener('DOMContentLoaded',queue,{once:true});
})();
