/* Level 6: Professional trading and statistics */
L('p-expectancy', 6, 'Intermediate', ['m27'], 'R & Expectancy', 'R-Multiples, Expectancy and Win Rate', {
what: 'R is the money you planned to risk on a trade. An R-multiple is the result divided by R. Expectancy is the average result per trade. Win rate is the share of winners.',
how: ['A trade initially risking $50 that makes $100 is +2R; an exact stop fill before costs is −1R, but gaps or slippage can exceed it.', 'Expectancy combines how often you win with how much you win and lose.', 'A high win rate with large losses can lose money; a low one with large winners can make it.'],
why: 'It makes trades of different sizes comparable.',
math: ['R-multiple = profit ÷ planned risk.', 'Expectancy (R) = win% × average win R − loss% × average loss R.', 'Break-even win rate = 1 ÷ (1 + reward-to-risk).'],
eg: '40% winners at +2R, 60% losers at −1R: 0.8 − 0.6 = +0.2R per trade, before costs.',
nq: 'With a fixed dollar R, vary MNQ contracts to fit the stop width.',
use: 'Track expectancy per setup, not only overall.',
myth: '“90% win rate” says nothing without the size of losses.',
limits: 'It is a sample average, not a promise.',
fails: 'Keep initial planned risk as the denominator even if stops move; document changes and actual losses.',
ex: 'Win 70% at +0.5R, lose 30% at −1R. Expectancy?', ans: '0.35 − 0.30 = +0.05R: thin; costs may erase it.',
quiz: [['Break-even win rate at 2:1 reward is', ['33%', '50%', '67%'], 0, '1 ÷ 3.'], ['Risk $40, lose $40. R?', ['−1R', '+1R', '−40R'], 0, 'One unit.']],
read: ['vtharp'], demo: 'stats' });

L('p-pf', 6, 'Intermediate', ['p-expectancy'], 'Profit Factor & DD', 'Profit Factor and Maximum Drawdown', {
what: 'Profit factor is gross profit divided by gross loss. Maximum drawdown is the largest fall from an equity peak to a later low.',
how: ['Above 1 means profit before looking at the path.', 'Drawdown describes the pain and the account survival problem.', 'Recovering a loss needs a larger percentage gain.'],
why: 'Funded accounts fail on drawdown even with profitable systems.',
math: ['PF = Σ wins ÷ |Σ losses|.', 'Drawdown = (peak − trough) ÷ peak.', 'Gain needed = DD ÷ (1 − DD): 20% needs 25%, 50% needs 100%.'],
eg: 'Wins 3,000, losses 2,000: PF 1.5. Equity 10,000 → 11,500 → 9,775: drawdown 15%.',
nq: 'Check whether your firm trails drawdown intraday or end of day; the rule changes outcomes.',
use: 'Set a personal stop well inside the firm’s limit.',
myth: 'A very high PF on a few trades is usually luck.',
limits: 'Historical maximum drawdown is not an upper bound on future drawdown.',
fails: 'One outlier can make PF look strong.',
ex: 'Peak 5,000, trough 4,200. Drawdown?', ans: '16%.',
quiz: [['PF of 0.8 means', ['Losing', 'Winning', 'Break-even'], 0, 'Losses exceed profits.'], ['After −50% you need', ['+50%', '+100%', '+25%'], 1, 'Double.']],
read: ['vtharp'], demo: 'stats' });

