// Numbered course records: original chapter, source keys, textbook detail, applied reading.
(() => {
const sources = {
  "seasonal": ["BLS · CPI seasonal adjustment, factors and revisions", "https://www.bls.gov/cpi/seasonal-adjustment/"],
  "hull": [
    "Hull, Options, Futures, and Other Derivatives, 11e",
    "https://www.pearson.com/en-us/subject-catalog/p/Hull-Options-Futures-and-Other-Derivatives-RENTAL-11th-Edition/P200000005938?view=educator"
  ],
  "hrs": [
    "CME · NQ contract unit, trading hours and minimum fluctuation",
    "https://www.cmegroup.com/markets/equities/nasdaq/e-mini-nasdaq-100/specs"
  ],
  "mnq": [
    "CME · MNQ contract unit and minimum fluctuation",
    "https://www.cmegroup.com/markets/equities/nasdaq/micro-e-mini-nasdaq-100/specs"
  ],
  "marg": [
    "CME · Performance bonds, initial and maintenance margin",
    "https://www.cmegroup.com/solutions/risk-management/performance-bonds-margins.html"
  ],
  "span": [
    "CME · SPAN methodology, risk arrays and offsets",
    "https://www.cmegroup.com/solutions/risk-management/performance-bonds-margins/span-methodology-overview.html"
  ],
  "volume": [
    "CME · Equity index daily and final settlement",
    "https://www.cmegroup.com/education/courses/introduction-to-equity-index-products/understanding-equity-index-daily-and-final-settlement?hideAddThisExt=y&hideFooter=y&hideHeader=y&hideSubnav=y"
  ],
  "roll": [
    "CME · US equity index roll calendar, 2027",
    "https://www.cmegroup.com/trading/equity-index/rolldates.html"
  ],
  "cme": [
    "CME · Futures order types, protected stops and limits",
    "https://www.cmegroup.com/education/courses/futures-trading-mechanics-and-regulation/futures-order-types"
  ],
  "ord": [
    "CME · Globex Reference Guide, order qualifiers",
    "https://www.cmegroup.com/content/dam/cmegroup/globex/files/GlobexRefGd.pdf#page=14"
  ],
  "market": [
    "Harris, Trading and Exchanges · Orders and Order Properties",
    "https://academic.oup.com/book/52292"
  ],
  "ny": [
    "NYSE · Closing order types and auction process",
    "https://www.nyse.com/publicdocs/nyse/markets/nyse/NYSE_Opening_and_Closing_Auctions_Fact_Sheet.pdf#page=2"
  ],
  "nas": [
    "Nasdaq · Closing Cross FAQ, imbalance-only orders",
    "https://nasdaqtrader.com/content/ETFs/closing_cross_faqs.pdf#page=1"
  ],
  "ex": [
    "OIC · Exercising options, exercise styles",
    "https://www.optionseducation.org/optionsoverview/exercising-options"
  ],
  "flow": [
    "CME Direct · Activity ticker, aggressor classification",
    "https://www.cmegroup.com/tools-information/webhelp/cme-direct/cme-direct-trader-broker/Content/ActivityTicker.html"
  ],
  "lr": [
    "Lee & Ready (1991) · Quote and tick tests",
    "https://onlinelibrary.wiley.com/doi/full/10.1111/j.1540-6261.1991.tb02683.x"
  ],
  "fab": [
    "Bond Markets · Ch. 4, bond price volatility and convexity",
    "https://finance.lab.nycu.edu.tw/course/bondMarket/Ch4.pdf#page=1"
  ],
  "tips": [
    "FRED · T10YIE series notes",
    "https://fred.stlouisfed.org/series/t10yie"
  ],
  "macro": [
    "Mankiw, Macroeconomics, 11e",
    "https://www.macmillanlearning.com/college/us/product/Macroeconomics/p/1319387993"
  ],
  "repo2": [
    "NY Fed · Reference rates, SOFR inputs and exclusions",
    "https://www.newyorkfed.org/markets/reference-rates/additional-information-about-reference-rates"
  ],
  "tz": [
    "Fed · Policy Rules and How Policymakers Use Them, Taylor rule",
    "https://www.federalreserve.gov/monetarypolicy/policy-rules-and-how-policymakers-use-them.htm"
  ],
  "bop": [
    "IMF BPM6 · Ch. 8, 10–13 and 14, external accounts",
    "https://data.imf.org/-/media/iData/External-Storage/Documents/73FBCD5B6CDE4D289C60B9B0CAA40622/en/2-bpm6.pdf"
  ],
  "par": [
    "BIS · Covered interest parity and cross-currency basis",
    "https://www.bis.org/publications/qr-201609/covered-interest-parity-lost-understanding-cross-currency-basis"
  ],
  "fx": [
    "ICE · Currency indices, USDX composition",
    "https://developer.ice.com/fixed-income-data-services/catalog/ice-data-indices-currency-indices"
  ],
  "qe": [
    "Federal Reserve · Large-scale purchases, portfolio balance",
    "https://www.federalreserve.gov/monetarypolicy/files/FOMC20100301memo01.pdf#page=5"
  ],
  "fed": [
    "Fed · Summary of Economic Projections, Figure 2",
    "https://www.federalreserve.gov/monetarypolicy/files/fomcprojtabl20261209.pdf#page=4"
  ],
  "cpi": [
    "BLS · CPI relative importance and expenditure weights",
    "https://www.bls.gov/cpi/tables/relative-importance/"
  ],
  "oer": [
    "BLS · Rent and rental equivalence, sampling and estimation",
    "https://www.bls.gov/cpi/factsheets/owners-equivalent-rent-and-rent.htm?trk=article-ssr-frontend-pulse_little-text-block"
  ],
  "pce": [
    "BEA · FAQ 555, formula, weight and scope effects",
    "https://www.bea.gov/help/faq/555"
  ],
  "gdp": [
    "BEA · GDP implicit price deflator",
    "https://www.bea.gov/data/prices-inflation/gdp-price-deflator"
  ],
  "ismp": [
    "ISM · About This Report, diffusion indexes and composites",
    "https://www.ismworld.org/globalassets/pub/research-and-surveys/rob/pmi/r4in202610pmi.pdf#page=4"
  ],
  "adp": [
    "ADP · National Employment Report methodology",
    "https://adpemploymentreport.com/about"
  ],
  "nfp": [
    "BLS · CES national benchmark, annual revision process",
    "https://www.bls.gov/web/empsit/cesbmart.htm"
  ],
  "jobs": [
    "BLS · Household survey, Table A-15 and definitions",
    "https://www.bls.gov/news.release/empsit.t15.htm"
  ],
  "sahm": [
    "FRED · SAHMREALTIME series notes",
    "https://fred.stlouisfed.org/series/SAHMREALTIME"
  ],
  "event": [
    "Andersen et al. · Micro Effects of Macro Announcements, announcement surprises",
    "https://www.nber.org/papers/w8959"
  ],
  "repo3": [
    "NY Fed · Tri-party general collateral rate methodology",
    "https://www.newyorkfed.org/markets/reference-rates/tgcr"
  ],
  "auction": [
    "TreasuryDirect · How Auctions Work, competitive bids",
    "https://treasurydirect.gov/auctions/how-auctions-work/"
  ],
  "auction2": [
    "US Treasury · Auction results, bid-to-cover calculation",
    "https://treasurydirect.gov/files/laws-and-regulations/11-12-2002-final-rule.pdf#page=4"
  ],
  "dealer": [
    "NY Fed · Counterparty policy, primary dealer expectations",
    "https://www.newyorkfed.org/markets/primarydealers"
  ],
  "basis": [
    "Federal Reserve · Quantifying Treasury Cash-Futures Basis Trades",
    "https://www.federalreserve.gov/econres/notes/feds-notes/quantifying-treasury-cash-futures-basis-trades-20240308.html"
  ],
  "stir": [
    "CME · FedWatch Tool, implied probabilities",
    "https://www.cmegroup.com/tools-information/quikstrike/cme-fedwatch-tool-user-guide.html"
  ],
  "iv": [
    "TTR · Volatility, close, Parkinson and Garman–Klass estimators",
    "https://cran.r-project.org/web/packages/TTR/TTR.pdf"
  ],
  "greeks": [
    "OIC · Understanding Options Greeks, individual sensitivities",
    "https://www.optionseducation.org/advancedconcepts/understanding-options-greeks"
  ],
  "oi": [
    "OIC · Open Interest, opening and closing transactions",
    "https://www.optionseducation.org/news/open-interest-why-it-matters"
  ],
  "rr": [
    "IIM Calcutta · WP 777, risk reversal and butterfly definitions",
    "https://application.iimcal.ac.in/sites/all/files/pdfs/wps_777.pdf#page=4"
  ],
  "vix": [
    "Cboe · VIX methodology, strike selection and variance calculation",
    "https://cdn.cboe.com/resources/indices/governance/Volatility_Index_Methodology_Cboe_Volatility_Index.pdf#page=5"
  ],
  "etp": [
    "FINRA · Notice 17-32, volatility product risks",
    "https://www.finra.org/sites/default/files/notice_doc_file_ref/Regulatory-Notice-17-32.pdf#page=1"
  ],
  "nyse": [
    "NYSE · Market-Wide Circuit Breakers FAQ, levels and timing",
    "https://www.nyse.com/publicdocs/nyse/NYSE_MWCB_FAQ.pdf"
  ],
  "luld2": [
    "LULD Plan · Price bands, limit state and trading pause",
    "https://www.luldplan.com/"
  ],
  "delta": [
    "CME · US equity index futures price limits",
    "https://www.cmegroup.com/trading/price-limits.html"
  ],
  "breadth": [
    "StockCharts · Arms Index, calculation",
    "https://chartschool.stockcharts.com/table-of-contents/market-indicators/arms-index-trin"
  ],
  "open": [
    "Nasdaq · NDX methodology, weighting",
    "https://indexes.nasdaq.com/docs/Methodology_NDX.pdf#page=1"
  ],
  "tick": [
    "Schwab · StreetSmart Edge manual, market indicators",
    "https://help.streetsmart.schwab.com/edge/printablemanuals/EdgeManual.pdf#page=126"
  ],
  "port": [
    "OpenStax · Principles of Finance, Ch. 15",
    "https://openstax.org/books/principles-finance/pages/15-summary"
  ],
  "vwap": [
    "IBKR · VWAP definition",
    "https://www.interactivebrokers.com/campus/glossary-terms/volume-weighted-average-price-vwap/"
  ],
  "micro": [
    "CME · FIFO example from agricultural markets, not NQ product rules",
    "https://www.cmegroup.com/content/dam/cmegroup/education/files/how-cme-group-agricultural-markets-operate.pdf#page=6"
  ],
  "adv": [
    "Harris · Trading and Exchanges, Bid/Ask Spreads",
    "https://academic.oup.com/book/52292"
  ],
  "spoof": [
    "CME · Rule 575, disruptive practices",
    "https://www.cmegroup.com/rulebook/files/cme-group-Rule-575.pdf#page=1"
  ],
  "profile2": [
    "Sierra Chart · TPO charts, point of control and value area",
    "https://www.sierrachart.com/index.php?l=doc%2FStudiesReference%2FTimePriceOpportunityCharts.html"
  ],
  "dal": [
    "Dalton et al. · Mind Over Markets, Ch. 2, Novice",
    "https://onlinelibrary.wiley.com/doi/10.1002/9781118659724.ch2"
  ],
  "gex": [
    "Cboe · SPX 0DTE impact study, market-maker net exposures",
    "https://www.cboe.com/insights/posts/volatility-insights-evaluating-the-market-impact-of-spx-0-dte-options/"
  ],
  "stat": [
    "OpenStax · Statistics, Ch. 9, hypothesis testing",
    "https://openstax.org/books/statistics/pages/9-introduction"
  ],
  "kel2": [
    "Stanford · Robust Kelly Gambling, growth maximization",
    "https://web.stanford.edu/~boyd/papers/pdf/robust_kelly.pdf#page=2"
  ],
  "vince": [
    "Vince · Mathematics of Money Management, optimal f",
    "https://www.wiley.com/en-us/The%2BMathematics%2Bof%2BMoney%2BManagement-p-9780471547389"
  ],
  "sharpe": [
    "Sharpe · The Sharpe Ratio, differential returns",
    "https://web.stanford.edu/~wfsharpe/art/sr/SR.htm"
  ],
  "sort": [
    "CFA Institute · The Sortino Ratio, downside deviation",
    "https://rpc.cfainstitute.org/-/media/documents/code/gips/the-sortino-ratio.pdf#page=1"
  ],
  "dsr": [
    "Bailey & López de Prado · Deflated Sharpe Ratio, benchmark and PSR",
    "https://www.davidhbailey.com/dhbpapers/deflated-sharpe.pdf#page=8"
  ],
  "pbo": [
    "Bailey et al. · Probability of Backtest Overfitting, CSCV",
    "https://www.davidhbailey.com/dhbpapers/backtest-prob.pdf#page=2"
  ],
  "bon": [
    "NIST · Bonferroni multiple comparisons",
    "https://www.itl.nist.gov/div898/handbook/prc/section4/prc463.htm"
  ],
  "impact": [
    "Almgren & Chriss · Optimal Execution, impact and trading trajectory",
    "https://static1.squarespace.com/static/5df018ec4c9d61288094246c/t/5e39db229a16b072d97fce9b/1580849954431/Optimal%2BExecution%2Bof%2BPortfolio%2BTransaction%2B_%2BAlmgren%26Chriss%2B1999.pdf#page=1"
  ],
  "bias": [
    "CFA Institute · Behavioral biases, Ch. 2",
    "https://rpc.cfainstitute.org/sites/default/files/-/media/documents/book/rf-publication/2021/rf-bailey-defined-contribution.pdf#page=49"
  ]
};
const lessons = [
  [
    ["1", "hull@1–2", "A share is an ownership claim. An index is a rule for combining prices. A cash-settled future is a clearing obligation. For signed quantity Q and multiplier M, gross dollars = Q M (exit − entry). Long Q is positive. All prices must refer to the same contract.", "On a quiet day, explain why an NQ long benefits from a rising quote without receiving dividends. Before CPI, write the contract month and multiplier beside your chart so a jump in a different instrument cannot enter your calculation."],
    ["2", "hull@4", "For dated cash flows Cₜ discounted at a matching effective annual required return k, PV = Σ Cₜ/(1+k)ᵗ. Constant k assumes a flat discount curve at that risk. Equities also have uncertain cash flows and risk premia. A Treasury yield alone cannot determine their value.", "A $121 payment two years away is worth $100 at 10%. In a quiet session compare earnings news with the two-year yield. After a payroll shock ask whether higher expected sales could offset the higher discount rate."],
    ["3", "hull@2–3", "An ETF share is a fund claim. Its per-share net asset value equals (assets − liabilities)/shares outstanding. Premium = trading price/NAV − 1 using synchronized data. For an approximate index hedge use contracts ≈ portfolio beta × portfolio value/(future × multiplier), with opposite exposure. Beta can drift.", "A $40,000 beta-one basket roughly matches one MNQ at 20,000. Compare tracking in ordinary hours. At a release, a stale ETF quote can look like an opportunity when only one market is updating."],
    ["4", "hrs mnq", "CME outright NQ is $20 per Nasdaq-100 point. MNQ is $2. Minimum outright price increment is 0.25 point for both. Tick dollars = increment × multiplier, hence $5 and $0.50 respectively. Notional = index futures quote × multiplier. A spread instrument may use a different increment.", "At 20,000 one NQ represents $400,000. Ten MNQ give the same point exposure before costs. A two-tick move is $10 on one NQ. A 25-point news jump is $500. Compare both with account equity before opening the simulator."],
    ["5", "marg span volume", "Initial margin opens a position. Maintenance is the ongoing minimum under the applicable schedule. Intraday concessions are broker rules that may end before the session close. Variation margin transfers gains or losses. For a carried position VMₜ = QM(settleₜ − settleₜ₋₁), using entry for a new trade. Daily settlement is an exchange reference, distinct from final cash settlement. CME SPAN is a portfolio margin system. It examines scenario losses, spreads and offsets with additional charges. An offset can shrink when correlations change. Portfolio scenario loss is the negative sum of position value changes in the same stress scenario. A risk array and applicable offsets feed the exchange calculation. Brokers may require more.", "Long MNQ settles from 20,000 to 19,975. Cash falls $50. Raising collateral tomorrow does not undo that debit. Compare current broker and exchange requirements on ordinary days. Before FOMC or overnight, recheck cutoff times and stress a gap with no offset credit. If one simulated position loses $500 and a hedge gains $200, this scenario loses $300. The actual margin requirement can be higher. Check the full schedule before assuming a second contract reduces collateral."],
    ["6", "hull@5 hrs", "Define observed NQ basis B = futures − NDX cash. Under continuous financing r, continuous dividend yield q, time T in years and frictionless replication, theoretical F = S exp[(r−q)T]. For discrete known dividends subtract their present value from S before financing. A stale spot quote, funding constraints and uncertain dividends create residuals.", "At 20,000, 5% funding, 1% dividends and 90/365 years, theoretical basis is about 198.24 points. Compare actual and theoretical after the cash open. At 08:30 ET cash can be stale, so a futures jump alone cannot measure a mispricing."],
    ["7", "hrs mnq", "Regular Globex hours in New York run Sunday 18:00 to Friday 17:00 with daily maintenance 17:00–18:00 ET. Holiday schedules override these hours. A session can start on the prior calendar day. The core stock session normally runs 09:30–16:00 ET. Timestamp convention matters for a candle ending at 09:30.", "Mark 18:00 and 09:30 ET on the same NQ chart. Keep one overnight profile and one cash-session profile. A release at 08:30 belongs to the former. Resetting CVD at 09:30 deliberately omits that first reaction."],
    ["8", "roll volume", "Quarter codes H, M, U and Z mean March, June, September and December. CME’s customary US equity index roll dates for 2027 are March 15, June 14, September 13 and December 13. Roll is voluntary. Verify actual termination and holiday adjustments separately. Final cash settlement uses the special opening quotation, built from component opening prices, which can arrive at different times.", "A March long rolls by selling March and buying June. Record the spread before moving profile levels. Compare volume in both contracts on normal mornings. On release days freeze the symbol before the event, so an automatic chart switch cannot create a false breakout."],
    ["10", "cme ord market", "A market order seeks execution subject to venue protections. A limit caps buy price or floors sell price. A stop triggers a market-style or protected order at a specified condition. A stop-limit triggers a limit. IOC cancels any immediately unfilled balance, FOK requires immediate complete execution. A post-only instruction avoids taking liquidity by cancellation or repricing. A pegged order follows a reference quote. A midpoint peg targets (bid + ask)/2. An iceberg displays a fraction and replenishes from reserve. Refresh priority varies. These are cross-venue concepts, not a list of native NQ functions. Displayed reserve size can refresh under venue-specific priority. A broker may emulate a peg or reject an unsupported instruction. A sell stop-limit can trigger yet fail to trade below its limit.", "At 100 bid and 100.25 ask the midpoint is 100.125, between legal NQ outright ticks. Do not assume a midpoint fill. With two offered, an IOC buy for five limited to 100.25 may fill two while FOK fills none. A stop-limit can miss a CPI gap. Check whether each trigger lives on the exchange or at the broker. Post-only is intended to rest in the book. A peg follows a reference instead of keeping one price. An iceberg displays a small slice of a larger order. In NQ replay, distinguish a refreshed offer from a fresh buyer by checking the executions."],
    ["43", "ny nas", "The NYSE closing auction uses a designated market maker and exchange rules. Nasdaq’s Closing Cross uses eligible interest and a price-selection algorithm. Market-on-close (MOC) seeks the auction price. Limit-on-close (LOC) accepts it only within a price limit. Nasdaq imbalance-only and NYSE closing offset interest can supply eligible opposite volume under different rules. An indicative imbalance is residual buy minus sell quantity at a stated reference price, not guaranteed executions.", "A market-on-close order accepts the clearing price. A sell limit-on-close at 100 cannot sell at a 99 auction. A 50,000-share buy imbalance can shrink to 10,000 after 40,000 offsetting shares arrive at the same reference. Track updates for large Nasdaq names near the close. On rebalance or Fed days distinguish auction prints in shares from trades in continuous NQ. Check current venue cutoffs."]
  ],
  [
    ["11", "hull@4 fab", "Prerequisite for Chapter 12. For face F, annual coupon rate c, m payments per year, yield y nominal annual compounded m times and N remaining payments, dirty price P = Σⱼ CFⱼ/(1+y/m)^(j−a). j runs 1 to N, a is the elapsed fraction of a regular coupon period, CF = Fc/m plus F at maturity. Solve for YTM y numerically. Accrued = (Fc/m)a using the applicable day count. Clean = dirty − accrued. Irregular and ex-coupon periods need the security’s rules. YTM assumes promised payments. Realizing it as compound return also requires reinvestment at that rate.", "Clean is the quote. Dirty is the cash price including interest earned since the last coupon. A $1,000 Treasury at 4% pays $20 each half-year. Halfway through a regular period, accrued is $10. A clean quote of 99 per $100 face means $990 clean and $1,000 due. Track comparable yields on ordinary days. At CPI, avoid interpreting accrued interest as an intraday price shock."],
    ["12", "fab hull@4", "Before the price chart, weight each fixed payment by PV(CF)/dirty price. Macaulay duration = Σ tⱼ PV(CFⱼ)/P with t in years. Modified duration D = Macaulay/(1+y/m) = −P′/P. Convexity C = P″/P in years². For a small parallel decimal yield shock h, ΔP/P ≈ −Dh + ½Ch². Embedded options can change the cash flows. Use effective duration from repricing then.", "For D = 8, C = 80 and a 25 bp hike in yield, −8×0.0025 + 40×0.0025² = −1.975%. Check sign and decimal units before analyzing a quiet bond move. At FOMC compare both tenors because the curve rarely shifts in parallel."],
    ["13", "tips macro@5", "For matched horizons, exact ex post real return = (1+nominal)/(1+inflation) − 1. The quoted breakeven spread approximates expected inflation plus inflation risk compensation and relative liquidity effects. TIPS adjust principal for reference CPI with a lag. Constant maturity series need matched dates.", "A nominal ten-year rising 10 bp while real rises 12 bp implies breakeven down 2 bp. On a normal day check dates. After CPI look for real-rate pressure on NQ even if the implied inflation component barely moved."],
    ["14", "repo2 tz", "The fed funds market is unsecured. Repo exchanges cash for securities with agreed repurchase. Overnight interest ≈ cash × annual rate × calendar days/360 under ACT/360. Policy implementation in an ample-reserves framework uses administered rates, including interest on reserve balances. The target range is not a guaranteed private borrowing rate.", "$100,000 at 5% over three calendar days costs $41.67. Compare routine overnight readings with month-end patterns. After the Fed decision, check the implementation note and effective date before comparing yesterday’s SOFR with tomorrow’s target."],
    ["20", "macro@14 tz", "A central bank sets instruments under a mandate. The neutral real short rate r* is unobserved and time varying. An approximate stance gap is nominal short rate − expected inflation over a comparable horizon − r*. ZIRP places nominal policy near zero. NIRP uses negative administered rates, sometimes only on portions of reserves. Bank profitability, deposit floors and cash substitution limit pass-through.", "At zero, cheaper money can still come through bond purchases. Negative rates can make some central bank balances costly to hold. A 2% policy rate with 3% expected inflation gives about −1% real. Compare that with estimated neutral, not a foreign nominal rate. Before central bank news note what is priced. Afterward compare local short yields, FX and US yields before interpreting NQ."],
    ["22", "bop par macro@6,14", "The current account records trade and income. Capital transfers differ from buying ordinary securities. FX reserves are external assets available to monetary authorities for intervention or funding. BoP means balance of payments. Under IMF BPM6, current account CA = goods and services balance + net primary income + net secondary income. Capital account KA includes capital transfers and nonproduced nonfinancial assets. Financial account FA = net acquisition of financial assets − net incurrence of liabilities, including official reserve transactions. CA + KA + net errors and omissions = FA. Reserve stock changes also reflect valuations. With spot S in home currency per foreign unit, absolute purchasing power parity (PPP) gives S = Pₕ/P𝒻 for comparable baskets. Relative PPP implies ΔS/S ≈ πₕ−π𝒻. Covered interest rate parity (IRP) for simple rates over T years gives F/S = (1+iₕT)/(1+i𝒻T) at simple rates. Uncovered parity substitutes expected future spot under a zero currency premium assumption. Funding frictions can break covered parity. In the short-run Mundell–Fleming model, sticky prices, a small economy and perfect capital mobility imply strong monetary effects under floating rates and strong fiscal effects under a credible peg. Defending a peg constrains independent monetary policy. Official reserve asset purchases increase net acquisition of assets. If a central bank sells $4bn of reserves to support its currency, that transaction contributes −$4bn to net acquisition, holding other flows fixed.", "Think of the current account as income and purchases across borders. The financial account shows how the difference is funded. A central bank can sell foreign reserves to support its currency. PPP asks what an identical basket buys. Interest parity asks what two hedged deposits earn. Under a hard peg, defending the exchange rate limits rate freedom. A current deficit of 30 with no capital transfers or errors gives FA = −30, meaning net borrowing. Borrowing abroad increases liabilities. With $1.10 per euro, 5% dollar and 3% euro rates, a one-year forward is about $1.1214. That is a hedged price, not a forecast. On ordinary days compare dollar funding with foreign revenue exposure. After foreign rate news check the local FX regime and US yields before assigning a cause to NQ. Under a floating rate, easier policy can weaken the currency and support net exports in the textbook model. A credible peg may require reserve sales that undo the easing. For NQ compare the FX translation of overseas sales and US yields separately."],
    ["25", "fx par", "DXY is a fixed-weight geometric currency index. For small changes, Δln DXY = ΣwᵢΔln Sᵢ with signed exponents determined by quote direction. EUR/USD has a negative exponent of about −0.576. USD/JPY has a positive one. The basket is not a broad trade-weighted dollar index. Credit spreads and equity volatility are separate financial conditions channels.", "A 1% drop in EUR/USD alone lifts DXY roughly 0.58%. Check whether USD/JPY confirms broad strength. On US release days compare short yields first. On ECB days euro weakness alone can raise DXY without a Fed repricing."],
    ["26", "tz qe", "Taylor’s illustrative rule in annual percentage units is i = r* + π + 0.5(π−π*) + 0.5g. g = 100(Y−Y*)/Y* is the real output gap. The original calibration used 2 for r* and π*. Interest-rate transmission changes discounting. Credit transmission changes loan supply and terms. Asset prices affect collateral and wealth. Exchange rates affect trade and import costs. QE removes duration from private portfolios, potentially lowering term premia through rebalancing. QT can reverse that effect, with timing and supply offsets. The expected real policy rate minus r* measures estimated restrictiveness. ZIRP and NIRP describe near-zero and negative nominal policy rates, respectively.", "At 3% inflation and a −1% gap the example gives 2+3+0.5−0.5 = 5%. On a quiet morning vary the uncertain gap. After FOMC compare the stated stance, real yields and credit response. Never enter a trade just because the rule differs from policy. Think of r* as the uncertain real rate consistent with stable inflation and sustainable output. Changing your estimate by one percentage point moves this rule by one point. A difference between the rule and the Fed does not forecast NQ by itself."],
    ["27", "fed tz", "Distinguish the target decision, statement text and vote, implementation note, projections when scheduled and chair’s press conference. Dots are individual participants’ conditional appropriate year-end rates. A median path need not belong to one voter. Compare the same projection horizon, inflation measure and meeting vintage.", "The statement explains the decision. Dots show separate judgments about future rates and the implementation note describes how to put the decision to work. A 25 bp cut can disappoint a market pricing 40 bp of easing. Save the old statement and mark wording changes on jobs and inflation. Capture NQ, DXY and the two-year at statement, then separately at questions. Between meetings compare the implied path with the last dots."],
    ["29", "cpi oer seasonal", "CPI-U uses expenditure weights across categories and areas. Most elementary indexes use geometric means of price relatives. Higher aggregation uses a modified Laspeyres approach. A first-order contribution in percentage points is prior relative importance as a fraction × component percent change. Owners’ equivalent rent estimates the rental service of an owned home from rental observations, excluding asset-price appreciation. Housing panels generally reprice units six months apart, with rotating samples and lease turnover smoothing changes. There is no fixed six-month forecast lag. For a multiplicative seasonal adjustment, adjusted index = raw index / seasonal factor. One-month inflation is 100 × (adjusted index now / adjusted index last month − 1). BLS can revise seasonal factors. OER measures the rental service, excluding mortgage payments.", "A shelter weight of 35% and a 0.4% increase contribute about 0.14 percentage point, using illustrative weights. On routine days refresh weights and compare monthly seasonally adjusted readings. At release separate headline, core and shelter, then check the two-year yield before judging the NQ move. If a raw index moves from 100 to 101 because a normal seasonal factor rises from 1 to 1.01, adjusted inflation can be zero. An unexpected rent rise can persist in measured shelter after new leases cool. Before comparing NQ reactions, confirm the forecast and release use the same adjustment."],
    ["30", "pce cpi", "PCE includes spending on households’ behalf and applies chain-type Fisher aggregation. A two-period Fisher price relative is √(Laspeyres × Paasche), combining base and current quantity weights. CPI-U and PCE differ through scope, formula, weights and other source adjustments. Core versions exclude food and energy. The longer-run Fed target uses overall PCE inflation.", "A Laspeyres comparison prices the old basket both times. Paasche uses the current basket both times. Chain weighting links successive comparisons as households substitute products. If base-weight and current-weight price relatives are 1.04 and 1.02, Fisher is about 1.030. Compare health and shelter weights between releases. At PCE look for a surprise versus the updated forecast after CPI and PPI, not just versus last month."],
    ["31", "gdp macro@2", "GDP = household consumption C + gross private domestic investment I + government consumption and gross investment G + exports X − imports M. Inventory change enters I. Transfers are excluded from G. Nominal GDP uses current prices. Real GDP removes price changes using chain indexes, whose detailed dollar components need not add. Implicit deflator = 100 nominal GDP/real GDP on the same basis. Quarterly annualized growth = 100[(Yₜ/Yₜ₋₁)⁴−1].", "C=70, I=15, G=20, X=10 and M=15 give GDP of 100. If real output is 95 the deflator is 105.26. During the quarter track estimate revisions. At release separate final demand from inventories and compare yields before concluding growth helps tech."],
    ["32", "ismp macro@2", "A typical diffusion component equals percent improving + ½ percent unchanged. Manufacturing PMI equally weights new orders, production, employment, supplier deliveries and inventories. Services uses business activity, new orders, employment and supplier deliveries. Slower deliveries raise that component. Prices paid is separately reported. Above 50 signals expansion breadth under the survey convention.", "If a component rises 10 points and others stay flat, the manufacturing composite gains 2 points. At ISM check orders versus prices and delays. Between releases compare a three-month average. A blocked shipping lane can raise delivery readings while output suffers."],
    ["33", "adp nfp jobs", "PPI tracks selling prices received by domestic producers. Its final-demand mix differs from consumer spending. ADP measures private employment using payroll records and weighting. Nonfarm payrolls come from the BLS establishment sample including government and count jobs in the pay period containing the 12th. Later responses revise recent estimates. The annual benchmark aligns March levels primarily to unemployment-insurance records. ADP is independent and cannot substitute for the official count. Revision = updated estimate − first estimate for the same period and series. ADP incorporates late client records in the following report. Initial BLS payroll estimates normally undergo two subsequent monthly revisions before later annual benchmarking. The series have different coverage. Never add an ADP revision to NFP.", "A +200k payroll print against +160k consensus beats by 40k. Prior revisions of −60k change the level comparison to −20k. Log earnings, hours and revisions separately. Between releases compare ADP with private payrolls. After PPI check categories relevant to PCE and confirm actual yield repricing. If ADP revises 110k to 95k, write −15k on the ADP row. If NFP comes in at 180k versus 160k, that separate surprise is +20k. Save both original forecasts, then compare the NQ and two-year yield reaction at each timestamp."],
    ["34", "jobs nfp", "Let E be employed people, U unemployed people, L = E+U, P civilian noninstitutional population age 16+, A marginally attached and H part-time for economic reasons. Participation = 100L/P. U-3 = 100U/L. U-6 = 100(U+A+H)/(L+A). H is already employed. JOLTS openings are a stock at month end. Hires and separations are flows. Claims measure insured applications or continuing beneficiaries. U-3 counts active unemployment. U-6 adds marginally attached people and people working part-time for economic reasons. Marginally attached people enter the broader denominator too.", "E=94, U=6, A=4, H=3, P=160 give 62.5% participation, 6% U-3 and 12.5% U-6. Review four-week initial claims between payrolls. At release check whether falling unemployment reflects exits, then compare two-year yields and NQ. If U-3 falls while U-6 rises, investigate involuntary part-time work before interpreting NQ strength as confidence in household demand."],
    ["35", "sahm jobs", "For seasonally adjusted monthly U-3 in percent, mₜ = (uₜ+uₜ₋₁+uₜ₋₂)/3. Gap = mₜ − min(mₜ₋₁, …, mₜ₋₁₂). A gap ≥0.50 percentage point triggers the Sahm rule. For real-time tests use the published SAHMREALTIME vintage and avoid premature rounding. A falling new minimum can give a zero or negative reading depending on window convention. Use the unrounded three-month averages from a consistent data vintage to calculate the gap in percentage points.", "A 4.23 average versus a 3.75 low gives 0.48, below threshold. Do not round both to one decimal before testing. Update monthly with payrolls. Compare income and spending between releases because an unemployment signal alone does not date recessions. The threshold is a labor-market warning. If the gap crosses 0.50 while US yields fall, compare NQ with broad participation and credit spreads before attributing the move to growth or policy."],
    ["36", "event hull@4", "For a synchronized release, surprise s = actual − last pre-release consensus in identical units. Standardized surprise here z = (s − mean of past surprises)/sample SD of past surprises. Some studies use s/SD without demeaning. Do not mix them. Use only earlier first prints, a fixed lookback, and no z when observations <2 or dispersion is zero. For n earlier surprises, sample SD = √[Σ(sᵢ−mean)²/(n−1)]. For percentages use percentage-point differences, for payrolls use job counts in thousands.", "A CPI reading of 0.4% against 0.2% gives +0.2 percentage point. With prior mean +0.02 and SD 0.09 the centered z is +2. On quiet days update history. At release record two-year changes in bp and NQ returns in percent. A positive claims surprise can indicate economic weakness. After the NQ reaction, repeat the same calculation using the original data vintage. A revised number was unavailable when traders reacted."],
    ["37", "event macro@14", "Event study. Freeze forecast vintage and timestamp t₀. Compute 100 ln(Pₜ₊ₕ/Pₜ₋₁ₘ) at 5 and 15 minutes using positive synchronized prices. Match a normal-session baseline at the same clock time. Abnormal return equals event return minus baseline. Stratify by release and regime. Flag overlaps, revisions, daylight time and missing quotes. Use independent event dates or clustered inference rather than counting every tick.", "NQ drops 0.6% against a normal-window average of −0.1%, giving about −0.5 percentage point abnormal performance. If two-year yields and DXY reverse by minute 15 while NQ reclaims the prior range, record a failed first reaction. Keep conflicting observations in the sample."]
  ],
  [
    ["15", "repo2 repo3 tz", "General collateral (GC) borrowing accepts a basket of eligible securities. A special requires a specific scarce issue and can trade below GC because cash lenders value obtaining that security. In tri-party repo an agent handles collateral and settlement. SOFR is a volume-weighted median of eligible overnight Treasury repo across tri-party, general collateral finance (GCF) and cleared bilateral delivery-versus-payment (DVP) segments. The New York Fed filters the lowest-rate 20% of DVP volume to reduce specials and applies other eligibility screens. It is not a simple average.", "A special is like borrowing a particular book rather than any acceptable book. A tri-party agent organizes the exchange. SOFR is the rate where eligible dollar volume reaches the middle when sorted by rate. At GC 5% and a specific note at 4.25%, specialness is 75 bp. Compare SOFR with recent month ends. After a rate change distinguish transaction date from publication date. A low special rate alone says little about broad NQ funding."],
    ["16", "tips fab hull@4", "Use matched dates and subtract shorter yield from longer. 2s10s = 100(y₁₀ − y₂) bp and 3m10y = 100(y₁₀ − y₃ₘ) bp when quotes are percent. Negative is inverted. Ten-year breakeven ≈ nominal 10Y − TIPS real 10Y. With annual effective rates the exact Fisher equivalent is (1+n)/(1+r) − 1, under matched compounding. Duration translates a yield move into a price move, not vice versa without a sensitivity. For the common quoted spread, 10Y TIPS breakeven in basis points = 100 × (10Y nominal % − 10Y real %). TIPS are Treasury Inflation-Protected Securities.", "With 3M at 5%, 2Y at 4.2% and 10Y at 4.4%, 2s10s is +20 bp while 3m10y is −60 bp. The same curve can look inverted or upward sloping depending on which pair you choose. At 4.4% nominal and 2.0% real the difference is 240 bp. For an NQ move after CPI, identify whether the real yield or inflation component moved more."],
    ["17", "auction auction2 dealer", "Primary dealers participate in Treasury auctions and are New York Fed counterparties. They are expected to bid for their pro rata share at competitive prices. For notes and bonds, tail in bp = 100(high accepted yield % − when-issued yield % immediately before cutoff). Negative means stop-through. Bid-to-cover (coverage) = reported tenders/accepted amount on the same basis. Bills use different quotation conventions. Classifications of indirect bidders do not identify all foreign buyers. At the cutoff, compare the high yield with the same security in the when-issued market. Use the published coverage convention, excluding unmatched categories.", "$90bn tendered for $40bn accepted gives a bid-to-cover ratio of 2.25×. A 4.325% result against 4.310% is a +1.5 bp tail. Compare the same maturity on ordinary auction days. At a crowded release time check post-auction yields and NQ depth before attributing a reversal. If a positive tail coincides with higher ten-year yields but NQ holds above its pre-auction range, record that conflict rather than assuming a reversal."],
    ["18", "auction qe", "Gross financing ≈ deficit + principal due + desired cash increase, adjusted for other financing sources. Private absorption depends on issuance by tenor and official reinvestment. QE can remove longer-duration securities from private portfolios. QT runoff increases the amount others must absorb relative to full reinvestment, all else equal. Runoff and outright sales differ.", "If $30bn matures at the Fed and $20bn is reinvested, $10bn more must be financed elsewhere than with full reinvestment, assuming unchanged needs. Track the refunding mix weekly. After a surprise in long issuance, compare long and short yields before interpreting NQ."],
    ["19", "basis hull@6", "An approximate long yield equals expected average short rates plus a model-dependent term premium. For a selected Treasury deliverable, gross basis in price units = clean cash price − futures quote × conversion factor, using the same dollars per $100. Delivery invoice adds accrued interest. Net basis adjusts for carry. A typical convergence position finances cash collateral in repo and sells futures. Delivery options, cheapest-to-deliver switches, haircuts and margin calls matter.", "Cash 101 and a 112 future with factor 0.90 imply gross basis 0.20. Track repo and margin on ordinary days. At a Treasury shock a leveraged unwind can move yields despite stable Fed expectations. Do not apply the NQ futures-minus-spot sign convention here."],
    ["21", "par macro@6", "Let S be yen per dollar. Borrow yen, exchange to dollars, invest and convert back. Unhedged net gain divided by yen borrowed = (1+iUSD T)Sₜ/S₀ − (1+iJPY T), before costs. Hedging with a forward replaces future spot by the contracted rate. Covered parity removes the simple rate advantage under frictionless matched funding.", "Borrow at 1%, earn 5%, USD/JPY falls 150 to 140 over one year. Result = 1.05×140/150 − 1.01 = −3% of borrowed yen. Compare FX and Japanese yields weekly. During a rapid yen rally, look for broad deleveraging before suggesting a carry unwind."],
    ["23", "hull@24", "Credit spread ≈ corporate yield minus a matched government yield. Option-adjusted spread solves for the spread over modeled curve paths that recovers price after embedded options. Approximate annual expected loss = probability of default × loss given default × exposure for a simple one-period loan. Credit spreads also include liquidity and risk compensation.", "If government yields drop 30 bp and the spread widens 80 bp, corporate funding rises about 50 bp. Compare HY with investment grade during quiet weeks. On weak payrolls, falling yields alongside widening credit can undermine a simple bullish NQ narrative."],
    ["24", "qe repo2", "A simplified Fed identity is reserves = assets − currency − Treasury deposits − reverse repos − other net liabilities including capital. Use consistent dates and definitions. When a Fed asset runs off, reserves or other liabilities can fall. QE also changes available duration. No balance-sheet identity converts reserves into equity returns.", "Assets fall $20bn, reverse repos fall $30bn and other items stay fixed. Reserves rise $10bn. Compare weekly statements on matching dates. After a QT announcement, separate future runoff plans from current moves in rates and NQ."],
    ["28", "stir hull@5–6", "A fed funds future quotes 100 minus the implied calendar-month average effective rate in percent. For d₁ days before a change and d₂ after, implied later rate = [(d₁+d₂)(100−price)−d₁r₁]/d₂. With only two possible rates L and H, weight on L = (H−implied)/(H−L). A calendar spread buys one expiry and sells another. Define spread price as near minus far. SOFR contract averaging or compounding depends on product.", "At 95.00 near and 95.25 far, near minus far is −0.25. Far pricing implies a lower average rate. It does not promise a 25 bp cut. Recompute after economic data and verify month weights, meeting date and contract type."]
  ],
  [
    ["46", "vix hull@22–23", "VIX uses SPX options and VXN uses Nasdaq-100 options. Implied volatility describes risk-neutral pricing of variability. A volatility risk premium is not a forecast of the direction of the index. To connect volatility to flow, compare standardized price response with matched periods rather than raw CVD counts alone.", "If NQ moves 120 points with +2,000 delta on CPI day versus 25 points with the same delta on a quiet day, liquidity may differ. Compare spread, depth and VXN. Do not label the higher sensitivity dealer activity without position evidence."],
    ["47", "hull@23 iv", "Volatility is the dispersion of returns. Implied volatility (IV) is the model input consistent with an option price. Realized volatility summarizes actual changes. A simple one-day scale in index points is Sσ/√252 for annualized decimal volatility σ. For h trading days multiply by √h under stationary independent increments. A calendar-day approximation uses √(days/365). The estimators are different clocks. Neither gives a guaranteed high-low range. For two maturities, forward variance between them is (σ₂²T₂−σ₁²T₁)/(T₂−T₁) when variances are comparable and time-additive.", "VIX summarizes S&P 500 option pricing. VXN uses Nasdaq-100 options. Neither specifies whether the index will rise or fall. NDX 20,000 and VXN 24 imply roughly 302 points for a trading day under this shortcut. Use NQ only as a labeled proxy. On a routine day compare with recent closes. A CPI jump violates smooth scaling, so isolate event hours and avoid treating ±302 as support or resistance."],
    ["48", "hull@10–11,13,17 ex", "S is the current cash price, K the agreed exercise price, T years remaining and F the forward price. A call gives the right to buy, a put the right to sell. European put–call parity with continuous yield q and rate r is C−P = Se^(−qT)−Ke^(−rT) = e^(−rT)(F−K), for matched strikes, expiry and exercise. Under deterministic carry F = Se^((r−q)T). American exercise is allowed before maturity. A non-dividend American call with nonnegative rates has no ordinary early-exercise advantage. Dividends and deep-in-the-money puts can change the decision. Index option settlement and futures option exercise must be checked separately.", "A European right waits until expiry. An American right can be used earlier. Parity works by building two portfolios that deliver the same final payoff. An NDX option belongs to the cash index. An NQ option references futures. Check both before mapping a strike. A change in yields after FOMC alters carry even with unchanged spot. On normal days compare matching strikes and expirations, allowing for spreads."],
    ["49", "hull@15,17–19 greeks", "For European options with continuous dividends, C = Se^(−qT)Φ(d₁) − Ke^(−rT)Φ(d₂). P = Ke^(−rT)Φ(−d₂) − Se^(−qT)Φ(−d₁). Φ is the standard normal cumulative probability. d₁ and d₂ are defined in the Chapter 48 primer. Implied volatility is a nonnegative root fitting price after checking bounds. At T=0 use intrinsic value. Outside no-arbitrage bounds there is no valid root. Near-zero vega makes inversion unstable.", "An index call quote below its discounted parity lower bound often indicates stale inputs. On a quiet day compare bid and ask IV rather than forcing one number. After CPI update spot, forward and rate inputs together before calling a premium change a volatility shock."],
    ["50", "hull@20 oi", "Call IV minus put IV at equal absolute deltas is one skew convention. Compare different strikes for the same maturity and consistent forward. Put–call parity implies compatible IVs at the same strike under the European model. Open interest counts outstanding contracts once. Both sides opening add one, both closing subtract one, a transfer leaves it unchanged.", "A jump in put volume near a low does not establish fresh bearish risk. Check yesterday’s open interest, spread and strike relative to forward. On NFP morning compare a fixed-delta skew before and after the move to avoid mixing in moneyness changes."],
    ["51", "hull@12,20 rr", "Use log-moneyness k = ln(K/F), time T and total implied variance w = σ²T to compare the surface. Risk reversals emphasize asymmetry. Volatility butterflies emphasize wing curvature. An equally spaced long call butterfly buys strikes K−h and K+h and sells two K calls, giving max(h−abs(Sₜ−K),0) at expiry before net debit. This payoff differs from a quoted volatility butterfly.", "Strikes 95,100,105 pay five at 100 but zero at 106. A rise in wing IV alone cannot specify that spread’s profit. Map the surface by forward on quiet days. On an event day compare expiries just before and after the event."],
    ["52", "iv hull@23", "IV rank = 100(IV−minimum)/(maximum−minimum). Historical percentile here = 100 count(prior IV < today)/N. Rank is undefined for a flat range. State lookback and tie rule. Realized volatility uses observed returns. Align horizon, annualization and underlying. A sample of daily closes cannot capture every intraday path.", "Rank compares with the most extreme readings. Percentile counts how often you saw something lower. A 25 IV reading between 15 and 35 gives rank 50. If 80 of 100 observations are lower, percentile is 80. Compare VXN with Nasdaq realized volatility. Around earnings examine close-to-close versus range measures, particularly if the gap dominates."],
    ["53", "hull@20,23 vix", "A variance risk premium convention is risk-neutral expected variance minus physical expected variance over the same horizon. Ex post proxy = implied variance − subsequent realized variance. Using implied minus realized volatility gives different units. A volatility cone summarizes empirical quantiles of historical realized volatility by horizon. Overlapping windows share observations.", "IV 24% and subsequent realized 18% give a spread of 6 volatility points but 0.0252 annual variance units. Record the IV before news and score it only after the full window ends. A positive spread alone cannot establish a profitable hedge after jumps and costs."],
    ["60", "hull@10–11 ex volume", "An option gives the buyer a right for a premium. Calls are rights to buy and puts are rights to sell. Sₜ is the official expiry value and K the agreed strike. A call pays max(Sₜ−K,0) and a put max(K−Sₜ,0) at expiry in underlying units. Net long profit deducts premium and costs. Cash settlement uses the specified fixing. Physical exercise transfers the deliverable. Exercise of an option on futures can create a futures position. Expiry, last trading time and fixing are separate events.", "An index call struck at 100 with a 102 fixing and 3 premium loses one point net. Before the open identify NDX, QQQ or NQ options and check exercise style. On expiry days separate settlement flows from genuine continuation."],
    ["54", "vix etp hull@20", "For each eligible SPX expiry, infer F = K + e^(rT)(C−P) near minimum absolute call-put difference. K₀ is the highest strike ≤ F. Annual variance = (2/T)Σ[ΔKᵢ e^(rT)Qᵢ/Kᵢ²] − (F/K₀−1)²/T. Q uses eligible out-of-the-money option midquotes and the mean of put and call at K₀. ΔK uses half the distance between adjacent surrounding strikes, one-sided at ends. Follow Cboe zero-bid filters. Interpolate Tσ² between expiries bracketing 30 calendar days using minutes, divide by 30/365 and take 100√variance. This discrete log-contract replication approximates risk-neutral variance without fitting one Black–Scholes IV. Truncation and jumps matter. In contrast, a long volatility exchange-traded product (ETP) may hold rolling VIX futures. For a fully collateralized unlevered basket, approximate daily return = Σ(previous exposure weight × contract return) + collateral return − costs. In contango, persistent downward convergence of held futures can cause roll decay even with flat spot VIX.", "Think of VIX as combining insurance prices across strikes, then blending two time windows into a constant 30-day measure. VIX is based on SPX. Use VXN for Nasdaq context. At NDX 20,000, VXN at 24 gives a rough daily scale of 20,000 × 0.24/√252 ≈ 302 points for an NQ scenario. A long short-term VIX futures ETP repeatedly shifts to later futures. If 22 converges toward 20 with an unchanged curve shape, holding the declining contract costs about 9.1% on that leg. The roll itself is not an instantaneous loss. Track contract returns, weights and fees. Backwardation can reverse carry after news."]
  ],
  [
    ["9", "nyse luld2 delta", "Limit Up–Limit Down bands restrict US listed stock executions around a rolling reference. A persistent limit state, normally 15 seconds, can lead to a five-minute pause with extensions. Market-wide circuit breakers reference S&P 500 declines from prior close. On a normal full day, first 7% and 13% crossings before 15:25 ET trigger 15-minute halts at each level. A 20% drop closes trading for the day. Futures apply separate CME rules and coordinated pauses.", "One halted technology stock can leave an index component temporarily stale. Check NQ trading status separately. On extreme event days model an exit after reopening, including slippage. Outside shocks check exchange notices and session-specific bands."],
    ["38", "breadth open", "Net advances = advancing names − declining names versus prior close. A cumulative line adds that difference daily. Participation = advancers/eligible names, explicitly including or excluding unchanged names. Use historical constituents to avoid survivorship bias. NDX weights and equal-count breadth answer different questions.", "60 up, 35 down, 5 flat gives +25 and 60% participation including flats. Compare NQ with its own constituents around resistance. After a release wait for member stocks to open before comparing cash breadth with overnight futures."],
    ["39", "breadth tick", "TICK counts last upticks minus downticks under the vendor’s unchanged-print rule. TRIN = (advancers/decliners)/(advancing share volume/declining share volume). Restrict all four quantities to one universe and window. Undefined or nearly empty denominators make early readings unreliable.", "With twice as many rising names but four times the rising volume, TRIN = 0.5. A negative TICK can occur on a pullback. Compare same-time readings on ordinary days. After cash-market news distinguish a one-second spike from persistent selling."],
    ["40", "open port", "For beginning weights wᵢ and simple returns rᵢ, basket return ≈ Σwᵢrᵢ before divisor events. A relative-strength ratio A/B changes by (1+rA)/(1+rB) − 1. It can rise when A falls. Net flows cannot be recovered from returns alone.", "A 10% member gaining 5% adds about 0.5 percentage point. Compare NQ with ES and equal-weight Nasdaq before payrolls. On earnings days remove the largest contributor and ask if leadership survives."],
    ["41", "vwap market", "Signed turnover is not net ownership. For trade prices pᵢ and sizes qᵢ, VWAP = Σpᵢqᵢ/Σqᵢ over a fixed window with positive volume. A close above VWAP says where price ended relative to trades. It does not identify a fund, a position opening or accumulation.", "Heavy buying near 20,100 with no further rise may reflect short covering or replenishing offers. Compare later acceptance on a normal session. After a closing rebalance exclude the auction print in a separate sensitivity check."],
    ["42", "micro market adv", "For strict price-time priority, quantity ahead falls with executions and cancellations ahead, not cancellations behind. Hidden replenishment and feed latency complicate reconstruction. Maker-taker schedules charge or rebate by liquidity role on some venues. Futures fees differ. A passive buy’s adverse markout cost at horizon h is fill price minus later midpoint, before spread rebates and fees. Faster traders can trade against stale quotes.", "A buy at 100 followed by midpoint 99.50 costs 0.50 point relative to that later benchmark, $10 on NQ. Compare five-second markouts in normal and event windows. A displayed bid that disappears while your message is in flight provides no fill protection."],
    ["44", "spoof market", "Spoofing depends on intent to cancel before execution under the relevant rule. Order additions, amendments, withdrawals and trades must be sequenced. Cancellation ratios depend on the message denominator and cannot establish intent. Repricing after new information, inventory control and changing hedge needs are alternatives.", "Spoofing is about intent. A 300-contract offer vanishes before contact. Check whether corresponding trades printed. On CPI mornings quotes may reprice across markets simultaneously. Log observable behavior and later execution instead of treating every heatmap wall as deception."],
    ["45", "breadth event", "A confirmatory test needs an observable condition, outcome horizon, baseline and comparison group. Estimate mean later return conditional on a divergence minus mean on comparable nondivergence days. Cluster observations by session. Breadth and equal-weight returns overlap, so avoid multiplying probabilities as though independent.", "At an NQ higher high and a lower breadth peak, define a 15-minute outcome before replay. Compare with other higher highs at the same time. Separate release and ordinary sessions. Retain breakouts that keep going."],
    ["61", "oi hull@10", "Open interest counts outstanding contracts after clearing. Volume measures activity over a window. Quoted spread = ask − bid. Relative spread = spread/midpoint when midpoint > 0. For signed side s, +1 buy or −1 sell, effective spread = 2s(fill−arrival midpoint). A deep book at one strike does not imply depth elsewhere.", "A 2.00/2.40 quote has a 0.40 spread or 18.18% of midpoint. Before events compare strike liquidity and quote age. On routine sessions measure realized fills against arrival midpoints. Exclude crossed and stale markets."],
    ["62", "profile2 vwap", "Aggregate executed volume by fixed price bins. Volume POC maximizes quantity. For a reproducible 70% value area start at POC, compare adjacent rows above and below, add the heavier one and repeat until at least 70% of total is included. Here ties add both and tied POCs choose nearest center then lower. VAH and VAL are highest and lowest included rows. Vendor algorithms can instead compare pairs. This is not a confidence interval.", "Volumes 10,40,30,20 at 99–102 make POC 100. Add 101 to reach 70%, giving VAL 100 and VAH 101. On an NQ chart keep the same bin width daily. After news compare the pre-event profile with a separate post-event distribution."],
    ["63", "dal profile2", "Auction theory describes balance, exploration and acceptance. Operationalize a break relative to yesterday’s value boundary b. Example test for upside acceptance requires two completed five-minute closes above b plus more than half of interval volume above b. Rejection requires an excursion and a return. These are test definitions, not exchange rules.", "NQ crosses VAH 20,100, closes at 20,105 then 20,110, with 65% of volume above. The example passes. A single news wick that returns inside does not. Log both outcomes and compare with a same-time baseline."],
    ["64", "dal profile2", "A time-price opportunity (TPO) is one mark per time bracket per visited price row. Market Profile counts those marks. Volume Profile sums contracts traded at each price. Time POC maximizes marks. Initial balance here is 09:30–10:30 ET. Open drive moves persistently away, test-drive probes first, rejection-reverse fails one side and crosses back, open auction rotates. These are practitioner descriptions. Specify thresholds and session before testing.", "On an NQ replay, 500 contracts trade at 20,001 in one bracket. At 20,000, three brackets trade 100 each. Volume favors 20,001 by 500 to 300, while TPO favors 20,000 by three to one. Label the first hour provisionally. If ISM lands at 10:00, tag the initial balance as event-affected before comparing it with quiet sessions."],
    ["65", "profile2 dal", "A developing POC at time t maximizes volume observed through t only. A composite sums aligned bins over a predefined set of sessions. A prior untouched POC depends on touch tolerance, session and expiry rules. Joining back-adjusted histories changes the price axis.", "Save snapshots at 09:45 and 10:30. A later shift cannot be used to justify an earlier entry. In CPI replay compare the prior day with a predeclared five-day composite, and keep levels that never trade again."],
    ["66", "profile2 dal", "A node is a local peak or trough in a stated histogram. One reproducible rule compares each row with both neighbors and requires a minimum difference. Single prints count one time bracket. Excess describes tapering near an extreme. Neither is identical to low traded quantity.", "An NQ gap in four-tick rows disappears in eight-tick rows. Mark it low confidence. After news test whether business now builds there. During ordinary sessions look for repeated passage versus extended rotation."],
    ["67", "vwap event", "Anchored VWAP at time t uses Σpᵢqᵢ/Σqᵢ only for timestamps from a chosen anchor through t. It is undefined before the first trade. An OHLC typical-price approximation times bar volume is not trade-exact. Decide contract and event anchor beforehand.", "At 08:30, 100 contracts trade at 100 and 300 at 102, giving 101.50. Compare the cash-open anchor separately. On quiet days anchor to a predeclared swing rule and log missed as well as successful retests."],
    ["68", "flow lr", "Classify a buy when the arriving order takes an offer and a sell when it hits a bid. For signed trades sᵢ = ±1 with quantity qᵢ, bar delta = Σsᵢqᵢ. CVD is the running sum from a declared reset. Use executed contracts, not order count. Leave ambiguous prints unclassified and report coverage.", "At 09:30, +800 then −500 contracts leaves +300 from the open. With −900 overnight it is −600 from Globex. On normal days compare price and CVD at the same swing. On NFP days save both baselines so the reset cannot erase the initial reaction."],
    ["69", "hrs market", "Overnight volume above a reference is Σqᵢ1(priceᵢ > reference)/Σqᵢ over a declared interval, undefined without trades. State how equal prices are treated. This is a distribution of business, not a signed estimate of remaining inventory.", "If 600 of 800 contracts trade above settlement, the share is 75%. Check whether the opening auction accepts that region. On a data day split the observation at the release before attributing positioning to overnight traders."],
    ["70", "lr flow", "Prefer an exchange aggressor flag when available. Lee–Ready estimates direction from the prevailing quote midpoint, above for buy and below for sell. At midpoint use the last nonzero trade-price change. The paper’s historical quote lag is not a universal modern delay. Match timestamps and exclude unresolved trades. CVD = Σsigned contracts since the selected reset. A diagonal buy ratio divides ask volume at p by bid volume one tick lower. Zero denominator is undefined.", "With NQ bid at 20,000 and offered at 20,000.25, Lee–Ready treats prints above the 20,000.125 midpoint as buys. If 120 trade at the ask and 30 at the bid, the diagonal ratio is 4×. CVD adds 90 contracts. Starting from −150 overnight gives −60, while resetting just before these trades gives +90. Require meaningful volume. On NFP check feed gaps, bundled prints and whether the chart resets at Globex or 09:30. A backfill should reproduce CVD from the same start."],
    ["71", "lr market", "Absorption is an inference from high aggressive execution and limited price progress. Exhaustion suggests the aggressive rate itself declined. Compare Δmidpoint in ticks per 100 signed contracts over identical windows only with sufficient nonzero imbalance. Use replenishment and subsequent price behavior as separate checks.", "500 aggressive buys advancing one tick with replenishment differ from 15 buys and a stall. On quiet mornings compare local baselines. At CPI widened spreads distort midpoint response, so wait for comparable depth before labeling a trap."],
    ["72", "micro spoof", "Book imbalance at fixed depth = (Σbid size − Σask size)/(Σbid size + Σask size), undefined for an empty book. It measures displayed pressure at an instant. Execution imbalance measures signed trades over an interval. A heatmap preserves quote history, not guaranteed liquidity. Latency and cancellations separate them.", "A book of 300 bid versus 100 offered gives +0.5. If 250 bids cancel with no prints, the new reading is −0.33 without any sale. Track both changes and fills during quiet sessions. Around FOMC note stale or missing updates before interpreting CVD."]
  ],
  [
    ["55", "gex oi hull@19", "Inferred exposure model. Let nᵢ be estimated signed dealer contracts, positive long, Mᵢ dollars per option point, Δᵢ price sensitivity and Γᵢ change in delta per underlying point. Dealer delta dollars per point D = ΣnᵢMᵢΔᵢ. Define DEX = SD in notional dollars. For matched NQ point moves a delta-neutral hedge is approximately −D/20 NQ contracts. For a different index multiply D by dS/dNQ. Open interest contains no public complete dealer-side ledger. Both long calls and long puts have positive vanilla gamma. Here GEX, DEX, vanna and charm estimates use an assumed inventory. OI is the number of outstanding contracts. An illustrative mapping nᵢ = signᵢ × fractionᵢ × OIᵢ needs a separately justified dealer fraction between zero and one.", "A dealer hypothetically long ten 0.40-delta calls at $100 per point holds +$400 per index point. A one-for-one mapping implies a hedge near −20 NQ. Reverse the assumed ownership and the sign flips. Check both scenarios before the open and rerun after news, especially for positions expiring today. If your hedge estimate uses every outstanding option but only a quarter is assigned to dealers in a second run, estimated DEX falls to one quarter before any sign change. Check whether your interpretation survives both runs."],
    ["56", "gex oi hull@19", "GEX here means estimated change in delta notional at fixed spot scale per +1% move, G = 0.01 S²ΣnᵢMᵢΓᵢ dollars. Hedge demand has opposite sign. Other vendors report per point, omit 0.01 or reverse signs. A flip is a root G(S*) = 0 after repricing all strikes for hypothetical S*. State frozen-IV or moving-skew assumptions. There may be multiple or no roots. Walls are concentrations, not barriers.", "S=20,000 and aggregate gamma +$2 per point² give +$8 million of modeled exposure change per 1%. Rehedging a 200-point rise would imply selling about 20 NQ under a one-to-one local approximation. Compare the sign under reversed ownership and shifted IV. On CPI days suspend any wall interpretation if price accepts through it."],
    ["57", "hull@19 gex", "Vanna = ∂Δ/∂σ = ∂vega/∂S with consistent units. For European spot Greeks under continuous yield, vanna = −e^(−qT)φ(d₁)d₂/σ. Use decimal Δσ. To first order, Δdelta ≈ ΓΔS + vanna Δσ + charm Δt. Cross effects and changing inventory limit this estimate. A gamma squeeze requires reinforcing hedging large relative to available liquidity.", "With vanna −0.6 per unit volatility, a five-volatility-point fall contributes +0.03 to delta per long option. On quiet days compare the gamma and volatility terms separately. At FOMC a simultaneous price jump and IV collapse can offset or reinforce, depending on strike and sign."],
    ["58", "gex event hull@17", "A reproducible confluence test freezes the estimated zone, underlying conversion, event classification and evaluation time. Example hypothesis for positive modeled gamma is smaller absolute 15-minute returns near a wall than on matched control days. Compare median differences, sample counts and uncertainty out of sample. A single failure rejects a session setup, not the entire population hypothesis.", "Before the open save the NDX level plus synchronized NQ basis. Require stable macro conditions, observed rejection at prior value and fading aggressive flow before labeling a possible pin in replay. Two five-minute closes beyond the zone with volume building there invalidate that case. If out-of-sample differences vanish after costs or signs change across plausible inputs, retire the rule."],
    ["59", "gex oi hull@19", "Calendar charm = ∂Δ/∂t = −∂Δ/∂T at fixed spot and IV. Estimate per calendar day as Δ(T−1/365)−Δ(T) when more than one day remains. For zero days to expiry (0DTE) use intraday time steps before the fixing. Hedge change in underlying equivalents ≈ −ΣnM(ΓΔS + vanna Δσ + charm Δt), with units consistent. New trades and changing positions require an additional term. Published OI can miss much of today’s activity. Intraday opening, closing and spreading of 0DTE contracts can change net positioning without a reliable intraday open-interest update. Do not add raw volume to prior OI.", "A long call delta drifting from 0.30 to 0.24 removes 0.06 delta. A dealer short that call would reduce a long hedge if nothing else changed. Intraday compare actual CVD and acceptance with the prediction. After a surprise, large fresh volume or stale quotes, mark the estimate uncertain. A vendor’s SPX study cannot establish NQ dealer inventory. A large 0DTE print can close a position. Mark the estimate low confidence if NQ holds outside the supposed pin zone despite high reported gamma."]
  ],
  [
    ["73", "event stat", "All risk and sizing examples in this phase are simulations. A decision log must distinguish what was known at time t from the eventual outcome. Specify a session, reference price, evidence threshold, no-decision conditions and review time in advance. Process adherence = rules followed/eligible rules, excluding genuinely inapplicable checks, with no score when none apply.", "At 09:25 ET save the overnight range and planned observation. At 09:45 record two completed bars and CVD without altering the earlier note. Use a separate release clock on CPI days. Score missed rules even if the replay made money."],
    ["74", "hrs mnq hull@22", "Let B be the minimum remaining allowance across per-trade risk, daily loss budget and distance to the binding account floor after open risk and reserves. For stop d points, adverse slippage s total ticks and round-trip fee c, planned per-contract loss L = M(d+0.25s)+c. Illustrative maximum whole contracts = floor(max(0,B)/L) for L>0. Brokers may impose tighter limits. A gap can exceed L.", "With B=$100, MNQ d=20, two ticks and $1 fees, L=$42 and the arithmetic ceiling is two. At 20 extra ticks per contract the same pair would exceed $100. Recheck any trailing floor and daily reset before news. A ceiling is not a trade recommendation."],
    ["75", "kel2 vince", "R = net P&L/initial planned dollar loss with positive denominator. Expectancy = ΣpᵢRᵢ. For independent repeated binary returns winning b per unit lost, Kelly maximizes expected log wealth at f* = p−(1−p)/b. Under a long-only no-borrowing constraint clamp to [0,1]. Fractional Kelly uses αf*, 0<α<1. For general outcomes maximize Σpᵢ ln(1+fRᵢ) with all wealth factors positive. Estimation error and unmodeled gaps invalidate the idealized optimum.", "p=0.45, b=1.5 produces 8.33% theoretical Kelly and 2.08% quarter Kelly. At p=0.38 the theoretical edge is negative. These are sensitivity calculations only. Compare ordinary and release-day samples separately instead of borrowing the better probability."],
    ["76", "vince hull@22", "Profit factor = sum of net winning trades/absolute sum of losing trades. For positive equity Eₜ and running peak Hₜ, drawdown = 1−Eₜ/Hₜ. Maximum drawdown is its largest value. Recovery gain from fraction d is d/(1−d) when d<1. State whether intraday open equity or closed balances are included.", "A $10,000 peak falling to $8,000 loses 20% and needs 25% recovery. After a news spike compare open and closed drawdown. Weekly, check which the account agreement actually uses."],
    ["77", "sharpe sort dsr", "For period excess returns x, Sharpe = mean(x)/sample SD(x). For target τ, Sortino = (mean(r)−τ)/√mean[min(0,r−τ)²], using all periods. Neither ratio is defined at zero denominator. With Φ the standard normal cumulative probability, Deflated Sharpe uses Φ[(SR−SR₀)√(T−1)/√(1−g₃SR+(g₄−1)SR²/4)], where g₃ is skewness, g₄ raw kurtosis and T observations. SR₀ is a multiple-trial benchmark, not necessarily zero. Use nonannualized consistent units and address serial dependence. Estimate trial dependence before interpreting the multiple-testing benchmark in Chapter 83. The approximate score is not a probability that the next trade wins.", "The deflated score asks whether the selected strategy clears a higher hurdle after searching many alternatives. At SR=0.10, T=101, skew 0 and kurtosis 3, a benchmark of 0.08 gives about Φ(0.20)=0.58. A high dashboard Sharpe can weaken after accounting for searches. Compare distributions with and without release days, reporting both. For a Nasdaq futures test, include every tried CVD threshold. Choosing the best of 30 settings is a higher hurdle than specifying one setting in advance."],
    ["78", "vince kel2 hull@22", "For positive losses L, VaRα = inf{x:Pr(L≤x)≥α}. Expected shortfall ESα = ∫α¹ VaRᵤ du/(1−α), often called CVaR. Averaging all losses ≥VaR can misstate ES with ties. For a new worst loss of twice W, a fraction f of 0.5 would already wipe out equity. For Ralph Vince’s optimal f, scale each historical trade by the largest absolute historical loss W, then maximize Π(1+f P&Lᵢ/W) over feasible f. Van Tharp’s R framework uses planned risk. The two denominators differ. Neither constrains a future tail.", "With 100 equally weighted outcomes, two worst losses of $500 and $300 give 98% ES of $400. If the next worst is $100, empirical 98% VaR under this convention is $100. For optimal f, suppose two simulated NQ trades make $200 and lose $100. With W=$100, the product (1+2f)(1−f) peaks at f=0.25. This tiny sample cannot justify risking 25%. Stress a halt, double spread and correlated losses. Compare against remaining drawdown, not account label."],
    ["79", "market vince", "For long entry e, MAE = max(0,e−minimum traded price) and MFE = max(0,maximum traded price−e) within the holding interval. Reverse for shorts. Mark executable liquidation prices for realistic exit studies. Capture = realized/MFE only when units match and MFE > 0.", "An NQ short at 100 sees 103 then 94 and exits 98. MAE is three, MFE six and gross capture one third. If the events share one news bar, reconstruct order from finer data or show both paths."],
    ["80", "stat pbo", "With B simulated paths of length H, estimated breach probability = count(minimum cushion ≤0)/B. Monte Carlo standard error conditional on independent paths is √[p̂(1−p̂)/B]. A block bootstrap samples consecutive groups to retain clustered outcomes. Shuffle-only simulations preserve totals under additive sizing, but can alter drawdown.", "40 breaches in 1,000 independent simulated paths give 4% with about 0.62 percentage point simulation error. That excludes errors in the input distribution. Sample entire release mornings and add shocks beyond the historical worst."],
    ["81", "pbo event", "Freeze development, validation and untouched forward periods. Purge training observations whose outcome intervals overlap evaluation labels, and use an embargo where later training rows could leak information. Log data vintage, time available, spread, route and rejected orders. Paper trading omits queue uncertainty, partial fills, latency and behavioral costs unless explicitly modeled.", "A signal formed at 10:05 cannot fill at 10:00. Replay with the first available subsequent quote, then compare simulated against actual logged orders when available. Keep rejected release orders and normal-session misses. Do not create real trades to validate the lesson."],
    ["82", "stat bon", "For independent Bernoulli outcomes, estimated standard error √[p̂(1−p̂)/n]. With a small sample use Wilson bounds [p̂+z²/(2n) ± z√(p̂(1−p̂)/n+z²/(4n²))]/(1+z²/n). For m preplanned hypotheses Bonferroni uses α/m per test. Holm sorts p-values and compares p₍ᵢ₎ with α/(m−i+1), stopping at the first failure. Both control family-wise error under valid tests.", "With 20 settings and α=0.05, a p-value of 0.01 misses the 0.0025 Bonferroni threshold. Count independent sessions rather than correlated ticks. Separate predeclared event windows from exploratory studies."],
    ["83", "dsr pbo bon", "Deflated Sharpe’s null expected maximum can be approximated for N>1 independent trials by SR₀ ≈ σtrials[(1−γ)Φ⁻¹(1−1/N)+γΦ⁻¹(1−1/(Ne))], Euler γ≈0.5772, null mean zero. Correlated trials require a justified effective count. For PBO, divide a synchronized return matrix into an even number of blocks. For every half-block combination select the best in-sample strategy and rank it in the complement from worst to best. Set ω = rank/(number of strategies+1), λ = ln[ω/(1−ω)]. Estimate PBO as fraction with λ≤0. State tie handling. This diagnostic does not replace chronological forward testing. The backtest-overfitting probability (PBO) measures how often a training winner ranks at or below the test median under the chosen split method.", "Four blocks give six training selections. If four chosen winners fall below the test median, estimated PBO is 4/6. For a CVD threshold search include every discarded setting. Recheck whether one FOMC week drives the result before trusting any optimized rule. If four of six NQ replay splits fail, treat the chosen threshold as fragile even if its full-history profit looks impressive."],
    ["84", "impact market", "Signed execution cost versus arrival midpoint m is sMΣqᵢ(pᵢ−m)+fees for fills, s=+1 buys and −1 sells. Add opportunity cost on unfilled quantity separately. In a simple Almgren–Chriss liquidation x begins at Q and ends at 0 with v=−dx/dt. Permanent impact g(v)=γv, temporary h(v)=ε sign(v)+ηv. Minimize expected cost plus λ times variance. For constant coefficients and one-way selling the objective is γQ²/2+εQ+η∫v²dt+λσ²∫x²dt in consistent monetary units. Here x is remaining inventory, v is execution speed, ε is a fixed per-unit crossing cost, η and γ are impact slopes, σ is price volatility per square root of time and λ measures risk aversion. Faster execution reduces exposure time but raises temporary cost. The Almgren–Chriss benchmark abstracts from jumps and changing liquidity. Doubling speed under a linear temporary price impact doubles that price penalty per unit.", "Think of market impact as the price paid for urgency. Moving quickly consumes depth. Moving slowly leaves time for prices to move against you. Compare matched paper and real logs by timestamp, fill rate, price, size and fees. Model capacity where marginal impact consumes gross edge. Refitting on quiet hours can understate CPI slippage. For NQ, filling four contracts 0.50 point worse costs $40 before fees. A 1-point miss costs $80. A CPI liquidity gap can be far worse than either estimate."],
    ["85", "impact hull@3", "Average entry = Σqᵢpᵢ/Σqᵢ for same-direction additions. Scenario P&L = realized P&L + signed remaining quantity × multiplier × (exit−average) − remaining costs under consistent accounting. Inventory crossing through zero creates a new position. Correlated holdings share scenario risk.", "Two MNQ at 100 and one at 106 average 102. A fall to 96 loses $36 gross. Model whether another order raises aggregate exposure before news. A partial exit changes realized and open risk together."],
    ["86", "bias stat", "Outcome bias confuses realized results with decision quality. Confirmation bias selects supportive evidence. Measure compliance before revealing outcomes. Compare violation rate after losses with the baseline for comparable time, signal frequency and volatility. A difference is an association, not a causal diagnosis.", "Three violations in ten post-loss attempts versus two in twenty other attempts gives a 20 percentage point gap. Check whether all three occurred during the same payroll event. Record no-trade decisions alongside executed ones."],
    ["87", "stat event", "Weighted mean = Σ nⱼμⱼ/Σ nⱼ across nonoverlapping groups. A strategy can look stronger merely by moving into a favorable mix of sessions. Freeze group definitions using only contemporaneous data. Monitor within-group results, fill rate and cost drift. Small groups require uncertainty estimates.", "If the live sample contains more fast CPI mornings than the paper sample, reweight paper outcomes to the live mix. Reconcile each missing order before attributing the entire difference to psychology. Review weekly and keep both raw and adjusted results."],
    ["88", "event gex pbo", "Use a dated evidence chain. For each forecast specify data vintage, measured surprise, rates response in basis points, NQ return, breadth, signed executed quantity, hypothetical dealer sign, disconfirmation and cost assumption. Separate directly measured variables from latent estimates. Contrast the outcome with a matched non-event baseline.", "Core CPI beats by 0.1 percentage point, two-year yields rise 7 bp, yet NQ recovers VAH with stronger breadth. A one-way discount-rate story is incomplete. Compare earnings news and actual order flow. Explain the uncertainty to a friend and log the decision even if no simulated trade qualifies."]
  ]
];
const supplements = [
  [
    "48",
    "hull@13 ex",
    "One-step binomial tree. Spot S moves to Su or Sd in Δt years. With continuous r and q, p = (e^((r−q)Δt)−d)/(u−d), requiring d < e^((r−q)Δt) < u. Continuation value = e^(−rΔt)[pVᵤ+(1−p)V𝒹]. Work backward at each node. For American exercise take the larger of immediate intrinsic and continuation. This p prices a replicating hedge and is not a market forecast.",
    "Take S=100, u=1.10, d=0.90, r=q=0 and a 100 call. Payoffs 10 and 0 give p=½ and price 5. If the index rallies after CPI, update the tree inputs. In a quiet replay change only expiry and compare continuation with immediate exercise."
  ],
  [
    "48",
    "hull@15,17–19 greeks",
    "Spot Greeks for European vanilla options. S,K in index points, r,q continuously compounded decimals, σ annual decimal volatility, T years. d₁ = [ln(S/K)+(r−q+σ²/2)T]/(σ√T), d₂ = d₁−σ√T. Write A=e^(−qT), B=e^(−rT), φ for standard normal density, Φ for its cumulative distribution, s=+1 call or −1 put. Δ=sAΦ(sd₁). Γ=Aφ(d₁)/(Sσ√T). Vega=SAφ(d₁)√T. Calendar theta=−SAφ(d₁)σ/(2√T)+sqSAΦ(sd₁)−srKBΦ(sd₂). Rho= sKTBΦ(sd₂). These partials hold other inputs fixed. Divide vega and rho by 100 for a one-percentage-point change, theta by 365 for a calendar day. At expiry or zero volatility use limits. Under Black-76 with fixed F replace d₁ by [ln(F/K)+σ²T/2]/(σ√T). Premium-style forward delta is sBΦ(sd₁), while an undiscounted forward quote uses sΦ(sd₁). Holding F fixed changes rate sensitivity.",
    "Delta 0.50 and gamma 0.002 imply a 10-point rise adds about 0.50×10 + ½×0.002×100 = 5.1 option points. Vega of 2 per volatility point and a two-point IV drop remove about 4. Net first estimate is +1.1 before time, rates and cross effects. Reprice after a large release. Between releases check time decay, multiplier and delta convention."
  ],
  [
    "48",
    "iv hull@23",
    "Implied volatility fits a current market price. Historical realized estimators use observed positive prices. For n daily log returns xᵢ=ln(Cᵢ/Cᵢ₋₁), annual close variance is 252Σ(xᵢ−x̄)²/(n−1). Parkinson variance = 252Σln²(H/L)/(4n ln 2). Garman–Klass variance = (252/n)Σ[½ln²(H/L)−(2 ln 2−1)ln²(C/O)]. Take square roots for volatility. O,H,L,C are open, high, low and close of matching sessions. Range formulas assume continuous paths with negligible drift. They omit gaps between sessions. Close variance needs n≥2.",
    "From a prior close of 100, a session opening at 105 and staying there has a 4.88% log return and zero range. A payroll shock before the cash open can create that mismatch. Compare same-session NQ bars and document overnight treatment before judging IV."
  ],
  [
    "48",
    "rr hull@20",
    "Fix expiry, quote convention and absolute delta 0.25. Use call-minus-put risk reversal RR₂₅ = σ₂₅C − σ₂₅P and smile butterfly BF₂₅ = (σ₂₅C + σ₂₅P)/2 − σATM. ATM here means forward strike. A desk may reverse RR or solve for a market strangle instead. Disclose spot versus forward delta and whether premium is adjusted.",
    "Risk reversal compares the two wings. The butterfly compares both wings with the middle. A 20% call, 26% put and 21% ATM give RR −6 and BF +2 volatility points. Downside insurance costs more in IV terms. Compare the same maturity and convention on ordinary days. At an announcement test whether downside skew persists even if NQ rebounds."
  ],
  [
    "11",
    "fab hull@4",
    "Before the price chart, weight each fixed payment by PV(CF)/dirty price. Macaulay duration = Σ tⱼ PV(CFⱼ)/P with t in years. Modified duration D = Macaulay/(1+y/m) = −P′/P. Convexity C = P″/P in years². For a small parallel decimal yield shock h, ΔP/P ≈ −Dh + ½Ch². Embedded options can change the cash flows. Use effective duration from repricing then.",
    "For D = 8, C = 80 and a 25 bp hike in yield, −8×0.0025 + 40×0.0025² = −1.975%. Check sign and decimal units before analyzing a quiet bond move. At FOMC compare both tenors because the curve rarely shifts in parallel."
  ]
];
const path = [
 ['Survival & Market Mechanics','Know your instrument, cash obligations and which orders can fill.','Replay a 12-point drop on two MNQ. Allow two additional ticks of slippage per contract and $1 fees each. What changes if a stop-limit never executes?','Two × (12.5 × $2 + $1) = $52. With an unfilled order the position remains exposed. Check the session, collateral, order status and next executable quote.'],
 ['Macro Foundations','Read the release, compare the forecast and explain competing growth and rate effects.','Payrolls beat consensus by 35k but prior months lose 60k. Why could NQ rise or fall?','The employment path is 25k below the unrevised forecast path. Lower rates may support valuations while softer demand hurts expected earnings. Compare wages, hours, two-year yields and breadth.'],
 ['Bonds & Rates Plumbing','Follow Treasury financing, currency carry and policy expectations into discount rates.','The 2Y falls 12 bp. The 10Y rises 5 bp and its real yield rises 8 bp. What moved?','2s10s steepens 17 bp. Ten-year breakeven narrows 3 bp. Higher real discount rates could pressure growth shares even with an easier expected short path. Check Treasury supply.'],
 ['Options & Volatility Core','Understand payoffs, pricing, sensitivities and volatility before interpreting positioning.','A call has delta 0.6, gamma 0.01 and vega 1.2 per volatility point. Spot gains four points but IV drops three points. Approximate the change.','0.6 × 4 + 0.5 × 0.01 × 16 − 1.2 × 3 = −1.12 option points. Time, rate, skew and interaction terms were held fixed.'],
 ['Orderflow & Microstructure','Compare the auction, actual trades, resting liquidity and chart levels.','NQ trades through VAH with +600 delta but both next bars close below it. What can you infer?','Buyers crossed offers, but the example acceptance test failed. Compare replenishment with fading market orders. The tape cannot establish who traded or where they will exit.'],
 ['Dealer Positioning & Institutional Flow','Treat exposure estimates as testable hypotheses.','Two models assign opposite gamma signs to the same open interest. What evidence could rescue a directional prediction?','First reconcile position assumptions, units, contracts and timestamps. If the sign is unstable, record uncertainty. Require independent evidence and compare out-of-sample results against a no-model baseline.'],
 ['Risk, Backtesting & Execution','Test after costs, reconcile execution and measure tail risk.','Eight +2R outcomes and twelve −1R outcomes cost 0.15R each. Two entries used revised data. What survives?','4R gross less 3R cost is 1R total, 0.05R per replay. Rebuild the test with first releases, validate on untouched sessions and report drawdown and missed fills.']
];
const checks=[
 'CME specifications and roll calendar · Tick and point values differ. Confirm holiday hours, broker margins and supported order instructions.',
 'BLS, BEA, IMF and Federal Reserve · Use first releases and matching units. Taylor rules and parity conditions are conditional models.',
 'Treasury and New York Fed · Match settlement dates, day counts and yield conventions. Cash Treasury basis and index futures basis use different signs here.',
 'Hull, OIC and Cboe · Specify spot or forward, volatility units and calendar. The VIX calculation is a discrete approximation.',
 'Exchange rules, Lee–Ready and profile documentation · Feed classification, resets and row grouping can change the answer.',
 'Cboe and OIC · Open interest cannot establish dealer ownership. A test on SPX does not validate a rule on NQ.',
 'Vince, Bailey, López de Prado, Almgren and Chriss · Simulated outcomes depend on costs, sampling and assumptions about liquidity.'
];
const titles=['Contract value and cash flows','Valuation and interest rates','What the fund owns','Contract specifications','Clearing and margin'];
const extraNames=['1 · Exercise in a binomial tree','2 · Five sensitivities and quote conventions','3 · Implied and realized volatility','4 · Risk reversals and butterflies','Before Chapter 12 · Duration and convexity'];
const original=window.CURRICULUM.flatMap(c=>c.ids);
const seen=new Set();
const book = id=>window.LAB.byId[id];
const cite=key=>{
  const [k,ch]=key.split('@');
  const [name,url]=sources[k];
  return [name+(ch?' · Ch. '+ch:''),url];
};
// Every chapter has one canonical ID. Derive the lesson step and counters from this same ordered roster.
const chapters={};
const roster=lessons.flat().map(([n])=>original[Number(n)-1]);
if(original.length!==88 || roster.length!==88 || new Set(roster).size!==88 ||
   roster.some(id=>!id || !book(id)) || original.some(id=>!roster.includes(id)))
  throw new Error('The course must contain exactly 88 unique chapters');
const prerequisites={
  6:[4,5],9:[6,7,10],23:[20,21],25:[14,22],46:[4,6],47:[46],48:[46,47],
  54:[6,46,60],60:[46,50,53],61:[50,60],67:[62,66],68:[63,64,67],69:[7,68],70:[68,69]
};
window.CURRICULUM=lessons.map((rows,n)=>{
  const [title,label,project,solution]=path[n];
  const ids=rows.map(([num,keys,detail,simple],i)=>{
    const id=original[Number(num)-1],l=book(id);
    const blocks=[{keys,detail,simple,name:titles[num-1]||l.chapter.question}];
    if(num==='15')blocks.push({
      name:'Bond pricing refresher · Clean price, yield and rate risk',
      keys:'hull@4 fab',
      detail:'For a regular coupon c per period, face F, m periods per year, N outstanding payments and accrued fraction a, dirty price P = Σⱼ₌₁ᴺ CFⱼ/(1+y/m)^(j−a). CF is c plus principal at maturity. Yield to maturity (YTM) is the annualized y solving this equation. Accrued interest = ca. Clean price = P − ca. For fixed cash flows, modified duration D = −P′(y)/P and convexity C = P″(y)/P. For a small decimal yield change h, ΔP/P ≈ −Dh + ½Ch². Reprice callable or irregular instruments using their actual conventions.',
      simple:'A $1,000 face note paying 4% in two installments pays $20 each period. Halfway through, accrued interest is $10. Paying $990 clean costs $1,000 dirty. A rise in yield of 25 bp means h=0.0025. With D=8 and C=80 the estimated price loss is 1.975%. If NQ also falls, check whether real yields rose before attributing the move to discount rates.'
    });
    if(num==='42')blocks.push({
      name:'Closing auction · Distinguish imbalance from a fill',
      keys:'ny nas',
      detail:'At the reference price, simplified signed imbalance = eligible buy shares − eligible sell shares, and matched quantity = min(buy shares, sell shares). A market-on-close (MOC) instruction seeks the closing auction price. A limit-on-close (LOC) order also imposes a price cap or floor. Eligible offset orders, new limits and the eventual clearing price can change the balance. Nasdaq and NYSE have different deadlines and priority rules.',
      simple:'80,000 buys against 60,000 sells leave 20,000 net to buy. Another 15,000 eligible sell shares leave only 5,000. A sell LOC at $101 cannot match at $100. Compare Nasdaq closing prints with NQ CVD around 16:00 ET. A stock auction imbalance is not a futures execution.'
    });
    supplements.forEach(([k,keys,detail,simple],j)=>{
      if(k===num)blocks.push({keys,detail,simple,name:extraNames[j]});
    });
    const earlier=l.pre.filter(k=>seen.has(k));
    const first=[[],[5],[11,14],[4,6],[6,7,10],[48,49,70],[5,10]][n];
    const required = prerequisites[num]?.map(k=>original[k-1]) ||
      [...new Set([...(i?[original[Number(rows[i-1][0])-1]]:first.map(k=>original[k-1])),...earlier])];
    if(required.some(k=>!seen.has(k))) throw new Error('Out-of-order prerequisite at chapter '+num);
    const step=String(seen.size+1).padStart(2,'0');
    const related=l.pre.filter(k=>!seen.has(k) && !(num==='25' && k===original[22]));
    Object.assign(l,{number:num,step,blocks,pre:required,required,related,phase:n,refs:[...new Set(blocks.flatMap(b=>b.keys.split(' ')))].map(cite)});
    seen.add(id);
    chapters[num]=id;
    return id;
  });
  const reading=[...new Map(ids.flatMap(id=>book(id).refs).map(r=>[r[0],r])).values()];
  return {n,title,label,project,solution,ids,reading,check:checks[n]};
});
window.courseNumbers=chapters;
const escape=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const links=refs=>refs.map(([t,u])=>`<a href="${escape(u)}" target="_blank" rel="noopener">${escape(t)}</a>`).join('');
window.courseSources=l=>`<details class="reading"><summary>Books and primary sources</summary>${links(l.refs)}</details>`;
window.courseBlocks=l=>`<div class="modules">${l.phase===5?'<p class="pretag">Model estimate · Position signs are inferred. Verify against observed flow.</p>':''}
 ${l.blocks.map((b,i)=>`<section class="module card">
 <h3>${escape(b.name)}</h3>
 <div class="two-readings">
 <div><h4>Simple Version <span>(NQ Application)</span></h4><p>${escape(b.simple)}</p></div>
 <div><h4>Book Detail <span>(Rigorous)</span></h4><p>${escape(b.detail)}</p></div>
 </div>${window.courseSources({refs:b.keys.split(' ').map(cite)})}</section>`).join('')}</div>`;
})();
