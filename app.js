(() => {
  const STEPS = [
    { id: 'step0', num: 'STEP 0', title: 'Commerce & Market Basics', desc: 'Stocks, indexes, NQ/MNQ ticks, inflation, discount rate, monetary vs fiscal policy, P/E, order types, risk math.' },
    { id: 'step1', num: 'STEP 1', title: 'Bonds, Yields & Curve', desc: 'Bond seesaw picture, 2Y vs 10Y/30Y, Real yields (TIPS) + breakevens, yield curve shapes & rate cycle.' },
    { id: 'step2', num: 'STEP 2', title: 'CPI, Unemployment & News', desc: 'CPI, Core PCE, NFP, Unemployment, Sahm Rule, ISM, JOLTS, FOMC (ET & IST times) + ripple simulator.' },
    { id: 'step3', num: 'STEP 3', title: 'DXY, Central Banks & Plumbing', desc: 'US Dollar Index, Yen carry unwind, 1:00 PM Treasury auctions, MOVE, H.4.1 Net Liquidity, SOFR, HY credit, COT.' },
    { id: 'step4', num: 'STEP 4', title: 'VIX, VXN & Volatility', desc: 'Contango vs Backwardation, Nasdaq VXN, VVIX, and Rule-of-16 expected daily NQ move calculator.' },
    { id: 'step5', num: 'STEP 5', title: 'Options: DEX, GEX, Vanna & Charm', desc: 'Delta vs Gamma Exposure, Call/Put Walls, Zero Gamma Flip, interactive ladder simulator & basis converter.' },
    { id: 'step6', num: 'STEP 6', title: 'AMT, Volume Profile, CVD & ICT', desc: 'Profile shapes, 4 opening types, ICT ↔ AMT/CVD/GEX translator, annotated confluence picture & setup grader.' },
    { id: 'step7', num: 'STEP 7', title: 'Daily/Weekly Routine & Prop Firms', desc: 'ET/IST schedule, 10 traps beginners miss, MNQ/NQ prop sizer, saved checklist, tech stack & journal.' },
    { id: 'step8', num: 'STEP 8', title: 'Screenshots Decoded & 18-Q Quiz', desc: 'All 7 uploaded terminal pages explained simply + 18-question mastery quiz with best score tracker.' }
  ];

  const STORE_DONE = 'nq_acad_done_v1';
  const STORE_CHK = 'nq_acad_chk_v1';
  const STORE_BEST = 'nq_acad_best_v1';
  const STORE_THEME = 'nq_acad_theme_v1';

  let doneMap = {};
  try { doneMap = JSON.parse(localStorage.getItem(STORE_DONE) || '{}'); } catch (e) {}

  function cssVar(name, fb = '#888') {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fb;
  }

  // Theme toggle
  const themeBtn = document.getElementById('themeToggle');
  function applyTheme(t) {
    document.body.classList.toggle('light', t === 'light');
    themeBtn.textContent = t === 'light' ? 'Dark Mode' : 'Light Mode';
    try { localStorage.setItem(STORE_THEME, t); } catch (e) {}
    redrawAllCanvases();
  }
  let savedTheme = 'dark';
  try { savedTheme = localStorage.getItem(STORE_THEME) || 'dark'; } catch (e) {}
  applyTheme(savedTheme);
  themeBtn.onclick = () => applyTheme(document.body.classList.contains('light') ? 'dark' : 'light');

  // Clock ET & IST
  function tickClock() {
    try {
      const now = new Date();
      const et = now.toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: true });
      const ist = now.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true });
      document.getElementById('liveClock').textContent = `${et} ET · ${ist} IST`;
    } catch (e) {}
  }
  tickClock();
  setInterval(tickClock, 20000);

  // Lightbox for images
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  document.querySelectorAll('img.zoomable').forEach(img => {
    img.onclick = () => { lightboxImg.src = img.src; lightboxImg.alt = img.alt; lightbox.classList.add('open'); };
  });
  lightbox.onclick = () => lightbox.classList.remove('open');
  document.addEventListener('keydown', e => { if (e.key === 'Escape') lightbox.classList.remove('open'); });

  // Navigation & Progress
  function renderRoadmap() {
    const grid = document.getElementById('roadmapGrid');
    grid.innerHTML = '';
    let count = 0;
    STEPS.forEach(s => {
      const isDone = !!doneMap[s.id];
      if (isDone) count++;
      const btn = document.createElement('button');
      btn.className = 'road-card' + (isDone ? ' done' : '');
      btn.innerHTML = `<div class="step-num"><span>${s.num}</span><span>${isDone ? '✓ DONE' : 'START →'}</span></div><div style="font-weight:750;font-size:14px;">${s.title}</div><div class="small muted">${s.desc}</div>`;
      btn.onclick = () => goTo(s.id);
      grid.appendChild(btn);
    });
    const pct = Math.round((count / STEPS.length) * 100);
    document.getElementById('overallBar').style.width = pct + '%';
    document.getElementById('overallText').textContent = `${count} / ${STEPS.length} Steps Complete (${pct}%)`;
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('done', !!doneMap[b.dataset.go]));
  }

  function renderStepFooters() {
    STEPS.forEach((s, idx) => {
      const el = document.querySelector(`[data-step-footer="${s.id}"]`);
      if (!el) return;
      const prev = idx === 0 ? 'home' : STEPS[idx - 1].id;
      const next = idx < STEPS.length - 1 ? STEPS[idx + 1].id : 'home';
      const nextLbl = idx < STEPS.length - 1 ? `Next: ${STEPS[idx + 1].num} →` : 'Back to Roadmap →';
      el.innerHTML = `
        <button class="btn" data-nav="${prev}">← ${idx === 0 ? 'Roadmap' : STEPS[idx - 1].num}</button>
        <label class="complete-toggle"><input type="checkbox" ${doneMap[s.id] ? 'checked' : ''} data-done="${s.id}"/> Mark ${s.num} Complete</label>
        <button class="btn primary" data-nav="${next}">${nextLbl}</button>
      `;
      el.querySelectorAll('[data-nav]').forEach(b => b.onclick = () => goTo(b.dataset.nav));
      el.querySelector('[data-done]').onchange = e => {
        doneMap[s.id] = e.target.checked;
        try { localStorage.setItem(STORE_DONE, JSON.stringify(doneMap)); } catch (er) {}
        renderRoadmap();
      };
    });
  }

  function goTo(id) {
    const valid = id === 'home' || STEPS.some(s => s.id === id);
    const target = valid ? id : 'home';
    document.querySelectorAll('.nav-btn').forEach(b => b.setAttribute('aria-selected', b.dataset.go === target ? 'true' : 'false'));
    document.querySelectorAll('.section').forEach(sec => sec.classList.toggle('active', sec.id === 'sec-' + target));
    if (location.hash !== '#' + target) history.replaceState(null, '', '#' + target);
    setTimeout(redrawAllCanvases, 30);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('.nav-btn').forEach(b => b.onclick = () => goTo(b.dataset.go));
  renderRoadmap();
  renderStepFooters();

  // ==================== STEP 1: BOND SEESAW, REAL YIELD & CURVE ====================
  function updateBond() {
    const p = +document.getElementById('bondPriceSlider').value;
    const y = (45 / p) * 100;
    document.getElementById('bondPriceOut').textContent = '$' + p;
    document.getElementById('bondYieldOut').textContent = y.toFixed(2) + '%';
    const chip = document.getElementById('bondNqChip');
    const bias = document.getElementById('bondBiasOut');
    const note = document.getElementById('bondNote');
    if (y >= 4.9) {
      chip.className = 'chip bad'; chip.textContent = 'Strong NQ Headwind';
      bias.textContent = 'Pressure'; bias.style.color = 'var(--danger)';
      note.textContent = 'Investors dumped bonds → prices dropped → yields jumped near/above 5%. High safe yields compete with high-P/E tech stocks!';
    } else if (y <= 4.1) {
      chip.className = 'chip ok'; chip.textContent = 'Valuation Tailwind';
      bias.textContent = 'Support'; bias.style.color = 'var(--success)';
      note.textContent = 'Investors bought bonds → yields fell. Lower discount rates help NQ valuations (unless bonds are rallying purely out of recession panic!).';
    } else {
      chip.className = 'chip warn'; chip.textContent = 'Neutral / Balanced';
      bias.textContent = 'Mixed'; bias.style.color = 'var(--fg)';
      note.textContent = 'Yields sit in a middle zone — intraday orderflow, earnings, and GEX levels take the driver’s seat.';
    }
  }
  document.getElementById('bondPriceSlider').addEventListener('input', updateBond);
  updateBond();

  function updateReal() {
    const nom = +document.getElementById('nom10Slider').value;
    const be = +document.getElementById('be10Slider').value;
    const real = +(nom - be).toFixed(2);
    document.getElementById('nom10Out').textContent = nom.toFixed(2) + '%';
    document.getElementById('be10Out').textContent = be.toFixed(2) + '%';
    const rp = Math.max(18, Math.min(82, (real / Math.max(nom, 0.5)) * 100));
    const rb = document.getElementById('realBar'); rb.style.width = rp + '%'; rb.textContent = `Real ${real.toFixed(2)}%`;
    const bb = document.getElementById('beBar'); bb.style.width = (100 - rp) + '%'; bb.textContent = `BE ${be.toFixed(2)}%`;
    const badge = document.getElementById('realBadge');
    const txt = document.getElementById('realText');
    if (real >= 2.3) {
      badge.className = 'chip bad'; badge.textContent = 'Real-Yield Driven (Hurts NQ!)';
      txt.textContent = `After-inflation cost of money is high (${real.toFixed(2)}%) — this directly compresses NQ tech P/E multiples!`;
    } else if (be >= 2.7) {
      badge.className = 'chip warn'; badge.textContent = 'Inflation-Expectation Driven';
      txt.textContent = `Breakeven inflation (${be.toFixed(2)}%) is driving yields — hurts NQ less unless the Fed turns hawkish.`;
    } else {
      badge.className = 'chip ok'; badge.textContent = 'Balanced / Supportive';
      txt.textContent = `Moderate real yield (${real.toFixed(2)}%) and anchored inflation (${be.toFixed(2)}%) — healthy tech backdrop.`;
    }
  }
  document.getElementById('nom10Slider').addEventListener('input', updateReal);
  document.getElementById('be10Slider').addEventListener('input', updateReal);
  updateReal();

  let activeCurve = 'bearFlattener';
  const curveLabels = ['3M', '2Y', '5Y', '7Y', '10Y', '20Y', '30Y'];
  const curveData = {
    bearFlattener: { name: 'Bear Flattener (Active Dec 28)', cls: 'warn', before: [4.35, 4.52, 4.65, 4.78, 4.92, 5.20, 5.28], after: [4.45, 4.85, 4.84, 4.92, 5.02, 5.34, 5.41], why: 'Short yields (2Y) climb faster than long yields (10Y).', driver: 'Hot inflation or hawkish Fed expectations.', nq: 'Choppy headwind; respect CPI/NFP volatility spikes.' },
    bearSteepener: { name: 'Bear Steepener', cls: 'bad', before: [4.30, 4.60, 4.68, 4.75, 4.80, 5.00, 5.08], after: [4.32, 4.65, 4.85, 5.02, 5.18, 5.46, 5.58], why: 'Long yields (10Y/30Y) shoot up faster than 2Y.', driver: 'Weak Treasury auctions, deficit supply, sticky inflation.', nq: 'Painful for NQ! Valuation discount rate jumps quickly.' },
    bullSteepener: { name: 'Bull Steepener', cls: 'bad', before: [4.80, 4.60, 4.35, 4.32, 4.30, 4.52, 4.58], after: [4.10, 3.65, 3.80, 3.92, 4.08, 4.42, 4.52], why: 'Short yields (2Y) crash faster than long yields.', driver: 'Recession / jobs cracking → emergency Fed cuts priced.', nq: 'Classic de-inversion danger! Vol spikes, sell-offs common.' },
    bullFlattener: { name: 'Bull Flattener', cls: 'ok', before: [4.50, 4.45, 4.55, 4.68, 4.80, 5.05, 5.12], after: [4.42, 4.25, 4.18, 4.20, 4.26, 4.48, 4.54], why: 'Long yields fall faster than short yields.', driver: 'Cooling inflation & steady demand for long bonds.', nq: 'Tailwind for NQ duration (unless credit crisis!).' },
    inverted: { name: 'Inverted Curve (2Y > 10Y)', cls: 'warn', before: [4.20, 4.40, 4.55, 4.65, 4.75, 4.90, 4.95], after: [5.40, 5.05, 4.60, 4.45, 4.35, 4.55, 4.48], why: 'Short-term rates exceed long-term rates.', driver: 'Very tight Fed policy slowing future growth.', nq: 'Slow warning — danger peaks when it re-steepens fast!' }
  };

  function drawCurve() {
    const c = document.getElementById('curveCanvas');
    if (!c || c.offsetParent === null) return;
    const dpr = window.devicePixelRatio || 1;
    const w = c.clientWidth || 520, h = 230;
    c.width = w * dpr; c.height = h * dpr;
    const ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
    const muted = cssVar('--muted'), border = cssVar('--border'), pri = cssVar('--primary');
    const d = curveData[activeCurve];
    const pad = { l: 44, r: 18, t: 26, b: 28 }, minY = 3.4, maxY = 5.8;
    const x = i => pad.l + (i / (curveLabels.length - 1)) * (w - pad.l - pad.r);
    const y = v => pad.t + (h - pad.t - pad.b) * (1 - (v - minY) / (maxY - minY));
    ctx.strokeStyle = border; ctx.fillStyle = muted; ctx.font = '12px sans-serif';
    [3.5, 4.0, 4.5, 5.0, 5.5].forEach(v => {
      ctx.beginPath(); ctx.moveTo(pad.l, y(v)); ctx.lineTo(w - pad.r, y(v)); ctx.stroke();
      ctx.textAlign = 'right'; ctx.fillText(v.toFixed(1) + '%', pad.l - 6, y(v) + 4);
    });
    curveLabels.forEach((l, i) => { ctx.textAlign = 'center'; ctx.fillText(l, x(i), h - 8); });
    ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = muted; ctx.lineWidth = 2;
    ctx.beginPath(); d.before.forEach((v, i) => i ? ctx.lineTo(x(i), y(v)) : ctx.moveTo(x(i), y(v))); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = pri; ctx.lineWidth = 3;
    ctx.beginPath(); d.after.forEach((v, i) => i ? ctx.lineTo(x(i), y(v)) : ctx.moveTo(x(i), y(v))); ctx.stroke();
    d.after.forEach((v, i) => { ctx.fillStyle = pri; ctx.beginPath(); ctx.arc(x(i), y(v), 4, 0, Math.PI * 2); ctx.fill(); });
    ctx.textAlign = 'left'; ctx.fillStyle = muted; ctx.fillText('--- Before', pad.l + 4, 16);
    ctx.fillStyle = pri; ctx.fillText('● After', pad.l + 84, 16);
    document.getElementById('curveInfo').innerHTML = `
      <span class="chip ${d.cls}">${d.name}</span>
      <p style="margin:10px 0 6px;"><strong>Move:</strong> ${d.why}</p>
      <p style="margin:0 0 6px;"><strong>Driver:</strong> ${d.driver}</p>
      <div class="example-box"><strong>NQ Action:</strong> ${d.nq}</div>`;
  }
  document.querySelectorAll('#curveBtns button').forEach(b => b.onclick = () => {
    activeCurve = b.dataset.curve;
    document.querySelectorAll('#curveBtns button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    drawCurve();
  });

  // ==================== STEP 2: NEWS RIPPLE SIMULATOR ====================
  const newsMap = {
    cpiHot: {
      title: 'CPI Prints HOT (e.g., 3.3% vs 2.9% expected)', cls: 'bad',
      y2: '↑↑ Surges (more hikes priced)', y10: '↑↑ Spikes higher', dxy: '↑↑ Dollar rockets up', vix: '↑ Jumps', nq: '↓↓ Sharp sell-off (headwind!)',
      tip: 'Do NOT blindly buy the first red candle on NQ! Wait for 9:35–9:45 AM ET after yields cool or CVD shows real absorption.'
    },
    cpiCool: {
      title: 'CPI Prints COOL (e.g., 2.6% vs 2.9% expected)', cls: 'ok',
      y2: '↓↓ Crashes (cuts/pause priced)', y10: '↓↓ Drops hard', dxy: '↓↓ Dollar falls', vix: '↓↓ Vol crush (Vanna rally!)', nq: '↑↑ Explosive rally!',
      tip: 'Classic Vanna + short-covering tailwind. Pullbacks to LVN / opening FVG often hold cleanly.'
    },
    unempSpike: {
      title: 'Unemployment Spikes (e.g., 4.0% → 4.5%)', cls: 'warn',
      y2: '↓↓ Drops fast (Fed panic cuts)', y10: '↓ Safety bid', dxy: '↓ Weakens (safe haven nuance)', vix: '↑↑ Backwardation spike!', nq: '↓→ Whippy dump on recession fear',
      tip: 'Tricky! In recession fear, bad jobs hurt profits faster than lower yields help. Cut prop size immediately!'
    },
    nfpStrong: {
      title: 'NFP Strong (e.g., +290k vs +160k expected)', cls: 'warn',
      y2: '↑ Rises (fewer cuts)', y10: '↑ Creeps higher', dxy: '↑ Firms up', vix: '→ Calm / slightly firm', nq: '↔ Choppy tug-of-war',
      tip: 'In inflation regimes, hot jobs pressure NQ; in growth regimes, it reassures buyers. Let 9:30 AM ET AMT Open Type decide!'
    },
    fomcHawk: {
      title: 'FOMC Hawkish Surprise (2:00 PM ET / 12:30 AM IST)', cls: 'bad',
      y2: '↑↑ Jumps vertically', y10: '↑ Rises', dxy: '↑↑ Surges', vix: '↑ Spikes into Powell Q&A', nq: '↓↓ Whippy sell-off',
      tip: 'Most prop firms ban news fills ±2 min! The 2:00 PM move often fakes out — watch Powell’s 2:30 PM ET tone or skip the day.'
    }
  };
  function renderNews(k) {
    const n = newsMap[k];
    document.querySelectorAll('#newsBtns button').forEach(b => b.setAttribute('aria-pressed', b.dataset.news === k ? 'true' : 'false'));
    document.getElementById('newsOut').innerHTML = `
      <div class="subcard">
        <div class="row-between"><strong style="font-size:14px;">${n.title}</strong><span class="chip ${n.cls}">Live Ripple</span></div>
        <div class="grid g-5 small" style="margin:10px 0;">
          <div class="card tight"><div class="muted">2Y Yield</div><strong>${n.y2}</strong></div>
          <div class="card tight"><div class="muted">10Y Yield</div><strong>${n.y10}</strong></div>
          <div class="card tight"><div class="muted">DXY Dollar</div><strong>${n.dxy}</strong></div>
          <div class="card tight"><div class="muted">VIX</div><strong>${n.vix}</strong></div>
          <div class="card tight"><div class="muted">NQ Effect</div><strong>${n.nq}</strong></div>
        </div>
        <div class="example-box"><strong>Prop-Firm Rule:</strong> ${n.tip}</div>
      </div>`;
  }
  document.querySelectorAll('#newsBtns button').forEach(b => b.onclick = () => renderNews(b.dataset.news));
  renderNews('cpiHot');

  // ==================== STEP 3: AUCTIONS & LIQUIDITY ====================
  const aucMap = {
    stop: { cls: 'ok', lbl: 'STRONG DEMAND', m: '12:55 WI 4.983% → Cleared 4.968% (−1.5 bp)', txt: 'Buyers rushed in and paid higher prices (lower yield). Yields drop → bullish NQ tailwind!' },
    screws: { cls: 'info', lbl: 'CLEAN / NEUTRAL', m: '12:55 WI 4.719% → Cleared 4.719% (0.0 bp)', txt: 'Right on expectations. Zero shock — go right back to reading AMT levels & CVD.' },
    smallTail: { cls: 'warn', lbl: 'SLIGHTLY SOFT', m: '12:55 WI 5.288% → Cleared 5.300% (+1.2 bp)', txt: 'Like Dec 10 30Y in your screenshot. Small dip possible; check if 1:20 PM ET fades/reverses!' },
    bigTail: { cls: 'bad', lbl: 'WEAK / DANGER', m: '12:55 WI 5.270% → Cleared 5.305% (+3.5 bp)', txt: 'Buyers demanded a big discount — yields spike & NQ often sells off sharply! Protect prop risk.' }
  };
  function renderAuc(k) {
    const a = aucMap[k];
    document.querySelectorAll('#aucBtns button').forEach(b => b.setAttribute('aria-pressed', b.dataset.auc === k ? 'true' : 'false'));
    document.getElementById('aucOut').innerHTML = `
      <div class="subcard"><span class="chip ${a.cls}">${a.lbl}</span><div class="mono" style="margin-top:8px;font-weight:700;">${a.m}</div></div>
      <div class="subcard" style="grid-column:span 2;"><strong>Plain English & NQ Effect:</strong><p class="muted" style="margin:6px 0 0;">${a.txt}</p></div>`;
  }
  document.querySelectorAll('#aucBtns button').forEach(b => b.onclick = () => renderAuc(b.dataset.auc));
  renderAuc('stop');

  function updateLiq() {
    const w = +document.getElementById('walclSlider').value;
    const t = +document.getElementById('tgaSlider').value;
    const r = +document.getElementById('rrpSlider').value;
    const net = w - t / 1000 - r / 1000;
    document.getElementById('walclOut').textContent = `$${w.toFixed(2)}T`;
    document.getElementById('tgaOut').textContent = `$${t}B`;
    document.getElementById('rrpOut').textContent = `$${r}B`;
    const np = Math.max(20, (net / w) * 100), tp = Math.max(4, (t / 1000 / w) * 100), rp = Math.max(0, 100 - np - tp);
    const nb = document.getElementById('liqNetBar'); nb.style.width = np + '%'; nb.textContent = `Net $${net.toFixed(2)}T`;
    const tb = document.getElementById('liqTgaBar'); tb.style.width = tp + '%'; tb.textContent = t >= 300 ? 'TGA' : '';
    const rb = document.getElementById('liqRrpBar'); rb.style.width = rp + '%'; rb.textContent = r >= 300 ? 'RRP' : '';
    document.getElementById('liqVerdict').textContent = r < 100
      ? `ON RRP is empty ($${r}B) — ZERO cushion left! Any TGA refill drains bank reserves directly.`
      : `ON RRP ($${r}B) still acts as a buffer before TGA rebuilds hit bank reserves directly.`;
  }
  ['walclSlider', 'tgaSlider', 'rrpSlider'].forEach(id => document.getElementById(id).addEventListener('input', updateLiq));
  updateLiq();

  // ==================== STEP 4: VIX & RULE OF 16 ====================
  let activeVix = 'contango';
  const vixMap = {
    contango: { vals: [15.5, 17.0, 18.6, 19.8, 20.6], note: 'CONTANGO (Calm / Normal): Future months cost more than today. Scares fade fast — normal prop sizing (1.0×).' },
    flat: { vals: [21.5, 22.0, 21.8, 22.1, 22.0], note: 'FLAT (Caution): Short-term fear matches long-term fear. Trim risk ~35% (0.65×) and be selective.' },
    backwardation: { vals: [29.0, 26.2, 23.8, 22.2, 21.4], note: 'BACKWARDATION (Panic / Stress!): Traders pay MORE for insurance right now. Violent swings — cut size to 0.4×!' }
  };
  function drawVix() {
    const c = document.getElementById('vixCanvas');
    if (!c || c.offsetParent === null) return;
    const dpr = window.devicePixelRatio || 1, w = c.clientWidth || 460, h = 190;
    c.width = w * dpr; c.height = h * dpr;
    const ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
    const col = cssVar(activeVix === 'contango' ? '--success' : activeVix === 'flat' ? '--warning' : '--danger');
    const muted = cssVar('--muted'), border = cssVar('--border');
    const vals = vixMap[activeVix].vals, lbls = ['Spot', 'M1', 'M2', 'M3', 'M6'];
    const pad = { l: 38, r: 16, t: 18, b: 26 };
    const x = i => pad.l + (i / (vals.length - 1)) * (w - pad.l - pad.r);
    const y = v => pad.t + (h - pad.t - pad.b) * (1 - (v - 12) / 20);
    ctx.strokeStyle = border; ctx.fillStyle = muted; ctx.font = '12px sans-serif';
    [15, 20, 25, 30].forEach(v => { ctx.beginPath(); ctx.moveTo(pad.l, y(v)); ctx.lineTo(w - pad.r, y(v)); ctx.stroke(); ctx.textAlign = 'right'; ctx.fillText(v, pad.l - 6, y(v) + 4); });
    lbls.forEach((l, i) => { ctx.textAlign = 'center'; ctx.fillText(l, x(i), h - 8); });
    ctx.strokeStyle = col; ctx.lineWidth = 3;
    ctx.beginPath(); vals.forEach((v, i) => i ? ctx.lineTo(x(i), y(v)) : ctx.moveTo(x(i), y(v))); ctx.stroke();
    vals.forEach((v, i) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x(i), y(v), 4.5, 0, Math.PI * 2); ctx.fill(); });
    document.getElementById('vixNote').textContent = vixMap[activeVix].note;
  }
  document.querySelectorAll('#vixBtns button').forEach(b => b.onclick = () => {
    activeVix = b.dataset.vix;
    document.querySelectorAll('#vixBtns button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    drawVix();
  });

  function updateVixCalc() {
    const vix = +document.getElementById('vixCalcSlider').value;
    const nq = +document.getElementById('nqPriceIn').value || 21500;
    const pct = vix / 16, pts = Math.round(nq * (pct / 100) * 1.25);
    document.getElementById('vixCalcOut').textContent = vix.toFixed(1);
    document.getElementById('esDailyPct').textContent = `±${pct.toFixed(2)}%`;
    document.getElementById('nqDailyPts').textContent = `±${pts} pts`;
    document.getElementById('vixTip').textContent = vix < 15 ? 'Low vol (<15): Tighter grinds, smaller targets (~15–20 pt SL).'
      : vix <= 20 ? 'Normal (15–20): Best zone for prop firms! Clean rotations (~20–30 pt SL).'
      : vix <= 26 ? 'Elevated (20–26): Wide swings — use MNQ & widen stops (~35–50 pts).'
      : 'Crisis (>26): Huge candles! 1–2 MNQ max or watch on paper.';
  }
  ['vixCalcSlider', 'nqPriceIn'].forEach(id => document.getElementById(id).addEventListener('input', updateVixCalc));
  updateVixCalc();

  // ==================== STEP 5: GEX LADDER & CONVERTER ====================
  const gexRows = [
    { s: 21100, g: -120 }, { s: 21200, g: -420 }, { s: 21300, g: -240 },
    { s: 21400, g: -40 },  { s: 21500, g: 180 },  { s: 21600, g: 260 },
    { s: 21700, g: 310 },  { s: 21800, g: 480 },  { s: 21900, g: 160 }
  ];
  function drawGex() {
    const c = document.getElementById('gexCanvas');
    if (!c || c.offsetParent === null) return;
    const spot = +document.getElementById('gexSpotSlider').value;
    document.getElementById('gexSpotOut').textContent = spot.toLocaleString();
    const dpr = window.devicePixelRatio || 1, w = c.clientWidth || 500, h = 230;
    c.width = w * dpr; c.height = h * dpr;
    const ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
    const pos = cssVar('--success'), neg = cssVar('--danger'), muted = cssVar('--muted'), fg = cssVar('--fg'), border = cssVar('--border'), pri = cssVar('--primary');
    const pad = { l: 50, r: 16, t: 22, b: 14 };
    const plotW = w - pad.l - pad.r, plotH = h - pad.t - pad.b, zeroX = pad.l + plotW / 2, rowH = plotH / gexRows.length;
    ctx.strokeStyle = border; ctx.beginPath(); ctx.moveTo(zeroX, pad.t); ctx.lineTo(zeroX, h - pad.b); ctx.stroke();
    ctx.font = '12px sans-serif';
    gexRows.forEach((r, idx) => {
      const y = pad.t + (gexRows.length - 1 - idx) * rowH;
      const bw = (Math.abs(r.g) / 500) * (plotW / 2 - 8);
      ctx.fillStyle = r.g >= 0 ? pos : neg;
      if (r.g >= 0) ctx.fillRect(zeroX, y + 3, bw, rowH - 6); else ctx.fillRect(zeroX - bw, y + 3, bw, rowH - 6);
      ctx.fillStyle = (r.s === 21200 || r.s === 21800) ? fg : muted; ctx.textAlign = 'right';
      ctx.fillText(r.s, pad.l - 6, y + rowH / 2 + 4);
      if (r.s === 21800) { ctx.fillStyle = pos; ctx.fillText('Call Wall', zeroX - 6, y + rowH / 2 + 4); }
      if (r.s === 21200) { ctx.textAlign = 'left'; ctx.fillStyle = neg; ctx.fillText('Put Wall', zeroX + 6, y + rowH / 2 + 4); }
    });
    const frac = Math.max(0, Math.min(1, (spot - 21100) / 800));
    const sy = pad.t + plotH - frac * plotH;
    ctx.strokeStyle = pri; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(pad.l, sy); ctx.lineTo(w - pad.r, sy); ctx.stroke();
    ctx.fillStyle = pri; ctx.textAlign = 'right'; ctx.fillText(`SPOT ${spot}`, w - pad.r - 2, Math.max(16, sy - 5));
    ctx.fillStyle = muted; ctx.textAlign = 'center'; ctx.fillText('← −GEX (Amplify) | +GEX (Pin) →', zeroX, 13);

    const badge = document.getElementById('gexBadge'), ro = document.getElementById('gexReadout');
    if (spot >= 21750) {
      badge.className = 'chip ok'; badge.textContent = 'AT CALL WALL (Ceiling)';
      ro.innerHTML = '<h4>Right at Call Wall (21,800)</h4><p class="muted">Dealers <strong>SELL into rips</strong>. Watch for CVD divergence/exhaustion to fade short back toward 21,600 unless clean acceptance breaks above!</p>';
    } else if (spot >= 21400) {
      badge.className = 'chip ok'; badge.textContent = '+GEX · Stabilized';
      ro.innerHTML = '<h4>Positive Gamma Zone (Above 21,400 Flip)</h4><p class="muted">Sticky brakes! Dealers <strong>buy dips & sell rips</strong>. Expect fake breakouts & mean-reversion back toward POC/VWAP.</p>';
    } else if (spot >= 21225) {
      badge.className = 'chip bad'; badge.textContent = '−GEX · Fast Trends!';
      ro.innerHTML = '<h4>Negative Gamma Zone (Below 21,400 Flip)</h4><p class="muted">Black ice! Dealers <strong>sell drops & buy rips</strong> — moves accelerate! Respect momentum & LVN runs; avoid catching falling knives.</p>';
    } else {
      badge.className = 'chip warn'; badge.textContent = 'PUT WALL TEST';
      ro.innerHTML = '<h4>Testing Put Wall (21,200)</h4><p class="muted">Big bounce OR waterfall! Wait for <strong>ICT Sweep + CVD absorption</strong> reclaim before buying — never guess blind!</p>';
    }
  }
  document.getElementById('gexSpotSlider').addEventListener('input', drawGex);

  function updateConv() {
    const nq = +document.getElementById('convNq').value || 0;
    const sp = +document.getElementById('convSpot').value || 1;
    const st = +document.getElementById('convStrike').value || 0;
    document.getElementById('convOut').textContent = Math.round(st * (nq / sp)).toLocaleString();
  }
  ['convNq', 'convSpot', 'convStrike'].forEach(id => document.getElementById(id).addEventListener('input', updateConv));
  updateConv();

  // ==================== STEP 6: AMT, VP, OPEN TYPES & GRADER ====================
  let activeVp = 'd';
  const vpMap = {
    d: { title: 'D-Shape (Balanced)', bars: [6, 12, 22, 42, 68, 92, 100, 90, 66, 40, 20, 10, 5], poc: 6, val: 3, vah: 9, desc: 'Buyers & sellers agree on fair value (70% volume inside VAH–VAL).', play: 'Fade edges (buy VAL / sell VAH) back to POC — especially in +GEX!' },
    p: { title: 'P-Shape (Short Covering)', bars: [6, 8, 9, 10, 14, 24, 52, 85, 100, 88, 62, 30, 12], poc: 8, val: 6, vah: 10, desc: 'Thin single-print stem below + fat bell up top. Short sellers squeezed higher.', play: 'Holding above the LVN neck = bullish; slicing back into the thin stem = full fill!' },
    b: { title: 'b-Shape (Liquidation)', bars: [12, 30, 64, 92, 100, 82, 48, 22, 12, 9, 8, 6, 5], poc: 4, val: 2, vah: 6, desc: 'Fast drop leaving thin tail above, volume pools low.', play: 'Short weak bounces to LVN/VAH, or wait for clear CVD absorption at lows.' },
    dd: { title: 'Double Distribution (Trend)', bars: [18, 56, 88, 72, 32, 12, 10, 13, 36, 82, 100, 74, 22], poc: 10, val: 8, vah: 12, desc: 'Two balance bells joined by a thin LVN bridge. True initiative trend day!', play: 'The thin LVN bridge in the middle is your line in the sand — trade with the trend!' }
  };
  function drawVp() {
    const c = document.getElementById('vpCanvas');
    if (!c || c.offsetParent === null) return;
    const d = vpMap[activeVp];
    const dpr = window.devicePixelRatio || 1, w = c.clientWidth || 500, h = 240;
    c.width = w * dpr; c.height = h * dpr;
    const ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
    const va = cssVar('--primary'), out = cssVar('--muted'), poc = cssVar('--warning');
    const pad = { l: 16, r: 96, t: 18, b: 18 }, pw = w - pad.l - pad.r, rh = (h - pad.t - pad.b) / d.bars.length;
    d.bars.forEach((v, i) => {
      const y = pad.t + (d.bars.length - 1 - i) * rh;
      const inVa = i >= d.val && i <= d.vah;
      ctx.fillStyle = i === d.poc ? poc : inVa ? va : out;
      ctx.globalAlpha = i === d.poc ? 1 : inVa ? 0.8 : 0.35;
      ctx.fillRect(pad.l, y + 2, (v / 100) * pw, rh - 4);
    });
    ctx.globalAlpha = 1; ctx.font = '12px sans-serif';
    const lr = (idx, txt, col) => {
      const y = pad.t + (d.bars.length - 1 - idx) * rh + rh / 2;
      ctx.strokeStyle = col; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r + 4, y); ctx.stroke();
      ctx.setLineDash([]); ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.fillText(txt, w - pad.r + 8, y + 4);
    };
    lr(d.vah, 'VAH (Top)', va); lr(d.poc, 'POC (Max)', poc); lr(d.val, 'VAL (Bot)', va);
    document.getElementById('vpInfo').innerHTML = `<h4>${d.title}</h4><p class="muted">${d.desc}</p><div class="example-box"><strong>9:30 AM ET Play:</strong> ${d.play}</div><p class="small muted" style="margin:8px 0 0;"><strong>HVN</strong> = fat magnets/chop. <strong>LVN</strong> = thin fast vacuums (FVG)!</p>`;
  }
  document.querySelectorAll('#vpBtns button').forEach(b => b.onclick = () => {
    activeVp = b.dataset.vp;
    document.querySelectorAll('#vpBtns button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    drawVp();
  });

  const openMap = {
    od: { name: 'Open-Drive (Trend Conviction)', path: 'M15,92 L45,74 L80,52 L115,34 L152,18', cvd: 'Strong vertical CVD from the bell — never returns to open.', play: 'DO NOT fade! Join pullbacks into first FVG/LVN.' },
    otd: { name: 'Open-Test-Drive (Sweep & Go)', path: 'M15,62 L40,90 L58,66 L98,42 L152,20', cvd: 'Dips below edge, heavy CVD absorption, rockets opposite!', play: 'Best ICT + AMT setup! Enter reclaim back through the open.' },
    orr: { name: 'Open-Rejection-Reverse', path: 'M15,62 L48,24 L72,42 L106,72 L152,95', cvd: 'Hits wall, stalls, flips CVD hard against first push.', play: 'Enter on loss of open + CVD flip targeting prior POC.' },
    oa: { name: 'Open-Auction (Balanced Chop)', path: 'M15,58 L42,40 L68,72 L96,46 L124,68 L152,55', cvd: 'Flat messy zig-zag CVD around prior POC.', play: 'Wait for IB (9:30–10:30 ET), then fade extremes!' }
  };
  function renderOpen(k) {
    const o = openMap[k];
    document.querySelectorAll('#openBtns button').forEach(b => b.setAttribute('aria-pressed', b.dataset.open === k ? 'true' : 'false'));
    document.getElementById('openOut').innerHTML = `
      <div class="subcard"><svg viewBox="0 0 165 108" style="width:100%;height:auto;"><line x1="10" y1="62" x2="155" y2="62" stroke="var(--muted)" stroke-dasharray="4 3" stroke-width="1"/><text x="12" y="57" font-size="11" fill="var(--muted)">Open</text><path d="${o.path}" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <div class="subcard"><h4>${o.name}</h4><p class="muted" style="margin:0;"><strong>CVD:</strong> ${o.cvd}</p></div>
      <div class="subcard"><div class="example-box" style="margin:0;"><strong>Action:</strong> ${o.play}</div></div>`;
  }
  document.querySelectorAll('#openBtns button').forEach(b => b.onclick = () => renderOpen(b.dataset.open));
  renderOpen('od');

  function gradeSetup() {
    const g = document.getElementById('sgGex').value, l = document.getElementById('sgLoc').value, c = document.getElementById('sgCvd').value, v = document.getElementById('sgVix').value;
    const out = document.getElementById('sgOut');
    if (v === 'news') out.innerHTML = '<span class="chip bad">WAIT · NEWS WINDOW</span> Avoid filling ±2 min around red news or 1:00 PM ET auction spikes!';
    else if (l === 'poc' || c === 'flat') out.innerHTML = '<span class="chip warn">C-GRADE · CHOP</span> Entering inside POC or flat CVD bleeds prop accounts. Wait for an edge!';
    else if (g === 'pos' && l === 'edge' && c === 'abs') out.innerHTML = `<span class="chip ok">A+ REVERSAL</span> Textbook +GEX Wall + AMT edge + CVD absorption! ${v === 'back' ? 'Use 0.4× size (backwardation).' : 'Normal prop size targeting POC.'}`;
    else if (g === 'neg' && l === 'break' && c === 'init') out.innerHTML = `<span class="chip ok">A+ MOMENTUM</span> Textbook −GEX trend breakout! ${v === 'back' ? 'Trade MNQ reduced size.' : 'Trail stop behind LVN/FVG!'}`;
    else out.innerHTML = '<span class="chip info">B-GRADE · HALF SIZE</span> Partial confluence — cut risk in half or wait for cleaner trigger.';
  }
  ['sgGex', 'sgLoc', 'sgCvd', 'sgVix'].forEach(id => document.getElementById(id).addEventListener('change', gradeSetup));
  gradeSetup();

  // ==================== STEP 7: PROP SIZER & CHECKLIST ====================
  function updateProp() {
    const dd = +document.getElementById('pfTier').value, dll = +document.getElementById('pfDll').value || 1000;
    const pct = +document.getElementById('pfRiskPct').value || 10, sl = +document.getElementById('pfSlPts').value || 25;
    const mod = +document.getElementById('pfRegime').value;
    const risk = Math.round(dd * (pct / 100) * mod);
    const mnq = Math.max(1, Math.floor(risk / (sl * 2)));
    const nq = Math.floor(risk / (sl * 20));
    document.getElementById('pfRiskUsd').textContent = '$' + risk.toLocaleString();
    document.getElementById('pfRiskSub').textContent = `${pct}% DD × ${mod}× regime`;
    document.getElementById('pfMnq').textContent = mnq + ' MNQ';
    document.getElementById('pfNq').textContent = nq + ' NQ';
    document.getElementById('pfNqWarn').textContent = nq === 0 ? `Use MNQ ($${sl * 20}/NQ > $${risk})` : `$${nq * sl * 20} risk`;
    document.getElementById('pfLosses').textContent = `${Math.max(1, Math.floor(dd / risk))} / ${Math.max(1, Math.floor(dll / risk))}`;
  }
  ['pfTier', 'pfDll', 'pfRiskPct', 'pfSlPts', 'pfRegime'].forEach(id => document.getElementById(id).addEventListener('input', updateProp));
  updateProp();

  const chks = [
    '8:30 ET / 7:00 IST: Check CPI/NFP/PCE/Claims & 10:00 ISM/1:00 PM auction',
    'Check US02Y & US10Y + Real 10Y (are yields spiking vertically?)',
    'Check DXY direction & USD/JPY (≤ −1.5% carry-unwind alert?)',
    'Check VIX, VXN, Term Structure (Contango/Backwardation) & MOVE',
    'Calculate Rule-of-16 daily NQ expected range (± pts)',
    'Mark NDX/QQQ DEX/GEX Walls & Zero Gamma (basis-converted to NQ)',
    'Mark Volume Profile levels: VAH, POC, VAL, ONH/ONL & LVNs',
    'Set Prop Firm max risk ($) & MNQ contracts for today’s VIX regime',
    '9:30–9:35 ET (8:00–8:05 IST): HANDS OFF — spot AMT Open Type!',
    'Execute only A+ confluence: Edge/Break + CVD + ICT + 2-loss lockout!'
  ];
  let chkState = {};
  try { chkState = JSON.parse(localStorage.getItem(STORE_CHK) || '{}'); } catch (e) {}
  function renderChks() {
    const box = document.getElementById('chkList'); box.innerHTML = '';
    let done = 0;
    chks.forEach((t, i) => {
      const c = !!chkState[i]; if (c) done++;
      const l = document.createElement('label');
      l.className = 'chk-item' + (c ? ' checked' : '');
      l.innerHTML = `<input type="checkbox" ${c ? 'checked' : ''}/><span>${t}</span>`;
      l.querySelector('input').onchange = e => { chkState[i] = e.target.checked; try { localStorage.setItem(STORE_CHK, JSON.stringify(chkState)); } catch (er) {} renderChks(); };
      box.appendChild(l);
    });
    const sc = document.getElementById('chkScore');
    sc.textContent = `${done} / ${chks.length} Ready`;
    sc.className = 'chip ' + (done === chks.length ? 'ok' : '');
  }
  document.getElementById('chkReset').onclick = () => { chkState = {}; try { localStorage.removeItem(STORE_CHK); } catch (e) {} renderChks(); };
  renderChks();

  // ==================== STEP 8: SCREENSHOT DECODER & 18-Q QUIZ ====================
  const shots = [
    { id: 1, title: '1. Rate Cycle', file: '225559', what: 'HIKING phase, EFFR 4.14%, 2Y 4.85%, 10Y 5.02%, 2s10s +19 bp, Real 10Y 2.86%, Breakeven 2.17%, Bear Flattener.', read: 'Check 2Y vs EFFR (+71 bp hawkish!) & whether 10Y is Real-yield driven.', nq: 'Real yields climbing = gravity on NQ. Take quicker longs, respect data days.' },
    { id: 2, title: '2. Treasury Auctions', file: '225607', what: 'MOVE Index (82.7 calm), 1:00 PM ET auction results (2Y/5Y/7Y/10Y/30Y): Tail/Stop-Through, BTC, Indirects, 20m Acceptance.', read: 'Flag 10Y & 30Y auction days! Watch if MOVE climbs while VIX sleeps.', nq: 'Big Tail (+2–3+ bp) pushes yields up & hits NQ. Faded = stress reversed.' },
    { id: 3, title: '3. Central Banks', file: '225612', what: 'Fed 4.00–4.25%, BOJ 1.48%, ECB 2.75% (>50% DXY), China Copper/FXI, Yen carry monitor (USD/JPY 162.64).', read: 'Check USD/JPY 1D ≤ −1.5% or 5D ≤ −2.5% unwind alert.', nq: 'Sudden Yen spike forces funds to liquidate NQ longs!' },
    { id: 4, title: '4. H.4.1 Liquidity', file: '225621', what: 'WALCL $6.75T, TGA $850B, ON RRP $1B (empty!), Reserves $3.00T, Net Liq $5.89T (+$66B 4w), SOFR 4.22%.', read: 'Weekly background filter: Net Liq improving? SOFR inside Fed band?', nq: 'Never an intraday entry! Expanding liquidity cushions dips.' },
    { id: 5, title: '5. Labor & Inflation', file: '225629', what: 'Unemployment 4.0%, Sahm −0.03, Claims 184k, Payrolls +47k, CPI 3.7%, Core PCE 3.4% (3m pace rising!).', read: 'Compare 3-month inflation pace vs YoY. Watch Sahm approaching 0.50.', nq: 'Hot inflation keeps Fed hawkish; rising unemployment shifts market to growth fear.' },
    { id: 6, title: '6. Correlations & COT', file: '225632', what: '60D rolling correlation breaks, sector rotation heatmap, factor ratios (Equal vs Cap), CFTC COT (NQ 74/100).', read: 'Count broken correlations + check COT >80 (crowded long) / <20 (short).', nq: 'Broken links raise vol-of-vol → cut size and trust order flow!' },
    { id: 7, title: '7. History Log', file: '225640', what: '22-day log: Regime 67/100, VIX 17.0 Contango, HY 355 bp, WTI $81.24, DXY 106.42, Normal/Elevated/Critical strip.', read: 'Track VIX curve flip (Contango → Backwardation) & HY >450 bp.', nq: 'Adjust prop-firm position size up in Normal, down in Elevated/Critical.' }
  ];
  const sb = document.getElementById('shotBtns'), sd = document.getElementById('shotDetail');
  function renderShot(id) {
    const s = shots.find(x => x.id === id);
    sb.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.id === id ? 'true' : 'false'));
    sd.innerHTML = `<div class="row-between"><strong style="font-size:15px;">${s.title}</strong><span class="chip">Screenshot …${s.file}.png</span></div>
      <div class="grid g-3 small" style="margin-top:10px;">
        <div class="card tight"><strong class="highlight-info">What It Shows</strong><p class="muted" style="margin:6px 0 0;">${s.what}</p></div>
        <div class="card tight"><strong class="highlight-warn">5-Sec Morning Read</strong><p class="muted" style="margin:6px 0 0;">${s.read}</p></div>
        <div class="card tight"><strong class="highlight-ok">NQ Impact (9:30 ET)</strong><p class="muted" style="margin:6px 0 0;">${s.nq}</p></div>
      </div>`;
  }
  shots.forEach(s => { const b = document.createElement('button'); b.className = 'btn'; b.dataset.id = s.id; b.textContent = s.title; b.onclick = () => renderShot(s.id); sb.appendChild(b); });
  renderShot(1);

  const quiz = [
    { q: 'On NQ futures vs MNQ futures, how much is 1 point worth?', o: ['NQ $20 / MNQ $2', 'NQ $50 / MNQ $5', 'Both $10'], a: 0, e: 'NQ = $20/pt ($5/tick) and MNQ = $2/pt ($0.50/tick). Start prop evals on MNQ!' },
    { q: 'Why do higher interest rates hurt high-P/E tech stocks (NQ)?', o: ['Higher discount rate shrinks value of future profits', 'Tech companies close on Mondays', 'Bonds expire every day'], a: 0, e: 'Future AI/tech profits discounted at 6% are worth less today than at 2%!' },
    { q: 'If investors rush to BUY Treasury bonds in fear, bond yields:', o: ['Go UP', 'Go DOWN', 'Never move'], a: 1, e: 'Inverse seesaw: Bond Price ↑ ⇒ Yield ↓.' },
    { q: 'Which bond maturity tracks Fed rate hike/cut expectations best?', o: ['2-Year (US02Y)', '30-Year (US30Y)', 'WTI Oil'], a: 0, e: 'The 2Y leads the Fed!' },
    { q: 'Which component of the 10Y yield hurts NQ tech multiples hardest?', o: ['Real Yield (TIPS)', 'Euro currency', 'Gold coins'], a: 0, e: 'Nominal 10Y = Real Yield + Breakeven. Higher real yields = higher true cost of money.' },
    { q: 'CPI prints HOT (higher than expected) during an inflation fight. First move for NQ?', o: ['Usually dumps (2Y & DXY jump)', 'Guaranteed +500 pt moon', 'Stops trading'], a: 0, e: 'Hot CPI → hawkish Fed → 2Y/10Y/DXY jump → NQ pressured.' },
    { q: 'Which inflation gauge is the Fed’s official 2% target?', o: ['Core PCE', 'Big Mac Index', 'Retail Sales'], a: 0, e: 'Core PCE strips volatile food/energy and adjusts for consumer substitutions.' },
    { q: 'What value triggers a Sahm Rule recession warning?', o: ['+0.50', '−1.00', '5.00'], a: 0, e: '3m average unemployment rising 0.50% above its 12m low.' },
    { q: 'EUR/USD makes up roughly what % of DXY (US Dollar Index)?', o: ['~57.6% (over half!)', '~5%', '~99%'], a: 0, e: 'So ECB policy swings DXY heavily!' },
    { q: 'A 10Y Treasury auction clears +3.5 bp ABOVE the 12:55 PM ET yield. That is:', o: ['A weak Tail (hurts NQ)', 'A strong Stop-Through', 'On the screws'], a: 0, e: 'Weak demand → yields jump unless faded by 1:20 PM ET.' },
    { q: 'Fed Net Liquidity formula from the H.4.1 report is:', o: ['WALCL − TGA − ON RRP', 'WALCL + TGA + ON RRP', 'VIX ÷ 16'], a: 0, e: 'Subtract cash locked inside TGA and ON RRP.' },
    { q: 'USD/JPY drops −2.0% in one day after a BOJ surprise. Risk to NQ?', o: ['Yen Carry Unwind (forced NQ selling)', 'Free rally', 'No link'], a: 0, e: 'Funds borrowed cheap Yen to buy tech; surging Yen forces margin-call liquidations!' },
    { q: 'What does VIX in BACKWARDATION signal to a prop trader?', o: ['Panic/stress — cut contract size!', 'Ultra calm — double risk', 'Market closed'], a: 0, e: 'Near-term fear exceeds future fear — shift to ~0.4× MNQ sizing.' },
    { q: 'Rule of 16: With VIX at 20, estimated 1σ daily ES % range is:', o: ['±1.25%', '±0.25%', '±4.00%'], a: 0, e: '20 ÷ 16 = 1.25% (NQ moves ~1.25× ES!).' },
    { q: 'Key difference between DEX and GEX?', o: ['DEX = current directional delta weight; GEX = rate of hedging acceleration', 'They are identical', 'DEX is only oil'], a: 0, e: 'Think: DEX = where weight leans; GEX = sticky brakes (+GEX) vs black ice (−GEX)!' },
    { q: 'In a +GEX regime (above Zero Gamma Flip), dealers tend to:', o: ['Buy dips & sell rips (pinning)', 'Sell dips & buy rips', 'Freeze'], a: 0, e: 'Fade VAH/VAL & Call/Put Walls when CVD confirms absorption.' },
    { q: 'ICT “Liquidity Sweep / Turtle Soup” + CVD absorption equals what in AMT?', o: ['Failed Auction / Excess Tail', 'POC magnet', 'Double Distribution'], a: 0, e: 'Exact same institutional rejection event!' },
    { q: 'On a $100k prop account with $3,000 Max Drawdown, base risk % off:', o: ['$3,000 Max Drawdown buffer', '$100,000 face value', 'Monthly rent'], a: 0, e: 'Your real risk capital IS the trailing drawdown buffer!' }
  ];
  let qAns = {};
  let best = 0;
  try { best = +localStorage.getItem(STORE_BEST) || 0; } catch (e) {}
  function renderQuiz() {
    const box = document.getElementById('quizBox'); box.innerHTML = '';
    let score = 0;
    quiz.forEach((it, qi) => {
      const p = qAns[qi]; if (p === it.a) score++;
      const card = document.createElement('div'); card.className = 'subcard small';
      card.innerHTML = `<div style="font-weight:750;margin-bottom:8px;">${qi + 1}. ${it.q}</div>`;
      const row = document.createElement('div'); row.style.display = 'grid'; row.style.gap = '6px';
      it.o.forEach((opt, oi) => {
        const b = document.createElement('button');
        b.className = 'btn'; b.style.textAlign = 'left';
        if (p !== undefined) {
          b.disabled = true;
          if (oi === it.a) { b.style.borderColor = 'var(--success)'; b.style.color = 'var(--success)'; }
          else if (oi === p) { b.style.borderColor = 'var(--danger)'; b.style.color = 'var(--danger)'; }
          else b.style.opacity = '0.55';
        }
        b.textContent = opt;
        b.onclick = () => { qAns[qi] = oi; renderQuiz(); };
        row.appendChild(b);
      });
      card.appendChild(row);
      if (p !== undefined) {
        const fb = document.createElement('div');
        fb.style.marginTop = '7px';
        fb.className = p === it.a ? 'highlight-ok' : 'highlight-warn';
        fb.textContent = (p === it.a ? '✓ Correct! ' : '✗ Note: ') + it.e;
        card.appendChild(fb);
      }
      box.appendChild(card);
    });
    if (score > best) { best = score; try { localStorage.setItem(STORE_BEST, String(best)); } catch (e) {} }
    document.getElementById('quizScore').textContent = `Score: ${score} / ${quiz.length}`;
    document.getElementById('quizBest').textContent = `Best: ${best} / ${quiz.length}`;
  }
  document.getElementById('quizReset').onclick = () => { qAns = {}; renderQuiz(); };
  renderQuiz();

  function redrawAllCanvases() { drawCurve(); drawVix(); drawGex(); drawVp(); }
  window.addEventListener('resize', redrawAllCanvases);

  // Load initial hash route
  const initialHash = (location.hash || '').replace('#', '');
  if (initialHash) goTo(initialHash);
})();