L('p-ratios', 6, 'Advanced', ['p-pf'], 'Sharpe & Sortino', 'Sharpe and Sortino Ratios', {
what: 'Sharpe measures excess return per unit of total volatility. Sortino counts only downside deviation.',
how: ['Compute on returns over equal periods, such as daily.', 'Under independent, identically distributed daily returns, √252 is a common annualization convention; autocorrelation changes the scaling.', 'Sortino uses returns below a target, often zero.'],
why: 'The same profit with less variation is easier to scale and survive.',
math: ['Sharpe = (mean return − risk-free) ÷ standard deviation of period excess returns × √252 (assuming independent daily returns).', 'Sortino = (mean − target) ÷ √(mean of min(0, r − target)²) × √252.'],
eg: 'Daily mean 0.10%, stdev 1.0%, risk-free ignored: Sharpe = 0.1 × 15.87 = 1.59.',
nq: 'Use daily account returns, including no-trade days if part of the plan.',
use: 'Compare versions of one system over the same period.',
myth: 'A high Sharpe does not exclude a rare large loss.',
limits: 'Assumes returns are reasonably well described by mean and variance; short samples are very noisy.',
fails: 'Option selling can show a high Sharpe right before a crash.',
ex: 'Which ratio ignores upside variation?', ans: 'Sortino.',
quiz: [['Daily Sharpe is annualised by', ['√252', '252', '12'], 0, 'Square-root of time.'], ['Sortino penalises', ['Downside deviation', 'All deviation', 'Commissions'], 0, 'Downside only.']],
read: ['sharpe'], demo: 'stats' });

L('p-ruin', 6, 'Advanced', ['p-expectancy'], 'Risk of Ruin', 'Risk of Ruin and Position Risk', {
what: 'Risk of ruin is the probability of reaching a specified loss boundary over a stated horizon under a stated model.',
how: ['It falls with a larger edge and more risk units; it rises fast with bigger bets.', 'For an unlimited-horizon symmetric fixed-stake random walk with a finite starting bankroll and no upper stopping boundary, ruin is certain when p ≤ 0.5.', 'For a prop account, “ruin” is hitting the maximum loss limit, not zero.'],
why: 'Position size, not entries, usually decides survival.',
math: ['Unlimited-horizon independent fixed-size even-money bets, no upper boundary, p > 0.5, N whole units above a fixed loss floor: ruin = (q ÷ p)^N, q = 1 − p.', 'p = 0.55: 10 units → 13%; 20 units → 1.8%.', 'Losing streak of k has probability q^k at any given start.'],
eg: '$2,000 loss limit: risking $400 gives 5 units (ruin ≈ 37% at p = 0.55); $100 gives 20 units (≈ 1.8%).',
nq: 'MNQ allows small units; use them.',
use: 'Choose risk per trade so a normal losing streak is survivable.',
myth: 'A winning strategy can still be ruined by size.',
limits: 'The formula assumes independent, equal bets and a constant edge.',
fails: 'Loss clustering, fees, trailing floors and edge changes can make actual risk higher or lower than this model.',
ex: 'p = 0.6, 5 units. Ruin?', ans: '(0.4/0.6)^5 ≈ 13%.',
quiz: [['Doubling risk per trade does what to units?', ['Halves them', 'Doubles them', 'Nothing'], 0, 'Fewer units.'], ['With no edge, long-run ruin is', ['Very likely', 'Impossible', 'Zero'], 0, 'Random walk.']],
read: ['ruin'], demo: 'ruin' });

L('p-excursion', 6, 'Intermediate', ['p-expectancy'], 'MAE & MFE', 'Maximum Adverse and Favourable Excursion', {
what: 'MAE is the worst move against you during a trade. MFE is the best move in your favour.',
how: ['Log both for every trade in points or R.', 'Compare winners’ MAE with your stop: if winners rarely go past 0.6R against, the stop may be wider than needed.', 'Compare MFE with exits to see what is left behind.'],
why: 'It improves stops and targets with evidence.',
math: ['Long: MAE = max(0, entry − lowest price while open); MFE = max(0, highest price while open − entry). Reverse direction for shorts.', 'Capture ratio = realized profit ÷ MFE, using matching units; undefined when MFE = 0.'],
eg: 'Entry 21,000, low 20,985, high 21,060, exit 21,030: MAE 15, MFE 60, captured 50%.',
nq: 'Record in points and also relative to that day’s range.',
use: 'Test any change on new data before adopting it.',
myth: 'MFE is not money you could reliably have taken.',
limits: 'Order within a bar is unknown without finer data.',
fails: 'Fitting stops exactly to past MAE overfits.',
ex: 'Short at 500, high 508, low 470. MAE and MFE?', ans: 'MAE 8, MFE 30.',
quiz: [['MAE is', ['Worst adverse move', 'Average exit', 'Commission'], 0, 'Against you.'], ['Low capture ratio means', ['Exits give back much', 'Perfect exits', 'No trades'], 0, 'Profit left.']],
read: ['vtharp'], demo: 'stats' });

