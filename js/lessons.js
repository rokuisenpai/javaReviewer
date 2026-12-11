/* lessons.js — Lesson Viewer: renders a lesson from LESSON_CONTENT using the 15-step method. */
const LessonViewer = (function () {
  'use strict';
  const KW = 'public|private|protected|class|static|void|int|double|float|long|short|byte|char|boolean|String|new|return|if|else|for|while|do|switch|case|default|break|continue|final|import|package|extends|implements|interface|abstract|this|super|try|catch|finally|throw|throws|true|false|null';
  const TOK = new RegExp('(//.*$)|("(?:[^"\\\\]|\\\\.)*")|\\b(' + KW + ')\\b|\\b(\\d+(?:\\.\\d+)?)\\b', 'g');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* Lightweight Java highlighter (no libraries): comments, strings, keywords, numbers. */
  function hl(line) {
    let out = '', last = 0, m; TOK.lastIndex = 0;
    while ((m = TOK.exec(line))) {
      out += esc(line.slice(last, m.index));
      const cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : 'n';
      out += '<span class="' + cls + '">' + esc(m[0]) + '</span>';
      last = TOK.lastIndex;
    }
    return out + esc(line.slice(last));
  }
  function code(src, label) {
    return `<figure class="code"><figcaption>${esc(label || 'Java')}<button class="copy" data-lv="copy" data-code="${esc(src)}">Copy</button></figcaption>
      <pre><code>${src.split('\n').map(l => '<span class="ln">' + (hl(l) || ' ') + '</span>').join('')}</code></pre></figure>`;
  }
  const step = (n, title, body) => `<section class="lv-step"><h2><span class="step-n">${n}</span>${title}</h2>${body}</section>`;
  const list = a => '<ul>' + a.map(x => '<li>' + x + '</li>').join('') + '</ul>';

  function modulePracticeMarkup(moduleId) {
    const bank = (window.MODULE_PRACTICE || {})[moduleId];
    if (!bank) return '';
    const levels = ['Beginner', 'Intermediate', 'Advanced'];
    const exercises = levels.map(level => `<h3>${level} exercises</h3>` + bank.exercises.map((x, i) => x.level === level ?
      `<article class="card practice-task"><h4>${i + 1}. ${esc(x.title)}</h4><p>${x.task}</p>
       <p class="muted" id="m${moduleId}hint${i}" hidden>Hint: ${x.hint}</p>
       <textarea class="editor" id="m${moduleId}attempt${i}" spellcheck="false" placeholder="Write your solution here..."></textarea>
       <div class="row"><button class="btn ghost" data-lv="module-hint" data-i="${i}">Show hint</button>
       <button class="btn ghost" data-lv="module-solution" data-i="${i}">Reveal sample solution</button></div>
       <div id="m${moduleId}solution${i}"></div></article>` : '').join('')).join('');
    return `<section class="lv-step module-lab"><h2><span class="step-n">★</span>Module ${moduleId} Mastery Lab</h2>
      <p>Complete these after studying the lessons in this module. Try each task independently before revealing its sample solution.</p>
      <p class="muted">5 Beginner · 5 Intermediate · 3 Advanced exercises</p>${exercises}
      <h3>Module ${moduleId} Knowledge Test (10 questions)</h3><p>Answers and explanations stay hidden until you submit all questions.</p>
      ${bank.quiz.map((q, i) => `<fieldset class="q module-q" data-i="${i}"><legend>${i + 1}. ${q.q}</legend>${q.o.map((o, j) => `<label><input type="radio" name="m${moduleId}q${i}" value="${j}"> ${esc(o)}</label>`).join('')}<div class="why"></div></fieldset>`).join('')}
      <button class="btn" data-lv="module-quiz">Submit Module ${moduleId} test</button> <span id="m${moduleId}quizScore"></span>
      <h3>Five Syntax Recall Drills</h3><p>Type each key syntax item from memory. Spacing and letter case do not matter.</p>
      ${bank.drills.map((d, i) => `<div class="card recall-task"><label for="m${moduleId}drill${i}"><strong>${i + 1}. ${d.prompt}</strong></label><input type="text" id="m${moduleId}drill${i}" autocomplete="off"><button class="btn ghost" data-lv="module-drill" data-i="${i}">Check recall</button><div id="m${moduleId}drillResult${i}" class="why"></div></div>`).join('')}
    </section>`;
  }

  function render(view, id, toast) {
    const mod = MODULES.find(m => m.lessons.some(l => l.id === id));
    if (!mod) { location.hash = '#curriculum'; return; }
    const all = MODULES.flatMap(m => m.lessons), idx = all.findIndex(l => l.id === id);
    const lesson = all[idx], prev = all[idx - 1], next = all[idx + 1];
    const c = (window.LESSON_CONTENT || {})[id], done = Store.isDone(id);
    const nav = `<div class="row lv-nav">${prev ? `<a class="btn ghost" href="#lesson/${prev.id}">← ${esc(prev.title)}</a>` : ''}
      <a class="btn ghost" href="#curriculum">Curriculum</a>${next ? `<a class="btn ghost" href="#lesson/${next.id}">${esc(next.title)} →</a>` : ''}</div>`;
    const head = `<p class="muted">Module ${mod.id}: ${esc(mod.title)}</p><h1>${esc(lesson.title)}</h1>`;

    if (!c) {
      view.innerHTML = head + `<div class="card" style="margin:1.5rem 0"><p>The full lesson for this topic hasn’t been written yet. You can still track it as studied.</p>
        <button class="btn" data-lv="complete">${done ? 'Mark as not done' : 'Mark as complete'}</button></div>` + nav;
    } else {
      view.innerHTML = head + `<div class="card objectives"><h2>Learning objectives</h2>${list(c.objectives)}</div>` +
        step(1, 'Introduction', c.intro) +
        step(2, 'Why it matters', c.why) +
        step(3, 'Syntax', code(c.syntax, 'Syntax')) +
        step(4, 'Breakdown', '<dl class="brk">' + c.breakdown.map(([k, v]) => `<dt><code>${esc(k)}</code></dt><dd>${v}</dd>`).join('') + '</dl>') +
        step(5, 'Basic example', code(c.example, 'Example.java')) +
        step(6, 'Line-by-line explanation', '<dl class="brk">' + c.lines.map(([k, v]) => `<dt><code>${esc(k)}</code></dt><dd>${v}</dd>`).join('') + '</dl>') +
        step(7, 'Expected output', `<pre class="output">${esc(c.output)}</pre>`) +
        step(8, 'Practical example', '<p>' + c.practical.text + '</p>' + code(c.practical.code, 'Practical')) +
        step(9, 'Common mistakes', list(c.mistakes)) +
        step(10, 'Guided practice', `<p>${c.guided.task}</p><div class="hints"></div><button class="btn ghost" data-lv="hint">Show a hint</button>`) +
        step(11, 'Independent practice', `<p>${c.independent.task}</p><textarea class="editor" id="indep" spellcheck="false" placeholder="Write your solution here…"></textarea>
          <div class="row"><button class="btn ghost" data-lv="solution">Compare with sample solution</button></div><div id="solBox"></div>`) +
        step(12, 'Knowledge check', c.quiz.map((q, i) => `<fieldset class="q" data-i="${i}"><legend>${i + 1}. ${q.q}</legend>${q.o.map((o, j) =>
          `<label><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join('')}<div class="why"></div></fieldset>`).join('') +
          `<button class="btn" data-lv="quiz">Submit answers</button> <span id="quizScore"></span>`) +
        step(13, 'Memory drill', `<p>${c.drill.prompt}</p><textarea class="editor" id="drill" spellcheck="false" placeholder="Type it from memory, no peeking"></textarea>
          <div class="row"><button class="btn ghost" data-lv="drill">Check my answer</button></div><div id="drillBox"></div>`) +
        step(14, 'Lesson recap', list(c.recap)) +
        step(15, 'Mastery check', '<p class="muted">Tick each statement only if it’s true for you. Submit the knowledge check first.</p>' +
          c.mastery.map((m, i) => `<label class="chk"><input type="checkbox" class="mastery" data-i="${i}"> ${m}</label>`).join('') +
          `<div class="row"><button class="btn" data-lv="complete" id="completeBtn" ${done ? '' : 'disabled'}>${done ? 'Mark as not done' : 'Complete lesson'}</button></div>`) +
        (id === 'm' + mod.id + '-l' + mod.lessons.length && window.MODULE_PRACTICE && window.MODULE_PRACTICE[mod.id] ? modulePracticeMarkup(mod.id) : '') + nav;
    }

    let hintN = 0, quizDone = false;
    const refreshComplete = () => {
      const b = view.querySelector('#completeBtn'); if (!b || done) return;
      b.disabled = !(quizDone && [...view.querySelectorAll('.mastery')].every(x => x.checked));
    };
    view.onchange = e => { if (e.target.classList.contains('mastery')) refreshComplete(); };
    view.onclick = e => {
      const b = e.target.closest('[data-lv]'); if (!b) return;
      const a = b.dataset.lv;
      if (a === 'copy') {
        (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.code) : Promise.reject())
          .then(() => toast('Code copied'), () => toast('Copy failed. Select the code and press Ctrl+C.'));
      }
      if (a === 'hint') {
        if (hintN < c.guided.hints.length) view.querySelector('.hints').insertAdjacentHTML('beforeend', `<p class="hint">Hint ${hintN + 1}: ${c.guided.hints[hintN++]}</p>`);
        if (hintN >= c.guided.hints.length) { b.disabled = true; b.textContent = 'No more hints'; }
      }
      if (a === 'solution') {
        if (!view.querySelector('#indep').value.trim()) { toast('Write your attempt first, then compare.'); return; }
        view.querySelector('#solBox').innerHTML = code(c.independent.solution, 'Sample solution') +
          '<p class="muted">Your code doesn’t have to match exactly. Check that it has the same structure and would print the same output.</p>';
      }
      if (a === 'quiz') {
        const qs = view.querySelectorAll('fieldset.q:not(.module-q)');
        if ([...qs].some(f => !f.querySelector('input:checked'))) { toast('Answer every question before submitting.'); return; }
        let score = 0;
        qs.forEach(f => {
          const q = c.quiz[f.dataset.i], pick = +f.querySelector('input:checked').value, ok = pick === q.a;
          if (ok) score++;
          f.classList.add(ok ? 'right' : 'wrong');
          f.querySelectorAll('input').forEach(i => { i.disabled = true; });
          f.querySelector('.why').innerHTML = `<strong>${ok ? 'Correct.' : 'Not quite. Answer: ' + esc(q.o[q.a])}</strong> ${q.why}`;
        });
        view.querySelector('#quizScore').textContent = `Score: ${score}/${qs.length}`;
        Store.recordQuiz(id, lesson.title, score, qs.length);
        b.disabled = true; quizDone = true; refreshComplete();
      }
      if (a === 'drill') {
        const norm = s => s.replace(/\s+/g, ' ').trim();
        const mine = view.querySelector('#drill').value;
        if (!mine.trim()) { toast('Type your answer first.'); return; }
        const ok = norm(mine) === norm(c.drill.answer);
        view.querySelector('#drillBox').innerHTML = `<p class="${ok ? 'good' : 'bad'}">${ok ? 'Exact match. Nice recall.' : 'Not an exact match yet. Compare carefully, then type it again.'}</p>` + (ok ? '' : code(c.drill.answer, 'Model answer'));
      }
      if (a === 'module-hint') {
        const hint = view.querySelector('#m' + mod.id + 'hint' + b.dataset.i);
        if (hint) { hint.hidden = !hint.hidden; b.textContent = hint.hidden ? 'Show hint' : 'Hide hint'; }
      }
      if (a === 'module-solution') {
        const i = b.dataset.i, attempt = view.querySelector('#m' + mod.id + 'attempt' + i);
        const task = window.MODULE_PRACTICE[mod.id].exercises[+i];
        if (!attempt || !attempt.value.trim()) { toast('Write your attempt before revealing the sample solution.'); return; }
        view.querySelector('#m' + mod.id + 'solution' + i).innerHTML = code(task.solution, 'Sample solution') + '<p class="muted">Compare the approach and result. Your code does not need to match character for character.</p>';
        b.disabled = true;
      }
      if (a === 'module-quiz') {
        const bank = window.MODULE_PRACTICE[mod.id], qs = view.querySelectorAll('.module-q');
        if ([...qs].some(f => !f.querySelector('input:checked'))) { toast('Answer all questions before submitting.'); return; }
        let score = 0;
        qs.forEach(f => {
          const q = bank.quiz[+f.dataset.i], selected = +f.querySelector('input:checked').value, ok = selected === q.a;
          if (ok) score++;
          f.classList.add(ok ? 'right' : 'wrong');
          f.querySelectorAll('input').forEach(input => input.disabled = true);
          f.querySelector('.why').innerHTML = `<strong>${ok ? 'Correct.' : 'Correct answer: ' + esc(q.o[q.a])}</strong> ${q.why}`;
        });
        view.querySelector('#m' + mod.id + 'quizScore').textContent = `Score: ${score}/${qs.length}`;
        Store.recordQuiz('m' + mod.id + '-module-quiz', 'Module ' + mod.id + ' ' + mod.title + ' Mastery Test', score, qs.length);
        b.disabled = true;
      }
      if (a === 'module-drill') {
        const i = +b.dataset.i, d = window.MODULE_PRACTICE[mod.id].drills[i];
        const input = view.querySelector('#m' + mod.id + 'drill' + i), result = view.querySelector('#m' + mod.id + 'drillResult' + i);
        const norm = value => value.toLowerCase().replace(/\s+/g, ' ').trim();
        if (!input.value.trim()) { toast('Type your recall answer first.'); return; }
        const ok = norm(input.value) === norm(d.answer);
        result.innerHTML = `<span class="${ok ? 'good' : 'bad'}">${ok ? 'Correct — recalled successfully.' : 'Not quite. Try again, or compare with: ' + esc(d.answer)}</span>`;
      }
      if (a === 'complete') {
        Store.toggleLesson(id, lesson.title);
        toast(done ? 'Lesson unmarked' : 'Lesson completed ✓');
        render(view, id, toast);
      }
    };
  }
  return { render };
})();
