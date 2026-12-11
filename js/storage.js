/* storage.js — all localStorage access lives here (with error handling). */
const Store = (function () {
  'use strict';
  const KEY = 'javaAcademy.v1';
  const fresh = () => ({
    version: 1, completed: {}, activeDays: {}, studyDays: {}, studySeconds: 0, activity: [], quizzes: {},
    settings: { name: '', dailyGoalMin: 40, fontSize: 16, unlockAll: false }
  });

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return fresh();
      const data = JSON.parse(raw), base = fresh();
      return Object.assign(base, data, { settings: Object.assign(base.settings, data.settings || {}) });
    } catch (e) { console.error('Could not load progress:', e); return fresh(); }
  }
  let state = load();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch (e) { console.error('Could not save progress:', e); return false; }
  }
  function today(d = new Date()) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function log(text) { state.activity.unshift({ text, ts: Date.now() }); state.activity = state.activity.slice(0, 30); }

  return {
    get: () => state, today, save,
    isDone: id => !!state.completed[id],
    toggleLesson(id, title) {
      if (state.completed[id]) { delete state.completed[id]; log('Unmarked: ' + title); }
      else { state.completed[id] = Date.now(); state.activeDays[today()] = true; log('Completed: ' + title); }
      return save();
    },
    addStudy(sec) {
      const t = today();
      state.studyDays[t] = (state.studyDays[t] || 0) + sec;
      state.studySeconds += sec; save();
    },
    streak() { // consecutive days with a completed lesson, counting back from today (or yesterday)
      let n = 0; const d = new Date();
      if (!state.activeDays[today(d)]) d.setDate(d.getDate() - 1);
      while (state.activeDays[today(d)]) { n++; d.setDate(d.getDate() - 1); }
      return n;
    },
    recordQuiz(id, title, score, total) {
      state.quizzes[id] = { score, total, ts: Date.now() };
      log('Quiz: ' + title + ' ' + score + '/' + total); return save();
    },
    setSetting(k, v) { state.settings[k] = v; return save(); },
    exportJSON: () => JSON.stringify(state, null, 2),
    importJSON(text) {
      const d = JSON.parse(text);
      if (!d || d.version !== 1 || !d.completed || Array.isArray(d.completed) || typeof d.completed !== 'object' || ['activeDays','studyDays','quizzes','settings','platform'].some(k=>d[k]!==undefined&&(!d[k]||typeof d[k]!=='object'||Array.isArray(d[k]))) || (d.activity!==undefined&&!Array.isArray(d.activity)) || (d.examHistory!==undefined&&!Array.isArray(d.examHistory))) throw new Error('This file is not a Java Academy backup.');
      localStorage.setItem(KEY, JSON.stringify(d)); state = load(); save();
    },
    resetProgress() { const s = state.settings; state = fresh(); state.settings = s; save(); },
    clearAll() { try { localStorage.removeItem(KEY); } catch (e) { console.error(e); } state = fresh(); }
  };
})();