L('p-montecarlo', 6, 'Advanced', ['p-ruin', 'p-pf'], 'Monte Carlo', 'Monte Carlo Simulation', {
what: 'Monte Carlo repeats your results in many random orders or samples to show a range of possible paths.',
how: ['Take your list of R results.', 'Draw trades at random with replacement to make thousands of sequences.', 'Record ending result and maximum drawdown of each, then read percentiles.'],
why: 'Your one historical order is only one of many possible.',
math: ['95th percentile drawdown = the value only 5% of simulated paths exceed.'],
eg: 'Historical drawdown 6R, simulation median 7R and 95th percentile 13R: 13R is the model’s estimated 95th-percentile drawdown, not a guaranteed bound.',
nq: 'Convert R to dollars and compare with your prop limit.',
use: 'Size so the bad percentile still survives.',
myth: 'More simulations do not create more information than your sample holds.',
limits: 'Assumes trades are independent and the future resembles the sample.',
fails: 'A regime change invalidates the input.',
ex: 'Why can simulated drawdown exceed historical?', ans: 'Losses can cluster in other orders.',
quiz: [['Sampling with replacement means', ['A trade can be drawn again', 'Trades are deleted', 'Only winners'], 0, 'Bootstrap.'], ['It cannot fix', ['A small or biased sample', 'Random order', 'Percentiles'], 0, 'Input quality.']],
read: ['bootstrap'], demo: 'monte' });

L('p-testing', 6, 'Intermediate', ['p-expectancy'], 'Back & Forward Test', 'Backtesting and Forward Testing', {
what: 'A backtest applies fixed rules to past data. A forward test applies them to new data as it arrives, on paper or small size.',
how: ['Write rules so another person would take the same trades.', 'Include costs, slippage and realistic fills.', 'Keep part of the data unseen for a final out-of-sample check, then forward test.'],
why: 'It exposes weak ideas cheaply.',
math: ['Net result = gross − commissions − slippage.', 'Compare out-of-sample expectancy with in-sample; a large drop is a warning.'],
eg: '+0.30R in-sample, +0.05R out-of-sample, −0.02R after costs forward: not ready.',
nq: 'Include different regimes and the roll in NQ data.',
use: 'Set pass criteria before testing.',
myth: 'Replay with knowledge of the day is not a clean test.',
limits: 'Simulators assume fills that live queues may not give.',
fails: 'Look-ahead bias: using information not available at the time.',
ex: 'Name one look-ahead error.', ans: 'Using the day’s final POC at 10:00.',
quiz: [['Out-of-sample data is', ['Not used to design rules', 'The best trades', 'Random numbers'], 0, 'Untouched.'], ['Forward testing uses', ['New data', 'The same data again', 'No rules'], 0, 'Live conditions.']],
read: ['overfit'] });

