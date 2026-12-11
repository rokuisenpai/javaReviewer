/* app.js — hash router, navigation, dashboard, curriculum and settings views. */
(function () {
  'use strict';
  const view = document.getElementById('view');
  const NAV = [ // [route, label, icon, phase it is built in]
    ['dashboard', 'Dashboard', '🏠', 1], ['curriculum', 'Curriculum', '📚', 1],
    ['training', 'Daily Training', '🔁', 2], ['quizzes', 'Quiz Center', '✅', 2],
    ['practice', 'Practice Studio', '⌨️', 3], ['flashcards', 'Flashcards', '🃏', 3],
    ['exam', 'Mock Examination', '📝', 1], ['progress', 'Progress', '📈', 9], ['notes', 'Notes', '📝', 9], ['settings', 'Settings', '⚙️', 1]
  ];
  const PLANNED = {
    training: 'Daily muscle-memory sessions: syntax recall, code completion, predict the output, debugging, write from memory, with spaced repetition.',
    quizzes: 'Multiple choice, true/false, fill in the blanks, find the error and output prediction, with explanations after you submit.',
    practice: 'A dark Java editor with line numbers, hints, reveal-solution, expected output and clearly labeled simulated checking.',
    flashcards: 'Flip cards for keywords, data types, operators, String/Math methods, OOP, collections, SQL and JDBC.',
    progress: 'Charts for lessons, quiz and exam scores, accuracy, weak and strong modules, daily and weekly progress.',
    notes: 'Personal notes, saved Java snippets, useful syntax and a common-mistakes log.'
  };
  const openMods = new Set();
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const allLessons = () => MODULES.flatMap(m => m.lessons);
  const findLesson = id => allLessons().find(l => l.id === id);

  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.timer); toast.timer = setTimeout(() => t.classList.remove('show'), 2200);
  }
  function modStats(m) {
    const done = m.lessons.filter(l => Store.isDone(l.id)).length, total = m.lessons.length;
    return { done, total, pct: Math.round(done / total * 100) };
  }
  function isUnlocked(m) {
    return m.id === 1 || Store.get().settings.unlockAll || modStats(MODULES[m.id - 2]).pct === 100;
  }
  function status(m) {
    const s = modStats(m);
    if (s.pct === 100) return 'completed';
    if (!isUnlocked(m)) return 'locked';
    return s.done ? 'in-progress' : 'available';
  }

  /* ---------- Dashboard ---------- */
  function renderDashboard() {
    const st = Store.get(), lessons = allLessons();
    const done = lessons.filter(l => Store.isDone(l.id)).length;
    const pct = Math.round(done / lessons.length * 100);
    const modsDone = MODULES.filter(m => modStats(m).pct === 100).length;
    const cur = MODULES.find(m => modStats(m).pct < 100 && isUnlocked(m));
    const next = cur && cur.lessons.find(l => !Store.isDone(l.id));
    const todayMin = Math.floor((st.studyDays[Store.today()] || 0) / 60);
    const goal = st.settings.dailyGoalMin, gp = Math.min(100, Math.round(todayMin / goal * 100));
    const hrs = (st.studySeconds / 3600).toFixed(1);
    const hello = st.settings.name ? 'Welcome back, ' + esc(st.settings.name) : 'Welcome back';
    view.innerHTML = `
      <h1>${hello}</h1>
      <p class="muted">Understand first, then repeat. Small daily sessions build the habit.</p>
      <div class="grid">
        <div class="card"><h2>Streak</h2><div class="stat">${Store.streak()} 🔥</div><span class="muted">days in a row</span></div>
        <div class="card"><h2>Study time</h2><div class="stat">${hrs}h</div><span class="muted">total, counted while this page is open</span></div>
        <div class="card"><h2>Course progress</h2><div class="stat">${pct}%</div><div class="bar"><i style="width:${pct}%"></i></div><span class="muted">${done} of ${lessons.length} lessons</span></div>
        <div class="card"><h2>Modules completed</h2><div class="stat">${modsDone}/26</div></div>
        <div class="card wide"><h2>Today’s goal</h2>
          <div>${todayMin} of ${goal} minutes</div><div class="bar"><i style="width:${gp}%"></i></div></div>
        <div class="card wide"><h2>Current module</h2>
          ${cur ? `<p><strong>Module ${cur.id}: ${esc(cur.title)}</strong> · ${modStats(cur).pct}% done</p>
          <p>Recommended next lesson: <strong>${esc(next.title)}</strong></p>
          <div class="row"><a class="btn" href="#lesson/${next.id}">Open “${esc(next.title)}”</a>
          <a class="btn ghost" href="#curriculum">Open curriculum</a></div>`
          : '<p>Every unlocked module is complete. 🎉</p>'}</div>
        <div class="card"><h2>Recent activity</h2>${st.activity.length
          ? '<ul class="plain">' + st.activity.slice(0, 6).map(a => `<li>${esc(a.text)} <span class="muted">· ${new Date(a.ts).toLocaleDateString()}</span></li>`).join('') + '</ul>'
          : '<p class="muted">Complete your first lesson to see it here.</p>'}</div>
        <div class="card"><h2>Daily challenge, weak topics and assessments</h2>
          <p class="muted"><a href="#training">Start daily training</a> · <a href="#flashcards">${Platform.due().length} cards due</a> · <a href="#exam">Mock examination</a></p>${Platform.recommendations()}<p></p></div>
      </div>`;
  }

  /* ---------- Curriculum ---------- */
  function renderCurriculum() {
    view.innerHTML = `<h1>Course curriculum</h1>
      <p class="muted">26 modules, ${allLessons().length} lessons. Open any lesson to study it and mark it complete. A module unlocks when the one before it is complete (you can unlock all in Settings).</p>` +
      MODULES.map(m => {
        const s = modStats(m), stt = status(m), open = openMods.has(m.id);
        return `<section class="module ${stt}">
          <button class="mod-head" data-action="toggle" data-id="${m.id}" aria-expanded="${open}">
            <span class="mod-num">${stt === 'completed' ? '✓' : m.id}</span>
            <span class="mod-title">Module ${m.id}: ${esc(m.title)}<small>${s.done} done, ${s.total - s.done} remaining</small></span>
            <span class="badge ${stt}">${stt.replace('-', ' ')}</span><span>${s.pct}%</span>
          </button>
          <div class="bar"><i style="width:${s.pct}%"></i></div>
          ${open ? `<ol class="lessons">${m.lessons.map(l => `<li>${stt === 'locked' ? `<button class="lesson" disabled>${esc(l.title)}</button>` : `<a class="lesson ${Store.isDone(l.id) ? 'done' : ''}" href="#lesson/${l.id}">${esc(l.title)}${(m.id === 26 || (window.LESSON_CONTENT || {})[l.id]) ? '' : ' <span class="muted">(outline only)</span>'}</a>`}</li>`).join('')}</ol>` : ''}
        </section>`;
      }).join('');
  }

  /* ---------- Settings ---------- */
  function renderSettings() {
    const s = Store.get().settings;
    view.innerHTML = `<h1>Settings</h1>
      <div class="card" style="margin-top:1.5rem">
        <label class="field"><span>Your name (shown on the dashboard)</span><input type="text" id="setName" value="${esc(s.name)}" maxlength="40"></label>
        <label class="field"><span>Daily study goal (minutes)</span><input type="number" id="setGoal" min="10" max="240" value="${s.dailyGoalMin}"></label>
        <label class="field"><span>Font size (px)</span><input type="number" id="setFont" min="13" max="22" value="${s.fontSize}"></label>
        <label class="field"><input type="checkbox" id="setUnlock" ${s.unlockAll ? 'checked' : ''}> Unlock all modules</label>
      </div>
      <div class="card" style="margin-top:1rem"><h2>Your data</h2>
        <p class="muted">Progress is saved in this browser only. Export a backup to move it to another device.</p>
        <div class="row">
          <button class="btn ghost" data-action="export">Export progress</button>
          <button class="btn ghost" data-action="import">Import progress</button>
          <button class="btn danger" data-action="reset">Reset progress</button>
          <button class="btn danger" data-action="clear">Clear all local data</button>
        </div></div>`;
  }

  function renderPlanned(route) {
    const item = NAV.find(n => n[0] === route);
    if (!item) { location.hash = '#dashboard'; return; }
    view.innerHTML = `<h1>${item[2]} ${item[1]}</h1>
      <div class="card" style="margin-top:1.5rem"><p>${PLANNED[route]}</p>
      <p class="muted">Not built yet. Scheduled for Phase ${item[3]}.</p>
      <a class="btn ghost" href="#curriculum">Study from the curriculum</a></div>`;
  }

  /* ---------- Router ---------- */
  const ROUTES = { dashboard: renderDashboard, curriculum: renderCurriculum, settings: renderSettings, exam: () => Exam.render(view) };
  for (const r of Object.keys(PLANNED)) ROUTES[r] = () => Platform.render(view,r);
  function route() {
    const [r, param] = (location.hash.slice(1) || 'dashboard').split('/');
    view.onclick = view.onchange = null; // clear lesson-viewer handlers
    if (r === 'lesson' && /^m26-/.test(param)) { location.hash = '#exam'; return; }
    if (r === 'lesson') LessonViewer.render(view, param, toast);
    else (ROUTES[r] || (() => renderPlanned(r)))();
    const navR = r === 'lesson' ? 'curriculum' : r;
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('active', a.dataset.route === navR));
    window.scrollTo(0, 0);
    view.focus({ preventScroll: true });
  }
  function rerender() { const r = location.hash.slice(1) || 'dashboard'; if (ROUTES[r]) ROUTES[r](); }

  /* ---------- Events (delegated) ---------- */
  view.addEventListener('click', e => {
    const b = e.target.closest('[data-action]'); if (!b) return;
    const { action, id } = b.dataset;
    if (action === 'toggle') { const n = +id; openMods.has(n) ? openMods.delete(n) : openMods.add(n); renderCurriculum(); }
    if (action === 'mark') {
      const l = findLesson(id), wasDone = Store.isDone(id);
      if (!Store.toggleLesson(id, l.title)) toast('Could not save. Browser storage may be full or blocked.');
      else toast(wasDone ? 'Lesson unmarked' : 'Lesson completed ✓');
      rerender();
    }
    if (action === 'export') {
      const blob = new Blob([Store.exportJSON()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'java-academy-progress-' + Store.today() + '.json';
      a.click(); URL.revokeObjectURL(a.href); toast('Progress exported');
    }
    if (action === 'import') document.getElementById('importFile').click();
    if (action === 'reset' && confirm('Reset all lesson progress, streak and study time? Settings are kept.')) { Store.resetProgress(); toast('Progress reset'); }
    if (action === 'clear' && confirm('Delete everything this site saved, including settings?')) { Store.clearAll(); applySettings(); renderSettings(); toast('Local data cleared'); }
  });
  view.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'setName') Store.setSetting('name', t.value.trim());
    if (t.id === 'setGoal') Store.setSetting('dailyGoalMin', Math.min(240, Math.max(10, +t.value || 40)));
    if (t.id === 'setFont') { Store.setSetting('fontSize', Math.min(22, Math.max(13, +t.value || 16))); applySettings(); }
    if (t.id === 'setUnlock') Store.setSetting('unlockAll', t.checked);
    if (t.id.startsWith('set')) toast('Settings saved');
  });
  document.getElementById('importFile').addEventListener('change', e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try { Store.importJSON(reader.result); applySettings(); renderSettings(); toast('Progress imported'); }
      catch (err) { toast('Import failed: ' + err.message); }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  function applySettings() { document.documentElement.style.fontSize = Store.get().settings.fontSize + 'px'; }

  /* ---------- Boot ---------- */
  document.getElementById('nav').innerHTML = NAV.map(([r, label, icon, phase]) =>
    `<a href="#${r}" data-route="${r}"><span>${icon}</span>${label}</a>`).join('');
  applySettings();
  window.addEventListener('hashchange', route);
  route();
  // Study timer: adds 30 s every 30 s while the tab is visible.
  setInterval(() => { if (!document.hidden) Store.addStudy(30); }, 30000);
})();
