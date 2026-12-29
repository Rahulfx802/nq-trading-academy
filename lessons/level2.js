/* Level 2: Macroeconomics and bonds */
L('e-pce', 2, 'Intermediate', ['m14'], 'CPI vs PCE', 'CPI, Core CPI, PCE and Core PCE', {
what: 'CPI (from BLS) and the PCE price index (from BEA) both measure consumer inflation. Core versions remove food and energy. The Fed’s 2% goal is defined on headline PCE; core PCE is watched as the trend guide.',
how: ['CPI prices what urban households pay out of pocket. PCE also covers spending made on their behalf, such as employer-paid healthcare.', 'Weights differ: shelter is a much larger share of CPI than of PCE. PCE uses a chain-type index that reflects changing expenditure shares.', 'CPI is released first. PPI and import prices then let economists estimate core PCE, so the PCE release later in the month often surprises less.'],
why: 'A hot CPI can matter less if the parts that feed PCE were soft.',
math: ['m/m % = (P_t ÷ P_t−1 − 1) × 100.', '3-month annualised = ((P_t ÷ P_t−3)^4 − 1) × 100.', 'A steady 0.3% m/m is about 3.7% a year: 1.003^12 − 1.'],
eg: 'Core PCE prints of 0.2%, 0.3% and 0.4% compound to 0.90% over three months, about 3.66% annualised.',
nq: 'CPI often moves NQ because it arrives before PCE; the size of the surprise and market regime matter.',
use: 'Compare actual with forecast, then check which components drove it and what they imply for core PCE.',
myth: '“The Fed targets core CPI.” It does not.',
limits: 'PCE is revised; unadjusted CPI is generally not revised except for corrections, while seasonally adjusted CPI can be revised. Both are re-weighted over time, and seasonal adjustment adds noise.',
fails: 'A single month can be distorted by one volatile item such as airfares or insurance.',
ex: 'Index 100, then 100.9 three months later. Annualised rate?', ans: '1.009^4 − 1 ≈ 3.65%.',
quiz: [['The Fed’s 2% target uses', ['CPI', 'PCE', 'PPI'], 1, 'PCE price index.'], ['Shelter weighs more in', ['CPI', 'PCE', 'Neither'], 0, 'CPI.']],
read: ['cpi', 'pce'],
table: [['', 'CPI', 'PCE price index'], ['Publisher', 'BLS', 'BEA'], ['Coverage', 'Out-of-pocket urban spending', 'All consumer spending, incl. on their behalf'], ['Weights', 'Updated periodically', 'Updated continuously (chain)'], ['Arrives', 'Mid-month', 'Late month']] });

L('e-gdp', 2, 'Beginner', ['m1'], 'GDP & GDPNow', 'GDP and GDPNow', {
what: 'GDP is the value of final goods and services produced in a country. US real GDP is quoted as an annualised quarterly rate. GDPNow is the Atlanta Fed’s model estimate of the current quarter.',
how: ['GDP = consumption + gross private investment + government consumption and investment + exports − imports; transfers are not government purchases.', 'BEA publishes an advance estimate about a month after the quarter, then two revisions.', 'GDPNow updates as monthly data arrive. It is a model “nowcast”, not an official forecast.'],
why: 'Growth sets the direction of earnings and how much the economy can bear high rates.',
math: ['Annualised rate = (1 + quarterly growth)^4 − 1.', 'Real growth ≈ nominal growth − GDP deflator inflation.'],
eg: 'Output up 0.6% in a quarter is reported as about 2.4% annualised.',
nq: 'Because GDP is old news, the yearly revisions and GDPNow shifts usually matter less than CPI or payrolls.',
use: 'Look at final sales to private domestic buyers for underlying demand; inventories and trade swing the headline.',
myth: 'Two negative quarters is a rule of thumb, not the official US recession definition. The NBER committee decides.',
limits: 'Data are late and revised, sometimes heavily.',
fails: 'Stocks can fall on strong GDP if it implies higher rates, or rise on weak GDP if it implies cuts.',
ex: 'Quarterly growth of 1.0% annualises to?', ans: '1.01^4 − 1 ≈ 4.06%.',
quiz: [['GDPNow is', ['An official BEA figure', 'A model estimate by the Atlanta Fed', 'A market price'], 1, 'A nowcast.'], ['Imports in the GDP formula are', ['Added', 'Subtracted', 'Ignored'], 1, 'They are produced abroad.']],
read: ['gdp', 'gdpnow'] });