L('p-sample', 6, 'Advanced', ['p-testing'], 'Sample & Significance', 'Sample Size and Statistical Significance', {
what: 'Sample size is the number of observations; dependence reduces effective information relative to an independent sample. Significance asks whether a result is larger than chance could plausibly produce.',
how: ['Uncertainty shrinks with the square root of the number of trades.', 'Compute a standard error and a confidence interval.', 'Testing many ideas makes some look significant by luck.'],
why: 'Twenty good trades prove very little.',
math: ['SE of mean = s ÷ √n.', 't = (sample mean − hypothesized mean) ÷ SE.', 'Approximate normal win-rate 95% interval (independent observations, adequate successes and failures; prefer Wilson for small/extreme samples) ≈ p ± 1.96·√(p(1−p)/n). p = 0.55, n = 50: 41% to 69%. n = 1,000: 52% to 58%.'],
eg: 'Mean +0.2R, s 1.5R, n 100: SE 0.15, t = 1.33: not convincing.',
nq: 'Trades in the same day or move are not independent.',
use: 'Report the interval, not only the point estimate.',
myth: 'Statistically significant does not mean large or durable.',
limits: 'Trading returns are fat-tailed and regimes shift, weakening textbook tests.',
fails: 'Choosing the test after seeing results.',
ex: 'How many times more trades to halve uncertainty?', ans: 'Four times.',
quiz: [['SE falls with', ['√n', 'n²', 'Win size'], 0, 'Square root.'], ['An interval including 50% means', ['A departure from 50% is not established by this interval', 'Proven edge', 'No trades'], 0, 'An interval including 50% does not establish a win-rate difference from 50%; profitability also depends on payoff and costs.']],
read: ['nist'] });

L('p-overfit', 6, 'Advanced', ['p-sample'], 'Overfitting', 'Overfitting and Curve Fitting', {
what: 'Overfitting is tuning rules to the noise of past data. Curve fitting is the same idea when parameters are adjusted until the equity line looks good.',
how: ['Each added filter removes some losers you already know about.', 'With enough combinations one will look excellent by chance.', 'Robust rules still work when parameters move a little.'],
why: 'It is the commonest reason a great backtest fails live.',
math: ['Chance of at least one false positive in k independent tests at 5%: 1 − 0.95^k. For 20: 64%.'],
eg: 'A stop of 17.25 points works but 16 and 19 lose: a fitted spike, not an edge.',
nq: 'Time-of-day and level filters are easy to over-tune.',
use: 'Keep few parameters, demand a logical reason, test neighbours.',
myth: 'More complexity is not more professional.',
limits: 'No test proves a strategy is not overfit.',
fails: 'Re-using the “unseen” data after each change makes it seen.',
ex: 'Which is more robust: works from 10–14, or only at 12?', ans: 'Works from 10–14.',
quiz: [['A sign of overfitting', ['Performance collapses with small parameter changes', 'Stable results', 'Few rules'], 0, 'Fragile.'], ['Testing many variants', ['Raises false discoveries', 'Lowers them', 'No effect'], 0, 'Multiple testing.']],
read: ['overfit'] });

L('p-execution', 6, 'Intermediate', ['f-liquidity'], 'Costs & Execution', 'Commissions, Slippage and Execution Quality', {
what: 'Execution quality is how close your fills are to your intended prices, after all costs.',
how: ['Round-trip cost = commission and fees both sides plus slippage.', 'Frequent small targets feel costs most.', 'Log intended and actual prices.'],
why: 'Costs are certain; edge is not.',
math: ['Cost in R = total cost ÷ planned risk.', '$1.30 fees + 2 ticks × $0.50 = $2.30 on 1 MNQ; risk $20 means 0.115R per trade.'],
eg: 'Gross expectancy +0.15R less 0.115R cost leaves +0.035R.',
nq: 'Use your broker’s real MNQ fee; the figure above is only an example.',
use: 'Cut trades whose target is small relative to cost.',
myth: 'Micros are not cheaper per unit of exposure.',
limits: 'Slippage varies with volatility and size.',
fails: 'Backtests with zero slippage.',
ex: 'Cost $3, risk $60. Cost in R?', ans: '0.05R.',
quiz: [['Costs hurt most with', ['Many small-target trades', 'Rare large targets', 'No trades'], 0, 'Fixed cost per trade.'], ['Slippage is', ['Expected vs actual fill', 'A tax form', 'Margin'], 0, 'Fill difference.']],
read: ['cmeFaq'] });

