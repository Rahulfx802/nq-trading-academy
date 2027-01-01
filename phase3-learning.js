/* Skew — Phase 3: Personal Learning System, Flashcards (SM-2),
   Formula Library, Enhanced Quizzes, Notes & Export/Import.
   Preserves all existing localStorage keys and features untouched. */
(() => {
  const { MODS, goTo, isDone } = window.NQ;
  const { FLASHCARDS, FORMULAS, QUIZ_BANK } = window.P3_DATA;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v !== null && typeof v === typeof d && Array.isArray(v) === Array.isArray(d) ? v : d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  // Phase 3 localStorage keys (existing keys preserved 100%)
  const K_NOTES = 'nq_p3_notes';
  const K_QHIST = 'nq_p3_quiz_history';
  const K_FC    = 'nq_p3_flashcards';
  const K_GOALS = 'nq_p3_goals';
  const K_FCHIST = 'nq_p3_fc_history';

  let notes = load(K_NOTES, {});
  let qHist = load(K_QHIST, []);
  let fcState = load(K_FC, {});       // { id: { ease, interval, reps, due, known } }
  let fcHist = load(K_FCHIST, []);    // [{ id, rating, ts }]
  let goals = load(K_GOALS, { lessonsPerDay: 2, cardsPerDay: 15 });

  const todayISO = () => new Date().toLocaleDateString('en-CA');
  window.NQ.streak = () => computeStreak().current;

  // Compute learning streak from existing nq_lab_days
  function computeStreak() {
    const days = [...new Set(load('nq_lab_days', []))].sort();
    if (!days.length) return { current: 0, longest: 0, total: 0 };
    let longest = 1, run = 1;
    for (let i = 1; i < days.length; i++) {
      const diff = (new Date(days[i]) - new Date(days[i - 1])) / 86400000;
      if (diff === 1) { run++; if (run > longest) longest = run; } else run = 1;
    }
    let current = 0;
    const today = todayISO();
    const yest = new Date(Date.now() - 86400000).toLocaleDateString('en-CA');
    if (days[days.length - 1] === today || days[days.length - 1] === yest) {
      current = 1;
      for (let i = days.length - 2; i >= 0; i--) {
        const diff = (new Date(days[i + 1]) - new Date(days[i])) / 86400000;
        if (diff === 1) current++; else break;
      }
    }
    return { current, longest, total: days.length };
  }

  // ============ 1. PERSONAL NOTES UNDER EVERY LESSON ============
  function mountLessonNotes() {
    MODS.forEach(m => {
      const page = document.getElementById('page-' + m.id);
      if (!page || page.querySelector('.p3-note-box')) return;
      const footer = page.querySelector('.step-footer');
      if (!footer) return;
      const rec = notes[m.id] || { text: '', updated: '' };
      const box = document.createElement('div');
      box.className = 'card p3-note-box';
      box.innerHTML = `
        <div class="between">
          <h3>Personal Study Notes</h3>
          <span class="xs dim">Auto-saved in this browser</span>
        </div>
        <textarea data-note-id="${m.id}" placeholder="${esc(m.title)} · What happened, why did it happen and what could change your mind?">${esc(rec.text)}</textarea>
        <div class="p3-note-meta">
          <span id="note-meta-${m.id}">${rec.updated ? `Saved ${rec.updated}` : 'No note saved yet'}</span>
          <span id="note-len-${m.id}">${(rec.text || '').length} chars</span>
        </div>`;
      footer.before(box);
      const ta = box.querySelector('textarea');
      let timer;
      ta.addEventListener('input', () => {
        clearTimeout(timer);
        document.getElementById(`note-len-${m.id}`).textContent = `${ta.value.length} chars`;
        timer = setTimeout(() => {
          const ts = new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
          if (ta.value.trim()) notes[m.id] = { text: ta.value, updated: ts };
          else delete notes[m.id];
          save(K_NOTES, notes);
          document.getElementById(`note-meta-${m.id}`).textContent = ta.value.trim() ? `Saved ${ts}` : 'Cleared';
          renderLearningExtras();
        }, 250);
      });
    });
  }

  // ============ 2. MY LEARNING ENHANCEMENTS (Streaks, Goals, Weak Topics, Revision, Export/Import) ============
  function renderLearningExtras() {
    const parent = document.getElementById('page-mylearning');
    if (!parent) return;
    let wrap = document.getElementById('p3LearningWrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'p3LearningWrap';
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.gap = '14px';
      wrap.style.marginTop = '14px';
      parent.appendChild(wrap);
    }

    const st = computeStreak();
    const cardsToday = fcHist.filter(x => x.ts.startsWith(todayISO())).length;
    const quizScores = load('nq_lab_quiz', {});
    const bookmarks = load('nq_lab_bookmarks', []);
    const noteCount = Object.keys(notes).length;

    // Identify weak topics from the latest completed chapter results
    const weak = [];
    Object.entries(quizScores).forEach(([id, s]) => {
      if (s && s.total > 0) {
        const pct = Math.round((s.last / s.total) * 100);
        if (pct < 75) {
          const mod = MODS.find(x => x.id === id);
          if (mod) weak.push({ id, title: `${mod.label} · ${mod.title}`, pct });
        }
      }
    });
    weak.sort((a, b) => a.pct - b.pct);

    wrap.innerHTML = `
      <div class="grid g-2">
        <div class="card">
          <h3>Learning Streak &amp; Daily Goals</h3>
          <div class="p3-goal-grid" style="margin:8px 0 12px;">
            <div class="subcard"><div class="xs dim">Current Streak</div><div class="p3-streak-num">${st.current}d</div><div class="xs muted">Longest: ${st.longest}d · Total: ${st.total}d</div></div>
            <div class="subcard"><div class="xs dim">Flashcards Today</div><div class="p3-streak-num" style="color:var(--primary);">${cardsToday}/${goals.cardsPerDay}</div><div class="xs muted">Personal notes: ${noteCount} lessons</div></div>
          </div>
          <div class="p3-calc-inputs">
            <label class="field"><span>Daily Lesson Goal</span><input type="number" id="gLessons" min="1" max="10" value="${goals.lessonsPerDay}"></label>
            <label class="field"><span>Daily Flashcard Goal</span><input type="number" id="gCards" min="5" max="60" value="${goals.cardsPerDay}"></label>
          </div>
        </div>

        <div class="card">
          <h3>Weak-Topic Identification</h3>
          <p class="xs muted" style="margin-bottom:8px;">Automatically flags lessons where your latest chapter score is below 75%.</p>
          ${weak.length ? weak.slice(0, 6).map(w => `<div class="p3-weak-item"><span>${esc(w.title)}</span><div style="display:flex;gap:8px;align-items:center;"><span class="p3-badge bad">${w.pct}%</span><button type="button" class="btn" data-open="${w.id}">Revise</button></div></div>`).join('') : '<p class="small muted">No weak topics flagged yet — take chapter quizzes to track mastery.</p>'}
        </div>
      </div>

      <div class="card">
        <div class="between"><h3>Revision Mode</h3><span class="xs dim">Quick filter across all 88 lessons</span></div>
        <div class="p3-tabs" id="p3RevTabs" style="margin-top:8px;">
          <button type="button" class="p3-tab" data-rev="weak" aria-pressed="true">Weak Topics (${weak.length})</button>
          <button type="button" class="p3-tab" data-rev="bm" aria-pressed="false">Bookmarked (${bookmarks.length})</button>
          <button type="button" class="p3-tab" data-rev="notes" aria-pressed="false">With Notes (${noteCount})</button>
          <button type="button" class="p3-tab" data-rev="todo" aria-pressed="false">Not Completed</button>
        </div>
        <div id="p3RevList" class="p3-revision-list"></div>
      </div>

      <div class="card">
        <h3>Quiz Score History</h3>
        ${qHist.length ? `<div class="table-scroll"><table class="lt"><thead><tr><th>Date</th><th>Quiz</th><th>Score</th><th>%</th></tr></thead><tbody>${qHist.slice(0, 12).map(h => `<tr><td>${esc(h.date)}</td><td>${esc(h.name)}</td><td class="mono">${h.score}/${h.total}</td><td class="${h.pct >= 75 ? 'ok' : 'bad'} mono">${h.pct}%</td></tr>`).join('')}</tbody></table></div>` : '<p class="small muted">Complete any Phase 3 quiz to record your timestamped history here.</p>'}
      </div>

      <div class="card">
        <h3>Export &amp; Import Learning Data (JSON Backup)</h3>
        <p class="small muted">Backs up progress, bookmarks, notes, quiz scores/history, flashcards, streaks, and goals. Works offline across devices.</p>
        <div class="p3-io-row">
          <button type="button" class="btn solid" id="p3ExportBtn">↓ Export Backup (.json)</button>
          <label class="btn" style="cursor:pointer;">↑ Import Backup<input type="file" id="p3ImportFile" accept=".json" hidden></label>
          <span id="p3IoStatus" class="xs muted" aria-live="polite"></span>
        </div>
      </div>`;

    document.getElementById('gLessons').onchange = e => { goals.lessonsPerDay = Math.max(1, +e.target.value || 2); save(K_GOALS, goals); };
    document.getElementById('gCards').onchange = e => { goals.cardsPerDay = Math.max(5, +e.target.value || 15); save(K_GOALS, goals); renderLearningExtras(); };

    const showRev = mode => {
      const box = document.getElementById('p3RevList');
      let list = [];
      if (mode === 'weak') list = weak.map(w => MODS.find(m => m.id === w.id)).filter(Boolean);
      if (mode === 'bm') list = bookmarks.map(id => MODS.find(m => m.id === id)).filter(Boolean);
      if (mode === 'notes') list = Object.keys(notes).map(id => MODS.find(m => m.id === id)).filter(Boolean);
      if (mode === 'todo') list = MODS.filter(m => !isDone(m.id)).slice(0, 12);
      box.innerHTML = list.length ? list.map(m => `<button type="button" class="link-row" data-open="${m.id}" style="border:1px solid var(--border);background:var(--card-2);"><span><small class="muted">${m.label}</small> · ${esc(m.title)}</span><span class="row-end">→</span></button>`).join('') : '<p class="small muted">Nothing in this filter yet.</p>';
    };
    showRev('weak');
    document.getElementById('p3RevTabs').onclick = e => {
      const b = e.target.closest('[data-rev]'); if (!b) return;
      document.querySelectorAll('#p3RevTabs .p3-tab').forEach(x => x.setAttribute('aria-pressed', x === b));
      showRev(b.dataset.rev);
    };

    // Export JSON
    document.getElementById('p3ExportBtn').onclick = () => {
      const payload = {
        app: 'Skew', version: '3.0', exportedAt: new Date().toISOString(),
        keys: {
          nq_cockpit_done_v3: load('nq_cockpit_done_v3', {}),
          nq_lab_bookmarks: load('nq_lab_bookmarks', []),
          nq_lab_recent: load('nq_lab_recent', []),
          nq_lab_quiz: load('nq_lab_quiz', {}),
          nq_lab_days: load('nq_lab_days', []),
          nq_p3_notes: notes,
          nq_p3_quiz_history: qHist,
          nq_p3_flashcards: fcState,
          nq_p3_fc_history: fcHist,
          nq_p3_goals: goals, nq_desk_v1: load('nq_desk_v1', {})
        }
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = `skew-backup-${todayISO()}.json`; a.click();
      URL.revokeObjectURL(url);
      document.getElementById('p3IoStatus').textContent = 'Backup downloaded!';
    };

    // Import JSON
    document.getElementById('p3ImportFile').onchange = e => {
      const file = e.target.files[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (!data || !data.keys || typeof data.keys !== 'object') throw new Error('Invalid format');
          Object.entries(data.keys).forEach(([k, v]) => save(k, v));
          document.getElementById('p3IoStatus').textContent = 'Imported! Reloading...';
          setTimeout(() => location.reload(), 650);
        } catch (err) {
          document.getElementById('p3IoStatus').textContent = 'Import failed: invalid JSON backup file.';
        }
      };
      reader.readAsText(file);
    };
  }

  // ============ 3. FLASHCARDS & SPACED REPETITION (SM-2) ============
  function mountFlashcards() {
    const host = document.getElementById('p3FlashBody');
    document.querySelector('#page-flashcards .page-header p').textContent = FLASHCARDS.length+' cards in lesson order · Flip with a click or Space.';
    if (!host) return;
    const cats = ['All', ...new Set(FLASHCARDS.map(c => c.cat))];
    let focusLesson='', activeCat = 'All', activeDiff = 'all', onlyDue = false, currentIdx = 0, flipped = false;
    const resetBackupKey = 'nq_p3_flash_reset_backup';
    let resetBackup = load(resetBackupKey, {});
    const clearFilters = () => { focusLesson=''; activeCat = 'All'; activeDiff = 'all'; onlyDue = false; currentIdx = 0; flipped = false; };

    document.addEventListener('teach:deck',e=>{clearFilters(); focusLesson=e.detail;render();});
    document.addEventListener('desk:due', () => { clearFilters(); onlyDue=true; render(); });
    const getPool = () => {
      const now = Date.now();
      const pool = FLASHCARDS.filter(c => {
        if(focusLesson && c.lesson!==focusLesson) return false;
        if (activeCat !== 'All' && c.cat !== activeCat) return false;
        if (activeDiff !== 'all' && c.diff !== activeDiff) return false;
        if (onlyDue && (!fcState[c.id] || fcState[c.id].due > now)) return false;
        return true;
      });
      // Review overdue material before introducing untouched cards.
      return onlyDue ? pool.sort((a,b)=>(fcState[a.id]?.due??Infinity)-(fcState[b.id]?.due??Infinity)) : pool;
    };

    function render() {
      const pool = getPool();
      if (currentIdx >= pool.length) currentIdx = 0;
      const card = pool[currentIdx];
      const known = FLASHCARDS.filter(c => fcState[c.id]?.known).length;
      const due = FLASHCARDS.filter(c => fcState[c.id]?.due <= Date.now()).length;
      const doneToday = fcHist.filter(x => x.ts.startsWith(todayISO())).length;

      host.innerHTML = `
        <div class="card">
          <div class="stats" style="margin-bottom:12px;">
            <div class="stat"><strong>${FLASHCARDS.length}</strong><span>Total Cards</span></div>
            <div class="stat"><strong>${known}</strong><span>Marked Known</span></div>
            <div class="stat"><strong>${due}</strong><span>Due · ${FLASHCARDS.filter(c=>!fcState[c.id]).length} new</span></div>
            <div class="stat"><strong>${doneToday}/${goals.cardsPerDay}</strong><span>Today’s Target</span></div>
          </div>
          <label class="field" id="teach-focus">Choose a lesson ${Teach.pick(focusLesson,true)}</label><div class="p3-tabs" id="fcCatTabs">
            ${cats.map(c => `<button type="button" class="p3-tab" data-fcat="${c}" aria-pressed="${c === activeCat}">${esc(c)}</button>`).join('')}
          </div>
          <div class="between" style="gap:8px;flex-wrap:wrap;">
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${['all', 'easy', 'medium', 'hard'].map(d => `<button type="button" class="btn" data-fdiff="${d}" aria-pressed="${d === activeDiff}">${d.toUpperCase()}</button>`).join('')}
              <label class="done-label" style="padding:5px 10px;font-size:12px;"><input type="checkbox" id="fcOnlyDue" ${onlyDue ? 'checked' : ''}> Due only · oldest first</label>
            </div>
            <span class="xs muted mono">${pool.length ? `${currentIdx + 1} / ${pool.length}` : '0 cards'}</span>
          </div>
          <div class="flash-reset-row">
            <button type="button" class="btn" id="fcClearFilters">Clear filters / start deck</button>
            <button type="button" class="btn flash-reset" id="fcResetProgress">Reset flashcard progress</button>
            ${resetBackup.state ? '<button type="button" class="btn" id="fcUndoReset">Undo last reset</button>' : ''}
            <span class="xs muted">Resets flashcards only, never lessons or quizzes.</span>
          </div>
        </div>

        ${card ? `
        <div class="p3-fc-stage">
          <div class="p3-fc-card ${flipped ? 'flipped' : ''}" id="fcFlip" role="button" tabindex="0" aria-label="Flip flashcard">
            <div class="p3-fc-face">
              <div class="between"><span class="badge pri">${esc(card.cat)}</span><span class="p3-badge">${card.diff.toUpperCase()}</span></div>
              <div class="p3-fc-term">${esc(card.q)}</div>
              <div class="xs dim" style="text-align:center;">Phase ${LAB.byId[card.lesson].phase} · ${Study.label(card.lesson)} · Click or press Space to flip</div>
            </div>
            <div class="p3-fc-face p3-fc-back">
              <div class="between"><span class="badge ok">Answer</span><button type="button" class="inline-link" data-open="${card.lesson}">${Study.label(card.lesson)} →</button></div>
              <div class="p3-fc-def">${esc(card.a)}</div>
              <div class="xs dim" style="text-align:center;">Rate recall below to schedule next spaced review</div>
            </div>
          </div>
          <p class="xs muted" id="fcRatingHint" aria-live="polite">${flipped ? 'Rate how well you recalled the answer.' : 'Try to answer first, then reveal the answer to enable ratings.'}</p>
          <div class="p3-fc-actions">
            <button type="button" class="btn solid" id="fcReveal">${flipped ? 'Hide answer' : 'Show answer'}</button>
            <button type="button" class="btn p3-fc-btn-again" data-rate="0" ${flipped ? '' : 'disabled'}>Again</button>
            <button type="button" class="btn p3-fc-btn-hard" data-rate="1" ${flipped ? '' : 'disabled'}>Hard</button>
            <button type="button" class="btn p3-fc-btn-good" data-rate="2" ${flipped ? '' : 'disabled'}>Good</button>
            <button type="button" class="btn p3-fc-btn-easy" data-rate="3" ${flipped ? '' : 'disabled'}>Easy</button>
            <button type="button" class="btn" id="fcPrev">← Prev</button>
            <button type="button" class="btn" id="fcNext">Next →</button>
          </div>
        </div>` : `<div class="card"><p class="muted">No cards match this filter — great job finishing due reviews!</p></div>`}

        <div class="card">
          <div class="between fc-history-head"><h3>Recent Review History</h3><button type="button" class="btn flash-reset" id="fcResetHistory" ${fcHist.length ? '' : 'disabled'}>Reset review history</button></div>
          <p class="xs muted">Reset history clears the review log only. To correct an accidental rating and make that flashcard due again, use Reset card.</p>
          ${fcHist.length ? `<div class="chips">${fcHist.slice(0, 12).map(h => {
            const fc = FLASHCARDS.find(x => x.id === h.id);
            const lbl = ['Again', 'Hard', 'Good', 'Easy'][h.rating];
            return `<span class="fc-history-entry"><span class="badge ${h.rating >= 2 ? 'ok' : h.rating === 1 ? 'warn' : 'bad'}">${esc(fc ? Study.label(fc.lesson)+" · "+fc.q : h.id)} · ${lbl}</span><button type="button" class="btn fc-revert" data-reset-card="${esc(h.id)}" aria-label="Reset card: ${esc(fc ? Study.label(fc.lesson)+" · "+fc.q : h.id)}">Reset card</button></span>`;
          }).join('')}</div>` : '<p class="small muted">Rate cards above to log spaced-repetition history.</p>'}
        </div>`;

      const resetButton = document.getElementById('fcResetProgress');
      document.getElementById('fcClearFilters').onclick = () => { clearFilters(); render(); };
      resetButton.onclick = () => {
        if (!window.confirm('Reset all flashcard review ratings, due dates and recent review history? Lessons, notes, quizzes and bookmarks will stay untouched. You can undo this reset.')) return;
        resetBackup = { state: JSON.parse(JSON.stringify(fcState)), history: JSON.parse(JSON.stringify(fcHist)) };
        save(resetBackupKey, resetBackup);
        fcState = {}; fcHist = []; save(K_FC,fcState); save(K_FCHIST,fcHist);
        clearFilters(); render(); renderLearningExtras();
      };
      const saveFlashBackup = () => {
        resetBackup = {state:JSON.parse(JSON.stringify(fcState)),history:JSON.parse(JSON.stringify(fcHist))};
        save(resetBackupKey,resetBackup);
      };
      document.getElementById('fcResetHistory').onclick = () => {
        if (!fcHist.length||!window.confirm('Clear the review history and today’s review count? Card ratings and due dates are unchanged. You can undo this reset.')) return;
        saveFlashBackup();fcHist=[];save(K_FCHIST,fcHist);render();renderLearningExtras();
      };
      host.querySelectorAll('[data-reset-card]').forEach(b=>b.onclick=()=>{
        const id=b.dataset.resetCard,fc=FLASHCARDS.find(x=>x.id===id);
        if(!fc||!window.confirm('Reset this card’s rating and review history so it is due again? All other cards and lessons will remain untouched. You can undo this reset.'))return;
        saveFlashBackup();delete fcState[id];fcHist=fcHist.filter(h=>h.id!==id);save(K_FC,fcState);save(K_FCHIST,fcHist);
        clearFilters();currentIdx=getPool().findIndex(c=>c.id===id);if(currentIdx<0)currentIdx=0;render();renderLearningExtras();
      });
      const undoButton = document.getElementById('fcUndoReset');
      if (undoButton) undoButton.onclick = () => {
        if (!window.confirm('Restore your flashcard progress from before the most recent reset? Any ratings since that reset will be replaced.')) return;
        fcState = resetBackup.state; fcHist = resetBackup.history || [];
        save(K_FC,fcState); save(K_FCHIST,fcHist);
        resetBackup = {}; save(resetBackupKey,resetBackup);
        clearFilters(); render(); renderLearningExtras();
      };
      const flipEl = document.getElementById('fcFlip');
      const revealButton = document.getElementById('fcReveal');
      const flip = () => {
        flipped = !flipped;
        flipEl.classList.toggle('flipped',flipped);
        revealButton.textContent = flipped ? 'Hide answer' : 'Show answer';
        host.querySelectorAll('[data-rate]').forEach(b => { b.disabled = !flipped; });
        document.getElementById('fcRatingHint').textContent = flipped ? 'Rate how well you recalled the answer.' : 'Try to answer first, then reveal the answer to enable ratings.';
      };
      if (flipEl) {
        flipEl.onclick = e => { if (e.target.closest('[data-open]')) return; flip(); };
        flipEl.onkeydown = e => { if (e.target !== flipEl) return; if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
        revealButton.onclick = flip;
      }
      host.querySelector('#teach-focus select').onchange=e=>{const id=e.target.value;clearFilters();focusLesson=id;render();};
      host.querySelectorAll('[data-fcat]').forEach(b => b.onclick = () => { focusLesson=''; activeCat = b.dataset.fcat; currentIdx = 0; flipped = false; render(); });
      host.querySelectorAll('[data-fdiff]').forEach(b => b.onclick = () => { activeDiff = b.dataset.fdiff; currentIdx = 0; flipped = false; render(); });
      const dueBox = document.getElementById('fcOnlyDue'); if (dueBox) dueBox.onchange = e => { onlyDue = e.target.checked; currentIdx = 0; flipped = false; render(); };
      const prevBtn = document.getElementById('fcPrev'); if (prevBtn) prevBtn.onclick = () => { currentIdx = (currentIdx - 1 + pool.length) % pool.length; flipped = false; render(); };
      const nextBtn = document.getElementById('fcNext'); if (nextBtn) nextBtn.onclick = () => { currentIdx = (currentIdx + 1) % pool.length; flipped = false; render(); };
      host.querySelectorAll('[data-rate]').forEach(b => b.onclick = () => {
        if (!flipped || !card) return;
        const r = +b.dataset.rate;
        const st = fcState[card.id] || { ease: 2.5, interval: 0, reps: 0, due: 0, known: false };
        if (r === 0) { st.reps = 0; st.interval = 10 / 1440; st.ease = Math.max(1.3, st.ease - 0.2); st.known = false; }
        else {
          st.reps++;
          const mult = r === 1 ? 1.2 : r === 2 ? st.ease : st.ease * 1.3;
          st.interval = st.reps === 1 ? (r === 1 ? 0.5 : r === 2 ? 1 : 3) : Math.round(st.interval * mult * 10) / 10;
          st.ease = Math.max(1.3, st.ease + (r === 3 ? 0.15 : r === 1 ? -0.15 : 0));
          st.known = r >= 2;
        }
        st.due = Date.now() + st.interval * 86400000;
        fcState[card.id] = st;
        save(K_FC, fcState);
        document.dispatchEvent(new Event('desk:studied'));
        fcHist.unshift({ id: card.id, rating: r, ts: todayISO() + 'T' + new Date().toTimeString().slice(0, 5) });
        fcHist = fcHist.slice(0, 200);
        save(K_FCHIST, fcHist);
        flipped = false;
        const newPool = getPool();
        if (newPool.some(c => c.id === card.id) && currentIdx < newPool.length - 1) currentIdx++;
        render(); renderLearningExtras();
      });
    }
    render();
  }

  // ============ 4. SEARCHABLE FORMULA & REFERENCE LIBRARY ============
  function mountFormulas() {
    const host = document.getElementById('p3FormBody');
    if (!host) return;
    const header = document.querySelector('#page-formulas .page-header p');
    header.textContent = FORMULAS.length+' reference cards · '+header.textContent;
    const cats = ['All', ...new Set(FORMULAS.map(f => f.cat))];
    let cat = 'All', query = '';
    host.innerHTML = `
      <div class="card">
        <div class="between" style="gap:10px;flex-wrap:wrap;">
          <label class="field" style="flex:1;min-width:220px;"><span>Search formulas, variables or examples</span><input type="search" id="p3FormSearch" placeholder="e.g. Black-Scholes, GEX, Sharpe, duration..."></label>
        </div>
        <div class="p3-tabs" id="p3FormTabs" style="margin-top:10px;margin-bottom:0;">
          ${cats.map(c => `<button type="button" class="p3-tab" data-fmc="${c}" aria-pressed="${c === 'All'}">${c}</button>`).join('')}
        </div>
      </div>
      <div class="grid g-2" id="p3FormGrid"></div>
      <div id="formulaMatches"></div>`;

    // Search the full current lesson text as well as standalone equations.
    const applied = MODS.map(m=>({
      m, blocks: [...LAB.byId[m.id].blocks,...TUTORS[m.id].cases.map(([name,q,a,memo])=>({name,detail:q+" "+a,simple:memo}))].map(b=>({detail:b.detail,text:Study.normalize([m.label,m.title,b.name,b.detail,b.simple].join(' '))}))
    }));

    const draw = () => {
      const q = Study.normalize(query);
      const hits = FORMULAS.filter(f => (cat === 'All' || f.cat === cat) && (!q || Study.normalize([Study.label(f.lesson),f.name,f.eq,...f.vars,f.eg].join(' ')).includes(q)));
      const represented = new Set(hits.map(f=>f.lesson));
      const matches = q && cat==='All' ? applied.filter(({m,blocks})=>!represented.has(m.id)&&blocks.some(b=>b.text.includes(q))) : [];
      document.getElementById('formulaMatches').innerHTML = matches.length ? `
        <div class="card"><h3>In the lessons</h3>${matches.map(({m,blocks})=>`
          <details class="reading"><summary>${m.label} · ${esc(m.title)}</summary>
          ${blocks.filter(b=>b.text.includes(q)).map(b=>'<p class="small">'+esc(Study.display(b.detail))+'</p>').join('')}
          ${Study.related(m.id)}</details>`).join('')}</div>` : '';
      document.getElementById('p3FormGrid').innerHTML = hits.length || matches.length ? hits.map(f => `
        <div class="card p3-formula-card">
          <div class="between"><h4>${esc(f.name)}</h4><span class="badge pri">${esc(f.cat)}</span></div>
          <code class="p3-formula-code">${esc(f.eq)}</code>
          <ul class="p3-var-list">${f.vars.map(v => `<li>${esc(v)}</li>`).join('')}</ul>
          <p class="xs muted"><strong>Example:</strong> ${esc(Study.display(f.eg))}</p>
          <details class="reading"><summary>Lesson definition &amp; sources</summary>
          <p class="small">${esc(Study.display(LAB.byId[f.lesson].blocks[f.block||0].detail))}</p>
          ${Teach.recap(f.lesson)}${courseSources(LAB.byId[f.lesson])}</details>
          ${Study.related(f.lesson)}
        </div>`).join('') : '<div class="card"><p class="muted">No matching formulas.</p></div>';
    };
    document.getElementById('p3FormSearch').oninput = e => { query = e.target.value; draw(); };
    document.getElementById('p3FormTabs').onclick = e => {
      const b = e.target.closest('[data-fmc]'); if (!b) return;
      cat = b.dataset.fmc;
      document.querySelectorAll('#p3FormTabs .p3-tab').forEach(x => x.setAttribute('aria-pressed', x === b));
      draw();
    };
    draw();
  }

  // ============ 5. ENHANCED INTERACTIVE QUIZ SYSTEM (Tiered + Why Others Are Wrong) ============
  function mountQuizSystem() {
    const page = document.getElementById('page-quizzes');
    if (!page || document.getElementById('p3QuizHub')) return;
    const hub = document.createElement('div');
    hub.id = 'p3QuizHub';
    hub.className = 'card';
    hub.style.marginBottom = '14px';
    page.insertBefore(hub, page.querySelector('.card'));

    const coursePart = q => 'Phase ' + window.CURRICULUM.find(c=>c.ids.includes(q.lesson)).n;
    const tiers = ['All', ...window.CURRICULUM.map(c=>'Phase '+c.n)];
    let tier = 'All', answers = {}, savedThisRun = false;

    let pool;
    function render() {
      pool ||= Learning.shuffle(QUIZ_BANK.filter(q => tier === 'All' || coursePart(q) === tier)).map(Learning.shuffled);
      let answered = 0, right = 0;
      pool.forEach(q => { if (answers[q.id] !== undefined) { answered++; if (answers[q.id] === q.a) right++; } });
      if (answered === pool.length && pool.length > 0 && !savedThisRun) {
        savedThisRun = true;
        qHist.unshift({ date: new Date().toLocaleDateString('en-CA'), name: `${tier} Assessment`, score: right, total: pool.length, pct: Math.round((right / pool.length) * 100) });
        qHist = qHist.slice(0, 60);
        save(K_QHIST, qHist);
        renderLearningExtras();
      }

      hub.innerHTML = `
        <div class="between">
          <div>
            <h3>Practice by phase</h3>
            <p class="small muted">Answer to see the reasoning. Every lesson contributes a new scenario.</p>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="badge pri">Score: ${right} / ${answered} (${pool.length} Q)</span>
            <button type="button" class="btn" id="p3qReset">Reset</button>
          </div>
        </div>
        <div class="p3-tabs" id="p3qTabs" style="margin-top:10px;">
          ${tiers.map(t => `<button type="button" class="p3-tab" data-qt="${t}" aria-pressed="${t === tier}">${t}</button>`).join('')}
        </div>
        <div class="grid g-2">
          ${pool.map((q, idx) => {
            const picked = answers[q.id];
            return `<div class="subcard">
              <div class="between" style="margin-bottom:6px;"><span class="badge">${coursePart(q)} · ${esc(q.topic.replace(/^Level [0-9]+: /,''))}</span><button type="button" class="inline-link" data-open="${q.lesson}">${Study.label(q.lesson)} →</button></div>
              <div style="font-weight:700;font-size:13.2px;margin-bottom:6px;">${idx + 1}. ${esc(q.q)}</div>
              ${q.o.map((opt, oi) => {
                const cls = picked !== undefined ? (oi === q.a ? 'correct' : oi === picked ? 'wrong' : '') : '';
                return `<button type="button" class="p3-quiz-opt ${cls}" data-qid="${q.id}" data-oi="${oi}" ${picked !== undefined ? 'disabled' : ''}>
                  ${esc(opt)}
                  ${picked !== undefined && !q.reason ? `<span class="p3-quiz-opt-why">${esc(q.w[oi])}</span>` : ''}
                </button>`;
              }).join('')}
              ${picked!==undefined&&q.reason?`<p class="teach-note">${esc(q.reason)}</p>${Teach.drill(q.lesson)}`:''}
            </div>`;
          }).join('')}
        </div>`;

      hub.querySelectorAll('[data-qt]').forEach(b => b.onclick = () => { tier = b.dataset.qt; answers = {}; pool = null; savedThisRun = false; render(); });
      document.getElementById('p3qReset').onclick = () => { answers = {}; pool = null; savedThisRun = false; render(); };
      hub.querySelectorAll('[data-qid]').forEach(b => b.onclick = () => { answers[b.dataset.qid] = +b.dataset.oi;
        const q = pool.find(item=>item.id===b.dataset.qid);
        document.dispatchEvent(new CustomEvent('desk:practice',{detail:{id:q.lesson,correct:q.a===+b.dataset.oi}}));
        render(); });
    }
    render();
  }

  mountLessonNotes();
  renderLearningExtras();
  mountFlashcards();
  mountFormulas();
  mountQuizSystem();
  document.addEventListener('nq:progress', renderLearningExtras);
  document.addEventListener('nq:page', e => { if (e.detail === 'mylearning') renderLearningExtras(); });
})();