L('e-ism', 2, 'Intermediate', ['m1'], 'ISM PMIs', 'ISM Manufacturing and Services PMI', {
what: 'The ISM PMIs are monthly surveys of purchasing managers. A composite reading above 50 usually signals expansion in that surveyed sector; the component diffusion indexes are not measures of output growth.',
how: ['Manufacturing is released on the first business day of the month and Services around the third, at 10:00 AM ET.', 'The manufacturing headline averages new orders, production, employment, supplier deliveries and inventories. Services averages business activity, new orders, employment and supplier deliveries.', 'The separate prices-paid index is watched as an early inflation hint.'],
why: 'They are early, and services cover most of the US economy.',
math: ['Diffusion index = % reporting higher + ½ × % reporting the same.', '30% higher, 50% same, 20% lower gives 55.'],
eg: 'Services falls from 54 to 49 while prices paid rises: slower growth with sticky inflation, an awkward mix for stocks.',
nq: 'The 10:00 release lands 30 minutes after the cash open, in the middle of many trade plans.',
use: 'Read headline, new orders, employment and prices together.',
myth: '50 is not the recession line. The economy can grow with manufacturing below 50.',
limits: 'Surveys capture breadth of change, not its size.',
fails: 'Supplier delivery delays can lift the index during supply problems, which is not strength.',
ex: '40% higher, 40% same, 20% lower. Index?', ans: '40 + 20 = 60.',
quiz: [['A PMI of 47 indicates', ['Survey signals contraction', 'GDP fell 3%', 'Inflation is 47%'], 0, 'Below 50.'], ['ISM releases at', ['8:30 ET', '10:00 ET', '2:00 ET'], 1, 'Ten o’clock.']],
read: ['ism'] });

L('e-labour', 2, 'Intermediate', ['m15'], 'JOLTS & Claims', 'JOLTS and Jobless Claims', {
what: 'JOLTS reports job openings, hires, quits and layoffs. Initial claims count new filings for unemployment benefit; continuing claims count people still receiving it.',
how: ['Claims are weekly, on Thursday at 8:30 AM ET: the freshest labour data.', 'Initial claims are new benefit filings, not all layoffs. Continuing claims reflect ongoing insured unemployment, affected by hiring and eligibility.', 'JOLTS is monthly and lags more than payrolls. The quits rate shows worker confidence.'],
why: 'The Fed’s mandate includes employment, and turning points show up in claims early.',
math: ['Openings per unemployed = job openings ÷ unemployed people.', '4-week average claims = sum of last four weeks ÷ 4.'],
eg: '7.2 million openings and 6.8 million unemployed gives 1.06 openings per person.',
nq: 'A sharp claims jump can lower yields and, if small, help NQ; a large persistent rise becomes a growth scare.',
use: 'Follow the 4-week average, not one week.',
myth: 'Claims are not the unemployment count. Many unemployed people receive no benefit.',
limits: 'Holidays, weather and strikes distort weekly figures. JOLTS has a low survey response rate.',
fails: 'Hiring can freeze without layoffs, leaving claims low while the job market weakens.',
ex: 'Claims 210, 230, 220, 240 thousand. 4-week average?', ans: '225 thousand.',
quiz: [['Which is weekly?', ['JOLTS', 'Jobless claims', 'GDP'], 1, 'Every Thursday.'], ['A high quits rate suggests', ['Workers feel confident', 'Mass layoffs', 'Deflation'], 0, 'People leave when they can find work.']],
read: ['claims', 'jolts'] });