L('p-scaling', 6, 'Intermediate', ['p-expectancy'], 'Scaling In & Out', 'Scaling In and Out of Positions', {
what: 'Scaling in adds contracts in stages. Scaling out closes in parts.',
how: ['Define total risk before the first entry.', 'Adding to a winner raises average price; adding to a loser raises risk when the idea is doing worse.', 'Partial exits smooth results but usually reduce the average winner.'],
why: 'It changes both expectancy and variability.',
math: ['Average price = Σ(price × qty) ÷ Σ qty.', 'Half off at +1R and half at +3R = +2R. Stopped after first half at breakeven = +0.5R.'],
eg: 'Buy 1 at 21,000 and 1 at 21,020: average 21,010; a stop at 20,990 risks 20 points × 2 × $2 = $80.',
nq: 'MNQ makes partials possible on small accounts.',
use: 'Backtest the management rule, not only the entry.',
myth: 'Taking partials is not automatically safer for the account.',
limits: 'Needs at least two contracts.',
fails: 'Averaging down without a plan can breach loss limits in one move.',
ex: '2 lots: exit one at +1R, other at −1R. Result per full risk?', ans: '0R.',
quiz: [['Adding to a loser', ['Increases exposure', 'Cuts risk', 'Is free'], 0, 'More contracts.'], ['Partials tend to', ['Reduce the average winner', 'Always raise expectancy', 'Remove costs'], 0, 'Trade-off.']],
read: ['vtharp'] });

L('p-biases', 6, 'Beginner', ['m27'], 'Psychology & Biases', 'Trading Psychology, Biases, Revenge and Overtrading', {
what: 'Cognitive biases are predictable errors in judgment. Revenge trading is trading to win back a loss. Overtrading is taking trades outside the plan or beyond capacity.',
how: ['Loss aversion: losses loom larger than equivalent gains; selling winners early and holding losers is the related disposition effect.', 'Confirmation, recency and hindsight bias distort what you see and remember.', 'A loss creates urgency, urgency lowers standards, standards cause more losses.'],
why: 'A tested edge is useless if it is not followed.',
math: ['Track rule-following: trades that met all rules ÷ all trades.', 'Compare expectancy of planned versus unplanned trades.'],
eg: 'Planned trades +0.2R, unplanned −0.6R: the leak is discipline, not the setup.',
nq: 'Speed and size make impulsive NQ trades expensive quickly.',
use: 'Set a daily loss stop, maximum trades and a cool-off written in advance.',
myth: 'Willpower alone is not a risk control.',
limits: 'Naming a bias does not remove it.',
fails: 'Limits you can override in the moment.',
ex: 'Write three hard rules for after two losses.', ans: 'For example: stop for 20 minutes, no size increase, only A-setups.',
quiz: [['Loss aversion often causes', ['Holding losers too long', 'No losses', 'Lower costs'], 0, 'Avoiding the realised loss.'], ['A useful safeguard is', ['A pre-set daily stop', 'Doubling size', 'Removing stops'], 0, 'Decided while calm.']],
read: ['kahneman'] });

L('p-review', 6, 'Intermediate', ['p-sample', 'm29'], 'Session & Regime', 'Session and Market-Regime Performance Analysis', {
what: 'It breaks your results down by time of day, weekday, news days and market condition.',
how: ['Tag each trade: session, setup, day type, volatility band, news.', 'Compute count, expectancy and drawdown per group.', 'Define regimes from information known before the trade.'],
why: 'An edge is often concentrated in certain conditions.',
math: ['Group expectancy = Σ R in group ÷ trades in group.'],
eg: '9:30–10:30: 80 trades +0.25R. After 11:00: 40 trades −0.20R. Test stopping at 11:00.',
nq: 'Split by VXN level and by trend versus balance days.',
use: 'Change one rule at a time and verify forward.',
myth: 'The best-looking small group is not a discovery.',
limits: 'Slicing many ways leaves tiny samples.',
fails: 'Labelling day type after the close and pretending it was known.',
ex: 'Group with 6 trades and +1R average. Act?', ans: 'No: too few.',
quiz: [['Regime labels must use', ['Information available beforehand', 'The day’s close', 'Guesses afterward'], 0, 'No look-ahead.'], ['More slices give', ['Smaller samples', 'More certainty', 'No change'], 0, 'Fewer per group.']],
read: ['nist'], demo: 'stats' });
