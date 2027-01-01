// Illustrative macro paths. Units stay fixed across both paths in each lesson.
Object.assign(window.REPLAYS,{
m2:[
 'Two bonds approach payday','dollars per $100 face',
 'Both bonds mature in three years. The market still requires 5% a year. Track the bond alone just after each annual coupon, with $100 repaid at the last step. Which bond loses value along the way?',
 ['Today','Year 1','Year 2','Maturity'],
 ['3% coupon',[94.55,96.28,98.10,100],[
  'You pay less than $100 because the bond pays only $3 a year while the market requires 5%.',
  'Collect $3. The two remaining payments are $3 and $103. Discounting them at 5% gives $96.28.',
  'Collect another $3. One $103 payment remains. Its value today is $103 ÷ 1.05, about $98.10.',
  'The issuer pays $100 principal plus the last $3 coupon. Part of your return came from the price climbing toward $100.']],
 ['7% coupon',[105.45,103.72,101.90,100],[
  'The $7 annual payments are generous, so a buyer pays more than $100 to receive them.',
  'You received $7, yet the remaining bond fell to $103.72. One valuable extra coupon has gone.',
  'The last payment will be $107. Divide by 1.05 to get about $101.90 today.',
  'You get $100 back plus the last $7. The bond lost price value, but its bigger coupons compensated you.']],
 ['Pull to par','Add the coupon before judging performance. The premium bond earns about ($7 + $103.72 − $105.45) ÷ $105.45 = 5% in year one. Its price alone fell. Both paths assume fixed promised payments, no early redemption, no default and an unchanged yield. An unexpected yield move can temporarily push either price away from face value.']
],
m3:[
 'Move the yield dial','dollars per $100 face',
 'Compare two bonds that each pay $100 only at maturity. Reprice them today at four possible annual yields. Which promise reacts more to the same rate change?',
 ['2% yield','4% yield','6% yield','8% yield'],
 ['Due in two years',[96.12,92.46,89,85.73],[
  'Divide $100 by 1.02 twice. A short wait leaves most of the final payment’s value intact.',
  'At 4%, the promise is worth $92.46. The first two percentage points of yield cost about $3.66.',
  'At 6%, $100 ÷ 1.06² gives $89. The second price loss is slightly smaller.',
  'At 8%, the price is $85.73. From first to last, about $10.39 of value disappeared.']],
 ['Due in ten years',[82.03,67.56,55.84,46.32],[
  'Divide by 1.02 ten times. The same final payment is further away.',
  'One rate change acts through ten years of discounting. The price drops about $14.48.',
  'At 6%, the loss from the previous step is about $11.72. Equal rate moves produce unequal dollar changes.',
  'The long promise lost about $35.71 across the dial. More waiting made the price much more sensitive.']],
 ['Why the curve bends','A zero-coupon bond pays no interest along the way, so its entire payment waits until maturity. That makes it a useful starting point for duration. The same bond gains more dollars when yield falls from 6% to 4% than it loses when yield rises from 6% to 8%. That asymmetry illustrates positive convexity.']
],
m4:[
 'What the inflation floor protects','dollars of principal',
 'An inflation-linked Treasury began with $1,000 face value. A second buyer paid $1,080. After an initial 5% increase, what happens if prices turn down? Ignore coupons and index timing lags.',
 ['Issue','First reset','Later reset','Repayment'],
 ['Prices keep rising',[1000,1050,1080,1100],[
  'The original face value is $1,000. This is the reference for the repayment floor.',
  'The price index is 5% above its starting value. The adjusted principal is $1,050.',
  'The index now stands 8% above its starting point. Use $1,000 × 1.08, giving $1,080.',
  'The index ends 10% higher. The Treasury pays $1,100 of principal. The second buyer compares that with $1,080 paid.']],
 ['Prices fall back',[1000,1050,980,1000],[
  'Start at the same $1,000 face value.',
  'An early increase lifts the adjusted amount to $1,050. That higher number can still fall.',
  'The index drops to 98% of its original level. During the term, adjusted principal can fall to $980.',
  'If the index stays there, the original face-value floor raises repayment to $1,000. That is $80 below the later buyer’s cost.']],
 ['The floor has a date','At maturity, a Treasury Inflation-Protected Security pays the larger of original and inflation-adjusted principal. A sale before then uses market prices, which can fall when real yields rise. The maturity floor protects the original principal amount. A premium paid to another investor sits outside that protection. Include all coupons when calculating an actual return.']
],
m5:[
 'Which loan sets the middle dollar?','annual rate in %',
 'Watch a simplified overnight benchmark as new loans arrive. Each batch joins everything already recorded. Count dollars from the cheapest rate upward until half the cash is covered.',
 ['Open','Batch 2','Batch 3','Close'],
 ['Big late loan',[4,4.1,4.1,4.3],[
  '$20 million trades at 4%. Every dollar so far has the same rate.',
  'Add $50 million at 4.10%. Half of $70 million is $35 million. The first $20 million is too little, so the middle falls in the new batch.',
  'A $10 million trade at 5% looks dramatic. The middle of $80 million is still in the 4.10% group.',
  'Add $100 million at 4.30%. The middle is now $90 million. Only $70 million sits below 4.30%, so the rate moves there.']],
 ['Small late loan',[4,4.1,4.1,4.1],[
  'Start with $20 million at 4%.',
  'Adding $50 million at 4.10% puts the $35 million midpoint inside that group.',
  'Another $10 million at 5% is too small to shift the middle dollar.',
  'Only $5 million arrives at 4.30%. Half of $85 million is $42.5 million. The largest existing group still contains the midpoint.']],
 ['Median versus the most expensive loan','An institution could face severe funding pressure while the published middle rate barely moves. Compare upper percentiles and total traded dollars to see what a single benchmark hides. In real SOFR data, eligible transactions come from specific Treasury-backed funding markets and some trades are filtered before the volume-weighted median is calculated.']
],
m6:[
 'A scarce Treasury changes the repo rate','specific repo rate in %',
 'General collateral earns 4.50% throughout. A fund needs one exact Treasury to deliver. How much interest might it give up on a cash loan to obtain that security temporarily?',
 ['Monday','Tuesday','Wednesday','Thursday'],
 ['Hard to borrow',[4.5,4.1,3.3,4.4],[
  'The specific bond is easy to find. The fund can lend cash at the ordinary 4.50% rate.',
  'Demand for this bond rises. The fund accepts 4.10% on cash, giving up 40 basis points of annual interest.',
  'At 3.30%, the annual gap is 1.20 percentage points. On $3.6 million for one day, that sacrifice is $120 using a 360-day year.',
  'More of the bond becomes available. The gap shrinks to 10 basis points even though the policy backdrop never changed.']],
 ['Plenty available',[4.5,4.49,4.5,4.48],[
  'The same general collateral rate starts the comparison.',
  'Many holders are willing to lend this security. A one-basis-point reduction attracts a willing counterparty.',
  'The specific and general rates match. No extra interest is sacrificed today.',
  'A two-basis-point difference costs only $2 overnight on $3.6 million. The security remained relatively easy to obtain.']],
 ['Read the transaction from both sides','The fund supplies cash and receives the desired security. Its counterparty supplies that security and gets relatively cheap cash. Both can benefit from a lower rate for this particular bond. Separate a shortage of a security from a shortage of cash by comparing specific rates, broad collateral rates and unsecured funding over the same dates.']
],
m7:[
 'Same slope, different borrowing costs','10-year minus 2-year spread in basis points',
 'The two-year starts at 4.50% and the ten-year at 4%. Compare two ways the curve can move from inverted to upward sloping. Does the ten-year have to rise?',
 ['Start','Week 1','Week 2','Week 3'],
 ['Short end falls',[-50,-25,0,30],[
  'Subtract 4.50% from 4%. The difference is −0.50 percentage point, or −50 basis points.',
  'The two-year falls to 4.25% while the ten-year stays at 4%. The inversion narrows to 25 basis points.',
  'Both yield 4%. The spread is zero even though every borrower still faces a positive interest rate.',
  'The two-year falls to 3.70%. The gap ends at +30. This steepening came entirely from lower short yields.']],
 ['Long end rises',[-50,-20,10,30],[
  'The same starting inversion puts the two-year 50 basis points above the ten-year.',
  'The ten-year rises to 4.30%. The two-year holds at 4.50%, giving −20 basis points.',
  'At 4.60% on the ten-year, the gap becomes +10. Longer borrowing has become more expensive.',
  'The ten-year reaches 4.80%. The final +30 spread matches the other path, but the ten-year itself is 80 basis points higher.']],
 ['Slope and level tell different stories','A yield curve can move up or down as a whole without changing its slope. A widening long-minus-short gap driven by falling short yields is a bull steepener. One driven by rising long yields is a bear steepener. Bull and bear here refer to bond prices. They supply no automatic verdict about technology stocks.']
],
m8:[
 'Clear a Treasury note auction','billions of dollars awarded so far',
 'There is $100 billion for competitive bidders after other awards. Walk up through the requested yields, starting with the cheapest for Treasury. At which yield does the money run out?',
 ['4.00%','4.01%','4.02%','4.03%'],
 ['More low bids',[25,70,100,100],[
  'Bidders willing to accept 4% request $25 billion. Award that amount first.',
  'The next group asks for $45 billion at 4.01%. Total awards reach $70 billion.',
  'At 4.02%, requests total $60 billion but only $30 billion remains. This group gets half of what it requested.',
  'Nothing remains at 4.03%. The clearing yield is 4.02%. Even the first bidders pay the single price corresponding to that yield.']],
 ['More high bids',[10,30,70,100],[
  'Just $10 billion is requested at 4%. Most of the sale is still open.',
  'Another $20 billion accepts 4.01%, taking awards to $30 billion.',
  'Award the entire $40 billion at 4.02%. Treasury still needs $30 billion.',
  'At 4.03%, $60 billion competes for $30 billion. Half is awarded. Everyone who won gets the price based on 4.03%.']],
 ['Partial fills at the high yield','The final accepted yield is the stop. When several bids tie there, remaining supply is shared proportionally, subject to official rounding and award rules. A request for $2 million in either half-filled group would receive about $1 million. A one-basis-point difference in the stop affects pricing for the entire sale.'],
 ['TreasuryDirect · Auction awards under section 356.20','https://www.treasurydirect.gov/files/laws-and-regulations/auction-regulations-uoc/treasury-auction-rules.pdf#page=24']
],
'e-fiscal':[
 'Follow the government cash account','billions of dollars in cash',
 'Start with $50 billion. Collect $80 billion in taxes, spend $100 billion and repay $30 billion of maturing debt. How much must be borrowed to finish with a cash buffer?',
 ['Start','Taxes','Outflows','New debt'],
 ['Restore $50bn',[50,130,0,50],[
  'The Treasury begins with $50 billion available to pay bills.',
  'Tax receipts add $80 billion, lifting the balance to $130 billion.',
  'Spending uses $100 billion. Repaying old principal uses $30 billion more. In this simplified sequence nothing remains.',
  'Borrow $50 billion to restore the buffer. Of that, $30 billion replaces maturing debt. Net borrowing is $20 billion.']],
 ['Build to $80bn',[50,130,0,80],[
  'The initial cash balance is unchanged.',
  'The same $80 billion of receipts arrives.',
  'After identical spending and principal payments, the balance again reaches zero.',
  'Raising $80 billion leaves a larger buffer. Subtract $30 billion of replaced debt to get $50 billion of net borrowing, despite the same $20 billion deficit.']],
 ['Three different numbers','A budget deficit compares spending with receipts. Net borrowing also reflects a decision to build or run down cash. Gross issuance additionally replaces maturing principal. The sequence here groups transactions for clarity. Treasury can borrow before payments fall due. Real financing tables also account for other sources of cash and differences in timing.']
],
'e-term':[
 'Can a hedged position run out of cash?','thousands of dollars of free cash',
 'A fund owns a Treasury bond and has sold a related futures contract. Start with $12,000 free. Suppose the bond’s gains offset futures losses on paper. What happens if the futures losses must be paid in cash first?',
 ['Start','Day 1','Day 2','Day 3'],
 ['No extra cash',[12,8,2,-3],[
  'The bond is pledged to a lender. Its market value and immediately spendable cash are different things.',
  'The futures price rises. The short side pays $4,000 in daily settlement, leaving $8,000.',
  'Another $6,000 payment leaves only $2,000. The bond gained value, but the fund has yet to turn that gain into cash.',
  'A $5,000 payment is due. The negative reading means a $3,000 shortfall. The fund needs financing or must reduce the position.']],
 ['Funding available',[12,8,10,5],[
  'Begin with identical positions and free cash.',
  'Pay the same $4,000 futures loss.',
  'After paying $6,000, draw $8,000 from a committed credit line. Available cash rises to $10,000.',
  'Pay $5,000 and retain $5,000. The fund still owes the lender $8,000 plus any interest. Borrowing bought time.']],
 ['A hedge can leave funding risk','Daily futures settlement moves actual money. A cash bond can appreciate without immediately releasing usable cash, particularly if already pledged. Even closely offsetting positions can therefore require a large liquidity buffer. Actual trades also face differences in which bond is delivered, the size of the hedge, financing rates and collateral requirements.']
],
m9:[
 'Is a rate hold getting tighter?','percentage points above estimated neutral',
 'A central bank holds its policy rate at 4%. Assume a 1% neutral real rate. Subtract expected inflation, then subtract 1%. What changes if people revise their expectations?',
 ['Decision','Month 1','Month 2','Month 3'],
 ['Inflation cools',[0,0.5,1,1.5],[
  'Expected inflation starts at 3%. The rough real cost is 4 − 3 = 1%, equal to neutral.',
  'Expectations fall to 2.5%. The real rate rises to 1.5%, half a point above neutral.',
  'At 2% expected inflation, borrowing costs roughly 2% in purchasing power, a full point above neutral.',
  'At 1.5%, the gap reaches +1.5 points. A steady headline rate can become increasingly restrictive.']],
 ['Inflation heats up',[0,-0.25,-0.5,-1],[
  'Start with the same 3% expected inflation and a zero gap.',
  'At 3.25% expected inflation the approximate real rate falls to 0.75%, below neutral.',
  'Expected inflation reaches 3.5%. Now the gap is 4 − 3.5 − 1 = −0.5 point.',
  'If expected inflation reaches 4%, the approximate real rate is zero. Policy looks a point below neutral despite the unchanged decision.']],
 ['Which inflation number belongs here?','A borrower choosing a loan cares about purchasing power over the coming loan period. Use expected inflation for that horizon to estimate the decision they face. Use actual inflation afterward to measure the outcome. Neutral itself is estimated, so a small calculated gap can change sign under another reasonable estimate.']
],
m10:[
 'Watch a yen loan through time','thousands of yen of net gain',
 'Borrow ¥1.5 million at 1%, convert at ¥150 per dollar and invest $10,000 at 5%. Use simple interest on both sides. What is left if you close at each checkpoint, before costs?',
 ['Start','4 months','8 months','1 year'],
 ['Yen stays put',[0,20,40,60],[
  'The dollar asset converts back to exactly the yen borrowed. Net gain starts at zero.',
  'Dollar interest is worth ¥25,000. Yen interest owed is ¥5,000. The difference is ¥20,000.',
  'Two thirds of the year produces ¥50,000 of interest against ¥10,000 owed.',
  'The dollar balance is $10,500. At 150 it buys ¥1,575,000. Repay ¥1,515,000 and retain ¥60,000.']],
 ['Yen strengthens',[0,20,9,-45],[
  'The same dollar asset starts at ¥1.5 million.',
  'The rate remains 150. Net gain reaches ¥20,000.',
  'At 147 yen per dollar, about $10,333.33 converts to ¥1,519,000. Subtract ¥1,510,000 owed. Only ¥9,000 remains.',
  'At 140, $10,500 buys ¥1,470,000. The loan needs ¥1,515,000. The interest advantage has become a ¥45,000 loss.']],
 ['Find the exchange rate that wipes out carry','At year end divide the yen repayment by the dollar balance. ¥1,515,000 ÷ $10,500 gives about ¥144.29 per dollar. Below that rate the dollars buy too few yen to repay the loan. With only ¥150,000 of separate equity supporting the trade, a ¥45,000 loss consumes 30% of that cushion.']
],
'e-global':[
 'When overseas costs cushion a currency shock','thousands of US dollars of profit',
 'A US firm earns €100,000 in sales each month. Compare paying €70,000 in costs abroad with paying $77,000 at home. As each euro buys fewer dollars, which business keeps more profit?',
 ['$1.10/€','$1.05/€','$1.00/€','$0.95/€'],
 ['Costs in euros',[33,31.5,30,28.5],[
  'Sales less expenses leave €30,000. At $1.10 per euro that becomes $33,000.',
  'Both sales and costs translate into fewer dollars. Only the €30,000 difference remains exposed.',
  'At one dollar per euro, the profit is $30,000.',
  'At $0.95 per euro the same €30,000 becomes $28,500. Dollar profit has fallen $4,500.']],
 ['Costs in dollars',[33,28,23,18],[
  'Convert €100,000 into $110,000, then subtract $77,000. The starting profit is identical.',
  'Dollar sales fall to $105,000. Costs stay at $77,000, leaving $28,000.',
  'At parity the firm earns $100,000 and keeps $23,000.',
  'Sales fall to $95,000. Profit ends at $18,000, a $15,000 decline. The currency hit the entire revenue stream.']],
 ['A natural currency hedge','Match receipts and bills by currency and payment date. Euro expenses offset part of euro sales without a separate financial contract. Only the unmatched balance needs conversion in this example. A company can still face changes in customer demand, import costs, timing and any currency contracts it already signed.']
],
m11:[
 'A debt bill resets in pieces','millions of dollars of annual interest',
 'A company owes $100 million at 4% in four equal fixed-rate loans. One loan expires each year. Compare replacements at 7% or 3%. The line shows annual interest at the new rates after each refinancing.',
 ['Before','Year 1','Year 2','Year 3'],
 ['Refinance at 7%',[4,4.75,5.5,6.25],[
  'Four loans of $25 million each cost $1 million apiece every year.',
  'The first $25 million now costs $1.75 million. The other three still cost $1 million each.',
  'Two old and two new loans cost $2 million plus $3.5 million.',
  'Three loans now cost 7%. Total annual interest is $6.25 million. The fourth loan still has its old rate.']],
 ['Refinance at 3%',[4,3.75,3.5,3.25],[
  'The same four loans cost $4 million a year before any replacement.',
  'One loan now costs $750,000. The company saves $250,000 a year.',
  'Two cheaper loans cut the annual bill by $500,000 compared with the starting point.',
  'Three replacements leave a $3.25 million annual bill. Lower market rates reached the company gradually.']],
 ['Read the maturity schedule','Ask how much debt expires soon and whether it pays fixed or floating interest. If all four loans had matured together, the annual bill could jump straight from $4 million to $7 million. A cluster of upcoming repayments is often called a maturity wall. Cash reserves and access to new lenders matter alongside quoted yields.']
],
'e-balance':[
 'Who paid for the new Treasury bills?','billions of dollars of bank reserves',
 'Begin with $1,000 billion of reserves at the Fed. Treasury raises $60 billion and later spends it. Hold the Fed’s assets and all unrelated flows fixed. Does the buyer’s source of cash matter?',
 ['Before','Bill sale','Spend $20bn','Spend $40bn'],
 ['Bank deposits',[1000,940,960,1000],[
  'Investors hold deposits at commercial banks. Their banks hold reserves at the Fed.',
  'Buyers pay from deposits. Their banks transfer $60 billion in reserves into Treasury’s Fed account. Reserves fall by $60 billion.',
  'Treasury pays suppliers. Their banks receive $20 billion in reserves and credit the suppliers’ deposits.',
  'The remaining $40 billion returns to banks. Reserves finish where they started, even though new bills remain outstanding.']],
 ['Fed reverse repos',[1000,1000,1020,1060],[
  'This time money funds plan to shift $60 billion they had parked in the Fed’s overnight reverse repo facility.',
  'The facility balance drops $60 billion and Treasury’s balance rises $60 billion. Net reserve change after both settlements is zero.',
  'Treasury spending adds $20 billion in reserves to recipients’ banks.',
  'After the remaining payments, reserves are $60 billion above the start. The reverse repo balance is $60 billion lower.']],
 ['Follow the source of the cash','Look at both the auction settlement and the spending that follows. One route moves funds out of deposits, while the other shifts an existing Fed liability into a different account. Real buyers use a mix. Comparing balance sheets on two dates can hide the intervening shortage or surplus that affected funding during the week.']
],
'e-conditions':[
 'Is credit tighter than the economy suggests?','index units',
 'Compare a broad financial conditions reading with a version adjusted for economic activity and inflation. Both paths describe the same illustrative four weeks. Zero has a different reference in each.',
 ['Week 1','Week 2','Week 3','Week 4'],
 ['Broad index',[-0.6,-0.4,-0.2,-0.1],[
  'A negative National Financial Conditions Index means financing is looser than its historical average.',
  'The index rises by 0.2. It has tightened since last week, even though its level remains below zero.',
  'Another 0.2 increase leaves only a small gap below the long-run average.',
  'The reading is still negative. A single snapshot would miss half an index unit of tightening across the month.']],
 ['Adjusted index',[-0.2,0.05,0.25,0.35],[
  'Conditions are initially a little looser than the prevailing economic backdrop would suggest.',
  'A small positive reading means conditions are now slightly tighter than expected given the economy.',
  'The gap widens. Examine risk premiums, lending standards and leverage for possible reasons.',
  'Even though the broad index remains below zero, adjusted conditions look unusually tight relative to the current backdrop.']],
 ['What the adjustment removes','The Chicago Fed’s adjusted index accounts for the part of financial conditions associated with current economic conditions. That changes the comparison you are making. A reading of +0.35 represents index units, not a 35% increase in a borrower’s interest rate. Check actual loan terms separately and compare readings from the same publication date.']
],
m12:[
 'When does the rate change reach a family?','monthly interest in dollars',
 'Two households each owe $120,000. Compare an immediately resetting interest-only loan with a rate fixed until renewal. The available annual rate rises from 3% to 6%. Ignore fees and principal payments.',
 ['Before','Month 1','Month 6','Renewal'],
 ['Immediate reset',[300,600,600,600],[
  'At 3%, annual interest is $3,600. Divide by twelve to get $300 each month.',
  'The new 6% rate doubles monthly interest. With income unchanged, the household has $300 less to spend or save.',
  'After six full months at the higher rate the extra cost totals $1,800.',
  'The loan already reflected 6%. With the available rate unchanged, renewal adds no further increase.']],
 ['Fixed until renewal',[300,300,300,600],[
  'The family signs the same original 3% rate.',
  'New loans cost 6%, but the existing contract still requires $300 of monthly interest.',
  'There has been no direct payment increase yet. The family may nevertheless save ahead of renewal.',
  'At renewal the family accepts the 6% rate and now pays $600. The same shock arrived much later.']],
 ['Why policy has a lag','Policy affects market rates through expectations and funding conditions. Assume here that the loan rate has already changed. The next delay comes from when contracts reset. A borrower with a long fixed term could be insulated for years. Savers receiving higher deposit income may respond differently, so the total spending effect depends on who owes and who owns.']
],
m13:[
 'Read a meeting in separate windows','two-year Treasury yield in %',
 'The committee leaves rates unchanged as expected. Follow the same two-year Treasury quote through the statement, projections and press conference. Which news actually changes the closing yield?',
 ['Before','Release','Remarks','Questions'],
 ['Guidance holds',[4,4.12,4.15,4.18],[
  'A hold is widely expected. Record the starting yield before reading the statement.',
  'The rate is unchanged, but projected future rates are higher than expected. The yield jumps 12 basis points.',
  'Opening remarks stress persistent inflation. The yield adds another 3 basis points.',
  'Answers reinforce a longer wait for cuts. The net change is +18 basis points despite no immediate rate change.']],
 ['Guidance softens',[4,4.12,4.04,3.96],[
  'Begin with the same expectation and starting yield.',
  'The same release produces the same 12-basis-point rise. At this point both interpretations are possible.',
  'The chair emphasizes that the projections depend on uncertain assumptions. The yield gives back 8 basis points.',
  'Answers emphasize employment risks. The final reading is 4 basis points below the start, reversing the first move.']],
 ['Separate the decision from the path','A two-year yield can react to many future decisions. Log the release and press conference separately. On projection days the dots and statement can arrive together, so one quote cannot isolate their separate effects. These two scenarios illustrate possible interpretations. A yield move alone cannot identify the exact words that caused it.'],
 ['Federal Reserve · Statements, press conferences and changes in market prices','https://www.federalreserve.gov/econres/feds/files/2026029pap.pdf']
],
'e-stir':[
 'Why a late meeting barely moves the quote','fed funds futures price',
 'The effective overnight rate starts at 4.50%. In a 30-day contract month, compare a possible quarter-point cut affecting either 20 or 10 calendar days. Assume only a cut or a hold, with no risk premium.',
 ['0% chance','30% chance','60% chance','90% chance'],
 ['20 days affected',[95.5,95.55,95.6,95.65],[
  'No cut means a 4.50% monthly average. Subtract it from 100 to get 95.50.',
  'Multiply 0.25 point by 30% and by 20 ÷ 30. The monthly rate falls 0.05 point, lifting price to 95.55.',
  'A 60% probability doubles the expected monthly effect to 0.10 point. Price reaches 95.60.',
  'At 90%, the expected monthly rate is 4.35%. Price has risen 0.15 point since the first estimate.']],
 ['10 days affected',[95.5,95.525,95.55,95.575],[
  'A hold throughout the month gives the same starting price.',
  'Weight the possible cut by only 10 ÷ 30. At a 30% chance, the monthly rate falls just 0.025 point.',
  'The 60% scenario gives 95.55. That same quote meant only 30% with the earlier meeting.',
  'At 90%, the price rise is 0.075 point, exactly half the change in the earlier-meeting example.']],
 ['Why the calendar changes the signal','A late decision affects fewer days in the monthly average. Working backward from the quote therefore magnifies small pricing errors. With ten days affected, a one-basis-point error in the monthly rate becomes three basis points in the later rate. That is twelve percentage points of probability under a two-outcome, 25-basis-point model.']
],
m14:[
 'Same final CPI, different recent momentum','consumer price index level',
 'Two price indexes begin at 100 and end at 101.2 after three months. Imagine the numbers are seasonally adjusted. Which one is still climbing rapidly at the end?',
 ['Start','Month 1','Month 2','Month 3'],
 ['One early jump',[100,101,101.2,101.2],[
  'The starting basket costs 100 index units.',
  'A one-time price shock lifts the basket by 1%.',
  'The next increase is 0.2 ÷ 101, about 0.20%. Price growth has slowed considerably.',
  'The monthly change is zero. Prices stayed higher, yet the latest month added no inflation.']],
 ['Repeated increases',[100,100.4,100.8,101.2],[
  'The initial basket has exactly the same value.',
  'The first increase is 0.4%, smaller than the shock in the other path.',
  'Another 0.4 index point adds about 0.40% to the new level.',
  'The latest monthly change is 0.4 ÷ 100.8, about 0.397%. The same three-month increase hides continuing momentum.']],
 ['Annualized momentum and its limits','Both three-month changes equal 1.2%. If that pace repeated for four quarters, compounding gives (1.012⁴ − 1) × 100, about 4.89%. The calculation deliberately ignores how the increase was distributed inside the quarter. Compare several horizons and the components before describing momentum. Annualizing a single noisy month can exaggerate a temporary shock.']
],
'e-pce':[
 'Two baskets, one medical price shock','cumulative inflation in %',
 'Imagine medical care costs 10% of a household-paid basket and 20% of a broader basket. Other items stay flat. Move medical prices above their starting level. Use fixed weights for this illustration.',
 ['Start','Care +2%','Care +5%','Care +8%'],
 ['10% weight',[0,0.2,0.5,0.8],[
  'All prices start at their base levels.',
  'A 2% increase on one tenth of spending raises the total basket cost by 0.2%.',
  'Medical prices now stand 5% above the start. The total price increase is 0.10 × 5% = 0.5%.',
  'An 8% rise in care adds 0.8 percentage point to total inflation in this basket.']],
 ['20% weight',[0,0.4,1,1.6],[
  'Including spending by others on behalf of households gives medical care a larger share in this example.',
  'An identical 2% rise affects one fifth of spending and adds 0.4 percentage point.',
  'At 5% above the base, the medical category alone accounts for 1% total inflation.',
  'The broader basket rises 1.6%. The difference of 0.8 percentage point came entirely from weights.']],
 ['Reconcile two inflation reports','The Bureau of Economic Analysis groups differences between CPI and PCE into several sources. Scope asks which purchases enter. Weight asks how much each counts. Formula asks how changes are combined. Other differences can involve seasonal adjustment or price data. The replay isolates weights. Official shares vary, and the real indexes use more elaborate calculations.']
],
'e-gdp':[
 'Output slows while shelves keep filling','units produced per quarter',
 'A tiny domestic economy sells 100 units each quarter at a constant price of $1. Everything else produced goes into storage. Can output fall while inventories still grow?',
 ['Quarter 1','Quarter 2','Quarter 3','Quarter 4'],
 ['Build slows',[100,120,110,105],[
  'Produce 100 and sell 100. Inventory stays unchanged.',
  'Produce 120 and sell 100. The warehouse gains 20 units, so output exceeds final sales by 20.',
  'Add another 10 units to storage. The warehouse is fuller, but production has fallen from 120 to 110.',
  'Add just five more. Production falls to 105 while the warehouse now holds 35 extra units.']],
 ['Build accelerates',[100,105,115,130],[
  'Start with the same 100 sales and no addition to storage.',
  'Produce 105 and put five in the warehouse.',
  'Produce 115. Storage gains 15 more, so production increased by ten despite unchanged sales.',
  'Another 30 go into storage. Production reaches 130 and the warehouse holds 50 extra units. Will buyers eventually take them?']],
 ['A change in the change','The stock is what sits in storage. Inventory investment is how much that stock changed during the quarter. To understand its contribution to growth, compare this quarter’s addition with last quarter’s addition. A smaller buildup can subtract from growth. Ask whether the buildup was planned or whether sales disappointed.'],
 ['BEA · National accounts handbook, chapter 7 on inventory investment','https://www.bea.gov/resources/methodologies/nipa-handbook/pdf/chapter-07.pdf#page=4']
],
'e-ism':[
 'Which factories are driving the average?','manufacturing PMI points',
 'The manufacturing purchasing managers’ index averages five equally weighted components. Start all at 50 and keep employment and inventories there. Can two identical headlines tell different stories?',
 ['Start','Month 1','Month 2','Month 3'],
 ['Demand improves',[50,51,52,53],[
  'With five readings of 50 the headline is 50.',
  'New orders rise to 55. Five extra points divided across five components lift the index to 51.',
  'Production catches up at 55 while orders stay at 55. Ten extra points lift the average to 52.',
  'Orders reach 60 and production holds at 55. Fifteen extra points give 53, with supplier deliveries still at 50.']],
 ['Shipments delayed',[50,52,54,53],[
  'The same five components start at 50.',
  'A bottleneck pushes supplier deliveries to 60. This component rises when more firms report slower deliveries. The headline reaches 52.',
  'Deliveries rise to 70. Every other component stays at 50. The average is now 54.',
  'Deliveries ease to 65. The headline ends at 53 even though new orders and production have shown no improvement.']],
 ['When the two lines meet','Identical index values can come from entirely different components. Read orders alongside production to see whether incoming work and current output are moving together. Then inspect delivery times and the survey comments for disruptions. An index above 50 can reflect a mix of responses. Neither path tells you the exact number of goods manufactured.']
],
m15:[
 'The average wage rises without a raise','dollars per hour',
 'A business pays $20 or $40 an hour depending on the role. Everyone works equal hours. Start with 50 employees in each group. What happens to average hourly pay if the mix of jobs changes?',
 ['Start','Month 1','Month 2','Month 3'],
 ['Fewer $20 jobs',[30,31.11,32.5,34.29],[
  'Divide $3,000 in pay for one hour of work across 100 workers. Average pay is $30.',
  'Ten lower-paid jobs disappear. The remaining 90 workers earn $2,800 an hour together, or $31.11 each on average.',
  'Now 30 workers earn $20 and 50 earn $40. Divide $2,600 by 80 to get $32.50.',
  'Only 20 lower-paid jobs remain alongside 50 higher-paid jobs. The average rises to $34.29 while total hourly payroll falls to $2,400.']],
 ['Fewer $40 jobs',[30,28.89,27.5,25.71],[
  'Begin with the same $30 average.',
  'Ten higher-paid jobs disappear. Divide $2,600 by 90 workers to get $28.89.',
  'Fifty earn $20 and 30 earn $40. The hourly total of $2,200 divided by 80 gives $27.50.',
  'Twenty higher-paid jobs remain alongside 50 lower-paid jobs. The average falls to $25.71 even though nobody’s hourly rate changed.']],
 ['The composition effect','Average hourly earnings reflect both what jobs pay and which jobs supply the hours. Real payroll surveys weight by hours, so overtime and part-time shifts also matter. When an employment report shows fewer jobs alongside faster earnings growth, compare industry hours and pay within industries before concluding that individual raises accelerated.'],
 ['BLS · Employment composition and average hourly earnings','https://www.bls.gov/opub/mlr/2025/article/a-decomposition-of-ahe.htm']
],
'e-labour':[
 'Where did the vacancies go?','open jobs at month end',
 'A firm starts with 60 vacancies. It lists 10 more every month. Assume each opening disappears only when filled or withdrawn. Can falling vacancies mean either strong hiring or weak demand?',
 ['Start','Month 1','Month 2','Month 3'],
 ['Jobs filled',[60,50,40,30],[
  'Sixty roles are open and the firm is recruiting.',
  'Add ten postings and fill twenty roles. Fifty remain vacant.',
  'Ten more open and another twenty are filled. Forty vacancies remain.',
  'Repeating this leaves thirty openings. Sixty people have been hired across the three months.']],
 ['Jobs withdrawn',[60,45,45,30],[
  'The firm begins with the same sixty vacancies.',
  'Ten new positions appear. Five people join and management cancels twenty postings. Forty-five vacancies remain.',
  'Ten more open. Five are filled and five are withdrawn. The total stays at forty-five. Cumulative hiring is only ten.',
  'After ten postings, five hires and twenty withdrawals, thirty vacancies remain. Over all three months just fifteen people joined and forty-five positions were withdrawn.']],
 ['Vacancies, hires and net employment','A vacancy count is a snapshot. Hiring counts people joining during a period. To estimate a change in headcount, subtract separations from hires. Sixty hires with 55 departures add five workers. Fifteen hires with 25 departures lose ten. Actual survey records have timing differences, and roles filled within a month can escape both vacancy snapshots.']
],
'e-recession':[
 'How a spike enters and leaves the Sahm rule','percentage-point gap',
 'Unemployment has held at 4% for more than a year. The low three-month average stays at 4% throughout this replay. Follow the latest three-month average minus that low.',
 ['Baseline','Month 1','Month 2','Month 3'],
 ['One high month',[0,0.3,0.3,0.3],[
  'The latest average equals the previous low, giving a zero gap.',
  'Unemployment jumps to 4.9%. Average 4, 4 and 4.9 to get 4.3%. The gap is 0.3 point.',
  'Unemployment returns to 4%. The moving window still contains the spike, so the gap stays at 0.3.',
  'Another 4% month still leaves the spike in the window. One more 4% reading would remove it and return the gap to zero.']],
 ['Persistent rise',[0,0.1,0.3,0.6],[
  'The same history starts the comparison.',
  'A 4.3% reading lifts the three-month average to 4.1%. The gap is only 0.1 point.',
  'A 4.6% reading gives (4 + 4.3 + 4.6) ÷ 3 = 4.3%. The gap matches the one-month spike.',
  'A 4.9% reading lifts the mean to 4.6%. The 0.6-point gap crosses the 0.50-point threshold despite a quieter start.']],
 ['What a moving window remembers','A three-month average changes by one third of the difference between the incoming month and the month dropping out. The comparison low also rolls forward. If a very low past average leaves the twelve-month window, the measured gap can shrink even when current unemployment is unchanged. Check both sides of the subtraction.']
],
m16:[
 'When the forecast catches up','thousands of payroll jobs above forecast',
 'The first payroll estimate will eventually show 200,000 additional jobs. Replay two forecast histories against that fixed result. Only the last pre-release forecast is used to score the actual surprise.',
 ['Two weeks','One week','Prior day','Cutoff'],
 ['Forecast rises',[80,50,20,0],[
  'The early estimate is 120,000. Looking backward, that is 80,000 below the eventual report.',
  'Economists revise the estimate to 150,000. The remaining gap falls to 50,000.',
  'New evidence lifts the expectation to 180,000. Just 20,000 separates it from the eventual release.',
  'Consensus reaches 200,000 before publication. The first estimate matches it. Comparing against the oldest forecast would manufacture an 80,000 surprise.']],
 ['Forecast falls',[80,90,100,120],[
  'Start with the same 120,000 forecast.',
  'The forecast drops to 110,000. The hindsight gap grows to 90,000.',
  'At 100,000 expected jobs, the gap reaches 100,000.',
  'Consensus ends at 80,000. The same 200,000 first print now beats expectations by 120,000. Check wages and earlier revisions alongside it.']],
 ['Protect the information clock','The plotted gaps are visible only after publication. During a real replay, record each forecast with its timestamp, then hide the release until it arrives. Using the final revised payroll count as if traders had known it on release day introduces look-ahead bias. Keep the first estimate and later revisions in separate columns.']
],
'e-reaction':[
 'Did the first move survive?','NQ futures points from the starting quote',
 'NQ starts at 20,000 one minute before an inflation release. Use the same contract and midpoint throughout. Compare two sessions with the same initial fall. What would a five-minute study miss?',
 ['Before','+1 min','+5 min','+15 min'],
 ['Decline extends',[0,-40,-60,-100],[
  'Use 20,000 as the zero line. Record the pre-release forecast and the starting Treasury yield.',
  'The midpoint moves to 19,960. That is a 40-point drop or 0.20% of the starting level.',
  'At 19,940 the loss has reached 60 points. In this example Treasury yields also remain higher.',
  'The midpoint ends at 19,900. The 100-point loss is a simple return of −0.50%. The initial direction persisted.']],
 ['Decline reverses',[0,-40,-60,20],[
  'Use the same starting quote and clock.',
  'The identical 40-point drop leaves both paths plausible.',
  'The midpoint is again 19,940. No five-minute price comparison can distinguish the two endings yet.',
  'The quote recovers to 20,020 as yields retreat. That is an 80-point rebound from minute five and a 20-point gain from the original reference.']],
 ['Preselect the horizon and the benchmark','Choose a measurement window before seeing which chart looks more convincing. If normal sessions gained ten points from the same 20,000 start, the final moves relative to that baseline are −110 and +10 points. Across different starting prices use consistently defined returns instead. Midpoint changes omit execution costs and do not represent achievable fills.']
]
});