L('e-recession', 2, 'Intermediate', ['e-labour', 'm7'], 'Sahm & Recession', 'Unemployment Rate, the Sahm Rule and Recession Indicators', {
what: 'The unemployment rate is the share of the labour force without a job, available for work and actively searching, or on temporary layoff. The Sahm Rule flags a recession start when its 3-month average rises 0.50 points above the low of the previous 12 months.',
how: ['The labour force is employed plus unemployed. People who stop searching leave it, which can lower the rate for a bad reason.', 'Other warning signs include an inverted then re-steepening curve, rising claims, widening credit spreads, falling leading indicators and contracting PMIs.', 'The NBER dates US recessions, usually long after they begin.'],
why: 'Recession changes the meaning of rate cuts from support to alarm.',
math: ['u = unemployed ÷ (employed + unemployed) × 100.', 'Sahm gap = current 3-month average u − minimum 3-month average over the prior 12 months.'],
eg: 'Low 3-month average 3.7%, current 4.2%: gap 0.50, the rule triggers.',
nq: 'Earnings fears can outweigh lower yields, so “bad news is good” stops working.',
use: 'Score several indicators; act on agreement, not one signal.',
myth: 'The Sahm Rule describes the start of a recession; it is not a long-range forecast.',
limits: 'It can be triggered by growth in the labour supply rather than job losses, as was debated in 2024.',
fails: 'Curve inversion has had long and variable lags and can give false comfort or alarm.',
ex: 'Low 3.5%, current 3.8%. Triggered?', ans: 'No: the gap is 0.30.',
quiz: [['The Sahm threshold is', ['0.10', '0.50', '2.00'], 1, 'Half a point.'], ['US recessions are officially dated by', ['NBER', 'The Fed', 'BLS'], 0, 'Its committee.']],
read: ['sahm', 'jobs', 'nber'] });

L('e-fiscal', 2, 'Intermediate', ['m8'], 'Deficit & Supply', 'Fiscal Deficit, Debt Issuance and Treasury Supply and Demand', {
what: 'The deficit is government spending minus revenue in a period. It is financed by selling Treasuries, adding to the debt. Yields must be high enough for buyers to absorb that supply.',
how: ['Treasury announces coupon auction sizes at its quarterly refunding and flexes bill sizes for cash needs.', 'Buyers include foreign investors, money funds, banks, pension funds, insurers, households, hedge funds and sometimes the Fed.', 'Shifting issuance toward long bonds adds more interest-rate risk for the market to hold than the same amount in bills.'],
why: 'Heavy long-term supply with weak demand can lift yields even without any change in Fed expectations.',
math: ['Debt change ≈ deficit + other financing needs (including changes in the cash balance).', 'Debt-to-GDP = debt ÷ nominal GDP.', 'Extra annual interest = debt repriced × rate increase.'],
eg: 'Refinancing $1 trillion at 1 point higher costs $10bn more a year.',
nq: 'A refunding surprise or weak long auction can push yields up and NQ down.',
use: 'Put refunding announcement days (early February, May, August, November) on the calendar.',
myth: 'A larger deficit does not mechanically raise yields; demand and growth expectations matter too.',
limits: 'Buyer data arrive late and are partial.',
fails: 'In a panic, investors can buy Treasuries despite record supply.',
ex: 'Spending 6.9 and revenue 5.1 trillion. Deficit?', ans: '1.8 trillion.',
quiz: [['The refunding announcement concerns', ['Auction sizes', 'CPI', 'Jobs'], 0, 'Borrowing plans.'], ['More long-dated supply, same demand, tends to', ['Raise long yields', 'Lower them', 'Close markets'], 0, 'Price must fall.']],
read: ['refund', 'td'] });

