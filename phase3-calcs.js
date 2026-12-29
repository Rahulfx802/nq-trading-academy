/* NQ GDP Lab — Phase 3: 22 Professional Trading Calculators
   Pure client-side maths, zero external APIs. Every calculator includes
   inputs, units, formula, explanation, worked example, limitations, and Reset. */
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = (v, d = 2) => Number.isFinite(v) ? v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) : '–';
  const money = (v, d = 0) => Number.isFinite(v) ? (v < 0 ? '−$' : '$') + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) : '–';

  // Standard normal CDF & PDF for Black-Scholes
  const normPDF = x => Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
  const normCDF = x => {
    const t = 1 / (1 + 0.2316419 * Math.abs(x));
    const d = normPDF(x);
    const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return x >= 0 ? 1 - p : p;
  };

  // Black-Scholes pricing & 1st/2nd order Greeks
  function blackScholes(S, K, T, r, sigma, type = 'call') {
    const sqT = Math.sqrt(T);
    const d1 = (Math.log(S / K) + (r + 0.5 * sigma * sigma) * T) / (sigma * sqT);
    const d2 = d1 - sigma * sqT;
    const nd1 = normPDF(d1);
    const disc = Math.exp(-r * T);
    const call = S * normCDF(d1) - K * disc * normCDF(d2);
    const put = K * disc * normCDF(-d2) - S * normCDF(-d1);
    const price = type === 'call' ? call : put;
    const delta = type === 'call' ? normCDF(d1) : normCDF(d1) - 1;
    const gamma = nd1 / (S * sigma * sqT);
    const vega = (S * nd1 * sqT) / 100; // per 1% IV change
    const thetaTerm1 = -(S * nd1 * sigma) / (2 * sqT);
    const theta = type === 'call'
      ? (thetaTerm1 - r * K * disc * normCDF(d2)) / 365
      : (thetaTerm1 + r * K * disc * normCDF(-d2)) / 365;
    const rho = type === 'call'
      ? (K * T * disc * normCDF(d2)) / 100
      : (-K * T * disc * normCDF(-d2)) / 100;
    const vanna = -nd1 * d2 / sigma; // dDelta/dSigma (per 1.00 vol unit; /100 for 1%)
    const charm = -nd1 * ((2 * r * T - d2 * sigma * sqT) / (2 * T * sigma * sqT)) / 365; // per calendar day
    return { price, call, put, delta, gamma, vega, theta, rho, vanna: vanna / 100, charm, d1, d2 };
  }

  // Solve Implied Volatility via bisection (robust across deep ITM/OTM)
  function solveIV(marketPrice, S, K, T, r, type = 'call') {
    const intrinsic = type === 'call' ? Math.max(0, S - K * Math.exp(-r * T)) : Math.max(0, K * Math.exp(-r * T) - S);
    if (marketPrice <= intrinsic + 1e-6 || marketPrice >= (type === 'call' ? S : K)) return NaN;
    let lo = 0.001, hi = 5.0;
    for (let i = 0; i < 80; i++) {
      const mid = (lo + hi) / 2;
      const px = blackScholes(S, K, T, r, mid, type).price;
      if (px > marketPrice) hi = mid; else lo = mid;
      if (hi - lo < 1e-6) break;
    }
    return (lo + hi) / 2;
  }

  // Bond pricing (semi-annual coupon)
  function bondPrice(couponPct, yieldPct, years, face = 1000, freq = 2) {
    const c = (couponPct / 100) * face / freq;
    const y = (yieldPct / 100) / freq;
    const n = Math.round(years * freq);
    let pv = 0;
    for (let t = 1; t <= n; t++) {
      const cf = c + (t === n ? face : 0);
      pv += cf / Math.pow(1 + y, t);
    }
    return pv;
  }
  function solveBondYTM(targetPrice, couponPct, years, face = 1000, freq = 2) {
    let lo = 0.01, hi = 40;
    for (let i = 0; i < 90; i++) {
      const mid = (lo + hi) / 2;
      const px = bondPrice(couponPct, mid, years, face, freq);
      if (px > targetPrice) lo = mid; else hi = mid;
      if (hi - lo < 1e-6) break;
    }
    return (lo + hi) / 2;
  }

  // Seeded PRNG for reproducible Monte Carlo
  const makeRng = seed => {
    let s = Math.max(1, Math.floor(seed) % 2147483647);
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  };

  // Expose verified math helpers for automated testing
  window.P3_MATH = { normCDF, blackScholes, solveIV, bondPrice, solveBondYTM };

  const kpi = (label, value, cls = '') => `<div class="p3-kpi"><span>${esc(label)}</span><strong class="${cls}">${value}</strong></div>`;

  // All 22 professional calculators
  const CALCS = [
    {
      id: 'p3c-pos', cat: 'Risk & Stats', title: '1. NQ / MNQ Position-Size Calculator', lesson: 'm28',
      formula: 'Contracts = floor(Risk_$ ÷ (Stop_pts × PointValue))',
      explain: 'Sizes futures contracts off your dollar risk (or % of max drawdown buffer) and stop distance.',
      example: '$300 risk, 25-pt stop → MNQ ($2/pt): 300 ÷ 50 = 6 MNQ. NQ ($20/pt): 0 NQ (too big!).',
      limits: 'Excludes exchange/broker commissions (~$1.20–$4.50 RT) and fast-market slippage.',
      inputs: [
        { k: 'bal', l: 'Account / DD Buffer ($)', v: 3000 },
        { k: 'pct', l: 'Risk % of Buffer', v: 10 },
        { k: 'sl', l: 'Stop Loss (pts)', v: 25 },
        { k: 'inst', l: 'Instrument', type: 'select', v: 'MNQ', opts: [['MNQ', 'MNQ ($2/pt)'], ['NQ', 'NQ ($20/pt)'], ['MES', 'MES ($5/pt)'], ['ES', 'ES ($50/pt)']] }
      ],
      run: v => {
        const mult = { MNQ: 2, NQ: 20, MES: 5, ES: 50 }[v.inst];
        const riskUsd = v.bal * (v.pct / 100);
        const perC = v.sl * mult;
        const qty = perC > 0 ? Math.floor(riskUsd / perC) : 0;
        const actual = qty * perC;
        return `<div class="kpi-row">${kpi('Target Risk', money(riskUsd))}${kpi('Risk / Contract', money(perC))}${kpi('Max Contracts', `${qty} ${v.inst}`, qty > 0 ? 'ok' : 'warn')}${kpi('Actual Risk', money(actual))}</div>
          <div class="xs muted">${qty === 0 ? `Stop too wide for ${v.inst}! Switch to a micro contract or increase buffer.` : `Allows ${Math.floor(v.bal / actual)} consecutive max-risk losses before exhausting the buffer.`}</div>`;
      }
    },
    {
      id: 'p3c-risk', cat: 'Risk & Stats', title: '2. Risk-Per-Trade Calculator', lesson: 'm28',
      formula: 'Risk_$ = Equity × (Risk_% / 100)   |   Risk_% = (Risk_$ / Equity) × 100',
      explain: 'Converts between dollar risk, percentage risk, and consecutive losses to drawdown limit.',
      example: '$3,000 drawdown buffer, 10% risk = $300/trade → 10 straight full losses to wipe out.',
      limits: 'Assumes zero correlation between simultaneous positions and constant stop adherence.',
      inputs: [
        { k: 'eq', l: 'Capital / Max DD ($)', v: 3000 },
        { k: 'pct', l: 'Risk per Trade (%)', v: 8 },
        { k: 'dll', l: 'Daily Loss Limit ($)', v: 1000 }
      ],
      run: v => {
        const r = v.eq * (v.pct / 100);
        const toDD = r > 0 ? Math.floor(v.eq / r) : 0;
        const toDLL = r > 0 ? Math.floor(v.dll / r) : 0;
        return `<div class="kpi-row">${kpi('Risk / Trade', money(r))}${kpi('Losses to Max DD', `${toDD}`, toDD >= 10 ? 'ok' : 'warn')}${kpi('Losses to Daily Limit', `${toDLL}`)}${kpi('2-Trade Max Day', money(r * 2))}</div>`;
      }
    },
    {
      id: 'p3c-sl', cat: 'Risk & Stats', title: '3. Stop-Loss Price & Dollar Calculator', lesson: 'm0',
      formula: 'Stop_pts = |Entry − Stop|   |   Loss_$ = Stop_pts × PointValue × Contracts',
      explain: 'Calculates exact stop distance in points, ticks, and dollar exposure for Long or Short trades.',
      example: 'Long 4 MNQ @ 21,500, Stop @ 21,475 → 25 pts (100 ticks) = $200 risk.',
      limits: 'Does not model gap-through fills during major releases like CPI/NFP.',
      inputs: [
        { k: 'dir', l: 'Side', type: 'select', v: 'long', opts: [['long', 'Long'], ['short', 'Short']] },
        { k: 'entry', l: 'Entry Price', v: 21500 },
        { k: 'stop', l: 'Stop Price', v: 21475 },
        { k: 'qty', l: 'Contracts (MNQ=$2/pt)', v: 4 },
        { k: 'pv', l: '$/Point', v: 2 }
      ],
      run: v => {
        const pts = v.dir === 'long' ? v.entry - v.stop : v.stop - v.entry;
        const ticks = pts * 4;
        const usd = pts * v.pv * v.qty;
        const valid = pts > 0;
        return valid
          ? `<div class="kpi-row">${kpi('Stop Distance', `${num(pts, 2)} pts`)}${kpi('Ticks', `${num(ticks, 0)}`)}${kpi('Total Risk', money(usd), 'bad')}${kpi('2R Target', num(v.dir === 'long' ? v.entry + pts * 2 : v.entry - pts * 2, 2), 'ok')}</div>`
          : `<div class="bad small">For a ${v.dir} trade, stop must be ${v.dir === 'long' ? 'below' : 'above'} entry price.</div>`;
      }
    },
    {
      id: 'p3c-rmult', cat: 'Risk & Stats', title: '4. R-Multiple Calculator', lesson: 'p-expectancy',
      formula: 'R-Multiple = (Exit − Entry) × Direction ÷ (|Entry − Stop|)',
      explain: 'Normalises every trade into units of initial risk (1R) so you can compare strategies fairly.',
      example: 'Entry 21,500, Stop 21,480 (1R=20 pts), Exit 21,560 → +60 ÷ 20 = +3.0R.',
      limits: 'Ignores mid-trade scaling unless entered as weighted average exit price.',
      inputs: [
        { k: 'dir', l: 'Side', type: 'select', v: 'long', opts: [['long', 'Long'], ['short', 'Short']] },
        { k: 'entry', l: 'Entry', v: 21500 },
        { k: 'stop', l: 'Initial Stop', v: 21480 },
        { k: 'exit', l: 'Exit Price', v: 21560 },
        { k: 'riskUsd', l: 'Planned 1R ($)', v: 200 }
      ],
      run: v => {
        const riskPts = Math.abs(v.entry - v.stop);
        const movePts = v.dir === 'long' ? v.exit - v.entry : v.entry - v.exit;
        const r = riskPts > 0 ? movePts / riskPts : NaN;
        const pl = r * v.riskUsd;
        return `<div class="kpi-row">${kpi('1R Distance', `${num(riskPts)} pts`)}${kpi('Move Captured', `${num(movePts)} pts`)}${kpi('R-Multiple', `${r >= 0 ? '+' : ''}${num(r, 2)}R`, r >= 0 ? 'ok' : 'bad')}${kpi('Dollar P&L', money(pl), pl >= 0 ? 'ok' : 'bad')}</div>`;
      }
    },
    {
      id: 'p3c-exp', cat: 'Risk & Stats', title: '5. Expectancy Calculator (After Costs)', lesson: 'p-expectancy',
      formula: 'E = (p × AvgWin) − ((1 − p) × AvgLoss) − Costs_R',
      explain: 'Shows average expected return per trade in R, including break-even win rate.',
      example: '40% wins, 2.5R avg win, 1R avg loss, 0.05R cost → +0.35R/trade (BE win rate: 28.6%).',
      limits: 'Past win rate and payoffs fluctuate with market volatility regime.',
      inputs: [
        { k: 'w', l: 'Win Rate (%)', v: 40 },
        { k: 'aw', l: 'Avg Win (R)', v: 2.5 },
        { k: 'al', l: 'Avg Loss (R)', v: 1.0 },
        { k: 'cost', l: 'Fees/Slip (R)', v: 0.05 }
      ],
      run: v => {
        const p = v.w / 100;
        const e = (p * v.aw) - ((1 - p) * v.al) - v.cost;
        const be = (v.al / (v.aw + v.al)) * 100;
        return `<div class="kpi-row">${kpi('Net Expectancy', `${e >= 0 ? '+' : ''}${num(e, 3)}R`, e >= 0 ? 'ok' : 'bad')}${kpi('100-Trade Est.', `${e >= 0 ? '+' : ''}${num(e * 100, 1)}R`)}${kpi('Break-Even Win%', `${num(be, 1)}%`)}</div>`;
      }
    },
    {
      id: 'p3c-pf', cat: 'Risk & Stats', title: '6. Profit Factor Calculator', lesson: 'p-pf',
      formula: 'PF = Gross Profit ÷ |Gross Loss|',
      explain: 'Measures how many dollars you make for every dollar lost. Above 1.5 over 50+ trades is strong.',
      example: 'Gross profit $4,500 ÷ gross loss $2,250 = Profit Factor 2.00.',
      limits: 'Extremely sensitive on small sample sizes (<30 trades).',
      inputs: [
        { k: 'gp', l: 'Gross Profit ($)', v: 4500 },
        { k: 'gl', l: 'Gross Loss ($)', v: 2250 },
        { k: 'fees', l: 'Total Fees ($)', v: 180 }
      ],
      run: v => {
        const gross = v.gl > 0 ? v.gp / v.gl : NaN;
        const net = (v.gp - v.fees) / Math.max(1, v.gl + v.fees);
        const netP = v.gp - v.gl - v.fees;
        return `<div class="kpi-row">${kpi('Gross PF', num(gross, 2), gross >= 1.5 ? 'ok' : gross >= 1 ? 'warn' : 'bad')}${kpi('Est. Net PF', num(net, 2), net >= 1.2 ? 'ok' : 'warn')}${kpi('Net P&L', money(netP), netP >= 0 ? 'ok' : 'bad')}</div>`;
      }
    },
    {
      id: 'p3c-ror', cat: 'Risk & Stats', title: '7. Risk-of-Ruin Calculator', lesson: 'p-ruin',
      formula: 'Symmetric (1:1): RoR = [(1 − p) / p]^U   |   Edge-adj approx: [(1 − A)/(1 + A)]^U',
      explain: 'Estimates the long-run probability of losing your entire risk bankroll (U units).',
      example: '55% win rate, 1:1 payoff, 10 units ($2,000 DD / $200 risk) → (0.45/0.55)^10 = 13.4%.',
      limits: 'Assumes independent trades, constant unit sizing, and no profit target stopping rule.',
      inputs: [
        { k: 'p', l: 'Win Rate (%)', v: 55 },
        { k: 'pay', l: 'Payoff Ratio (Win/Loss)', v: 1.0 },
        { k: 'dd', l: 'Max Drawdown ($)', v: 2000 },
        { k: 'r', l: 'Risk / Trade ($)', v: 200 }
      ],
      run: v => {
        const p = v.p / 100, q = 1 - p, u = Math.max(1, Math.floor(v.dd / Math.max(1, v.r)));
        let ror = 1;
        if (Math.abs(v.pay - 1) < 1e-6) {
          ror = p <= 0.5 ? 1 : Math.pow(q / p, u);
        } else {
          // Standard edge approximation (Balsara / Kaufman)
          const edge = (p * v.pay - q) / Math.sqrt(p * Math.pow(v.pay, 2) + q);
          ror = edge <= 0 ? 1 : Math.pow((1 - edge) / (1 + edge), u);
        }
        ror = Math.max(0, Math.min(1, ror)) * 100;
        return `<div class="kpi-row">${kpi('Risk Units (U)', `${u}`)}${kpi('Est. Risk of Ruin', `${num(ror, 2)}%`, ror < 5 ? 'ok' : ror < 20 ? 'warn' : 'bad')}${kpi('Survival Prob.', `${num(100 - ror, 2)}%`)}</div>
          <div class="xs muted">Note: Exact closed-form used for 1:1 payoff; variance-adjusted approximation used for non-1:1 payoffs.</div>`;
      }
    },
    {
      id: 'p3c-ddrec', cat: 'Risk & Stats', title: '8. Drawdown Recovery Calculator', lesson: 'p-pf',
      formula: 'Recovery % = D ÷ (1 − D)',
      explain: 'Shows the exact asymmetric gain needed to get back to breakeven after a drawdown.',
      example: 'A 20% drawdown needs +25% to recover; a 50% drawdown needs +100%!',
      limits: 'Assumes percentage returns compound on remaining equity without deposits/withdrawals.',
      inputs: [
        { k: 'peak', l: 'Peak Equity ($)', v: 10000 },
        { k: 'dd', l: 'Drawdown (%)', v: 25 }
      ],
      run: v => {
        const d = Math.min(0.99, Math.max(0, v.dd / 100));
        const trough = v.peak * (1 - d);
        const rec = (d / (1 - d)) * 100;
        return `<div class="kpi-row">${kpi('Current Equity', money(trough))}${kpi('Loss Amount', money(-(v.peak - trough)), 'bad')}${kpi('Gain Needed', `+${num(rec, 1)}%`, rec > 50 ? 'bad' : 'warn')}</div>`;
      }
    },
    {
      id: 'p3c-vix', cat: 'Options & Vol', title: '9. VIX Expected-Move Calculator', lesson: 'm18',
      formula: 'EM = Price × (VIX / 100) × √(Days / 252)   [NQ proxy × Beta]',
      explain: 'Estimates the 1-standard-deviation (~68% probability) expected range using Cboe VIX.',
      example: 'SPX=6,000, VIX=17, 1 trading day → ±64.3 pts (±1.07%). NQ moves ~1.25× faster.',
      limits: 'VIX measures 30-day S&P 500 IV; tail events regularly break outside 1σ.',
      inputs: [
        { k: 'px', l: 'Index Price', v: 6000 },
        { k: 'vix', l: 'VIX (%)', v: 17 },
        { k: 'd', l: 'Trading Days', v: 1 },
        { k: 'beta', l: 'Beta Mult (1=SPX, 1.25=NQ)', v: 1.0 }
      ],
      run: v => {
        const pct = (v.vix / 100) * Math.sqrt(v.d / 252) * v.beta;
        const pts = v.px * pct;
        return `<div class="kpi-row">${kpi('1σ Move (%)', `±${num(pct * 100, 2)}%`)}${kpi('1σ Move (pts)', `±${num(pts, 1)}`)}${kpi('Lower Band', num(v.px - pts, 1))}${kpi('Upper Band', num(v.px + pts, 1))}</div>`;
      }
    },
    {
      id: 'p3c-vxn', cat: 'Options & Vol', title: '10. VXN Expected-Move Calculator (NQ)', lesson: 'm17',
      formula: 'EM_NQ = NQ × (VXN / 100) × √(Days / 252)',
      explain: 'Direct Nasdaq-100 implied volatility expected-move calculator (no beta guess needed).',
      example: 'NQ=21,500, VXN=21%, 1 day → ±284.4 pts (±1.32%); 5 days → ±636.0 pts.',
      limits: 'Uses 252 trading days/year; event days (CPI/NVDA) can exceed implied range.',
      inputs: [
        { k: 'px', l: 'NQ Price', v: 21500 },
        { k: 'vxn', l: 'VXN (%)', v: 21 },
        { k: 'd', l: 'Trading Days', v: 1 }
      ],
      run: v => {
        const pct = (v.vxn / 100) * Math.sqrt(v.d / 252);
        const pts = v.px * pct;
        return `<div class="kpi-row">${kpi('1σ Move (%)', `±${num(pct * 100, 2)}%`)}${kpi('1σ Move (pts)', `±${num(pts, 0)}`, 'pri')}${kpi('2σ Move (95%)', `±${num(pts * 2, 0)}`)}${kpi('1σ Range', `${num(v.px - pts, 0)}–${num(v.px + pts, 0)}`)}</div>`;
      }
    },
    {
      id: 'p3c-yspr', cat: 'Bonds & Macro', title: '11. Treasury Yield Spread Calculator', lesson: 'm7',
      formula: 'Spread (bp) = (Y_long − Y_short) × 100',
      explain: 'Computes 2s10s, 10Y−3M (Fed preferred), and 30Y−10Y spreads in basis points.',
      example: '10Y=5.02%, 2Y=4.85% → +17 bp (normal). Negative = inverted curve.',
      limits: 'Inversions are slow recession flags; rapid re-steepening often marks the actual shock.',
      inputs: [
        { k: 'y3m', l: '3M Yield (%)', v: 4.44 },
        { k: 'y2', l: '2Y Yield (%)', v: 4.85 },
        { k: 'y10', l: '10Y Yield (%)', v: 5.02 },
        { k: 'y30', l: '30Y Yield (%)', v: 5.41 }
      ],
      run: v => {
        const s210 = (v.y10 - v.y2) * 100, s310 = (v.y10 - v.y3m) * 100, s1030 = (v.y30 - v.y10) * 100;
        const lbl = x => x < 0 ? 'bad' : 'ok';
        return `<div class="kpi-row">${kpi('2s10s', `${s210 >= 0 ? '+' : ''}${num(s210, 0)} bp`, lbl(s210))}${kpi('10Y − 3M', `${s310 >= 0 ? '+' : ''}${num(s310, 0)} bp`, lbl(s310))}${kpi('30Y − 10Y', `${s1030 >= 0 ? '+' : ''}${num(s1030, 0)} bp`, lbl(s1030))}</div>
          <div class="xs muted">${s210 < 0 || s310 < 0 ? 'Curve inversion present on at least one major spread.' : 'All three spreads are positively sloped (normal).'}</div>`;
      }
    },
    {
      id: 'p3c-real', cat: 'Bonds & Macro', title: '12. Real Yield & Breakeven Calculator', lesson: 'm7',
      formula: 'Simple: r = i − π   |   Exact Fisher: r = (1 + i)/(1 + π) − 1',
      explain: 'Splits nominal Treasury yield into real (after-inflation) yield and breakeven inflation.',
      example: 'Nominal 5.02%, Inflation 2.17% → Simple Real 2.85%; Exact Fisher 2.79%.',
      limits: 'Market breakeven includes liquidity and inflation risk premia, not just pure CPI expectations.',
      inputs: [
        { k: 'nom', l: 'Nominal Yield (%)', v: 5.02 },
        { k: 'inf', l: 'Breakeven / Infl. (%)', v: 2.17 }
      ],
      run: v => {
        const simp = v.nom - v.inf;
        const exact = ((1 + v.nom / 100) / (1 + v.inf / 100) - 1) * 100;
        return `<div class="kpi-row">${kpi('Simple Real', `${num(simp, 2)}%`)}${kpi('Exact Fisher Real', `${num(exact, 2)}%`, 'pri')}${kpi('Breakeven', `${num(v.inf, 2)}%`)}</div>`;
      }
    },
    {
      id: 'p3c-dur', cat: 'Bonds & Macro', title: '13. Bond Duration & Convexity Calculator', lesson: 'm3',
      formula: 'ΔP/P ≈ −ModD × Δy + 0.5 × Convexity × Δy²',
      explain: 'Measures exact Treasury bond price sensitivity for a yield shock in basis points.',
      example: '4.5% 10Y bond @ 5% yield: ModD ≈ 7.77, Convexity ≈ 72.1. +50 bp shock → −3.87%.',
      limits: 'Assumes parallel yield shifts and semi-annual coupon payments.',
      inputs: [
        { k: 'c', l: 'Coupon (%)', v: 4.5 },
        { k: 'y', l: 'Yield (%)', v: 5.0 },
        { k: 'n', l: 'Years', v: 10 },
        { k: 'bp', l: 'Yield Shock (bp)', v: 50 }
      ],
      run: v => {
        const p = bondPrice(v.c, v.y, v.n), h = 0.01;
        const up = bondPrice(v.c, v.y + h, v.n), dn = bondPrice(v.c, v.y - h, v.n);
        const modD = (dn - up) / (2 * p * h / 100);
        const macD = modD * (1 + v.y / 200);
        const conv = (up + dn - 2 * p) / (p * Math.pow(h / 100, 2));
        const dy = v.bp / 10000;
        const estPct = (-modD * dy + 0.5 * conv * dy * dy) * 100;
        const exactPct = ((bondPrice(v.c, v.y + v.bp / 100, v.n) - p) / p) * 100;
        return `<div class="kpi-row">${kpi('Mod. Duration', num(modD, 2))}${kpi('Mac. Duration', num(macD, 2))}${kpi('Convexity', num(conv, 1))}${kpi(`Shock ${v.bp >= 0 ? '+' : ''}${v.bp}bp`, `${num(estPct, 2)}%`, estPct >= 0 ? 'ok' : 'bad')}</div>
          <div class="xs muted">Exact repriced change: <b>${num(exactPct, 2)}%</b> (duration+convexity approximation matches closely).</div>`;
      }
    },
    {
      id: 'p3c-bondpy', cat: 'Bonds & Macro', title: '14. Bond Price ↔ YTM Solver', lesson: 'm2',
      formula: 'Price = Σ CF_t / (1 + y/2)^t   (Bisection solver for YTM)',
      explain: 'Converts coupon & maturity into exact Price from YTM, OR solves YTM from Market Price.',
      example: '4.5% 10Y bond priced at $961.03 solves directly back to 5.00% YTM.',
      limits: 'Assumes semi-annual coupon compounding and flat reinvestment at YTM.',
      inputs: [
        { k: 'mode', l: 'Solve For', type: 'select', v: 'price', opts: [['price', 'Price from YTM'], ['ytm', 'YTM from Price']] },
        { k: 'c', l: 'Coupon (%)', v: 4.5 },
        { k: 'n', l: 'Years', v: 10 },
        { k: 'val', l: 'YTM (%) or Price ($)', v: 5.0 }
      ],
      run: v => {
        if (v.mode === 'price') {
          const p = bondPrice(v.c, v.val, v.n);
          const cy = (v.c * 10) / p * 100;
          return `<div class="kpi-row">${kpi('Bond Price', money(p, 2), 'pri')}${kpi('Current Yield', `${num(cy, 2)}%`)}${kpi('Par Relation', p < 1000 ? 'Discount' : p > 1000 ? 'Premium' : 'Par')}</div>`;
        } else {
          const ytm = solveBondYTM(v.val, v.c, v.n);
          return `<div class="kpi-row">${kpi('Solved YTM', `${num(ytm, 3)}%`, 'pri')}${kpi('Current Yield', `${num((v.c * 10) / v.val * 100, 2)}%`)}</div>`;
        }
      }
    },
    {
      id: 'p3c-greeks', cat: 'Options & Vol', title: '15. Options Greeks Calculator (BSM)', lesson: 'o-bs',
      formula: 'C = S·N(d₁) − K·e^(−rT)·N(d₂)   |   Γ, Θ, ν, ρ, Vanna, Charm',
      explain: 'Full Black-Scholes pricing plus 1st & 2nd order Greeks for European index/ETF options.',
      example: 'S=100, K=100, 30 days, IV=20%, r=4% → Call $2.45, Δ=0.53, Γ=0.069, ν=0.11, Θ=−$0.044/d.',
      limits: 'Assumes lognormal constant-volatility returns and European exercise (no early exercise).',
      inputs: [
        { k: 'type', l: 'Type', type: 'select', v: 'call', opts: [['call', 'Call'], ['put', 'Put']] },
        { k: 'S', l: 'Spot (S)', v: 100 },
        { k: 'K', l: 'Strike (K)', v: 100 },
        { k: 'd', l: 'Days (DTE)', v: 30 },
        { k: 'iv', l: 'IV (%)', v: 20 },
        { k: 'r', l: 'Rate (%)', v: 4 }
      ],
      run: v => {
        if (!(v.S > 0 && v.K > 0 && v.d > 0 && v.iv > 0)) return '<span class="bad">Enter positive values.</span>';
        const g = blackScholes(v.S, v.K, v.d / 365, v.r / 100, v.iv / 100, v.type);
        return `<div class="kpi-row">${kpi('Option Price', money(g.price, 2), 'pri')}${kpi('Delta (Δ)', num(g.delta, 3))}${kpi('Gamma (Γ)', num(g.gamma, 5))}${kpi('Theta / day', money(g.theta, 3), 'bad')}</div>
          <div class="kpi-row">${kpi('Vega / 1%', num(g.vega, 3))}${kpi('Rho / 1%', num(g.rho, 3))}${kpi('Vanna / 1%', num(g.vanna, 4))}${kpi('Charm / day', num(g.charm, 5))}</div>`;
      }
    },
    {
      id: 'p3c-iv', cat: 'Options & Vol', title: '16. Implied Volatility (IV) Solver', lesson: 'm19',
      formula: 'Find σ such that BS(S, K, T, r, σ) = Market Option Price',
      explain: 'Backs out the exact market-implied volatility from a quoted Call or Put price.',
      example: 'S=100, K=100, 30 days, r=4%, Call=$2.45 → solves to IV ≈ 20.0%.',
      limits: 'Price must be strictly above intrinsic value and below underlying/strike bounds.',
      inputs: [
        { k: 'type', l: 'Type', type: 'select', v: 'call', opts: [['call', 'Call'], ['put', 'Put']] },
        { k: 'px', l: 'Option Price ($)', v: 2.45 },
        { k: 'S', l: 'Spot (S)', v: 100 },
        { k: 'K', l: 'Strike (K)', v: 100 },
        { k: 'd', l: 'Days (DTE)', v: 30 },
        { k: 'r', l: 'Rate (%)', v: 4 }
      ],
      run: v => {
        const iv = solveIV(v.px, v.S, v.K, v.d / 365, v.r / 100, v.type);
        return Number.isFinite(iv)
          ? `<div class="kpi-row">${kpi('Implied Volatility', `${num(iv * 100, 2)}%`, 'pri')}${kpi('1-Day EM %', `±${num(iv * Math.sqrt(1 / 252) * 100, 2)}%`)}</div>`
          : `<span class="bad small">No valid IV solution (check option price against intrinsic value bounds).</span>`;
      }
    },
    {
      id: 'p3c-gex', cat: 'Options & Vol', title: '17. GEX Calculator (Strike Gamma Exposure)', lesson: 'm21',
      formula: 'GEX = Sign × OI × Mult × Γ × S² × 0.01',
      explain: 'Computes notional dealer hedging dollars per 1% underlying move at a single strike.',
      example: '5,000 Call OI, Γ=0.015, S=520 (QQQ), Mult=100 → +$20.28M per 1% move.',
      limits: 'Assumes standard dealer positioning (long calls / short puts); true dealer inventory is unobservable.',
      inputs: [
        { k: 'side', l: 'Option Side', type: 'select', v: '1', opts: [['1', 'Call (+1 convention)'], ['-1', 'Put (−1 convention)']] },
        { k: 'oi', l: 'Open Interest', v: 5000 },
        { k: 'gamma', l: 'Gamma (Γ)', v: 0.015 },
        { k: 'spot', l: 'Spot Price ($)', v: 520 },
        { k: 'mult', l: 'Multiplier', v: 100 }
      ],
      run: v => {
        const gex = (+v.side) * v.oi * v.mult * v.gamma * v.spot * v.spot * 0.01;
        return `<div class="kpi-row">${kpi('Strike GEX / 1%', `${gex >= 0 ? '+' : '−'}$${num(Math.abs(gex) / 1e6, 2)}M`, gex >= 0 ? 'ok' : 'bad')}${kpi('Shares / 1% Move', `${num(Math.abs(gex / v.spot), 0)}`)}</div>`;
      }
    },
    {
      id: 'p3c-dex', cat: 'Options & Vol', title: '18. DEX Calculator (Strike Delta Exposure)', lesson: 'm21',
      formula: 'DEX = OI × Mult × Δ × Spot',
      explain: 'Computes notional dollar directional exposure carried by open interest at a strike.',
      example: '2,000 Calls, Δ=0.50, S=520, Mult=100 → $52.00M notional delta exposure.',
      limits: 'Snapshot value only; changes continuously as price, IV, and time move.',
      inputs: [
        { k: 'oi', l: 'Open Interest', v: 2000 },
        { k: 'delta', l: 'Delta (−1 to +1)', v: 0.50 },
        { k: 'spot', l: 'Spot Price ($)', v: 520 },
        { k: 'mult', l: 'Multiplier', v: 100 }
      ],
      run: v => {
        const shares = v.oi * v.mult * v.delta;
        const notional = shares * v.spot;
        return `<div class="kpi-row">${kpi('Delta Notional', `${notional >= 0 ? '+' : '−'}$${num(Math.abs(notional) / 1e6, 2)}M`, notional >= 0 ? 'ok' : 'bad')}${kpi('Share Equivalent', `${num(shares, 0)}`)}</div>`;
      }
    },
    {
      id: 'p3c-basis', cat: 'Futures & Basis', title: '19. NDX / QQQ → NQ Basis Converter', lesson: 'f-basis',
      formula: 'NQ_Level = Strike × (NQ ÷ Spot)   |   Fair Value = S·[1+(r−q)·d/360]',
      explain: 'Maps QQQ or NDX options walls directly onto CME NQ futures accounting for basis.',
      example: 'QQQ=520, Call Wall=525, NQ=21,550 → 525 × (21,550 ÷ 520) = 21,757.2.',
      limits: 'Basis shifts intraday with dividends and financing rate; refresh before the open.',
      inputs: [
        { k: 'nq', l: 'NQ Futures Price', v: 21550 },
        { k: 'spot', l: 'NDX or QQQ Spot', v: 520 },
        { k: 'strike', l: 'Target Wall Strike', v: 525 }
      ],
      run: v => {
        const ratio = v.spot > 0 ? v.nq / v.spot : 0;
        const mapped = v.strike * ratio;
        return `<div class="kpi-row">${kpi('Conversion Ratio', `${num(ratio, 4)}×`)}${kpi('NQ Level', num(mapped, 1), 'pri')}${kpi('Distance from NQ', `${mapped - v.nq >= 0 ? '+' : ''}${num(mapped - v.nq, 1)} pts`)}</div>`;
      }
    },
    {
      id: 'p3c-tick', cat: 'Futures & Basis', title: '20. Futures Tick-Value Calculator', lesson: 'm0',
      formula: 'P&L = Ticks × TickValue × Contracts   |   Notional = Price × PointValue × Contracts',
      explain: 'Quick reference & profit/loss calculator across CME equity index futures.',
      example: 'NQ: 1 tick (0.25 pt) = $5.00. 40 ticks (10 pts) × 2 NQ = $400.',
      limits: 'Does not include clearing/broker round-turn commissions.',
      inputs: [
        { k: 'sym', l: 'Contract', type: 'select', v: 'NQ', opts: [['NQ', 'NQ (E-mini Nasdaq)'], ['MNQ', 'MNQ (Micro Nasdaq)'], ['ES', 'ES (E-mini S&P)'], ['MES', 'MES (Micro S&P)'], ['RTY', 'RTY (E-mini Russell)'], ['YM', 'YM (E-mini Dow)']] },
        { k: 'px', l: 'Price', v: 21500 },
        { k: 'ticks', l: 'Move (Ticks)', v: 40 },
        { k: 'qty', l: 'Contracts', v: 2 }
      ],
      run: v => {
        const spec = { NQ: [0.25, 5, 20], MNQ: [0.25, 0.5, 2], ES: [0.25, 12.5, 50], MES: [0.25, 1.25, 5], RTY: [0.1, 5, 50], YM: [1, 5, 5] }[v.sym];
        const pts = v.ticks * spec[0];
        const pl = v.ticks * spec[1] * v.qty;
        const not = v.px * spec[2] * v.qty;
        return `<div class="kpi-row">${kpi('Tick Size / $', `${spec[0]} / $${spec[1]}`)}${kpi('Points Moved', num(pts, 2))}${kpi('Dollar P&L', money(pl), 'ok')}${kpi('Notional', money(not, 0))}</div>`;
      }
    },
    {
      id: 'p3c-comp', cat: 'Risk & Stats', title: '21. Compounding Growth Calculator', lesson: 'p-scaling',
      formula: 'Ending = Start × (1 + r)^N',
      explain: 'Projects realistic account growth across N periods (weeks/months) without over-leveraging.',
      example: '$10,000 growing +2.5% per month for 12 months → $13,449 (+34.5%).',
      limits: 'Real trading returns are lumpy with drawdowns — never linear compounding.',
      inputs: [
        { k: 'start', l: 'Starting Equity ($)', v: 10000 },
        { k: 'rate', l: 'Return / Period (%)', v: 2.5 },
        { k: 'n', l: 'Periods', v: 12 }
      ],
      run: v => {
        const end = v.start * Math.pow(1 + v.rate / 100, v.n);
        const gain = end - v.start;
        return `<div class="kpi-row">${kpi('Ending Equity', money(end, 0), 'ok')}${kpi('Total Gain', money(gain, 0))}${kpi('Total % Return', `+${num((gain / v.start) * 100, 1)}%`)}</div>`;
      }
    },
    {
      id: 'p3c-mc', cat: 'Simulation', title: '22. Monte Carlo Trading Simulator', lesson: 'p-montecarlo',
      formula: 'Bootstrap resample N trades × 1,000 paths → distribution of outcomes & max DD',
      explain: 'Shows how luck and trade sequencing alone create wide equity swings around the same edge.',
      example: 'Same 45% win rate / +2R/-1R edge yields very different 5th vs 95th percentile paths!',
      limits: 'Assumes future trades are drawn independently from the same distribution (no regime shifts).',
      inputs: [
        { k: 'w', l: 'Win Rate (%)', v: 45 },
        { k: 'aw', l: 'Avg Win (R)', v: 2.0 },
        { k: 'al', l: 'Avg Loss (R)', v: 1.0 },
        { k: 'n', l: 'Trades / Path', v: 100 },
        { k: 'seed', l: 'Seed #', v: 42 }
      ],
      run: v => {
        const rng = makeRng(v.seed);
        const p = v.w / 100, n = Math.max(10, Math.min(500, Math.floor(v.n)));
        const runs = 1000, ends = [], dds = [];
        for (let k = 0; k < runs; k++) {
          let eq = 0, pk = 0, md = 0;
          for (let i = 0; i < n; i++) {
            eq += rng() < p ? v.aw : -v.al;
            if (eq > pk) pk = eq;
            if (pk - eq > md) md = pk - eq;
          }
          ends.push(eq); dds.push(md);
        }
        ends.sort((a, b) => a - b); dds.sort((a, b) => a - b);
        const q = (arr, f) => arr[Math.floor(f * (arr.length - 1))];
        const profPct = (ends.filter(x => x > 0).length / runs) * 100;
        return `<div class="kpi-row">${kpi('Median Final R', `${num(q(ends, 0.5), 1)}R`, 'pri')}${kpi('5th %ile (Unlucky)', `${num(q(ends, 0.05), 1)}R`, q(ends, 0.05) >= 0 ? 'ok' : 'bad')}${kpi('95th %ile DD', `${num(q(dds, 0.95), 1)}R`, 'warn')}${kpi('Profitable Paths', `${num(profPct, 1)}%`)}</div>
          <div class="xs muted">Simulated 1,000 independent paths (${n} trades each, seed ${v.seed}). Illustrative statistical model, not a guarantee.</div>`;
      }
    }
  ];

  function mountCalculators() {
    const host = document.getElementById('calcList');
    if (!host) return;
    // Wrap Phase 3 Pro Suite BELOW existing preserved calculators!
    const cats = ['All', 'Risk & Stats', 'Futures & Basis', 'Bonds & Macro', 'Options & Vol', 'Simulation'];
    const wrap = document.createElement('div');
    wrap.id = 'p3-calc-suite';
    wrap.style.gridColumn = '1 / -1';
    wrap.innerHTML = `
      <div class="card" style="margin-bottom:14px;">
        <div class="between">
          <div>
            <h3>Phase 3 Professional Calculator Suite (22 Tools)</h3>
            <p class="small muted">Every tool includes units, exact formula, worked example, limitations, and one-click Reset. Existing calculators above remain untouched.</p>
          </div>
          <span class="p3-badge ok">22 Verified Tools</span>
        </div>
        <div class="p3-tabs" id="p3CalcTabs" style="margin-top:10px;margin-bottom:0;">
          ${cats.map((c, i) => `<button type="button" class="p3-tab" data-ccat="${c}" aria-pressed="${i === 0}">${c}</button>`).join('')}
        </div>
      </div>
      <div class="p3-calc-grid" id="p3CalcGrid"></div>`;
    host.appendChild(wrap);

    const grid = document.getElementById('p3CalcGrid');
    const defaults = {};

    CALCS.forEach(c => {
      defaults[c.id] = {};
      const inputsHtml = c.inputs.map(inp => {
        defaults[c.id][inp.k] = inp.v;
        const fid = `${c.id}-${inp.k}`;
        if (inp.type === 'select') {
          return `<label class="field"><span>${esc(inp.l)}</span><select id="${fid}" data-k="${inp.k}">${inp.opts.map(([ov, ol]) => `<option value="${ov}" ${String(ov) === String(inp.v) ? 'selected' : ''}>${esc(ol)}</option>`).join('')}</select></label>`;
        }
        return `<label class="field"><span>${esc(inp.l)}</span><input id="${fid}" data-k="${inp.k}" type="number" step="any" value="${inp.v}"></label>`;
      }).join('');

      const el = document.createElement('div');
      el.className = 'card p3-calc';
      el.dataset.cat = c.cat;
      el.innerHTML = `
        <div class="p3-calc-head">
          <div><span class="xs dim mono">${esc(c.cat)}</span><h3>${esc(c.title)}</h3></div>
          <button type="button" class="btn" data-reset="${c.id}">Reset</button>
        </div>
        <div class="p3-calc-inputs">${inputsHtml}</div>
        <div class="p3-calc-out" id="${c.id}-out" aria-live="polite"></div>
        <details class="p3-calc-meta">
          <summary>Formula, Explanation, Example &amp; Limitations</summary>
          <code class="p3-formula-code">${esc(c.formula)}</code>
          <p><strong>How it works:</strong> ${esc(c.explain)}</p>
          <p><strong>Worked example:</strong> ${esc(c.example)}</p>
          <p><strong>Limitations:</strong> ${esc(c.limits)}</p>
          <p><button type="button" class="inline-link" data-open="${c.lesson}">Open related lesson →</button></p>
        </details>`;
      grid.appendChild(el);

      const compute = () => {
        const vals = {};
        el.querySelectorAll('[data-k]').forEach(node => {
          vals[node.dataset.k] = node.tagName === 'SELECT' ? node.value : (node.value === '' ? NaN : Number(node.value));
        });
        const invalid = Object.values(vals).some(x => typeof x === 'number' && !Number.isFinite(x));
        const outEl = document.getElementById(`${c.id}-out`);
        outEl.innerHTML = invalid ? '<span class="muted">Please fill in valid numeric values.</span>' : c.run(vals);
      };

      el.addEventListener('input', compute);
      el.addEventListener('change', compute);
      el.querySelector('[data-reset]').onclick = () => {
        el.querySelectorAll('[data-k]').forEach(node => { node.value = defaults[c.id][node.dataset.k]; });
        compute();
      };
      compute();
    });

    // Category tabs
    document.getElementById('p3CalcTabs').addEventListener('click', e => {
      const btn = e.target.closest('[data-ccat]');
      if (!btn) return;
      const cat = btn.dataset.ccat;
      document.querySelectorAll('#p3CalcTabs .p3-tab').forEach(b => b.setAttribute('aria-pressed', b === btn));
      grid.querySelectorAll('.p3-calc').forEach(card => {
        card.hidden = !(cat === 'All' || card.dataset.cat === cat);
      });
    });
  }

  mountCalculators();
})();
