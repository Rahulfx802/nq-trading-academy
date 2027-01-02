/* Platform layer: study notes, dashboard, search, glossary, calculators,
   quizzes, bookmarks. Runs after content.js and app.js. */
(() => {
  const { MODS, goTo, isDone } = window.NQ;
  const { byId, glossary, sources } = window.LAB;
  const {label, related, normalize, topics} = window.Study;
  const lessons = MODS.map(m => byId[m.id]);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- storage (safe if blocked or corrupted) ----------
  const load = (k, d) => {
    try {
      const v = JSON.parse(localStorage.getItem(k));
      return v && typeof v === typeof d && Array.isArray(v) === Array.isArray(d) ? v : d;
    } catch (e) { return d; }
  };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let marks = load('nq_lab_bookmarks', []);
  let recent = load('nq_lab_recent', []);
  const scores = load('nq_lab_quiz', {});
  const days = load('nq_lab_days', []);
  function studyDay() {
    const today = new Date().toLocaleDateString('en-CA');
    if (!days.includes(today)) { days.push(today); save('nq_lab_days', days); }
  }
  document.addEventListener('desk:studied', studyDay);
  const idx = id => MODS.findIndex(m => m.id === id);
  const link = (id, text, cls = 'link-row') => `<button type="button" class="${cls}" data-open="${id}">${text}</button>`;
  const lessonRow = m => link(m.id, `<span><small class="muted">${m.label}</small> · ${esc(m.title)}</span><span class="row-end">${isDone(m.id) ? '✓' : '→'}</span>`);

  // ---------- concepts list (read before study notes are added) ----------
  const concepts = MODS.map(m => ({
    m,
    heads: $$('#page-' + m.id + ' h3, #page-' + m.id + ' h4').map(h => {
      const c = h.cloneNode(true); $$('button', c).forEach(b => b.remove());
      return { el: h, text: c.textContent.replace(/\s+/g, ' ').trim() };
    }).filter(h => h.text.length > 3 && h.text !== 'Side by side' && !h.el.closest('details'))
  }));

  // ---------- study notes, bookmarks and lesson quiz ----------
  const list = a => '<ul>' + a.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
  const block = (title, body, cls = '') => `<div class="study ${cls}"><h3>${title}</h3>${body}</div>`;

  MODS.forEach((m, i) => {
    const l = lessons[i], page = $('#page-' + m.id);
    if (!l || !page) return;
    const lessonCase = l.chapter;
    const previous = l.required;
    const related = l.related;
    const chapterLink = id => link(id, MODS[idx(id)].label + ' · ' + esc(MODS[idx(id)].short), 'inline-link');
    const header = $('.page-header', page);
    header.insertAdjacentHTML('beforeend',
      `<div class="lesson-meta"><button type="button" class="btn" data-open="lessons">Chapter guide</button><button type="button" class="btn bm" data-bm="${m.id}" aria-pressed="false">☆ Bookmark</button></div>
      ${previous.length ? '<p class="prereq muted">Prerequisites · '+previous.map(chapterLink).join(', ')+'</p>' : '<p class="prereq muted">Start here · No previous lessons needed</p>'}
      ${related.length ? '<p class="prereq muted">Explore later · '+related.map(chapterLink).join(', ')+'</p>' : ''}`);
    header.insertAdjacentHTML('afterend', `${window.courseBlocks(l)}<article class="card chapter-reader">
      <div><h3>${esc(lessonCase.question)}</h3><p>${esc(lessonCase.idea)}</p>
      <h4>Worked example</h4><p>${esc(lessonCase.example)}</p></div>
      <div class="explain"><span class="eyebrow">Explain it to a friend</span>
      <p><label for="explain-${m.id}">${esc(lessonCase.prompt)}</label></p>
      <textarea id="explain-${m.id}" rows="3" placeholder="Try a short explanation in your own words."></textarea>
      <small class="muted">Notes stay in this browser</small>
      <details><summary>Compare your answer</summary><p>${esc(lessonCase.answer)}</p></details></div>
      </article>
      ${lessonCase.background ? `<section class="card chapter-project"><span class="eyebrow">A closer look</span><h3>${esc(lessonCase.background[0])}</h3>${lessonCase.background.slice(1).map(t=>'<p>'+esc(t)+'</p>').join('')}</section>` : ''}
      <div class="card glance">
      <h3>What is it?</h3><p>${esc(l.what)}</p>
      <h3>Why does it matter?</h3><p>${esc(l.why)}</p>
      <h3>How does it work?</h3>${Array.isArray(l.how) ? list(l.how) : `<p>${esc(l.how)}</p>`}</div>`);
    const note = $('.chapter-reader textarea',page);
    const noteKey = 'nq_explain_v1_' + m.id;
    try {note.value = localStorage.getItem(noteKey) || '';} catch {note.nextElementSibling.textContent='Saving unavailable';}
    note.oninput = () => {
      try {
        if(note.value) localStorage.setItem(noteKey,note.value);
        else localStorage.removeItem(noteKey);
        note.nextElementSibling.textContent = note.value ? 'Saved in this browser' : 'Note cleared';
      } catch {note.nextElementSibling.textContent='Unable to save in this browser';}
    };
    const src = l.read.map(k => {
      const [t, u] = sources[k];
      return u ? `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>` : `<li>${esc(t)}</li>`;
    }).join('');
    $('.step-footer', page).insertAdjacentHTML('beforebegin', `<div class="study-grid">
      ${block('The maths', list(l.math))}
      ${block('Practical example', `<p>${esc(l.eg)}</p>`)}
      ${block('Link to Nasdaq futures', `<p>${esc(l.nq)}</p>`)}
      ${block('How traders use it', `<p>${esc(l.use)}</p>`)}
      ${block('Common mistake', `<p>${esc(l.myth)}</p>`, 'warn')}
      ${l.limits ? block('Limitations', `<p>${esc(l.limits)}</p>`, 'warn') : ''}
      ${block('When it fails', `<p>${esc(l.fails)}</p>`, 'bad')}
      ${block('Practical exercise', `<p>${esc(l.ex)}</p><details><summary>Show answer</summary><p>${esc(l.ans)}</p></details>`)}
      ${block('Further reading', `<ul>${src}</ul><details><summary>Phase ${m.lv.n} reading list</summary><ul>${m.lv.reading.map(([title,url])=>`<li><a href="${url}" target="_blank" rel="noopener">${esc(title)}</a></li>`).join('')}</ul></details>`)}
    </div>
    <div class="card quiz" data-quiz="${m.id}"><h3>Chapter quiz</h3><label class="small muted">Predicted score <select class="forecast"><option value="">Choose before starting</option><option>25</option><option>50</option><option>75</option><option>90</option><option>100</option></select> %</label><div class="question-set"></div><div class="between"><strong class="mq-score" aria-live="polite"></strong><button type="button" class="btn mq-reset">Try again</button></div></div>
    ${m.id===m.lv.ids.at(-1) ? `<section class="card chapter-project"><span class="eyebrow">Phase ${m.lv.n} · Case study</span><h3>${esc(m.lv.title)}</h3><p>${esc(m.lv.project)}</p><details><summary>Check your reasoning</summary><p>${esc(m.lv.solution)}</p></details><p class="muted"><strong>Fact-check note</strong> · ${esc(m.lv.check)}</p></section>` : ''}`);
  });

  $$('[data-quiz]').forEach(box => {
    const id = box.dataset.quiz, out = $('.mq-score', box);
    const prediction = $('.forecast',box);
    const sets = byId[id].quiz;
    const reasoning=document.createElement('details');
    reasoning.innerHTML=`<summary>Challenge · reason before seeing choices</summary><p>${esc(TUTORS[id].cases.at(-1)[1])}</p><label>What would disprove your view?<textarea rows="3" maxlength="600" placeholder="Scratch work for this attempt"></textarea></label><details><summary>Compare the worked reasoning</summary><p>${esc(TUTORS[id].cases.at(-1)[2])}</p></details>`;
    box.querySelector('h3').after(reasoning);
    function show() {
      prediction.disabled = false;
      prediction.value = '';
      out.textContent = scores[id]?.total ? `Latest ${scores[id].last} / ${scores[id].total} · Best ${scores[id].bestPct ?? Math.round(100*scores[id].best/scores[id].total)}%` : '';
      $('.question-set',box).innerHTML = Learning.shuffle(sets).map(Learning.shuffled).map((x,n)=>`<fieldset class="mq" data-a="${x.a}">
        <legend>${n+1}. ${esc(x.t)}</legend>
        ${x.o.map((o,j)=>`<button type="button" class="opt" data-j="${j}">${esc(o)}</button>`).join('')}
        <p class="why" hidden>${esc(x.e)}</p></fieldset>`).join('');
    }
    let right = 0, done = 0;
    box.addEventListener('click', e => {
      const b = e.target.closest('.opt');
      if (b) {
        const fs = b.closest('.mq'); if (fs.dataset.answered) return;
        fs.dataset.answered = '1'; done++; prediction.disabled = true;
        const a = +fs.dataset.a, ok = +b.dataset.j === a;
        if (ok) right++;
        b.classList.add(ok ? 'right' : 'wrong'); $$('.opt', fs)[a].classList.add('right');
        $('.why', fs).hidden = false;
        if (done === sets.length) {
          scores[id] = Learning.assess(scores[id], right, sets.length, Number(prediction.value)||null);
          save('nq_lab_quiz', scores);
          out.textContent = `Score: ${right} / ${sets.length} · Best: ${scores[id].best}`;
          document.dispatchEvent(new CustomEvent('nq:progress'));
        }
      }
      if (e.target.closest('.mq-reset')) {
        right = done = 0;
        show();
      }
    });
    show();
  });

  window.NQ.recordCase = (id,passed) => {
    if (!byId[id]) return;
    const score = scores[id] ||= {};
    score.practical = passed ? Date.now() : null;
    save('nq_lab_quiz',scores);
    document.dispatchEvent(new CustomEvent('nq:progress'));
  };
  const paintMarks = () => $$('[data-bm]').forEach(b => {
    const on = marks.includes(b.dataset.bm);
    b.setAttribute('aria-pressed', on);
    b.textContent = on ? '★ Bookmarked' : '☆ Bookmark';
  });

  // ---------- dashboard, quizzes page, my learning ----------
  const OBJECTIVES = lessons.map(l => l.ex);
  const KEY_CONCEPTS = [['f-family', 'Contract math'], ['p-expectancy', 'Expectancy'], ['m3', 'Duration'], ['m16', 'News to NQ'], ['m18', 'Expected move'], ['m24', 'Value area'], ['m28', 'Prop-firm risk']];
  const CALCS = [['c-size', 'Position size'], ['c-move', 'Expected move'], ['c-exp', 'Expectancy'], ['c-bond', 'Bond price'], ['c-real', 'Real yield'], ['c-liq', 'Net liquidity']];
  const card = (title, body, cls = '') => `<div class="card ${cls}"><h3>${title}</h3>${body}</div>`;
  const empty = t => `<p class="small muted">${t}</p>`;

  function renderDynamic() {
    const doneN = MODS.filter(m => isDone(m.id)).length;
    const pct = Math.round(doneN / MODS.length * 100);
    const taken = MODS.map(m=>scores[m.id]).filter(s=>s?.total>0);
    const avg = taken.length ? Math.round(taken.reduce((s, x) => s + x.last / x.total, 0) / taken.length * 100) + '%' : '–';
    const next = MODS.find(m => m.id === recent[0] && !isDone(m.id)) || MODS.find(m => !isDone(m.id)) || MODS[0];
    const day = Math.floor((Date.now() + 19800000) / 86400000); // IST day
    const todo = MODS.filter(m => !isDone(m.id));
    const obj = todo[0] || MODS[day % MODS.length];
    const stat = (v, k) => `<div class="stat"><strong>${v}</strong><span>${k}</span></div>`;
    const stats = `<div class="stats">${stat(doneN + '/' + MODS.length, 'Lessons done')}${stat(pct + '%', 'Progress')}${stat(taken.length, 'Quizzes taken')}${stat(avg, 'Average latest score')}${stat(days.length, 'Days studied')}${stat(marks.length, 'Bookmarks')}</div>`;
    const rows = (ids, none) => [...new Set(ids)].map(id => MODS[idx(id)]).filter(Boolean).map(lessonRow).join('') || empty(none);

    $('#dash').innerHTML = `
      ${card('Learning statistics', stats)}
      <div class="hero card">
        <div><span class="eyebrow">YOUR LEARNING PATH</span><h2>Continue learning with Skew</h2>
        <p>Study macro, volatility, options and order flow for Nasdaq futures across ${MODS.length} chapters in seven phases.</p>
        <button type="button" class="btn solid" data-open="${next.id}">Continue · ${next.label} · ${esc(next.title)} →</button></div>
        <div class="ring" style="--p:${pct}" role="img" aria-label="${pct}% complete"><span>${pct}%</span></div>
      </div>
      <div class="grid g-2">
        ${card('Daily learning objective', `<p><strong>${esc(obj.title)}</strong></p><p class="small muted">${esc(OBJECTIVES[idx(obj.id)])}</p>${link(obj.id, 'Open lesson →', 'btn')}`)}
        ${card('Quick calculators', `<div class="chips">${CALCS.map(c => `<button type="button" class="chip" data-calc="${c[0]}">${c[1]}</button>`).join('')}</div>`)}
        ${card('Recently studied', rows(recent.slice(0, 4), 'Lessons you open will appear here.'))}
        ${card('Bookmarked lessons', rows(marks, 'Tap ☆ Bookmark on any lesson.'))}
        ${card('Important concepts', `<div class="chips">${KEY_CONCEPTS.map(c => link(c[0], c[1], 'chip')).join('')}</div>`)}
        ${card('Phase starting points', `<p class="small muted">Open the first chapter of any phase.</p>${rows(window.CURRICULUM.map(c => c.ids[0]), '')}`)}
      </div>`;

    $('#quizList').innerHTML = MODS.map((m, i) => {
      const s = scores[m.id];
      return link(m.id, `<span><small class="muted">${m.label}</small> · ${esc(m.title)}</span><span class="row-end">${s?.total ? s.last + '/' + s.total : lessons[i].quiz.length + ' Q'}</span>`);
    }).join('');

    $('#learnBody').innerHTML = card('Your statistics', stats) + card('Review from memory',(recent.length?recent:[MODS[0].id]).slice(0,3).map(id=>Teach.recap(id)).join('')) +
      `<div class="grid g-2">${card('Bookmarks', rows(marks, 'Your Skew bookmarks will appear here.'))}${card('Recently studied', rows(recent, 'Nothing yet.'))}</div>` +
      card('Completed lessons', rows(MODS.filter(m => isDone(m.id)).map(m => m.id), 'Use the completion checkbox at the end of each lesson.')) +
      card('Reset', '<p class="small muted">Progress is saved only in this browser.</p><button type="button" class="btn" id="resetAll">Clear my progress</button>');
  }

  // ---------- static pages ----------
  $('#conceptList').innerHTML = CURRICULUM.map(phase => card('Phase '+phase.n+' · '+phase.title,
    phase.ids.map(id => {
      const {m, heads} = concepts[idx(id)];
      const tags = [...new Map([...(topics.get(id)||[]), ...heads.map(h=>Study.display(h.text)), byId[id].chapter.question].map(t=>[normalize(t),t])).values()];
      return `<div class="concept"><strong>${link(id, m.label+' · '+esc(m.title), 'inline-link')}</strong><p class="small">${esc(byId[id].tutor.plain)}</p><div class="chips">${tags.map(t=>link(id,esc(t),'chip')).join('')}</div></div>`;
    }).join(''))).join('');

  const gl = [...glossary].sort((a, b) => a[0].localeCompare(b[0]));
  $('#glossList').innerHTML = gl.map(([t, d, i]) =>
    `<div class="gloss" data-t="${esc(normalize(t+' '+d+' '+label(i)))}"><dt>${esc(t)}</dt><dd>${esc(d)} ${link(i, MODS[idx(i)].label, 'inline-link')}</dd></div>`).join('');
  $('#glossFilter').oninput = e => {
    const v = normalize(e.target.value);
    $$('.gloss').forEach(x => { x.hidden = !x.dataset.t.includes(v); });
  };

  // A book can be cited by many chapters. Keep a single resource and list its distinct lessons.
  const library = new Map();
  function source([title,url],id) {
    if (!url) return;
    const key = url.split('#')[0].replace(/\/$/,'');
    if (!library.has(key)) library.set(key,{title:title.split(' · Ch. ')[0],url,ids:new Set()});
    if (id) library.get(key).ids.add(id);
  }
  lessons.forEach(l=>l.refs.forEach(ref=>source(ref,l.id)));
  Object.values(sources).forEach(ref=>source(ref));
  $('#resList').innerHTML = card('Primary and reference sources','<ul>'+[...library.values()].map(({title,url,ids})=>
    `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(title)}</a>${ids.size?'<details><summary class="small muted">Related lessons · '+ids.size+'</summary>'+[...ids].map(id=>link(id,label(id),'chip')).join(' ')+'</details>':''}</li>`).join('')+'</ul>') +
    card('Books','<ul>'+Object.values(sources).filter(s=>!s[1]).map(s=>'<li>'+esc(s[0].replace('Book: ',''))+'</li>').join('')+'<li>Trading in the Zone, Mark Douglas</li></ul>');

  // ---------- calculators ----------
  const field = (id, label, val, step = 'any') => `<label class="field"><span>${label}</span><input type="number" id="${id}" value="${val}" step="${step}" inputmode="decimal"></label>`;
  const calc = (id, title, note, inputs, lesson) => `<div class="card calc" id="${id}"><h3>${title}</h3><p class="small muted">${note}</p><div class="calc-in">${inputs}</div><output class="calc-out" aria-live="polite"></output>${related(lesson)}</div>`;
  $('#calcList').innerHTML =
    calc('c-size', 'Position size', 'Enter remaining room before open risk. Each result assumes one instrument at a time. Costs are per contract.',
      field('sRisk', 'Risk ($)', 200) + field('sStop', 'Stop (points)', 25) + field('sDaily','Daily room ($)',1000)+field('sFloor','Floor room ($)',3000)+field('sOpen','Open risk and reserves ($)',0)+field('sFees','Round-trip fees ($)',0)+field('sTicks','Total slippage (ticks)',0,1), 'm28') +
    calc('c-move', 'Expected move', 'Price × IV/100 × √(trading days / 252). VXN is a Nasdaq proxy, not a guaranteed range.',
      field('mPx', 'Price', 21000) + field('mIv', 'IV / VXN (%)', 20) + field('mD', 'Trading days', 1, 1), 'm18') +
    calc('c-exp', 'Expectancy', 'Average result per trade in R, before costs.',
      field('eW', 'Win rate (%)', 40) + field('eA', 'Average win (R)', 2) + field('eL', 'Average loss (R)', 1), 'p-expectancy') +
    calc('c-bond', 'Bond price, duration and convexity', 'Semi-annual coupons · $1,000 face · coupon date, so clean price equals dirty price. Hover or tap the chart to read a point.',
      field('bC', 'Coupon (%)', 4.5) + field('bY', 'Yield (%)', 5) + field('bN', 'Years', 10, 0.5), 'm3') +
    calc('c-real', 'Real yield and breakeven', 'Breakeven = nominal − real. It includes risk and liquidity premia.',
      field('rN', 'Nominal yield (%)', 5.02) + field('rR', 'TIPS real yield (%)', 2.86), 'm7') +
    calc('c-liq', 'Net liquidity proxy', 'Fed assets − TGA − ON RRP, in $ trillions. A popular proxy, not an official measure. Defaults are dated examples.',
      field('lA', 'Fed assets', 6.75) + field('lT', 'TGA', 0.85) + field('lR', 'ON RRP', 0.001), 'e-balance');

  const v = id => { const x = $('#' + id).value; return x === '' ? NaN : Number(x); };
  const out = (id, html) => { $('#' + id + ' .calc-out').innerHTML = html; };
  const bad = id => out(id, '<span class="muted">Check the inputs and units.</span>');
  const bondPrice = (c, y, n) => {
    let p = 0; const k = Math.round(n * 2);
    for (let t = 1; t <= k; t++) p += (c * 5 + (t === k ? 1000 : 0)) / Math.pow(1 + y / 200, t);
    return p;
  };
  const RUN = {
    'c-size'() {
      const plan={risk:v('sRisk'),stop:v('sStop'),daily:v('sDaily'),floor:v('sFloor'),open:v('sOpen'),fees:v('sFees'),ticks:v('sTicks')};
      const m=ResearchMath.size({...plan,point:2});
      if(!m)return bad('c-size');
      const sizes=Object.entries(Study.points).map(([symbol,point])=>{
        const fit=ResearchMath.size({...plan,point});
        return `<b>${fit.quantity} ${symbol}</b> · $${fit.unit.toFixed(2)} per contract · $${fit.total.toFixed(2)} at risk`;
      });
      if(!m.quantity)sizes.push('Neither NQ nor MNQ fits this budget.');
      out('c-size', sizes.join('<br>'));
    },
    'c-move'() {
      const p = v('mPx'), iv = v('mIv'), d = v('mD'); if (!(p > 0 && iv >= 0 && d > 0)) return bad('c-move');
      const m = p * iv / 100 * Math.sqrt(d / 252);
      out('c-move', `<b>±${m.toFixed(2)} points · ±${(m / p * 100).toFixed(2)}%</b><br>Lower ${(p - m).toFixed(2)} · Upper ${(p + m).toFixed(2)}<br>Two standard deviations · ±${(2*m).toFixed(2)} pts`);
    },
    'c-exp'() {
      const w = v('eW'), a = v('eA'), l = v('eL'); if (!(w >= 0 && w <= 100 && a > 0 && l > 0)) return bad('c-exp');
      const e = w / 100 * a - (1 - w / 100) * l;
      out('c-exp', `<b class="${e > 0 ? 'ok' : 'bad'}">${e >= 0 ? '+' : ''}${e.toFixed(2)}R per trade</b> · break-even win rate ${(l / (a + l) * 100).toFixed(1)}%`);
    },
    'c-bond'() {
      const c = v('bC'), y = v('bY'), n = v('bN'); if (!(c >= 0 && y >= 0 && y < 50 && Number.isInteger(2*n) && n >= 0.5 && n <= 50)) return bad('c-bond');
      const p = bondPrice(c, y, n), h = 0.01;
      const up = bondPrice(c, y + h, n), dn = bondPrice(c, y - h, n);
      const md = (dn - up) / (2 * p * h / 100), cx = (up + dn - 2 * p) / (p * (h / 100) ** 2);
      const lo = Math.max(0, y - 3), hi = y + 3;
      const pts = Array.from({ length: 31 }, (_, i) => { const yy = lo + (hi - lo) * i / 30; return [yy, bondPrice(c, yy, n)]; });
      const max = pts[0][1], min = pts[30][1];
      const X = yy => 30 + (yy - lo) / (hi - lo) * 560, Y = pp => 15 + (max - pp) / (max - min || 1) * 150;
      out('c-bond', `<b>Clean price $${p.toFixed(2)}</b> · modified duration ${md.toFixed(2)} · convexity ${cx.toFixed(1)}
        <svg viewBox="0 0 620 195" class="curve" role="img" aria-label="Bond price against yield">
          <polyline points="${pts.map(q => X(q[0]) + ',' + Y(q[1])).join(' ')}" fill="none" stroke="var(--primary)" stroke-width="3"/>
          ${pts.map(q => `<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="8" fill="transparent" data-tip="Yield ${q[0].toFixed(2)}% → $${q[1].toFixed(2)}"><title>Yield ${q[0].toFixed(2)}% → $${q[1].toFixed(2)}</title></circle>`).join('')}
          <circle cx="${X(y)}" cy="${Y(p)}" r="6" fill="var(--warning)" pointer-events="none"/>
          <text x="30" y="190" fill="var(--muted)" font-size="12">${lo.toFixed(1)}%</text><text x="590" y="190" fill="var(--muted)" font-size="12" text-anchor="end">${hi.toFixed(1)}% yield</text>
        </svg><span class="tip small muted"></span>`);
    },
    'c-real'() {
      const n = v('rN'), r = v('rR'); if (!(Number.isFinite(n) && Number.isFinite(r))) return bad('c-real');
      out('c-real', `<b>Breakeven ${(n - r).toFixed(2)}%</b>`);
    },
    'c-liq'() {
      const a = v('lA'), t = v('lT'), r = v('lR'); if (!(a > 0 && t >= 0 && r >= 0)) return bad('c-liq');
      out('c-liq', `<b>$${(a - t - r).toFixed(3)} trillion</b>`);
    }
  };
  $$('.calc').forEach(c => { c.addEventListener('input', () => RUN[c.id]()); RUN[c.id](); });
  const tip = e => { const t = e.target.dataset?.tip; if (t) $('#c-bond .tip').textContent = t; };
  $('#c-bond').addEventListener('pointerover', tip);
  $('#c-bond').addEventListener('click', tip);

  // hover values on the existing lesson bar charts
  $$('.mini-chart').forEach(svg => $$('rect', svg).forEach(r => r.classList.add('bar')));

  // ---------- search ----------
  const index = [...Mastery.index];
  MODS.forEach((m, i) => {
    const l = lessons[i];
    index.push({ id: m.id, title: `${m.label} · ${m.title}`, kind: 'Chapter', text: `${m.label} Chapter ${m.num} ${l.chapter.question} ${m.title} ${m.desc} ${l.what}`.toLowerCase(), w: 3 });
    if(REPLAYS[m.id]){
      const r=REPLAYS[m.id];
      index.push({id:m.id,title:'Replay · '+r[0],kind:'Interactive replay',text:[m.title,'replay',...r.flat(3)].join(' '),w:2});
    }
    concepts[i].heads.forEach(h => index.push({ id: m.id, title: h.text, kind: 'Concept', text: h.text.toLowerCase(), w: 2 }));
    index.push({ id: m.id, title: `${m.label} · ${m.title}`, kind: 'In lesson text', text: ($('#page-' + m.id).textContent+' '+[l.tutor.story,...l.tutor.steps.flat(),...l.tutor.cases.flat(),...l.tutor.flow.flat(),l.tutor.memory,...l.tutor.trap].join(' ')).toLowerCase(), w: 0 });
  });
  glossary.forEach(([t, d, i]) => index.push({ id: i, title: t, kind: 'Glossary', text: (t + ' ' + d).toLowerCase(), w: 1 }));

  P3_DATA.FORMULAS.forEach(f => index.push({id:f.lesson,title:f.name,kind:'Formula',text:[f.name,f.eq,...f.vars].join(' '),w:2}));
  index.forEach(x=>{x.text=normalize(x.text); x.name=normalize(x.title);});
  const input = $('#search'), results = $('#results');
  const closeSearch = () => { results.hidden = true; input.setAttribute('aria-expanded', 'false'); };
  function search() {
    const query = normalize(input.value).replace(/\babsor(?:b|bs|p)tion\b/g,'absorption');
    const words = query.split(/\s+/).filter(Boolean);
    if (!words.length || words.join('').length < 2) return closeSearch();
    const direct = input.value.trim().match(/^(lesson|step|(?:ref\s*)?ch(?:apter)?\.?)\s*0*(\d+)$/i);
    const target = direct && MODS.find(m=>Number(/^(step|lesson)$/i.test(direct[1])?m.step:m.num)===Number(direct[2]));
    if(target){
      results.innerHTML = link(target.id, target.label + ' · ' + esc(target.title), 'result');
      results.hidden = false;
      input.setAttribute('aria-expanded','true');
      return;
    }
    const score = x=>x.w+(x.name===query?30:x.name.startsWith(query+' ')?16:x.name.includes(query)?9:0);
    const seen = new Set();
    const hits = index.filter(x => words.every(w => x.text.includes(w)))
      .sort((a,b)=>score(b)-score(a)||idx(a.id)-idx(b.id))
      .filter(x=>!seen.has(x.id) && seen.add(x.id))
      .slice(0, 8);
    const bookHits=(window.SkewBooks||[]).map((b,i)=>({i,b})).filter(({b})=>words.every(w=>normalize(b.slice(0,6).join(' ')).includes(w))).slice(0,3)
      .map(({b,i})=>`<button class="result" type="button" data-study="book:${i}"><span>${esc(b[1])}</span><small>Book library</small></button>`).join('');
    results.innerHTML = bookHits + hits.map(h => link(h.id, `<span>${esc(h.title)}</span><small>${h.kind}${h.w===3||!h.w?'':' · '+label(h.id)}</small>`, 'result')).join('') || '<p class="small muted">No matches in Skew.</p>';
    results.hidden = false; input.setAttribute('aria-expanded', 'true');
  }
  input.addEventListener('input', search);
  input.addEventListener('focus', search);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') $('.result', results)?.click();
    if (e.key === 'ArrowDown') { e.preventDefault(); $('.result', results)?.focus(); }
    if (e.key === 'Escape') closeSearch();
  });
  results.addEventListener('keydown', e => {
    const all = $$('.result', results), i = all.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); all[Math.min(i + 1, all.length - 1)]?.focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); (all[i - 1] || input).focus(); }
    if (e.key === 'Escape') { input.focus(); closeSearch(); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
  });

  // ---------- global clicks ----------
  document.addEventListener('click', e => {
    if (!e.target.closest('.search')||e.target.closest('[data-study]')) closeSearch();
    const open = e.target.closest('[data-open]');
    if (open) { closeSearch(); input.blur(); goTo(open.dataset.open); }
    const bm = e.target.closest('[data-bm]');
    if (bm) {
      const id = bm.dataset.bm;
      marks = marks.includes(id) ? marks.filter(x => x !== id) : [...marks, id];
      save('nq_lab_bookmarks', marks); paintMarks(); renderDynamic();
    }
    const c = e.target.closest('[data-calc]');
    if (c) { goTo('calculators'); setTimeout(() => $('#' + c.dataset.calc).scrollIntoView({ behavior: 'smooth' }), 350); }
    if (e.target.id === 'resetAll' && confirm('Clear written answers, exam and replay history, progress, bookmarks and quiz scores on this device? Study notes, research records, journal mistakes and flashcards stay saved.')) {
      ['nq_lab_bookmarks', 'nq_lab_recent', 'nq_lab_quiz', 'nq_lab_days', 'nq_cockpit_done_v2', 'nq_cockpit_chk_v2', 'nq_cockpit_best_v2', 'nq_p3_quiz_history'].forEach(k => { try { localStorage.removeItem(k); } catch (er) {} });
      const desk = load('nq_desk_v1', {});
      save('nq_desk_v1', {notes:desk.notes || [],mistakes:desk.mistakes || [],research:desk.research});
      save('nq_cockpit_done_v3', {});
      MODS.forEach(m => { try { localStorage.removeItem('nq_explain_v1_'+m.id); } catch {} });
      location.reload();
    }
    const nav = e.target.closest('[data-nav-to]');
    if (nav) goTo(nav.dataset.navTo);
  });

  // ---------- sidebar ----------
  const collapse = v => {
    document.body.classList.toggle('side-collapsed', v);
    $('#collapseBtn').setAttribute('aria-expanded', !v);
    save('nq_lab_side', v ? [1] : []);
    setTimeout(() => window.dispatchEvent(new Event('resize')), 260);
  };
  collapse(load('nq_lab_side', []).length > 0);
  $('#collapseBtn').onclick = () => collapse(!document.body.classList.contains('side-collapsed'));
  $('#tabMenu').onclick = () => $('#menuBtn').click();
  $('#tabSearch').onclick = e => { e.stopPropagation(); input.focus(); };

  // ---------- page tracking ----------
  const homeTitle = document.title;
  function onPage(id) {
    const i = idx(id);
    const pageTitle = MODS[i]?.title || $('.nav-item[aria-current="page"]')?.title;
    document.title = id === 'home' || !pageTitle ? homeTitle : `Skew — ${pageTitle}`;
    if (i >= 0) {
      recent = [id, ...recent.filter(x => x !== id)].slice(0, 6); save('nq_lab_recent', recent);
      studyDay();
      const d = $(`.nav-item[data-go="${id}"]`)?.closest('details'); if (d) d.open = true;
    }
    $$('[data-nav-to]').forEach(b => b.toggleAttribute('data-on', b.dataset.navTo === id || (b.dataset.navTo === 'lessons' && i >= 0)));
    renderDynamic();
  }
  document.addEventListener('nq:page', e => onPage(e.detail));
  document.addEventListener('nq:progress', () => renderDynamic());
  window.addEventListener('hashchange', () => goTo(location.hash.slice(1) || 'home'));

  paintMarks();
  onPage($('.page.active').id.slice(5));
})();