L('e-term', 2, 'Advanced', ['e-fiscal', 'm7'], 'Term Premium & Basis', 'Term Premium and the Treasury Basis Trade', {
what: 'The term premium is the compensation (which can be negative) for holding a long bond instead of rolling short ones. The basis trade buys a cash Treasury and sells a related Treasury future, with delivery-option, conversion-factor and hedge-ratio effects to earn a small price gap, using heavy repo borrowing.',
how: ['A long yield can be split into the expected average short rate plus the term premium. Neither is observed; models such as Adrian-Crump-Moench or Kim-Wright estimate them.', 'Basis traders finance bonds overnight. If repo costs jump or futures margins rise they must sell bonds quickly.', 'That forced selling can push yields up sharply, as in March 2020.'],
why: 'Yields can jump for reasons unrelated to inflation or the Fed.',
math: ['10-year yield ≈ expected average short rate + term premium.', 'Return on equity ≈ (net spread) × leverage.', 'At 50× leverage a 2% adverse move on the gross position equals 100% of equity.'],
eg: 'Illustrative: yield 5.0%, expected short-rate average 4.3%, term premium 0.7%. A 0.10% net spread at 50× earns about 5% on equity.',
nq: 'A rising term premium raises discount rates on long-duration growth stocks.',
use: 'When long yields rise but 2-year yields do not, consider premium or positioning, not Fed expectations.',
myth: 'Estimates of term premium are not measurements; models disagree.',
limits: 'Basis-trade size is inferred from futures positioning and repo data, with gaps.',
fails: 'The trade looks safe until funding breaks, which is the moment it matters.',
ex: 'Yield 4.6%, expected rates 4.4%. Premium?', ans: '0.2% or 20 bp.',
quiz: [['The basis trade is long', ['Futures, short cash', 'Cash bonds, short futures', 'Stocks'], 1, 'Cash and carry.'], ['Its main risk is', ['Funding and margin stress', 'Dividends', 'Earnings'], 0, 'Leverage forced to unwind.']],
read: ['termprem', 'cot'] });

L('e-stir', 2, 'Advanced', ['m5', 'm13'], 'Rate Futures & FedWatch', 'SOFR Futures, Fed Funds Futures and CME FedWatch', {
what: 'These futures price expected short-term rates as 100 minus the rate. FedWatch converts Fed Funds futures prices into probabilities of policy moves.',
how: ['30-Day Fed Funds futures settle to the monthly average of daily EFFR; one basis point is worth $41.67.', 'Three-month SOFR futures settle to annualized daily compounded SOFR over the reference quarter; one basis point is worth $25.', 'For a month with a meeting, the monthly average mixes the rate before and after the decision, weighted by days. FedWatch assumes moves in 25 bp steps.'],
why: 'This is a useful market-implied view of what is “priced”, the yardstick for every Fed surprise.',
math: ['Implied rate = 100 − price. 95.86 implies 4.14%.', 'Two-outcome approximation (hold or +25 bp only, ignoring premia): probability of hike ≈ (rate after − rate before) ÷ 0.25.', 'Meeting month average = (days before × old + days after × new) ÷ days in month.'],
eg: 'Before 4.14%, the following no-meeting month implies 4.29%: (4.29 − 4.14) ÷ 0.25 = 60% chance of a hike.',
nq: 'What moves NQ is the change in these probabilities and the later path, not the level.',
use: 'Note the odds before a release and again five minutes after.',
myth: 'A market probability is not a forecast guaranteed to be right; it includes risk premia.',
limits: 'Month-end funding effects and multi-step outcomes complicate the simple calculation.',
fails: 'Odds can swing from near-certain to unlikely in one data release.',
ex: 'Price 95.75. Implied average rate?', ans: '4.25%.',
quiz: [['A futures price rising means implied rates', ['Rose', 'Fell', 'Are unchanged'], 1, 'Price = 100 − rate.'], ['FedWatch is built from', ['Fed Funds futures', 'Gold', 'VIX'], 0, 'ZQ contracts.']],
read: ['fedwatch', 'sofrfut'], demo: 'fedwatch' });

