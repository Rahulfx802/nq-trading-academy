(() => {
  const MODS = [
    { id: 'm0', num: '00', old: 'm0', title: "Stocks, Futures & Why Rates Matter", desc: "Stocks, indexes, futures, contract math, discount rate." },
    { id: 'm1', num: '01', old: 'm0', title: "Economy, Valuation & Risk/Reward", desc: "Inflation, GDP, policy, P/E, order types, expectancy." },
    { id: 'm2', num: '02', old: 'm1', title: "Bonds, Treasuries & Yield", desc: "Bonds, Treasuries, the three kinds of yield." },
    { id: 'm3', num: '03', old: 'm1', title: "Bond Price vs Yield & Bond Types", desc: "Price/yield seesaw and all bond types." },
    { id: 'm4', num: '04', old: 'm1', title: "Inflation and the Treasury Curve", desc: "Inflation effect on bonds, curve snapshot, real examples." },
    { id: 'm5', num: '05', old: 'm2', title: "Interest Rates, Fed Funds & Repo", desc: "Interest rates, EFFR, repo and reverse repo." },
    { id: 'm6', num: '06', old: 'm2', title: "The Rate Cycle", desc: "The 5 rate cycle phases with real examples." },
    { id: 'm7', num: '07', old: 'm2', title: "Yield Curve & Real Yields", desc: "Real yields, curve shapes, the 4 curve movers." },
    { id: 'm8', num: '08', old: 'm3', title: "Treasury Auctions & MOVE", desc: "MOVE index, auction buyers, tails, auction lab." },
    { id: 'm9', num: '09', old: 'm4', title: "Central Banks", desc: "Fed, BOJ, ECB, PBOC." },
    { id: 'm10', num: '10', old: 'm4', title: "Yen Carry Trade & the Dollar", desc: "Yen carry trade, DXY and VIX." },
    { id: 'm11', num: '11', old: 'm5', title: "Liquidity & Credit Spreads", desc: "QE/QT, net liquidity, credit spreads." },
    { id: 'm12', num: '12', old: 'm6', title: "Monetary Policy", desc: "Monetary policy and the current stance." },
    { id: 'm13', num: '13', old: 'm6', title: "Federal Funds Rate & FOMC", desc: "Fed funds rate, FOMC and its statement." },
    { id: 'm14', num: '14', old: 'm6', title: "CPI Inflation", desc: "CPI, m/m and y/y, core vs headline." },
    { id: 'm15', num: '15', old: 'm6', title: "PPI, ADP & NFP", desc: "PPI, ADP employment, Non-Farm Payrolls." },
    { id: 'm16', num: '16', old: 'm6', title: "How News Reaches NQ", desc: "News chain, ripple simulator, calendar." },
    { id: 'm17', num: '17', old: 'm7', title: "VIX, VXN & Risk Premium", desc: "VIX, VXN, volatility risk premium." },
    { id: 'm18', num: '18', old: 'm7', title: "Term Structure & Expected Move", desc: "VIX term structure and Rule of 16." },
    { id: 'm19', num: '19', old: 'm8', title: "IV, Skew & Open Interest", desc: "Implied volatility, skew, open interest." },
    { id: 'm20', num: '20', old: 'm8', title: "Gamma & Dealer Positioning", desc: "Gamma, dealer positioning, DEX." },
    { id: 'm21', num: '21', old: 'm8', title: "GEX, Gamma Flip & Walls", desc: "GEX, zero gamma, call wall, put wall." },
    { id: 'm22', num: '22', old: 'm8', title: "Vanna & Gamma Squeeze", desc: "Vanna exposure and gamma squeeze." },
    { id: 'm23', num: '23', old: 'm8', title: "Using Options Levels", desc: "Morning checklist, Greeks reference, NQ converter." },
    { id: 'm24', num: '24', old: 'm9', title: "Volume Profile & VWAP", desc: "POC, VAH, VAL, VWAP, profile shapes." },
    { id: 'm25', num: '25', old: 'm9', title: "Market Profile & Day Types", desc: "TPO, day types, 4 opening types." },
    { id: 'm26', num: '26', old: 'm9', title: "Orderflow & the 9:30 Playbook", desc: "Delta, footprint, playbook, setup grader." },
    { id: 'm27', num: '27', old: 'm10', title: "Routine & Checklist", desc: "Daily and weekly routine, checklist, tools, books." },
    { id: 'm28', num: '28', old: 'm10', title: "Prop Firm Risk", desc: "Position sizer and prop-firm rules." },
    { id: 'm29', num: '29', old: 'm11', title: "Decoder & Quiz", desc: "Dashboard decoder and 22-question quiz." }
  ];

  // append the new lessons, then order everything by level and number it
  window.NEW_LESSONS.forEach(l => MODS.push({ id: l.id, title: l.title, desc: l.what.split('. ')[0].replace(/\.$/, '') + '.' }));
  const order = window.CURRICULUM.flatMap(c => c.ids);
  MODS.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  MODS.forEach((m, i) => {
    m.num = window.LAB.byId[m.id].number;
    m.step = window.LAB.byId[m.id].step;
    m.label = 'Lesson ' + m.step + ' · Ref Ch ' + m.num;
    m.lv = window.CURRICULUM.find(c => c.ids.includes(m.id));
    m.short = window.OLD_LABELS[m.id] || window.LAB.byId[m.id].short;
  });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  document.getElementById('navLevels').innerHTML = window.CURRICULUM.map(c => {
    const name = `Phase ${c.n} · ${c.title}`;
    return `<details class="nav-sec" data-group="${esc(name)}"><summary>${esc(name)}</summary>` + MODS.filter(m => m.lv === c).map(m =>
      `<button class="nav-item" type="button" data-go="${m.id}"><span class="nav-left"><span class="nav-num">${m.step}</span><span class="nav-label" title="${esc(m.label)}">${esc(m.short)}</span><small class="ref-ch">Ref Ch ${m.num}</small></span></button>`).join('') + '</details>';
  }).join('');
  MODS.forEach(m => {
    const e = document.querySelector(`#page-${m.id} .eyebrow`);
    if (e) e.innerHTML = `Lesson ${m.step} <span class="ref-ch">Ref Ch ${m.num}</span> · Phase ${m.lv.n} · ${esc(m.lv.title)}`;
  });
  document.querySelectorAll('[data-lref]').forEach(x => { x.textContent = MODS.find(m => m.id === x.dataset.lref).label; });

  const K_DONE = 'nq_cockpit_done_v3';
  const K_CHK  = 'nq_cockpit_chk_v2';
  const K_BEST = 'nq_cockpit_best_v2';
  const K_THEME = 'nq_cockpit_theme_v3';

  let done = {};
  try {
    const saved = localStorage.getItem(K_DONE);
    if (saved) done = JSON.parse(saved);
    else {
      // carry progress over from the old 12-module layout
      const old = JSON.parse(localStorage.getItem('nq_cockpit_done_v2') || '{}');
      MODS.forEach(m => { if (old[m.old]) done[m.id] = true; });
      localStorage.setItem(K_DONE, JSON.stringify(done));
    }
  } catch (e) {}

  const cssVar = (n, fb = '#888') => getComputedStyle(document.body).getPropertyValue(n).trim() || fb;

  // ============ THEMES (Institutional Dark / Ocean / Daylight / Liquid Glass) ============
  function setTheme(t) {
    document.body.setAttribute('data-theme', t);
    document.querySelectorAll('.theme-btn').forEach(b => {
      b.setAttribute('aria-pressed', b.dataset.setTheme === t ? 'true' : 'false');
    });
    try { localStorage.setItem(K_THEME, t); } catch (e) {}
    setTimeout(redrawAll, 20);
  }
  let initTheme = 'institutional';
  try { initTheme = localStorage.getItem(K_THEME) || 'institutional'; } catch (e) {}
  document.querySelectorAll('.theme-btn').forEach(b => b.onclick = () => setTheme(b.dataset.setTheme));
  setTheme(['institutional', 'synex', 'light', 'glass'].includes(initTheme) ? initTheme : 'institutional');

  // ============ MOBILE DRAWER ============
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('backdrop');
  function closeDrawer() { sidebar.classList.remove('open'); backdrop.classList.remove('open'); }
  document.getElementById('menuBtn').onclick = () => { sidebar.classList.add('open'); backdrop.classList.add('open'); };
  document.getElementById('closeDrawer').onclick = closeDrawer;
  backdrop.onclick = closeDrawer;

  // ============ LIVE ET / IST CLOCK ============
  function tickClock() {
    try {
      const now = new Date();
      const et = now.toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: true });
      const ist = now.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true });
      document.getElementById('liveClock').textContent = `${et} ET · ${ist} IST`;
    } catch (e) {}
  }
  tickClock(); setInterval(tickClock, 20000);

  // ============ IMAGE LIGHTBOX ============
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  document.querySelectorAll('img.zoomable').forEach(img => {
    img.onclick = () => { lightboxImg.src = img.src; lightboxImg.alt = img.alt; lightbox.classList.add('open'); };
  });
  lightbox.onclick = () => lightbox.classList.remove('open');
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { lightbox.classList.remove('open'); closeDrawer(); } });

  // ============ NAVIGATION & PROGRESS ============
  function renderRoadmap() {
    const grid = document.getElementById('roadmapGrid');
    grid.innerHTML = '';
    const nav = document.getElementById('partNav');
    const resume = MODS.find(m => !done[m.id]) || MODS[0];
    nav.innerHTML = '<button class="btn solid" data-open="m0">Start Lesson 01</button>' +
      (resume.id === 'm0' ? '' : '<button class="btn" data-open="' + resume.id + '">Continue at ' + resume.label + '</button>') +
      window.CURRICULUM.map(c => '<button class="btn" data-part="' + c.n + '">Phase ' + c.n + '</button>').join('');
    nav.querySelectorAll('[data-part]').forEach(b => b.onclick = () => {
      const heading = document.getElementById('part-' + b.dataset.part);
      heading.focus({preventScroll:true});
      heading.scrollIntoView({block:'start'});
    });
    let count = 0;
    let level = null;
    MODS.forEach(m => {
      const ok = !!done[m.id]; if (ok) count++;
      if (m.lv !== level) {
        level = m.lv;
        grid.insertAdjacentHTML('beforeend', `<div class="level-head" id="part-${level.n}" tabindex="-1"><span class="eyebrow">Phase ${level.n} · ${level.ids.filter(id=>done[id]).length}/${level.ids.length} complete</span><h3>${esc(level.title)}</h3><p class="muted">${esc(level.label)}</p><details><summary>Books and primary sources</summary><ul>${level.reading.map(([name,url])=>`<li><a href="${url}" target="_blank" rel="noopener">${esc(name)}</a></li>`).join('')}</ul></details></div>`);
      }
      const b = document.createElement('article');
      b.className = 'road-card' + (ok ? ' done' : '');
      const lesson = window.LAB.byId[m.id];
      b.innerHTML = `<button type="button" class="chapter-open" data-open="${m.id}"><span class="road-top"><span class="step-tag">Lesson ${m.step} <small class="ref-ch">Ref Ch ${m.num}</small></span><span>${ok?'✓ DONE':'OPEN →'}</span></span><strong>${esc(m.title)}</strong><span class="muted">${esc(lesson.chapter.question)}</span></button>
        <span class="course-phase">${TUTORS[m.id].cases.length} examples · Replay · 2 diagrams</span><span class="pretag">Prerequisites · ${lesson.required.map(id=>'Ch. '+window.LAB.byId[id].number).join(', ')||'None'}</span>
        ${window.courseSources(lesson)}`;
      grid.appendChild(b);
    });
    const pct = Math.round((count / MODS.length) * 100);
    document.getElementById('courseTotal').textContent = count + '/' + MODS.length + ' complete';
    document.getElementById('sidePct').textContent = `${count}/${MODS.length}`;
    document.getElementById('sideBar').style.width = pct + '%';
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('done', !!done[b.dataset.go]));
    document.dispatchEvent(new Event('nq:progress'));
  }

  function renderFooters() {
    MODS.forEach((m, i) => {
      const el = document.querySelector(`[data-footer="${m.id}"]`);
      if (!el) return;
      const prev = i === 0 ? 'lessons' : MODS[i - 1].id;
      const next = i < MODS.length - 1 ? MODS[i + 1].id : 'lessons';
      el.innerHTML = `
        <button class="btn" data-nav="${prev}">← ${i === 0 ? 'All chapters' : MODS[i - 1].label}</button>
        <label class="done-label"><input type="checkbox" ${done[m.id] ? 'checked' : ''} data-done="${m.id}"/> Mark Lesson ${m.step} Read</label>
        <button class="btn solid" data-nav="${next}">${i < MODS.length - 1 ? 'Next · ' + MODS[i + 1].label + ' →' : 'All chapters →'}</button>`;
      el.querySelectorAll('[data-nav]').forEach(b => b.onclick = () => goTo(b.dataset.nav));
      el.querySelector('[data-done]').onchange = e => {
        done[m.id] = e.target.checked;
        try { localStorage.setItem(K_DONE, JSON.stringify(done)); } catch (er) {}
        renderRoadmap();
      };
    });
  }

  function goTo(id) {
    const ok = !!document.getElementById('page-' + id);
    const t = ok ? id : 'home';
    document.querySelectorAll('.nav-item').forEach(b => b.dataset.go === t ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
    document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === 'page-' + t));
    closeDrawer();
    if (location.hash !== '#' + t) history.replaceState(null, '', '#' + t);
    setTimeout(redrawAll, 30);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.dispatchEvent(new CustomEvent('nq:page', { detail: t }));
  }
  document.querySelectorAll('.nav-item').forEach(b => b.onclick = () => goTo(b.dataset.go));
  renderRoadmap(); renderFooters();
  document.addEventListener('DOMContentLoaded',renderRoadmap,{once:true});
  window.NQ = { MODS, goTo, isDone: id => !!done[id] };

  // ============ M1: BOND SEESAW ============
  function updBond() {
    const p = +document.getElementById('bondSlider').value;
    const y = (45 / p) * 100;
    document.getElementById('bondP').textContent = '$' + p;
    document.getElementById('bondY').textContent = y.toFixed(2) + '%';
    const c = document.getElementById('bondChip'), b = document.getElementById('bondB'), n = document.getElementById('bondNote');
    if (y >= 4.9) {
      c.className = 'badge bad'; c.textContent = 'NQ Headwind';
      b.textContent = 'Pressure'; b.style.color = 'var(--danger)';
      n.textContent = 'Bonds are being sold → price falls → yield jumps near/above 5%. Safe Treasury yields compete directly with high-P/E NQ stocks!';
    } else if (y <= 4.1) {
      c.className = 'badge ok'; c.textContent = 'Tailwind';
      b.textContent = 'Support'; b.style.color = 'var(--success)';
      n.textContent = 'Bonds are being bought → yields fall. Easier discount rate supports NQ (unless buying is pure recession panic!).';
    } else {
      c.className = 'badge warn'; c.textContent = 'Neutral';
      b.textContent = 'Mixed'; b.style.color = 'var(--fg)';
      n.textContent = 'Yields sit in a comfortable middle zone — GEX walls, earnings & orderflow lead intraday NQ.';
    }
  }
  document.getElementById('bondSlider').addEventListener('input', updBond); updBond();

  // ============ M2: REAL YIELD & YIELD CURVE ============
  function updReal() {
    const nom = +document.getElementById('nom10Slider').value, be = +document.getElementById('be10Slider').value;
    const real = +(nom - be).toFixed(2);
    document.getElementById('nom10Out').textContent = nom.toFixed(2) + '%';
    document.getElementById('be10Out').textContent = be.toFixed(2) + '%';
    const rp = Math.max(18, Math.min(82, (real / Math.max(nom, 0.5)) * 100));
    const rb = document.getElementById('realBar'); rb.style.width = rp + '%'; rb.textContent = `Real ${real.toFixed(2)}%`;
    const bb = document.getElementById('beBar'); bb.style.width = (100 - rp) + '%'; bb.textContent = `BE ${be.toFixed(2)}%`;
    const badge = document.getElementById('realBadge'), txt = document.getElementById('realText');
    if (real >= 2.3) {
      badge.className = 'badge bad'; badge.textContent = 'Real-Yield Driven (Hurts NQ!)';
      txt.textContent = `After-inflation cost of money (${real.toFixed(2)}%) is elevated — compresses NQ tech multiples directly!`;
    } else if (be >= 2.7) {
      badge.className = 'badge warn'; badge.textContent = 'Inflation-Driven';
      txt.textContent = `Breakeven inflation (${be.toFixed(2)}%) is driving yields — hurts NQ less immediately unless Fed hikes harder.`;
    } else {
      badge.className = 'badge ok'; badge.textContent = 'Balanced / Supportive';
      txt.textContent = `Moderate real yield (${real.toFixed(2)}%) and anchored breakeven (${be.toFixed(2)}%) — friendly for tech growth.`;
    }
  }
  ['nom10Slider', 'be10Slider'].forEach(id => document.getElementById(id).addEventListener('input', updReal)); updReal();

  let activeCurve = 'bearFlattener';
  const cLabels = ['3M', '2Y', '5Y', '7Y', '10Y', '20Y', '30Y'];
  const cData = {
    bearFlattener: { name: 'Bear Flattener (illustrative)', cls: 'warn', b: [4.35, 4.52, 4.65, 4.78, 4.92, 5.20, 5.28], a: [4.44, 4.85, 4.84, 4.92, 5.02, 5.34, 5.41], why: 'Short yields (2Y) climb faster than long yields (10Y).', drv: 'Hot inflation or hawkish Fed repricing more hikes.', nq: 'Choppy headwind; data days (CPI/PCE/NFP) own the session.' },
    bearSteepener: { name: 'Bear Steepener', cls: 'bad', b: [4.30, 4.60, 4.68, 4.75, 4.80, 5.00, 5.08], a: [4.32, 4.65, 4.85, 5.02, 5.18, 5.46, 5.58], why: 'Long yields (10Y/30Y) jump faster than short yields.', drv: 'Weak Treasury auctions, deficit supply, sticky inflation.', nq: 'Brutal on NQ discount rate! Respect long-end spikes.' },
    bullSteepener: { name: 'Bull Steepener', cls: 'bad', b: [4.80, 4.60, 4.35, 4.32, 4.30, 4.52, 4.58], a: [4.10, 3.65, 3.80, 3.92, 4.08, 4.42, 4.52], why: 'Short yields (2Y) crash faster than long yields.', drv: 'Jobs cracking / recession fear → urgent Fed cuts priced.', nq: 'De-inversion danger! Vol spikes, risk-off selling hits NQ.' },
    bullFlattener: { name: 'Bull Flattener', cls: 'ok', b: [4.50, 4.45, 4.55, 4.68, 4.80, 5.05, 5.12], a: [4.42, 4.25, 4.18, 4.20, 4.26, 4.48, 4.54], why: 'Long yields drop faster than short yields.', drv: 'Cooling inflation & flight-to-safety bond buying.', nq: 'Usually supportive for NQ unless credit stress explodes.' },
    inverted: { name: 'Inverted Curve (2Y > 10Y)', cls: 'warn', b: [4.20, 4.40, 4.55, 4.65, 4.75, 4.90, 4.95], a: [5.40, 5.05, 4.60, 4.45, 4.35, 4.55, 4.48], why: 'Short rates exceed long rates (negative 2s10s).', drv: 'Very tight policy choking future growth.', nq: 'Warning signal — crashes often arrive once it un-inverts fast!' }
  };
  function drawCurve() {
    const c = document.getElementById('curveCanvas');
    if (!c || c.offsetParent === null) return;
    const dpr = window.devicePixelRatio || 1, w = c.clientWidth || 500, h = 230;
    c.width = w * dpr; c.height = h * dpr;
    const ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
    const muted = cssVar('--muted'), border = cssVar('--border'), pri = cssVar('--primary');
    const d = cData[activeCurve], pad = { l: 44, r: 18, t: 24, b: 28 }, minY = 3.4, maxY = 5.8;
    const x = i => pad.l + (i / (cLabels.length - 1)) * (w - pad.l - pad.r);
    const y = v => pad.t + (h - pad.t - pad.b) * (1 - (v - minY) / (maxY - minY));
    ctx.strokeStyle = border; ctx.fillStyle = muted; ctx.font = '12px sans-serif';
    [3.5, 4.0, 4.5, 5.0, 5.5].forEach(v => { ctx.beginPath(); ctx.moveTo(pad.l, y(v)); ctx.lineTo(w - pad.r, y(v)); ctx.stroke(); ctx.textAlign = 'right'; ctx.fillText(v.toFixed(1) + '%', pad.l - 6, y(v) + 4); });
    cLabels.forEach((l, i) => { ctx.textAlign = 'center'; ctx.fillText(l, x(i), h - 8); });
    ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = muted; ctx.lineWidth = 2;
    ctx.beginPath(); d.b.forEach((v, i) => i ? ctx.lineTo(x(i), y(v)) : ctx.moveTo(x(i), y(v))); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = pri; ctx.lineWidth = 3;
    ctx.beginPath(); d.a.forEach((v, i) => i ? ctx.lineTo(x(i), y(v)) : ctx.moveTo(x(i), y(v))); ctx.stroke();
    d.a.forEach((v, i) => { ctx.fillStyle = pri; ctx.beginPath(); ctx.arc(x(i), y(v), 4, 0, Math.PI * 2); ctx.fill(); });
    ctx.textAlign = 'left'; ctx.fillStyle = muted; ctx.fillText('--- Before', pad.l + 4, 15);
    ctx.fillStyle = pri; ctx.fillText('● After', pad.l + 84, 15);
    document.getElementById('curveInfo').innerHTML = `<span class="badge ${d.cls}">${d.name}</span><p style="margin:10px 0 6px;"><strong>Move:</strong> ${d.why}</p><p style="margin:0 0 6px;"><strong>Driver:</strong> ${d.drv}</p><div class="example"><strong>NQ Impact:</strong> ${d.nq}</div>`;
  }
  document.querySelectorAll('#curveBtns button').forEach(b => b.onclick = () => {
    activeCurve = b.dataset.curve;
    document.querySelectorAll('#curveBtns button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    drawCurve();
  });

  // ============ M3: AUCTIONS ============
  const aucMap = {
    stop: { cls: 'ok', lbl: 'STRONG DEMAND', m: 'WI 4.983% → Cleared 4.968% (−1.5 bp)', t: 'A stop-through suggests relatively strong bids. Check whether yields stay lower before inferring support for NQ.' },
    screws: { cls: 'pri', lbl: 'ON THE SCREWS', m: 'WI 4.719% → Cleared 4.719% (0.0 bp)', t: 'Cleared right at market expectations. Go straight back to AMT levels & CVD.' },
    smallTail: { cls: 'warn', lbl: 'SLIGHTLY SOFT', m: 'WI 5.288% → Cleared 5.300% (+1.2 bp; illustrative)', t: 'A modest tail can coexist with high coverage. Compare the offer size, bidder mix and yield response.' },
    bigTail: { cls: 'bad', lbl: 'WEAK / DANGER', m: 'WI 5.270% → Cleared 5.305% (+3.5 bp)', t: 'A tail suggests softer demand relative to the when-issued price. Check dealer awards and whether yields stay higher.' }
  };
  function renderAuc(k) {
    const a = aucMap[k];
    document.querySelectorAll('#aucBtns button').forEach(b => b.setAttribute('aria-pressed', b.dataset.auc === k ? 'true' : 'false'));
    document.getElementById('aucOut').innerHTML = `<div class="subcard"><span class="badge ${a.cls}">${a.lbl}</span><div class="mono" style="margin-top:8px;font-weight:700;">${a.m}</div></div><div class="subcard" style="grid-column:span 2;"><strong>Simulation · Possible interpretation</strong><p class="muted" style="margin:6px 0 0;">${a.t}</p></div>`;
  }
  document.querySelectorAll('#aucBtns button').forEach(b => b.onclick = () => renderAuc(b.dataset.auc)); renderAuc('stop');

  // ============ M5: NET LIQUIDITY SANDBOX ============
  function updLiq() {
    const w = +document.getElementById('walclSlider').value, t = +document.getElementById('tgaSlider').value, r = +document.getElementById('rrpSlider').value;
    const net = w - t / 1000 - r / 1000;
    document.getElementById('walclOut').textContent = `$${w.toFixed(2)}T`;
    document.getElementById('tgaOut').textContent = `$${t}B`;
    document.getElementById('rrpOut').textContent = `$${r}B`;
    const np = (net / w) * 100, tp = (t / 1000 / w) * 100, rp = Math.max(0, 100 - np - tp);
    const nb = document.getElementById('liqNetBar'); nb.style.width = np + '%'; nb.textContent = `Net $${net.toFixed(2)}T`;
    const tb = document.getElementById('liqTgaBar'); tb.style.width = tp + '%'; tb.textContent = t >= 300 ? 'TGA' : '';
    const rb = document.getElementById('liqRrpBar'); rb.style.width = rp + '%'; rb.textContent = r >= 300 ? 'RRP' : '';
    document.getElementById('liqVerdict').textContent = r < 100
      ? `Model estimate · With $${r}B in ON RRP, there is less scope for runoff to offset a TGA increase. Reserve effects depend on funding sources.`
      : `Model estimate · ON RRP ($${r}B) may fall if funds shift into bills. A TGA refill need not draw on ON RRP first.`;
  }
  ['walclSlider', 'tgaSlider', 'rrpSlider'].forEach(id => document.getElementById(id).addEventListener('input', updLiq)); updLiq();

  // ============ M6: NEWS RIPPLE SIMULATOR ============
  const newsMap = {
    cpiHot: { title: 'CPI Prints HOT (3.3% vs 2.9% est.)', cls: 'bad', y2: '↑↑ Surges', y10: '↑↑ Spikes', dxy: '↑↑ Jumps', vix: '↑ Rises', nq: '↓↓ Drops hard', tip: 'Sample outcome only. Compare the next two intervals of yields, signed trades and price movement. CVD alone cannot establish absorption.' },
    cpiCool: { title: 'CPI Prints COOL (2.6% vs 2.9% est.)', cls: 'ok', y2: '↓↓ Crashes', y10: '↓↓ Drops', dxy: '↓↓ Falls', vix: '↓↓ Vol crush', nq: '↑↑ Explosive rally', tip: 'Vanna tailwind! Pullbacks to LVN / opening-drive LVN often hold cleanly.' },
    unempSpike: { title: 'Unemployment Spikes (4.0% → 4.5%)', cls: 'warn', y2: '↓↓ Drops fast', y10: '↓ Safety bid', dxy: '↓ Weakens', vix: '↑↑ Backwardation', nq: '↓→ Growth panic', tip: 'Bad jobs hurt earnings faster than cuts help! Cut prop size immediately.' },
    nfpStrong: { title: 'NFP Strong (+290k vs +160k est.)', cls: 'warn', y2: '↑ Firms up', y10: '↑ Creeps up', dxy: '↑ Higher', vix: '→ Calm', nq: '↔ Tug-of-war', tip: 'In inflation fear, strong jobs = hawkish pressure. Let AMT Open Type decide!' },
    fomcHawk: { title: 'FOMC Hawkish Surprise (2:00 PM ET)', cls: 'bad', y2: '↑↑ Vertical', y10: '↑ Rises', dxy: '↑↑ Jumps', vix: '↑ Spikes', nq: '↓↓ Whippy dump', tip: 'Respect prop ±2 min news rules. First 2:00 PM spike often reverses at 2:30 PM Powell Q&A!' }
  };
  function renderNews(k) {
    const n = newsMap[k];
    document.querySelectorAll('#newsBtns button').forEach(b => b.setAttribute('aria-pressed', b.dataset.news === k ? 'true' : 'false'));
    document.getElementById('newsOut').innerHTML = `<div class="subcard"><div class="between"><strong>${n.title}</strong><span class="badge ${n.cls}">Chain Reaction</span></div>
      <div class="grid g-5 small" style="margin:10px 0;">
        <div class="card compact"><div class="xs dim">2Y Yield</div><strong>${n.y2}</strong></div>
        <div class="card compact"><div class="xs dim">10Y Yield</div><strong>${n.y10}</strong></div>
        <div class="card compact"><div class="xs dim">DXY</div><strong>${n.dxy}</strong></div>
        <div class="card compact"><div class="xs dim">VIX</div><strong>${n.vix}</strong></div>
        <div class="card compact"><div class="xs dim">NQ</div><strong>${n.nq}</strong></div>
      </div><div class="example"><strong>Prop Rule:</strong> ${n.tip}</div></div>`;
  }
  document.querySelectorAll('#newsBtns button').forEach(b => b.onclick = () => renderNews(b.dataset.news)); renderNews('cpiHot');

  // ============ M7: VIX TERM STRUCTURE & RULE OF 16 ============
  let activeVix = 'contango';
  const vixMap = {
    contango: { v: [15.5, 17.0, 18.6, 19.8, 20.6], n: 'CONTANGO (Normal · Dec 28): Future months cost more than today. Scares fade fast — normal prop sizing (1.0×).' },
    flat: { v: [21.5, 22.0, 21.8, 22.1, 22.0], n: 'FLAT (Caution): Short-term fear matches long-term. Trim prop size (~0.65×).' },
    backwardation: { v: [29.0, 26.2, 23.8, 22.2, 21.4], n: 'BACKWARDATION (Panic!): Near-term insurance costs MORE than 3M out. Cut size to 0.4× MNQ!' }
  };
  function drawVix() {
    const c = document.getElementById('vixCanvas');
    if (!c || c.offsetParent === null) return;
    const dpr = window.devicePixelRatio || 1, w = c.clientWidth || 460, h = 190;
    c.width = w * dpr; c.height = h * dpr;
    const ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
    const col = cssVar(activeVix === 'contango' ? '--success' : activeVix === 'flat' ? '--warning' : '--danger');
    const muted = cssVar('--muted'), border = cssVar('--border');
    const vals = vixMap[activeVix].v, lbls = ['Spot', 'M1', 'M2', 'M3', 'M6'], pad = { l: 38, r: 16, t: 18, b: 26 };
    const x = i => pad.l + (i / (vals.length - 1)) * (w - pad.l - pad.r);
    const y = v => pad.t + (h - pad.t - pad.b) * (1 - (v - 12) / 20);
    ctx.strokeStyle = border; ctx.fillStyle = muted; ctx.font = '12px sans-serif';
    [15, 20, 25, 30].forEach(v => { ctx.beginPath(); ctx.moveTo(pad.l, y(v)); ctx.lineTo(w - pad.r, y(v)); ctx.stroke(); ctx.textAlign = 'right'; ctx.fillText(v, pad.l - 6, y(v) + 4); });
    lbls.forEach((l, i) => { ctx.textAlign = 'center'; ctx.fillText(l, x(i), h - 8); });
    ctx.strokeStyle = col; ctx.lineWidth = 3;
    ctx.beginPath(); vals.forEach((v, i) => i ? ctx.lineTo(x(i), y(v)) : ctx.moveTo(x(i), y(v))); ctx.stroke();
    vals.forEach((v, i) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x(i), y(v), 4.5, 0, Math.PI * 2); ctx.fill(); });
    document.getElementById('vixNote').textContent = vixMap[activeVix].n;
  }
  document.querySelectorAll('#vixBtns button').forEach(b => b.onclick = () => {
    activeVix = b.dataset.vix;
    document.querySelectorAll('#vixBtns button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    drawVix();
  });

  function updVixCalc() {
    const vix = +document.getElementById('vixCalcSlider').value, nq = +document.getElementById('nqPriceIn').value || 21500;
    const pct = vix / 16, pts = Math.round(nq * (pct / 100));
    document.getElementById('vixCalcOut').textContent = vix.toFixed(1);
    document.getElementById('esDailyPct').textContent = `±${pct.toFixed(2)}%`;
    document.getElementById('nqDailyPts').textContent = `±${pts} pts`;
    document.getElementById('vixTip').textContent = 'Simulation · VXN ÷ 16 scales annualized volatility to roughly one trading day. Actual moves can exceed this range. It does not prescribe a stop or position size.';
  }
  ['vixCalcSlider', 'nqPriceIn'].forEach(id => document.getElementById(id).addEventListener('input', updVixCalc)); updVixCalc();

  // ============ M8: GEX LADDER & BASIS CONVERTER ============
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
    const pad = { l: 50, r: 16, t: 22, b: 14 }, pw = w - pad.l - pad.r, ph = h - pad.t - pad.b, zx = pad.l + pw / 2, rh = ph / gexRows.length;
    ctx.strokeStyle = border; ctx.beginPath(); ctx.moveTo(zx, pad.t); ctx.lineTo(zx, h - pad.b); ctx.stroke();
    ctx.font = '12px sans-serif';
    gexRows.forEach((r, idx) => {
      const y = pad.t + (gexRows.length - 1 - idx) * rh, bw = (Math.abs(r.g) / 500) * (pw / 2 - 8);
      ctx.fillStyle = r.g >= 0 ? pos : neg;
      if (r.g >= 0) ctx.fillRect(zx, y + 3, bw, rh - 6); else ctx.fillRect(zx - bw, y + 3, bw, rh - 6);
      ctx.fillStyle = (r.s === 21200 || r.s === 21800) ? fg : muted; ctx.textAlign = 'right';
      ctx.fillText(r.s, pad.l - 6, y + rh / 2 + 4);
      if (r.s === 21800) { ctx.fillStyle = pos; ctx.fillText('Call Wall', zx - 6, y + rh / 2 + 4); }
      if (r.s === 21200) { ctx.textAlign = 'left'; ctx.fillStyle = neg; ctx.fillText('Put Wall', zx + 6, y + rh / 2 + 4); }
    });
    const frac = Math.max(0, Math.min(1, (spot - 21100) / 800)), sy = pad.t + ph - rh/2 - frac * (ph-rh);
    ctx.strokeStyle = pri; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(pad.l, sy); ctx.lineTo(w - pad.r, sy); ctx.stroke();
    ctx.fillStyle = pri; ctx.textAlign = 'right'; ctx.fillText(`SPOT ${spot}`, w - pad.r - 2, Math.max(16, sy - 5));
    ctx.fillStyle = muted; ctx.textAlign = 'center'; ctx.fillText('← −GEX (Ice) | +GEX (Brakes) →', zx, 13);

    const badge = document.getElementById('gexBadge'), ro = document.getElementById('gexReadout');
    badge.className = 'badge'; badge.textContent = 'SIMULATION';
    ro.textContent = Learning.strikeNote(gexRows, spot);
  }
  document.getElementById('gexSpotSlider').addEventListener('input', drawGex);

  function updConv() {
    const nq = +document.getElementById('convNq').value || 0, sp = +document.getElementById('convSpot').value || 1, st = +document.getElementById('convStrike').value || 0;
    document.getElementById('convOut').textContent = Math.round(st * (nq / sp)).toLocaleString();
  }
  ['convNq', 'convSpot', 'convStrike'].forEach(id => document.getElementById(id).addEventListener('input', updConv)); updConv();

  // ============ M9: AMT, VP, OPEN TYPES & GRADER ============
  let activeVp = 'd';
  const vpMap = {
    d: { t: 'D-Shape (Balanced)', bars: [6,12,22,42,68,92,100,90,66,40,20,10,5], poc: 6, val: 3, vah: 9, d: 'Buyers & sellers agree on value (70% volume inside VAH–VAL).', p: 'Test whether the edges reject price or trading starts building outside. A gamma estimate alone cannot decide this.' },
    p: { t: 'P-Shape (Short Covering)', bars: [6,8,9,10,14,24,52,85,100,88,62,30,12], poc: 8, val: 6, vah: 10, d: 'More volume at the top, less below. Short covering is one possible cause.', p: 'Compare a rotation in the upper cluster with a return down the thin region.' },
    b: { t: 'b-Shape (Liquidation)', bars: [12,30,64,92,100,82,48,22,12,9,8,6,5], poc: 4, val: 2, vah: 6, d: 'Sharp drop leaving thin tail above, volume pools low.', p: 'Compare selling at the low with how far price moved. Check traded volume and bid replenishment.' },
    dd: { t: 'Double Distribution (Trend)', bars: [18,56,88,72,32,12,10,13,36,82,100,74,22], poc: 10, val: 8, vah: 12, d: 'Two areas of heavy trade linked by a thinner area. Check a time profile separately for single prints.', p: 'Check whether trading begins to build between the two clusters.' }
  };
  function drawVp() {
    const c = document.getElementById('vpCanvas');
    if (!c || c.offsetParent === null) return;
    const d = vpMap[activeVp], dpr = window.devicePixelRatio || 1, w = c.clientWidth || 500, h = 240;
    c.width = w * dpr; c.height = h * dpr;
    const ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
    const va = cssVar('--primary'), out = cssVar('--muted'), poc = cssVar('--warning');
    const pad = { l: 16, r: 96, t: 18, b: 18 }, pw = w - pad.l - pad.r, rh = (h - pad.t - pad.b) / d.bars.length;
    d.bars.forEach((v, i) => {
      const y = pad.t + (d.bars.length - 1 - i) * rh, inVa = i >= d.val && i <= d.vah;
      ctx.fillStyle = i === d.poc ? poc : inVa ? va : out;
      ctx.globalAlpha = i === d.poc ? 1 : inVa ? 0.8 : 0.35;
      ctx.fillRect(pad.l, y + 2, (v / 100) * pw, rh - 4);
    });
    ctx.globalAlpha = 1; ctx.font = '12px sans-serif';
    const lr = (i, txt, col) => {
      const y = pad.t + (d.bars.length - 1 - i) * rh + rh / 2;
      ctx.strokeStyle = col; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r + 4, y); ctx.stroke();
      ctx.setLineDash([]); ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.fillText(txt, w - pad.r + 8, y + 4);
    };
    lr(d.vah, 'VAH (Top)', va); lr(d.poc, 'POC (Max)', poc); lr(d.val, 'VAL (Bot)', va);
    document.getElementById('vpInfo').innerHTML = `<h4>${d.t}</h4><p class="muted">${d.d}</p><div class="example"><strong>Playbook:</strong> ${d.p}</div><p class="xs dim" style="margin-top:8px;">Compare the high-volume regions (HVN) and low-volume regions (LVN). A profile alone cannot identify who traded.</p>`;
  }
  document.querySelectorAll('#vpBtns button').forEach(b => b.onclick = () => {
    activeVp = b.dataset.vp;
    document.querySelectorAll('#vpBtns button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    drawVp();
  });

  const openMap = {
    od: { n: 'Open drive', p: 'M15,62 L45,55 L80,41 L115,34 L152,18', c: 'In this illustration, price moves away from the open without a meaningful return.', a: 'Check whether continued participation supports the move. A return through the open would weaken it.' },
    otd: { n: 'Open-Test-Drive (Test & Go)', p: 'M15,62 L40,90 L58,66 L98,42 L152,20', c: 'Price tests an edge, stalls, then returns through the open.', a: 'Compare the return through the open with a second test that fails.' },
    orr: { n: 'Open-Rejection-Reverse', p: 'M15,62 L48,24 L72,42 L106,72 L152,95', c: 'Hits wall, stalls, flips CVD hard against first push.', a: 'Look for renewed business inside the range after the first push fails.' },
    oa: { n: 'Open-Auction (Balanced Chop)', p: 'M15,58 L42,40 L68,72 L96,46 L124,68 L152,55', c: 'Flat messy zig-zag CVD around prior POC.', a: 'Mark the first hour’s range, then compare a brief test with sustained trading outside.' }
  };
  function renderOpen(k) {
    const o = openMap[k];
    document.querySelectorAll('#openBtns button').forEach(b => b.setAttribute('aria-pressed', b.dataset.openingType === k ? 'true' : 'false'));
    document.getElementById('openOut').innerHTML = `<div class="subcard"><svg viewBox="0 0 165 108" style="width:100%;height:auto;"><line x1="10" y1="62" x2="155" y2="62" stroke="var(--muted)" stroke-dasharray="4 3"/><text x="12" y="57" font-size="11" fill="var(--muted)">Open</text><path d="${o.p}" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round"/></svg></div><div class="subcard"><h4>${o.n}</h4><p class="muted"><strong>Observation</strong> · ${o.c}</p></div><div class="subcard"><div class="example" style="margin:0;"><strong>Check</strong> · ${o.a}</div></div>`;
  }
  document.querySelectorAll('#openBtns button').forEach(b => b.onclick = () => renderOpen(b.dataset.openingType)); renderOpen('od');

  function grade() {
    const g = document.getElementById('sgGex').value, l = document.getElementById('sgLoc').value, c = document.getElementById('sgCvd').value, v = document.getElementById('sgVix').value;
    const o = document.getElementById('sgOut');
    if (v === 'news') o.textContent = 'Event window. Check actual account rules, spread and post-release acceptance before classifying a replay.';
    else if (l === 'poc' || c === 'flat') o.textContent = 'Weak directional evidence. Compare the next rotation with a matched normal session.';
    else if (g === 'pos' && l === 'edge' && c === 'abs') o.textContent = 'Possible rejection. Sustained acceptance beyond the edge would contradict it. Check the opposite dealer sign.';
    else if (g === 'neg' && l === 'break' && c === 'init') o.textContent = 'Possible continuation. A return inside value and failed retest would contradict it. Verify actual trade volume.';
    else o.textContent = 'Mixed evidence. Record which observation would separate the competing explanations.';
    if (v === 'back') o.textContent += ' Backwardation indicates near-term stress in the selected curve. Check contract dates.';
  }
  ['sgGex', 'sgLoc', 'sgCvd', 'sgVix'].forEach(id => document.getElementById(id).addEventListener('change', grade)); grade();

  // ============ M10: PROP SIZER & CHECKLIST ============
  function updProp() {
    const dd = +document.getElementById('pfTier').value, dll = +document.getElementById('pfDll').value;
    const pct = +document.getElementById('pfRiskPct').value, sl = +document.getElementById('pfSlPts').value;
    const mod = +document.getElementById('pfRegime').value;
    const valid = ['pfRiskPct','pfSlPts','pfDll'].every(id=>{const el=document.getElementById(id); return el.value!=='' && el.validity.valid;});
    const risk = valid ? Math.floor(Math.min(dll,dd * (pct / 100) * mod)) : 0;
    const mnq = risk ? Math.floor(risk / (sl * 2)) : 0, nq = risk ? Math.floor(risk / (sl * 20)) : 0;
    document.getElementById('pfRiskUsd').textContent = '$' + risk.toLocaleString();
    document.getElementById('pfRiskSub').textContent = valid ? `Lower of daily room or ${pct}% DD × ${mod}` : "Enter valid amounts";
    document.getElementById('pfMnq').textContent = mnq + ' MNQ';
    document.getElementById('pfNq').textContent = nq + ' NQ';
    document.getElementById('pfNqWarn').textContent = !valid ? "Check the inputs" : nq === 0 ? `One NQ needs $${sl * 20} before costs` : `$${nq * sl * 20} before costs`;
    document.getElementById('pfLosses').textContent = risk ? `${Math.floor(dd / risk)} / ${Math.floor(dll / risk)}` : "—";
  }
  ['pfTier', 'pfDll', 'pfRiskPct', 'pfSlPts', 'pfRegime'].forEach(id => document.getElementById(id).addEventListener('input', updProp)); updProp();

  const chks = [
    'Check CPI/NFP/PCE/Claims, 10:00 ISM & 1:00 PM ET Treasury auction',
    'Check US02Y, US10Y & Real 10Y direction (vertical spikes?)',
    'Check DXY & USD/JPY (≤ −1.5% 1D carry-unwind alert?)',
    'Check VIX, VXN, VVIX, VRP, Contango vs Backwardation & MOVE',
    'Calculate Rule-of-16 daily NQ range (± pts)',
    'Mark DEX/GEX Walls & Zero Gamma (basis-converted to NQ)',
    'Mark Volume Profile VAH / POC / VAL, ONH/ONL & HTF LVNs',
    'Set MNQ contract size off Max Drawdown × today’s VIX regime',
    'Watch 09:30–09:35 New York time. In India this begins at 19:00 during US daylight time or 20:00 during standard time.',
    'Take only A+ confluence & obey 2-loss hard daily lockout!'
  ];
  let chkState = {}; try { chkState = JSON.parse(localStorage.getItem(K_CHK) || '{}'); } catch (e) {}
  function renderChks() {
    const box = document.getElementById('chkList'); box.innerHTML = ''; let d = 0;
    chks.forEach((t, i) => {
      const c = !!chkState[i]; if (c) d++;
      const l = document.createElement('label'); l.className = 'chk-item' + (c ? ' checked' : '');
      l.innerHTML = `<input type="checkbox" ${c ? 'checked' : ''}/><span>${t}</span>`;
      l.querySelector('input').onchange = e => { chkState[i] = e.target.checked; try { localStorage.setItem(K_CHK, JSON.stringify(chkState)); } catch (er) {} renderChks(); };
      box.appendChild(l);
    });
    const sc = document.getElementById('chkScore'); sc.textContent = `${d} / ${chks.length}`; sc.className = 'badge ' + (d === chks.length ? 'ok' : '');
  }
  document.getElementById('chkReset').onclick = () => { chkState = {}; try { localStorage.removeItem(K_CHK); } catch (e) {} renderChks(); }; renderChks();

  // ============ M11: SCREENSHOTS & 22-QUESTION QUIZ ============
  const shots = [
    { id: 1, t: '1. Rate Cycle', f: '225559', w: 'HIKING, EFFR 4.14%, 2Y 4.85%, 10Y 5.02%, 2s10s +17bp, Real 10Y 2.86%, BE 2.17%, Bear Flattener.', r: '2Y vs EFFR (+71bp hawkish) & Real-yield share of 10Y.', n: 'Real yields rising = gravity on NQ. Take quicker longs.' },
    { id: 2, t: '2. Auctions & MOVE', f: '225607', w: 'MOVE 82.7 CALM, Dec 10 30Y (+1.2bp Tail, BTC 2.57×, Indirects 70.8%, Faded), Dec 28–29 2Y/5Y/7Y.', r: 'Flag 10Y/30Y auctions & MOVE climbing while VIX sleeps.', n: 'Big Tail (+2–3bp) hits NQ; Faded = reversal!' },
    { id: 3, t: '3. Central Banks', f: '225612', w: 'Fed 4.00–4.25%, BOJ 1.48%, ECB 2.75% (>50% DXY), China Copper $5.45 / FXI, USD/JPY 162.64.', r: 'USD/JPY ≤ −1.5% 1D or −2.5% 5D carry-unwind alert.', n: 'Sudden Yen jump forces funds to dump NQ!' },
    { id: 4, t: '4. H.4.1 Liquidity', f: '225621', w: 'WALCL $6.75T, TGA $850B, ON RRP $1B (empty!), Reserves $3.00T, Net Liq $5.89T, SOFR 4.22%.', r: 'Net Liq 4w/12w trend & SOFR inside Fed band.', n: 'Background tailwind only — never an intraday entry!' },
    { id: 5, t: '5. Labor & Inflation', f: '225629', w: 'Unemp 4.0%, Sahm −0.03, Claims 184k, Payrolls +47k, CPI 3.7%, Core PCE 3.4% (3m rising).', r: '3m pace vs YoY & Sahm approaching 0.50.', n: 'Hot inflation keeps Fed hawkish; weak jobs flip to growth fear.' },
    { id: 6, t: '6. Correlations & COT', f: '225632', w: '60D correlation breaks, sector rotation, factors (Equal vs Cap), COT (NQ 74/100, ES 39/100).', r: 'Count correlation breaks & COT >80 / <20 crowded.', n: 'Broken links raise vol-of-vol → cut prop size!' },
    { id: 7, t: '7. History Log', f: '225640', w: '22-day log: Regime 67, VIX 17.0 contango, HY 355bp, WTI $81.24, DXY 106.42, Posture strip.', r: 'VIX curve flips & HY >450bp.', n: 'Scale size up in Normal, down in Elevated/Critical.' }
  ];
  const sb = document.getElementById('shotBtns'), sd = document.getElementById('shotDetail');
  function rShot(id) {
    const s = shots.find(x => x.id === id);
    sb.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.id === id ? 'true' : 'false'));
    sd.innerHTML = `<div class="between"><strong>${s.t}</strong><span class="badge mono">…${s.f}.png</span></div>
      <div class="grid g-3 small" style="margin-top:10px;">
        <div class="card compact"><strong class="pri">Shows</strong><p class="muted" style="margin-top:5px;">${s.w}</p></div>
        <div class="card compact"><strong class="warn">5-Sec Read</strong><p class="muted" style="margin-top:5px;">${s.r}</p></div>
        <div class="card compact"><strong class="ok">NQ Effect</strong><p class="muted" style="margin-top:5px;">${s.n}</p></div>
      </div>`;
  }
  shots.forEach(s => { const b = document.createElement('button'); b.className = 'btn'; b.dataset.id = s.id; b.textContent = s.t; b.onclick = () => rShot(s.id); sb.appendChild(b); }); rShot(1);

  const quiz = [
    { q: 'A 12.5-point move changes one NQ and one MNQ by how much before costs?', o: ['$250 and $25', '$62.50 and $6.25', '$125 and $12.50'], a: 0, e: 'Multiply points by $20 for NQ and $2 for MNQ. Tick values would require 50 ticks.' },
    { q: 'Which firm is more sensitive to a higher discount rate if total undiscounted cash flows are equal?', o: ['The one whose cash flows arrive later', 'The one with earlier cash flows', 'Both are equally sensitive'], a: 0, e: 'Later cash flows are discounted across more periods. Earnings revisions can offset this effect.' },
    { q: 'A fixed coupon bond pays $50 a year. Its clean price falls from $1,000 to $900. What is its new current yield?', o: ['5.56%', '4.50%', '5.00%'], a: 0, e: '50 divided by 900. Yield to maturity also reflects redemption value and timing.' },
    { q: 'Which security links principal to a US consumer price index?', o: ['TIPS', 'A Treasury floating rate note', 'A nominal Treasury STRIP'], a: 0, e: 'TIPS adjust principal with CPI. A floating rate note resets its rate against a bill index.' },
    { q: 'Which observation describes EFFR?', o: ['Volume-weighted median of overnight federal funds trades', 'Midpoint of the policy target range', 'Administered rate on reserve balances'], a: 0, e: 'EFFR measures unsecured trades. A target range and an administered rate are policy settings.' },
    { q: 'SOFR temporarily rises at quarter end. What would help distinguish a seasonal move from broader stress?', o: ['Compare repo volumes and persistence after quarter end', 'Compare the CPI weight of shelter alone', 'Treat the policy target midpoint as the exact SOFR fixing'], a: 0, e: 'SOFR measures Treasury-secured overnight financing. Balance sheet constraints can be temporary.' },
    { q: 'A Treasury note auction clears 3.5 bp above the when-issued yield immediately before the deadline. What is observed?', o: ['A 3.5 bp tail', 'A 3.5 bp stop-through', 'A 3.5% auction concession'], a: 0, e: 'The stop is above the reference yield. The NQ response still needs to be observed.' },
    { q: 'MOVE rises with VIX flat. Which market is repricing implied volatility more directly?', o: ['US Treasuries', 'Nasdaq-100 options', 'US high-yield credit spreads'], a: 0, e: 'MOVE tracks Treasury option volatility. An equity volatility response is possible but uncertain.' },
    { q: 'EUR/USD falls while other DXY components hold steady. What is the direct effect?', o: ['DXY rises', 'DXY falls', 'DXY is unchanged until the ECB moves rates'], a: 0, e: 'The euro has a large negative exponent in the dollar index formula.' },
    { q: 'USD/JPY falls from 150 to 140. A fund owes ¥15 million without a hedge. How does its dollar liability change?', o: ['Rises to about $107,143', 'Falls to about $93,333', 'Stays at $100,000'], a: 0, e: 'Divide the yen liability by yen per dollar. An unwind is possible, but exposure and margin matter.' },
    { q: 'Fed assets stay flat, TGA rises $80bn and ON RRP falls $60bn. How does the net liquidity proxy change?', o: ['−$20bn', '+$20bn', '−$140bn'], a: 0, e: 'Subtract both changes from assets. Actual reserves also depend on other liabilities.' },
    { q: 'High-yield OAS widens 60 bp, while benchmark yields fall 80 bp. With other factors fixed, what happens to the approximate all-in yield?', o: ['Falls 20 bp', 'Rises 60 bp', 'Falls 140 bp'], a: 0, e: 'A lower all-in yield can coexist with a higher credit premium.' },
    { q: 'Which price index defines the Fed’s longer-run 2% inflation objective?', o: ['Headline PCE', 'Core PCE', 'Headline CPI'], a: 0, e: 'Core PCE helps assess trends but the objective covers all PCE categories.' },
    { q: 'The unemployment rate’s three-month average is 4.1%. Its low over the prior 12 months was 3.6%. What does the Sahm rule indicate?', o: ['Threshold reached at 0.50 percentage points', 'Threshold missed because 4.1% is below 5%', 'Recession dates are officially determined'], a: 0, e: 'The difference reaches the signal threshold. It is an indicator, not official dating.' },
    { q: 'Which option market underlies VXN?', o: ['Nasdaq-100 index options', 'S&P 500 index options', 'Treasury futures options'], a: 0, e: 'VXN is Nasdaq-specific. VIX uses SPX options.' },
    { q: 'Matched implied volatility was 18%, then annualized realized volatility was 22%. What was the ex-post volatility-point proxy?', o: ['−4 volatility points', '+4 volatility points', '−4% return on a short option'], a: 0, e: '18 minus 22. A volatility spread is not a trade return.' },
    { q: 'Front VIX futures are 23 and second-month futures are 20. Which description applies?', o: ['Backwardation in the first pair', 'Contango in the first pair', 'The curve is flat after annualization'], a: 0, e: 'The nearer contract trades higher. This snapshot does not predict the direction of stocks.' },
    { q: 'VXN is 20 and NQ is 20,000. Using the rule of 16, what is the rough daily scale?', o: ['250 points', '312.5 points', '125 points'], a: 0, e: '20 divided by 16 is 1.25%. Apply directly to 20,000.' },
    { q: 'Which sensitivity measures how delta changes with implied volatility at fixed spot and time?', o: ['Vanna', 'Vega', 'Gamma'], a: 0, e: 'Vega measures price sensitivity to IV. Gamma measures delta sensitivity to spot.' },
    { q: 'Which Greek measures delta changing with the passage of time?', o: ['Charm', 'Theta', 'Vomma'], a: 0, e: 'Charm may affect hedge needs. Direction depends on inventory and moneyness.' },
    { q: 'A dealer starts delta neutral and is net long gamma. Spot rises slightly with other inputs fixed. Which trade restores neutrality?', o: ['Sell some underlying', 'Buy more underlying', 'No adjustment because initial delta was zero'], a: 0, e: 'Positive gamma increases position delta on a rise. The hedge offsets this change.' },
    { q: 'A trailing loss threshold is $98,500 and equity is $99,100. How much room remains before fees and further threshold changes?', o: ['$600', '$1,500', '$900'], a: 0, e: 'Use current equity minus the binding threshold. Verify how the provider treats open positions.' }
  ];
  // Keep a 22-question exam. Rotate one worked scenario from each phase into every run.
  function finalQuestions(){
    const fresh=CURRICULUM.map(c=>{
      const [q,a,b,d,e]=TUTORS[Learning.shuffle(c.ids)[0]].check;
      return {q,o:[a,b,d],a:0,e};
    });
    return Learning.shuffle([...Learning.shuffle(quiz).slice(0,22-fresh.length),...fresh]).map(Learning.shuffled);
  }
  let mixed = finalQuestions();
  let qAns = {}, best = 0; try { best = +localStorage.getItem(K_BEST) || 0; } catch (e) {}
  function renderQuiz() {
    const box = document.getElementById('quizBox'); box.innerHTML = ''; let s = 0;
    mixed.forEach((it, qi) => {
      const p = qAns[qi]; if (p === it.a) s++;
      const card = document.createElement('div'); card.className = 'subcard small';
      card.innerHTML = `<div style="font-weight:700;margin-bottom:8px;">${qi + 1}. ${it.q}</div>`;
      const col = document.createElement('div'); col.style.display = 'grid'; col.style.gap = '6px';
      it.o.forEach((opt, oi) => {
        const b = document.createElement('button'); b.className = 'btn'; b.style.textAlign = 'left';
        if (p !== undefined) {
          b.disabled = true;
          if (oi === it.a) { b.style.borderColor = 'var(--success)'; b.style.color = 'var(--success)'; }
          else if (oi === p) { b.style.borderColor = 'var(--danger)'; b.style.color = 'var(--danger)'; }
          else b.style.opacity = '0.5';
        }
        b.textContent = opt; b.onclick = () => { qAns[qi] = oi; renderQuiz(); }; col.appendChild(b);
      });
      card.appendChild(col);
      if (p !== undefined) {
        const fb = document.createElement('div'); fb.style.marginTop = '7px';
        fb.className = p === it.a ? 'ok' : 'warn'; fb.style.fontWeight = '600';
        fb.textContent = (p === it.a ? '✓ ' : '✗ ') + it.e; card.appendChild(fb);
      }
      box.appendChild(card);
    });
    if (s > best) { best = s; try { localStorage.setItem(K_BEST, String(best)); } catch (e) {} }
    document.getElementById('quizScore').textContent = `Score: ${s} / ${quiz.length}`;
    document.getElementById('quizBest').textContent = `Best: ${best} / ${quiz.length}`;
  }
  document.getElementById('quizReset').onclick = () => { qAns = {}; mixed = finalQuestions(); renderQuiz(); }; renderQuiz();

  function redrawAll() { drawCurve(); drawVix(); drawGex(); drawVp(); }

  window.addEventListener('resize', redrawAll);

  const hash = (location.hash || '').replace('#', '');
  if (hash) goTo(hash);
})();
