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
        <span class="course-phase">Phase ${level.n}</span><span class="pretag">Prerequisites · ${lesson.required.map(id=>'Ch. '+window.LAB.byId[id].number).join(', ')||'None'}</span>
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
        <label class="done-label"><input type="checkbox" ${done[m.id] ? 'checked' : ''} data-done="${m.id}"/> Mark Lesson ${m.step} Complete</label>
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
    stop: { cls: 'ok', lbl: 'STRONG DEMAND', m: 'WI 4.983% → Cleared 4.968% (−1.5 bp)', t: 'Buyers bid so aggressively they accepted a lower yield! Yields fall → bullish tailwind for NQ.' },
    screws: { cls: 'pri', lbl: 'ON THE SCREWS', m: 'WI 4.719% → Cleared 4.719% (0.0 bp)', t: 'Cleared right at market expectations. Go straight back to AMT levels & CVD.' },
    smallTail: { cls: 'warn', lbl: 'SLIGHTLY SOFT', m: 'WI 5.288% → Cleared 5.300% (+1.2 bp; illustrative)', t: 'Dec 10 30Y auction! BTC 2.57×, Indirects 70.8% (solid). 20m acceptance: FADED (+0.2 bp reversed!).' },
    bigTail: { cls: 'bad', lbl: 'WEAK / DANGER', m: 'WI 5.270% → Cleared 5.305% (+3.5 bp)', t: 'Primary dealers stuck holding unwanted debt! Yields spike → NQ dumps sharply unless faded.' }
  };
  function renderAuc(k) {
    const a = aucMap[k];
    document.querySelectorAll('#aucBtns button').forEach(b => b.setAttribute('aria-pressed', b.dataset.auc === k ? 'true' : 'false'));
    document.getElementById('aucOut').innerHTML = `<div class="subcard"><span class="badge ${a.cls}">${a.lbl}</span><div class="mono" style="margin-top:8px;font-weight:700;">${a.m}</div></div><div class="subcard" style="grid-column:span 2;"><strong>Plain English & NQ Reaction:</strong><p class="muted" style="margin:6px 0 0;">${a.t}</p></div>`;
  }
  document.querySelectorAll('#aucBtns button').forEach(b => b.onclick = () => renderAuc(b.dataset.auc)); renderAuc('stop');

  // ============ M5: NET LIQUIDITY SANDBOX ============
  function updLiq() {
    const w = +document.getElementById('walclSlider').value, t = +document.getElementById('tgaSlider').value, r = +document.getElementById('rrpSlider').value;
    const net = w - t / 1000 - r / 1000;
    document.getElementById('walclOut').textContent = `$${w.toFixed(2)}T`;
    document.getElementById('tgaOut').textContent = `$${t}B`;
    document.getElementById('rrpOut').textContent = `$${r}B`;
    const np = Math.max(20, (net / w) * 100), tp = Math.max(4, (t / 1000 / w) * 100), rp = Math.max(0, 100 - np - tp);
    const nb = document.getElementById('liqNetBar'); nb.style.width = np + '%'; nb.textContent = `Net $${net.toFixed(2)}T`;
    const tb = document.getElementById('liqTgaBar'); tb.style.width = tp + '%'; tb.textContent = t >= 300 ? 'TGA' : '';
    const rb = document.getElementById('liqRrpBar'); rb.style.width = rp + '%'; rb.textContent = r >= 300 ? 'RRP' : '';
    document.getElementById('liqVerdict').textContent = r < 100
      ? `ON RRP exhausted ($${r}B) — ZERO cushion left! Future TGA refills drain bank reserves directly.`
      : `ON RRP cushion ($${r}B) absorbs TGA refills before hitting bank reserves.`;
  }
  ['walclSlider', 'tgaSlider', 'rrpSlider'].forEach(id => document.getElementById(id).addEventListener('input', updLiq)); updLiq();

  // ============ M6: NEWS RIPPLE SIMULATOR ============
  const newsMap = {
    cpiHot: { title: 'CPI Prints HOT (3.3% vs 2.9% est.)', cls: 'bad', y2: '↑↑ Surges', y10: '↑↑ Spikes', dxy: '↑↑ Jumps', vix: '↑ Rises', nq: '↓↓ Drops hard', tip: 'Do NOT blindly catch the first red candle. Wait for 9:35–9:45 ET after yields settle & CVD shows absorption.' },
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
    const pct = vix / 16, pts = Math.round(nq * (pct / 100) * 1.25);
    document.getElementById('vixCalcOut').textContent = vix.toFixed(1);
    document.getElementById('esDailyPct').textContent = `±${pct.toFixed(2)}%`;
    document.getElementById('nqDailyPts').textContent = `±${pts} pts`;
    document.getElementById('vixTip').textContent = vix < 15 ? 'Low vol (<15): Tighter grinds (~15–20 pt SL).'
      : vix <= 20 ? 'Normal (15–20): Best prop zone (~20–30 pt SL).'
      : vix <= 26 ? 'Elevated (20–26): Wide swings — use MNQ (~35–50 pt SL).'
      : 'Crisis (>26): Huge candles! 1–2 MNQ max or paper trade.';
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
    const frac = Math.max(0, Math.min(1, (spot - 21100) / 800)), sy = pad.t + ph - frac * ph;
    ctx.strokeStyle = pri; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(pad.l, sy); ctx.lineTo(w - pad.r, sy); ctx.stroke();
    ctx.fillStyle = pri; ctx.textAlign = 'right'; ctx.fillText(`SPOT ${spot}`, w - pad.r - 2, Math.max(16, sy - 5));
    ctx.fillStyle = muted; ctx.textAlign = 'center'; ctx.fillText('← −GEX (Ice) | +GEX (Brakes) →', zx, 13);

    const badge = document.getElementById('gexBadge'), ro = document.getElementById('gexReadout');
    if (spot >= 21750) {
      badge.className = 'badge ok'; badge.textContent = 'AT CALL WALL';
      ro.innerHTML = '<h4>Right at Call Wall (21,800)</h4><p class="muted">Dealers <strong>SELL rips</strong>. Fade short only with CVD divergence/exhaustion, or ride momentum on a clean break above!</p>';
    } else if (spot >= 21400) {
      badge.className = 'badge ok'; badge.textContent = '+GEX · Sticky Brakes';
      ro.innerHTML = '<h4>Positive Gamma (Above 21,400 Flip)</h4><p class="muted">Dealers <strong>buy dips & sell rips</strong>. Expect mean-reversion, pinning & fake breakouts back to POC/VWAP.</p>';
    } else if (spot >= 21225) {
      badge.className = 'badge bad'; badge.textContent = '−GEX · Black Ice!';
      ro.innerHTML = '<h4>Negative Gamma (Below 21,400 Flip)</h4><p class="muted">Dealers <strong>sell drops & buy rips</strong> — slippery trend moves! Respect momentum & LVN runs; avoid blind fades.</p>';
    } else {
      badge.className = 'badge warn'; badge.textContent = 'PUT WALL TEST';
      ro.innerHTML = '<h4>Testing Put Wall (21,200)</h4><p class="muted">Bounce OR flush! Wait for <strong>a failed break with CVD absorption</strong> reclaim before entering long.</p>';
    }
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
    d: { t: 'D-Shape (Balanced)', bars: [6,12,22,42,68,92,100,90,66,40,20,10,5], poc: 6, val: 3, vah: 9, d: 'Buyers & sellers agree on value (70% volume inside VAH–VAL).', p: 'Fade edges back to POC — especially in +GEX!' },
    p: { t: 'P-Shape (Short Covering)', bars: [6,8,9,10,14,24,52,85,100,88,62,30,12], poc: 8, val: 6, vah: 10, d: 'Thin tail below + fat bell high. Shorts squeezed out.', p: 'Hold above LVN neck = bullish; lose stem = full fill.' },
    b: { t: 'b-Shape (Liquidation)', bars: [12,30,64,92,100,82,48,22,12,9,8,6,5], poc: 4, val: 2, vah: 6, d: 'Sharp drop leaving thin tail above, volume pools low.', p: 'Short weak bounces to LVN/VAH or wait for CVD absorption low.' },
    dd: { t: 'Double Distribution (Trend)', bars: [18,56,88,72,32,12,10,13,36,82,100,74,22], poc: 10, val: 8, vah: 12, d: 'Two bells linked by thin LVN single-print bridge.', p: 'Trade with trend; thin LVN bridge is line in the sand!' }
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
    document.getElementById('vpInfo').innerHTML = `<h4>${d.t}</h4><p class="muted">${d.d}</p><div class="example"><strong>Playbook:</strong> ${d.p}</div><p class="xs dim" style="margin-top:8px;">HVN = fat magnets. LVN = thin, fast areas.</p>`;
  }
  document.querySelectorAll('#vpBtns button').forEach(b => b.onclick = () => {
    activeVp = b.dataset.vp;
    document.querySelectorAll('#vpBtns button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    drawVp();
  });

  const openMap = {
    od: { n: 'Open-Drive (Strongest)', p: 'M15,92 L45,74 L80,52 L115,34 L152,18', c: 'Vertical CVD from the bell — never revisits open.', a: 'DO NOT fade! Join pullbacks to first LVN.' },
    otd: { n: 'Open-Test-Drive (Test & Go)', p: 'M15,62 L40,90 L58,66 L98,42 L152,20', c: 'Tests an edge → heavy CVD absorption → rockets back!', a: 'A classic auction setup. Enter reclaim across open.' },
    orr: { n: 'Open-Rejection-Reverse', p: 'M15,62 L48,24 L72,42 L106,72 L152,95', c: 'Hits wall, stalls, flips CVD hard against first push.', a: 'Enter on loss of open + CVD flip to prior POC.' },
    oa: { n: 'Open-Auction (Balanced Chop)', p: 'M15,58 L42,40 L68,72 L96,46 L124,68 L152,55', c: 'Flat messy zig-zag CVD around prior POC.', a: 'Wait for Initial Balance (9:30–10:30), then fade edges!' }
  };
  function renderOpen(k) {
    const o = openMap[k];
    document.querySelectorAll('#openBtns button').forEach(b => b.setAttribute('aria-pressed', b.dataset.openingType === k ? 'true' : 'false'));
    document.getElementById('openOut').innerHTML = `<div class="subcard"><svg viewBox="0 0 165 108" style="width:100%;height:auto;"><line x1="10" y1="62" x2="155" y2="62" stroke="var(--muted)" stroke-dasharray="4 3"/><text x="12" y="57" font-size="11" fill="var(--muted)">Open</text><path d="${o.p}" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round"/></svg></div><div class="subcard"><h4>${o.n}</h4><p class="muted"><strong>CVD:</strong> ${o.c}</p></div><div class="subcard"><div class="example" style="margin:0;"><strong>Action:</strong> ${o.a}</div></div>`;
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
    const dd = +document.getElementById('pfTier').value, dll = +document.getElementById('pfDll').value || 1000;
    const pct = +document.getElementById('pfRiskPct').value || 10, sl = +document.getElementById('pfSlPts').value || 25;
    const mod = +document.getElementById('pfRegime').value;
    const risk = Math.round(dd * (pct / 100) * mod), mnq = Math.max(1, Math.floor(risk / (sl * 2))), nq = Math.floor(risk / (sl * 20));
    document.getElementById('pfRiskUsd').textContent = '$' + risk.toLocaleString();
    document.getElementById('pfRiskSub').textContent = `${pct}% DD × ${mod}×`;
    document.getElementById('pfMnq').textContent = mnq + ' MNQ';
    document.getElementById('pfNq').textContent = nq + ' NQ';
    document.getElementById('pfNqWarn').textContent = nq === 0 ? `Use MNQ ($${sl * 20}/NQ > $${risk})` : `$${nq * sl * 20} risk`;
    document.getElementById('pfLosses').textContent = `${Math.max(1, Math.floor(dd / risk))} / ${Math.max(1, Math.floor(dll / risk))}`;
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
    '9:30–9:35 ET (8:00–8:05 IST): HANDS OFF — spot AMT Open Type!',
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
    { q: 'NQ vs MNQ: value of 1 point?', o: ['NQ $20 / MNQ $2', 'NQ $50 / MNQ $5', 'Both $10'], a: 0, e: 'NQ = $20/pt ($5/tick); MNQ = $2/pt ($0.50/tick).' },
    { q: 'Why do rising yields hurt high-P/E tech stocks (NQ)?', o: ['Higher discount rate shrinks present value of future profits', 'Tech closes on Fridays', 'Zero link'], a: 0, e: '$100 future profit is worth less today at 6% than at 2%.' },
    { q: 'When investors dump bonds due to hot inflation, bond yields:', o: ['Go UP', 'Go DOWN', 'Stay fixed'], a: 0, e: 'Fixed coupon ÷ lower price = higher yield!' },
    { q: 'Which bond is backed by the US Gov & tracks inflation directly?', o: ['TIPS (gives Real Yield)', 'Junk Bond', 'FRN'], a: 0, e: 'TIPS adjust principal with CPI and isolate the real yield.' },
    { q: 'What is the Fed Funds Rate (EFFR)?', o: ['Overnight rate banks charge each other for reserves', 'Credit card APR', 'Stock dividend'], a: 0, e: 'Anchor rate of the entire US economy (Dec 28: 4.14%).' },
    { q: 'What is SOFR / Repo?', o: ['Overnight loan backed by Treasury bond collateral', 'Tech stock index', 'Option Greek'], a: 0, e: 'If SOFR spikes above Fed upper bound, funding stress is flashing!' },
    { q: 'What happens if a 10Y Treasury auction clears +3.5 bp ABOVE 12:55 WI?', o: ['Weak Tail (yields jump, NQ hit)', 'Strong Stop-Through', 'Neutral'], a: 0, e: 'Weak demand forces dealers to hold bonds unless faded by 1:20 PM.' },
    { q: 'What does the MOVE Index measure?', o: ['Option-implied volatility of US Treasury bonds', 'Gold mining stocks', 'Oil supply'], a: 0, e: 'MOVE climbing while VIX sleeps warns equity traders early!' },
    { q: 'Which central bank controls the Euro (>57% of DXY)?', o: ['ECB', 'BOJ', 'PBOC'], a: 0, e: 'EUR/USD is 57.6% of the US Dollar Index.' },
    { q: 'Why does a sharp USD/JPY drop (−2% 1D) threaten NQ?', o: ['Yen carry unwind forces funds to dump NQ longs', 'Nothing', 'Guaranteed rally'], a: 0, e: 'Surging Yen creates instant FX losses & margin calls!' },
    { q: 'Formula for Fed Net Liquidity (H.4.1)?', o: ['WALCL − TGA − ON RRP', 'WALCL + TGA + ON RRP', 'VIX ÷ 16'], a: 0, e: 'Subtract cash locked inside TGA & ON RRP.' },
    { q: 'What is a HY Credit Spread (OAS 355 bp)?', o: ['Extra yield risky firms pay above safe Treasuries', 'Bid-ask spread of NQ', 'Fed target rate'], a: 0, e: '<380 bp = calm; 500+ bp = credit crisis warning!' },
    { q: 'Which inflation measure is the Fed’s official longer-run 2% target?', o: ['Headline PCE', 'Big Mac Index', 'Retail Sales'], a: 0, e: 'Headline PCE is the target; core PCE excludes food and energy to help assess trends.' },
    { q: 'What triggers a Sahm Rule recession warning?', o: ['+0.50 jump in 3m avg unemployment vs 12m low', '−1.00', '10.0'], a: 0, e: 'Dec 28 sits at −0.03 (no trigger yet).' },
    { q: 'What is VXN?', o: ['Volatility index specifically for Nasdaq-100 (NDX/NQ)', 'Oil ETF', 'Euro futures'], a: 0, e: 'Usually several points above VIX.' },
    { q: 'What does a negative ex-post volatility-point proxy mean (IV today vs matching subsequent RV)?', o: ['Subsequent realized volatility exceeded the implied volatility', 'Ultra calm', 'Market closed'], a: 0, e: 'The matched realized difference is historical evidence, not a prediction of the next regime.' },
    { q: 'VIX Term Structure in BACKWARDATION means:', o: ['Immediate panic/stress — cut to ~0.4× MNQ', 'Calm — double risk', 'No volume'], a: 0, e: 'Near-term fear exceeds future months.' },
    { q: 'Rule of 16: VIX = 20 implies ~daily ES 1σ move of:', o: ['±1.25%', '±0.25%', '±5.00%'], a: 0, e: '20 ÷ 16 = 1.25% (NQ moves ~1.25× ES).' },
    { q: 'Which Greek describes Delta shifting when VIX/IV moves?', o: ['Vanna', 'Rho', 'Theta'], a: 0, e: 'Vanna measures delta sensitivity to IV. A hedge adjustment depends on option moneyness and signed dealer position.' },
    { q: 'Which 2nd-order Greek drives steady calm afternoon 0DTE drift?', o: ['Charm (Delta decay)', 'Vomma', 'Rho'], a: 0, e: 'Time decay of 0DTE puts into 4:00 PM ET!' },
    { q: 'When a dealer is net long gamma and dynamically delta-hedges, they tend to:', o: ['Buying dips & selling rips (pinning)', 'Selling dips & buying rips', 'Doing nothing'], a: 0, e: 'These hedge flows can damp price moves; actual net positioning is unknown.' },
    { q: 'On a $100k prop account with $3,000 Max DD, size risk off:', o: ['$3,000 Max Drawdown buffer', '$100,000 face value', 'Dream payout'], a: 0, e: 'Your real risk capital IS the trailing drawdown buffer!' }
  ];
  let qAns = {}, best = 0; try { best = +localStorage.getItem(K_BEST) || 0; } catch (e) {}
  function renderQuiz() {
    const box = document.getElementById('quizBox'); box.innerHTML = ''; let s = 0;
    quiz.forEach((it, qi) => {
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
  document.getElementById('quizReset').onclick = () => { qAns = {}; renderQuiz(); }; renderQuiz();

  function redrawAll() { drawCurve(); drawVix(); drawGex(); drawVp(); }

  window.addEventListener('resize', redrawAll);

  const hash = (location.hash || '').replace('#', '');
  if (hash) goTo(hash);
})();

// ============ "How to use" file icon on every concept ============
(() => {
  const HELP = [["What is Monetary Policy", ["Ask: is the Fed tightening or easing?", "Tightening: be slower to hold longs."]], ["Current Monetary Policy", ["Note the range and next meeting date.", "Check whether rate expectations changed this week."]], ["Federal Funds Rate", ["Compare the 2Y yield with this rate.", "2Y well above it: more hikes are priced."]], ["FOMC and the FOMC", ["Be flat before 2:00 PM ET.", "Compare wording with the last statement.", "Wait through the 2:30 press conference."]], ["CPI (Consumer", ["Write the forecast before 8:30.", "Compare actual with forecast.", "Watch the 2Y, then NQ."]], ["m/m and y/y", ["Read core m/m first.", "Then check y/y against last month."]], ["Core CPI vs", ["Compare both with their forecasts.", "If they conflict, give core more weight."]], ["PPI (Producer", ["Compare with forecast.", "Treat it as a hint about inflation, with smaller size."]], ["NFE: ADP", ["Note it as a preview only.", "Do not assume NFP will match."]], ["NFP (Non-Farm", ["Check jobs, unemployment, wages and revisions.", "Let the first spike finish before acting."]], ["The Chain", ["Find your surprise in the table.", "Check that yields confirm it.", "Then trade your own setup."]], ["Why Interest Rates Move", ["Check the 10Y change before the open.", "Fast rise: be careful with longs.", "Use it as context, not as an entry."]], ["Stocks, Indexes", ["Know your contract: MNQ $2 per point.", "Risk = stop points × $2 × contracts.", "Set contracts from the risk you chose."]], ["Inflation, GDP", ["Note which report is due today.", "Ask whether it could change Fed expectations.", "Reduce size around the release."]], ["Valuation, Weighting", ["Check big-tech earnings dates weekly.", "Use limit orders when you can wait.", "Expect slippage in fast news."]], ["Risk/Reward", ["Log every trade in R.", "After 50 trades, compute expectancy.", "Keep the setup only if it is positive after fees."]], ["What is a Bond?", ["Remember: price down means yield up.", "When yields jump, expect pressure on NQ."]], ["a “Treasury”", ["Watch 2Y for Fed expectations and 10Y for stock valuation."]], ["What is Bond Yield", ["Read the yield to maturity on US02Y and US10Y.", "Compare today with yesterday in bp."]], ["Bond Price ↔ Yield", ["Move the slider toward selling.", "Watch price fall and yield rise."]], ["ALL Types of Bonds", ["Use it as a lookup table.", "For daily trading, focus on 2Y, 10Y and 30Y."]], ["Inflation Affects Bonds", ["Hot CPI: expect yields up.", "Wait for the first reaction, then read the 2Y."]], ["Treasury Curve Snapshot", ["Treat it as a dated snapshot.", "Check live yields before using any number."]], ["Repo vs Reverse Repo", ["Check SOFR against the Fed range.", "A spike above it warns of funding stress."]], ["Rate Cycle Phases", ["Find the current phase.", "Set expectations for swing size from it."]], ["Real Yield Curve", ["Real yield = nominal minus breakeven.", "Rising real yield is a headwind for NQ."]], ["Interactive Yield Curve", ["Click each curve mover.", "Match it with what 2Y and 10Y did today."]], ["MOVE Index", ["Check MOVE each morning.", "Rising MOVE with calm VIX: be careful."]], ["Treasury Auction", ["After the result, read indirects and dealer share.", "Weak demand can lift yields."]], ["Auction Lab", ["Pick a tail scenario.", "Before 1:00 PM ET, be flat or small."]], ["Upcoming Auctions", ["Mark today's auction time.", "Verify dates and sizes on the Treasury site."]], ["Central Banks & What", ["Mark meeting dates weekly.", "Trade smaller on decision days."]], ["Federal Reserve", ["Watch 2Y before and after meetings.", "Trade the surprise, not the headline."]], ["Bank of Japan", ["Watch USD/JPY on decision days.", "A fast yen rally is the warning."]], ["European Central Bank", ["Watch EUR/USD and DXY after the decision."]], ["People’s Bank", ["Use copper and FXI as rough China signals.", "It is background only for NQ."]], ["Yen Carry", ["Check USD/JPY before 9:30.", "A 1.5% one-day fall: cut size."]], ["Pumps (QE)", ["Check net liquidity weekly.", "Never time an entry with it."]], ["Credit Spread", ["Check HY spread weekly.", "A fast widening means lower risk appetite."]], ["Bonus Missing Signals", ["Review correlations, sectors and COT on Sunday.", "Several warnings together: trade smaller."]], ["Ripple Simulator", ["Pick a scenario before a release.", "Write your expected reaction, then compare."]], ["Economic Calendar", ["Mark today's releases.", "No new trades 2 minutes around red news unless your firm and plan allow."]], ["What is VIX", ["Read VIX before the open.", "Divide by 16 for the rough daily S&P move.", "Higher VIX: smaller size."]], ["What is VXN", ["Use VXN for the NQ expected range.", "VXN rising faster than VIX: tech-specific fear."]], ["VRP", ["Compare VIX with recent realized movement.", "Realized above implied: expect stops to be hit more."]], ["Term Structure", ["Contango: normal conditions.", "Backwardation: cut size sharply."]], ["Rule-of-16", ["Enter VXN and the NQ price.", "Use the result as a day range guide, not a target."]], ["(IV)", ["Open VXN.", "Index × VXN ÷ 100 ÷ 15.9 = rough one-day move.", "Size your stop and contracts to it."]], ["IV Skew", ["Open your vendor's QQQ or NDX skew chart.", "Compare put and call IV with yesterday.", "Steeper: more caution on longs."]], ["Open Interest", ["Sort the option chain by OI.", "Mark the two or three largest nearby strikes.", "Convert them to NQ."]], ["4. Gamma", ["Check whether today is an expiry day.", "Near big strikes, expect quicker hedging reactions."]], ["Dealer Positioning", ["Read your vendor's regime: long or short gamma.", "Long: fade. Short: follow."]], ["6. DEX", ["Note DEX sign and change from yesterday.", "Use it only as background."]], ["7. Gamma Exposure", ["Check total GEX before 9:30.", "Positive: rotation playbook. Negative: smaller size, momentum."]], ["8. Gamma Flip", ["Mark the flip on your NQ chart.", "Note which side price opens.", "A cross means switch playbook."]], ["Call Wall", ["Mark it above price.", "Wait for price to arrive.", "Act on absorption (short) or acceptance (long)."]], ["Put Wall", ["Mark it below price.", "Dip below and reclaim: long idea.", "Acceptance below: do not buy the dip."]], ["Vanna", ["Watch VXN after big news.", "Falling VXN with rising CVD supports longs."]], ["12. Gamma Squeeze", ["Look for heavy call volume and a broken call wall.", "Join only on a pullback with a defined stop."]], ["Put It Together", ["Fill the table before the open.", "If the checks disagree, trade smaller or skip."]], ["Price-Ladder Simulator", ["Drag the spot slider.", "Read how the playbook changes at the flip and walls."]], ["Greeks Hierarchy", ["Look up any Greek here.", "For daily trading, focus on delta, gamma, vanna and charm."]], ["Basis Converter", ["Enter live NQ and QQQ or NDX prices.", "Enter the strike and mark the result on your chart."]], ["POC, VAH", ["Before the open, mark yesterday's POC, VAH and VAL.", "At an edge, wait for rejection or acceptance.", "Do nothing in the middle."]], ["VWAP", ["Add session VWAP to your chart.", "Note its slope and which side price is on."]], ["Market Profile (TPO)", ["Turn on a 30-minute TPO profile.", "Mark single prints and poor highs or lows."]], ["Day Types", ["At 10:30, measure the initial balance.", "Pick the day type and its approach."]], ["Playbook", ["Pick one setup only.", "Wait for trigger and confirmation.", "Set stop and target before entry."]], ["Orderflow Basics", ["Find the level first.", "Then read delta and footprint there.", "No level, no trade."]], ["Volume Profile Shapes", ["Tap each shape.", "Compare it with yesterday's profile."]], ["Opening Types", ["Watch 9:30 to 9:45.", "Name the open type before trading."]], ["Reading Map", ["Find what price is doing in the first column.", "Check the matching profile and CVD signal."]], ["Setup Grader", ["Choose the four conditions.", "Skip the trade if the grade is weak."]], ["Daily Routine", ["Follow the times in order.", "Set phone alarms in IST."]], ["Weekly Macro", ["Do the Sunday review.", "Write the week's risk days."]], ["Prop Firm Risk", ["Enter account size, loss limit and stop.", "Trade no more than the contracts shown, after checking your firm's rules."]], ["Pre-Market Checklist", ["Tick each item before 9:30.", "Reset it each day."]], ["Tech Stack", ["Start with free tools.", "Pay only when a tool fixes a real gap."]], ["Study Books", ["Read a little daily.", "Copy the journal line for each trade."]], ["Interactive Decoder", ["Pick a page.", "Say the 5-second read before looking."]], ["Mastery Quiz", ["Answer without notes.", "Review every miss."]]];
  const modal = document.getElementById('helpModal');
  const close = () => modal.classList.remove('open');
  document.querySelectorAll('[id^="page-m"] h3').forEach(h => {
    const name = h.textContent.trim();
    const hit = HELP.find(x => name.includes(x[0]));
    if (!hit) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'help-btn'; b.textContent = '📄';
    b.title = 'How to use'; b.setAttribute('aria-label', 'How to use: ' + name);
    b.onclick = e => {
      e.stopPropagation();
      document.getElementById('helpTitle').textContent = 'How to use: ' + name;
      document.getElementById('helpBody').innerHTML = '<ol>' + hit[1].map(t => '<li>' + t + '</li>').join('') + '</ol>';
      modal.classList.add('open');
    };
    h.appendChild(b);
  });
  document.getElementById('helpClose').onclick = close;
  modal.onclick = e => { if (e.target === modal) close(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();