L('e-conditions', 2, 'Advanced', ['m11'], 'Conditions & Dollar', 'Financial Conditions and Global Dollar Liquidity', {
what: 'A financial conditions index summarises borrowing costs, spreads, asset prices and the dollar into one measure. Global dollar liquidity is how easily the world can obtain dollars.',
how: ['The Chicago Fed’s NFCI is built so that zero is the historical average; positive means tighter than average.', 'Much debt outside the US is in dollars. A rising dollar and wider funding spreads squeeze borrowers.', 'The Fed’s swap lines lend dollars to other central banks in stress.'],
why: 'Policy can tighten or loosen through markets even when the Fed does nothing.',
math: ['An index is typically a weighted average of standardised inputs: z = (x − mean) ÷ standard deviation.'],
eg: 'Yields, credit spreads and the dollar all rising together is a clear tightening; stocks rallying with lower spreads loosens conditions.',
nq: 'Easing conditions have tended to accompany risk appetite, without reliable timing.',
use: 'Check weekly as background next to credit spreads.',
myth: '“Liquidity” is not one number. Different proxies can disagree.',
limits: 'Indexes include market prices, so they partly restate what stocks already did.',
fails: 'They offer little intraday information.',
ex: 'NFCI is −0.4. Looser or tighter than average?', ans: 'Looser.',
quiz: [['A positive NFCI means', ['Tighter than average', 'Looser than average', 'Recession confirmed'], 0, 'By construction.'], ['Swap lines supply', ['Dollars to foreign central banks', 'Stocks', 'Oil'], 0, 'Stress backstop.']],
read: ['nfci', 'hy'] });

L('e-global', 2, 'Intermediate', ['m9', 'm10'], 'China Japan Europe', 'How China, Japan and Europe Affect US Equities', {
what: 'Foreign growth, policy and currencies reach US stocks through revenue, supply chains, capital flows and risk appetite.',
how: ['China: demand for chips and devices, export restrictions, PMIs, property stress and yuan moves.', 'Japan: yen and Japanese government bond yields influence carry trades and demand for foreign bonds.', 'Europe: ECB policy moves EUR/USD and the dollar index; German yields can lead global yields; large US firms earn revenue there.'],
why: 'Much of the overnight NQ move is shaped by these sessions.',
math: ['Translated revenue = foreign revenue × exchange rate. If the dollar rises 5% against the invoicing currency, unchanged foreign sales translate into about 4.76% fewer dollars (1/1.05 − 1).', 'If 50% of revenue is foreign, that is about 2.5% of total revenue before hedging.'],
eg: 'China data lands about 9–10 PM ET, Europe from about 2–5 AM ET: check the overnight range for those reactions.',
nq: 'Nasdaq-100 companies are very international, especially semiconductors and large platforms.',
use: 'Note overnight drivers before 9:30 and ask whether US traders are accepting or rejecting them.',
myth: 'A weak Asian session does not guarantee a weak US session.',
limits: 'Cause is often unclear; several stories fit the same move.',
fails: 'Domestic earnings or data can completely override foreign news.',
ex: 'Foreign share 40%, dollar up 10%, no hedging. Approximate revenue effect?', ans: 'About −4%.',
quiz: [['A stronger dollar usually', ['Lowers translated foreign revenue', 'Raises it', 'Has no effect'], 0, 'Fewer dollars per unit.'], ['The yen matters mainly through', ['Carry trades', 'Oil supply', 'CPI weights'], 0, 'Funding currency.']],
read: ['boj', 'ecb', 'pboc'] });

L('e-reaction', 2, 'Advanced', ['m16', 'e-stir'], 'Surprise Scenarios', 'Macro Surprises: Yields, Dollar, Valuation, Volatility and NQ', {
what: 'A surprise is the difference between a release and what was expected. This lesson traces it through five channels and worked scenarios.',
how: ['Yields: the 2-year reprices the Fed path; the 10-year adds growth, inflation and premium.', 'Dollar: relatively higher US rates tend to support it.', 'Valuation: a higher discount rate lowers the present value of distant earnings. Volatility: uncertainty lifts implied volatility; a resolved event often lowers it. NQ: the net of all of these plus positioning.'],
why: 'It turns a headline into a testable expectation that you can reject quickly.',
math: ['Standardised surprise = (actual − forecast) ÷ typical forecast error.', 'Simple valuation: P/E ≈ payout ÷ (r − g). With payout 1, r = 8%, g = 5%: 33.3×. With r = 8.25%: 30.8×, about 7.7% lower.'],
eg: 'Core CPI 0.4% vs 0.3% expected: 2-year up, dollar up, VXN up, NQ down is the textbook chain. If NQ recovers while yields stay high, the market is rejecting the chain.',
nq: 'Long-duration growth names make NQ more rate-sensitive than ES on many, not all, days.',
use: 'Write the scenario before the release and define what would prove it wrong.',
myth: 'Size of the first candle does not tell you the day’s direction.',
limits: 'The valuation formula is a teaching model and very sensitive to assumptions.',
fails: 'When the market is focused on growth, the signs of the reaction can flip.',
ex: 'Payrolls far below forecast during a recession scare: likely yields and NQ?', ans: 'Yields down; NQ may also fall because growth fear dominates.',
quiz: [['Surprise equals', ['Actual − forecast', 'Actual − last year', 'Forecast − previous'], 0, 'Versus expectations.'], ['Raising the discount rate in the model', ['Lowers the multiple', 'Raises it', 'No change'], 0, 'Present value falls.']],
read: ['cpi', 'fomc'], demo: 'macro',
table: [['Scenario', '2-year', 'Dollar', 'VXN', 'Typical NQ bias'], ['Hot inflation', 'Up', 'Up', 'Up', 'Down'], ['Cool inflation', 'Down', 'Down', 'Down', 'Up'], ['Strong growth, calm prices', 'Slightly up', 'Up', 'Down', 'Often up'], ['Sharp job losses', 'Down', 'Mixed', 'Up', 'Often down'], ['Hawkish Fed surprise', 'Up', 'Up', 'Up', 'Down']] });

L('e-balance', 2, 'Intermediate', ['m11'], 'Fed Balance Sheet', 'The Federal Reserve Balance Sheet', {
what: 'The balance sheet lists what the Fed owns (assets, mainly Treasuries and mortgage-backed securities) and what it owes (liabilities, mainly currency, bank reserves, the Treasury’s account and reverse repos).',
how: ['Fed purchases generally create reserves; QE refers to asset purchases aimed at easing broader financial conditions, not every reserve-management purchase.', 'When securities mature and are not replaced under QT, assets fall and liabilities adjust. The distribution across reserves, TGA and reverse repos depends on funding flows. The Fed ended its latest run-off on 1 December 2025 and has since bought bills to keep reserves ample.', 'With assets unchanged, a rise in the Treasury account or in reverse repos drains reserves. A fall adds them.', 'The H.4.1 release shows the figures every Thursday.'],
why: 'Reserves are the base of money-market liquidity. Scarcity shows up as funding stress.',
math: ['Assets = liabilities + capital.', 'Change in reserves ≈ change in assets − change in currency − change in TGA − change in reverse repos − other changes.'],
eg: 'Assets flat, TGA up $150bn after tax day, ON RRP unchanged: reserves fall by about $150bn.',
nq: 'Some traders track a “net liquidity” proxy against NQ. It is a rough background reading, not a signal.',
use: 'Check weekly and around tax dates, debt-ceiling episodes and quarter ends.',
myth: 'Buying bills to manage reserves is not the same aim as QE, which targets longer-term yields.',
limits: 'The link between reserves and stock prices is loose and unstable.',
fails: 'Stocks have risen while the balance sheet shrank.',
ex: 'Assets rise $50bn, TGA rises $80bn, all else unchanged. Reserves?', ans: 'Down $30bn.',
quiz: [['Reserves are', ['A Fed liability', 'A Fed asset', 'A stock'], 0, 'Banks’ deposits at the Fed.'], ['A rising TGA, all else equal', ['Drains reserves', 'Adds reserves', 'Does nothing'], 0, 'Cash moves to the Treasury’s account.']],
read: ['h41', 'tga', 'rrp'] });
