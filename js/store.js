/* ===== English Lab — хранилище, прогресс, озвучка ===== */
(function () {
  "use strict";

  const KEY = "elab.v1";
  const INTERVALS = [0, 1, 2, 4, 8, 16, 32]; // дни между повторениями по «коробкам»
  let memoryOnly = false;
  let storageOk = true;

  function blankProfile() {
    return {
      vocab: {},        // key -> {box, due, seen, correct, wrong}
      quiz: {},         // weekId -> {score, total, pct, date, attempts}
      exams: {},        // monthId -> {score, total, pct, grade, date, attempts, history}
      errors: [],       // банк ошибок
      listening: {},    // id -> true
      dialogues: {},    // id -> true
      streak: { last: "", count: 0, best: 0 },
      activity: {},     // YYYY-MM-DD -> число действий
      started: Date.now()
    };
  }

  function defaultState() {
    const profiles = {};
    Object.keys(window.COURSES || {}).forEach(function (id) { profiles[id] = blankProfile(); });
    return { active: "igor", settings: { rate: 1, showRu: true, voiceURI: "" }, profiles: profiles };
  }

  function read() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      storageOk = false;
      return null;
    }
  }

  function write(obj) {
    if (memoryOnly) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(obj));
    } catch (e) {
      memoryOnly = true;
    }
  }

  function mergeProfile(base, saved) {
    const out = Object.assign({}, base, saved || {});
    out.streak = Object.assign({ last: "", count: 0, best: 0 }, (saved && saved.streak) || {});
    ["vocab", "quiz", "exams", "listening", "dialogues", "activity"].forEach(function (k) {
      if (!out[k] || typeof out[k] !== "object") out[k] = {};
    });
    if (!Array.isArray(out.errors)) out.errors = [];
    return out;
  }

  const state = defaultState();
  const saved = read();
  if (saved && typeof saved === "object") {
    state.active = saved.active || "igor";
    state.settings = Object.assign({ rate: 1, showRu: true, voiceURI: "" }, saved.settings || {});
    Object.keys(state.profiles).forEach(function (id) {
      state.profiles[id] = mergeProfile(state.profiles[id], saved.profiles && saved.profiles[id]);
    });
  }
  if (!state.profiles[state.active]) state.active = Object.keys(state.profiles)[0];

  /* ---------- базовые утилиты ---------- */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function addDays(key, n) {
    const p = key.split("-").map(Number);
    const d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() + n);
    return dayKey(d);
  }
  function today() { return dayKey(new Date()); }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function attr(s) { return esc(s); }

  function normalize(s) {
    return String(s || "")
      .replace(/[’‘`´]/g, "'")
      .replace(/[–—]/g, "-")
      .toLowerCase()
      .replace(/[.,!?;:"()\[\]{}«»…]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function save() { write(state); }

  function profile() { return state.profiles[state.active]; }

  function setActive(id) {
    if (!state.profiles[id]) return;
    state.active = id;
    save();
  }

  /* ---------- серия дней ---------- */
  function touchActivity(amount) {
    const p = profile();
    const t = today();
    p.activity[t] = (p.activity[t] || 0) + (amount || 1);
    // чистим старую историю активности (оставляем 400 дней)
    const keys = Object.keys(p.activity).sort();
    while (keys.length > 400) { delete p.activity[keys.shift()]; }
    const y = addDays(t, -1);
    if (p.streak.last !== t) {
      if (p.streak.last === y) p.streak.count += 1;
      else p.streak.count = 1;
      p.streak.last = t;
      if (p.streak.count > p.streak.best) p.streak.best = p.streak.count;
    }
    save();
  }
  function streakNow() {
    const p = profile();
    const t = today(), y = addDays(t, -1);
    if (p.streak.last === t) return p.streak.count;
    if (p.streak.last === y) return p.streak.count; // ещё не занимался сегодня, но серия жива
    return 0;
  }

  /* ---------- озвучка (Web Speech API) ---------- */
  let voices = [];
  let speakToken = 0;
  let currentRate = null;
  function loadVoices() {
    try { voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; } catch (e) { voices = []; }
  }
  if (window.speechSynthesis) {
    loadVoices();
    try { window.speechSynthesis.onvoiceschanged = loadVoices; } catch (e) {}
    setTimeout(loadVoices, 600);
    setTimeout(loadVoices, 1800);
  }
  function enVoices() {
    return voices.filter(function (v) { return /^en([-_]|$)/i.test(v.lang || ""); });
  }
  function pickVoice() {
    const list = enVoices();
    if (!list.length) return null;
    const wanted = state.settings.voiceURI;
    if (wanted) { const v = list.find(function (x) { return x.voiceURI === wanted; }); if (v) return v; }
    const us = list.filter(function (v) { return /en[-_]US/i.test(v.lang); });
    const pool = us.length ? us : list;
    const good = pool.find(function (v) { return /(google|natural|online|aria|jenny|guy|samantha|zira|david|mark)/i.test(v.name); });
    return good || pool[0];
  }
  function ttsAvailable() { return !!(window.speechSynthesis && window.SpeechSynthesisUtterance); }

  function speak(text, opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      if (!ttsAvailable() || !text) { resolve(false); return; }
      const my = ++speakToken;
      try { window.speechSynthesis.cancel(); } catch (e) {}
      const rate = opts.rate || state.settings.rate || 1;
      const u = new SpeechSynthesisUtterance(String(text));
      const v = pickVoice();
      if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = "en-US"; }
      u.rate = rate;
      u.pitch = 1;
      u.onend = function () { if (my === speakToken) { currentRate = null; resolve(true); } };
      u.onerror = function () { if (my === speakToken) { currentRate = null; resolve(false); } };
      currentRate = rate;
      setTimeout(function () {
        if (my !== speakToken) { resolve(false); return; }
        try { window.speechSynthesis.speak(u); } catch (e) { resolve(false); }
      }, 70);
    });
  }
  function stopSpeak() {
    speakToken++;
    currentRate = null;
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
  // Последовательное воспроизведение: items = [{text, rate, pause}]
  async function speakQueue(items, onIndex) {
    stopSpeak();
    const my = ++speakToken;
    for (let i = 0; i < items.length; i++) {
      if (my !== speakToken) return;
      if (onIndex) onIndex(i);
      await new Promise(function (resolve) {
        if (!ttsAvailable()) { resolve(); return; }
        const it = items[i];
        const u = new SpeechSynthesisUtterance(String(it.text));
        const v = pickVoice();
        if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = "en-US"; }
        u.rate = it.rate || state.settings.rate || 1;
        let done = false;
        const fin = function () { if (!done) { done = true; resolve(); } };
        u.onend = fin; u.onerror = fin;
        setTimeout(fin, Math.max(3500, String(it.text).length * 140 + 2500));
        try { window.speechSynthesis.speak(u); } catch (e) { fin(); }
      });
      if (my !== speakToken) return;
      const pause = items[i].pause == null ? 350 : items[i].pause;
      if (pause > 0) await new Promise(function (r) { setTimeout(r, pause); });
    }
    if (my === speakToken) { if (onIndex) onIndex(-1); currentRate = null; }
  }

  /* ---------- словарь и интервальное повторение ---------- */
  function wordKey(weekId, en) { return weekId + ":" + en; }

  function getWord(key) {
    const p = profile();
    return p.vocab[key] || null;
  }
  function markWord(key, known) {
    const p = profile();
    const t = today();
    let st = p.vocab[key];
    if (!st) st = p.vocab[key] = { box: 0, due: t, seen: 0, correct: 0, wrong: 0 };
    st.seen += 1;
    if (known) {
      st.correct += 1;
      st.box = Math.min(st.box + 1, INTERVALS.length - 1);
    } else {
      st.wrong += 1;
      st.box = 0;
    }
    st.due = addDays(t, INTERVALS[st.box]);
    save();
    touchActivity(1);
    return st;
  }
  function wordStatus(key) {
    const st = getWord(key);
    if (!st) return "new";
    return st.box >= 1 ? "known" : "learning";
  }
  // Все слова курса с состоянием
  function courseWords(course) {
    const out = [];
    (course.months || []).forEach(function (m) {
      m.weeks.forEach(function (w) {
        w.vocab.forEach(function (v) {
          out.push({ key: wordKey(w.id, v.en), word: v, week: w, month: m, st: getWord(wordKey(w.id, v.en)) });
        });
      });
    });
    return out;
  }
  function dueWords(course) {
    const t = today();
    return courseWords(course).filter(function (x) { return x.st && x.st.due <= t; });
  }
  function learningWords(course) {
    return courseWords(course).filter(function (x) { return x.st && x.st.box === 0; });
  }

  /* ---------- ошибки ---------- */
  function errId(ctx, q) { return ctx.courseId + "|" + normalize(q); }
  function displayAnswer(item) {
    if (item.type === "choice") return item.options[item.a];
    return item.a;
  }
  // Результат прохождения набора вопросов: ошибки сохраняются, исправленные — удаляются
  function recordAnswers(ctx, items, results) {
    const p = profile();
    const t = today();
    items.forEach(function (item, i) {
      const r = results[i];
      if (!r) return;
      const id = errId(ctx, item.q);
      const idx = p.errors.findIndex(function (e) { return e.id === id; });
      if (r.correct) {
        if (idx >= 0) p.errors.splice(idx, 1);
      } else {
        const rec = {
          id: id, courseId: ctx.courseId, monthId: ctx.monthId, weekId: ctx.weekId || null,
          type: item.type, q: item.q, options: item.options || null, a: item.a, accept: item.accept || null,
          given: r.given || "", explain: item.explain || "", tag: item.tag || "Общее",
          displayA: displayAnswer(item), date: t, count: 1
        };
        if (idx >= 0) {
          rec.count = (p.errors[idx].count || 1) + 1;
          rec.date = t;
          p.errors[idx] = rec;
        } else {
          p.errors.push(rec);
        }
      }
    });
    save();
  }
  function removeError(id) {
    const p = profile();
    const idx = p.errors.findIndex(function (e) { return e.id === id; });
    if (idx >= 0) { p.errors.splice(idx, 1); save(); return true; }
    return false;
  }
  function errorsFor(monthId) {
    return profile().errors.filter(function (e) { return !monthId || e.monthId === monthId; });
  }
  function errorCount() { return profile().errors.length; }

  /* ---------- результаты ---------- */
  function setQuiz(weekId, pct, score, total, ctx, items, results) {
    const p = profile();
    const prev = p.quiz[weekId];
    p.quiz[weekId] = {
      score: score, total: total, pct: pct, date: today(),
      attempts: (prev ? prev.attempts : 0) + 1,
      best: Math.max(pct, prev ? prev.best || 0 : 0)
    };
    if (ctx) recordAnswers(ctx, items, results);
    save();
    touchActivity(2);
  }
  function setExam(monthId, pct, score, total, ctx, items, results) {
    const p = profile();
    const prev = p.exams[monthId];
    const hist = (prev && prev.history) ? prev.history.slice(-4) : [];
    hist.push({ pct: pct, date: today() });
    p.exams[monthId] = {
      score: score, total: total, pct: pct, grade: grade(pct), date: today(),
      attempts: (prev ? prev.attempts : 0) + 1,
      best: Math.max(pct, prev ? prev.best || 0 : 0),
      history: hist
    };
    if (ctx) recordAnswers(ctx, items, results);
    save();
    touchActivity(3);
  }
  function grade(pct) {
    if (pct >= 90) return { label: "Отлично", mark: "A", cls: "ok", note: "Материал усвоен уверенно." };
    if (pct >= 80) return { label: "Хорошо", mark: "B", cls: "ok", note: "Крепкий результат, есть мелкие пробелы." };
    if (pct >= 70) return { label: "Зачёт", mark: "C", cls: "warn", note: "База есть, стоит повторить ошибки." };
    if (pct >= 60) return { label: "Почти", mark: "D", cls: "warn", note: "Не хватило чуть-чуть. Повторите ошибки и попробуйте снова." };
    return { label: "Нужно повторить", mark: "F", cls: "bad", note: "Вернитесь к словарю и грамматике месяца, затем пересдайте." };
  }
  function examPassed(monthId) {
    const e = profile().exams[monthId];
    return !!(e && (e.best != null ? e.best : e.pct) >= 70);
  }

  /* ---------- прогресс ---------- */
  function weekStats(month, week) {
    const total = week.vocab.length;
    let learned = 0, learning = 0;
    week.vocab.forEach(function (v) {
      const st = getWord(wordKey(week.id, v.en));
      if (st && st.box >= 1) learned++;
      else if (st) learning++;
    });
    const q = profile().quiz[week.id] || null;
    const bestPct = q ? (q.best != null ? q.best : q.pct) : 0;
    const vocabPct = total ? learned / total : 0;
    const quizPct = bestPct / 100;
    const progress = 0.5 * vocabPct + 0.5 * quizPct;
    const complete = vocabPct >= 0.8 && !!q && bestPct >= 60;
    return { total: total, learned: learned, learning: learning, vocabPct: vocabPct, quiz: q, quizPct: quizPct, progress: progress, complete: complete };
  }
  function monthStats(month) {
    let sum = 0, doneWeeks = 0, words = 0, learned = 0;
    month.weeks.forEach(function (w) {
      const s = weekStats(month, w);
      sum += s.progress;
      if (s.complete) doneWeeks++;
      words += s.total; learned += s.learned;
    });
    const ex = profile().exams[month.id] || null;
    const exComp = ex ? Math.min(1, (ex.best != null ? ex.best : ex.pct) / 70) : 0;
    const progress = (sum + exComp) / (month.weeks.length + 1);
    const complete = doneWeeks === month.weeks.length && examPassed(month.id);
    return { progress: progress, doneWeeks: doneWeeks, weeks: month.weeks.length, words: words, learned: learned, exam: ex, examComp: exComp, complete: complete };
  }
  // Следующий невыполненный шаг курса
  function nextStep(course) {
    for (let i = 0; i < course.months.length; i++) {
      const m = course.months[i];
      const ms = monthStats(m);
      if (ms.complete) continue;
      for (let j = 0; j < m.weeks.length; j++) {
        const w = m.weeks[j];
        const ws = weekStats(m, w);
        if (ws.learned < ws.total) return { month: m, week: w, tab: "vocab", label: "Словарь: " + w.title };
        if (!ws.quiz || ws.quiz.pct < 60) return { month: m, week: w, tab: "quiz", label: "Проверка: " + w.title };
      }
      if (!examPassed(m.id)) return { month: m, week: null, tab: "exam", label: "Экзамен: " + m.title };
    }
    // всё пройдено — отправляем на повторение
    return { month: course.months[course.months.length - 1], week: null, tab: "review", label: "Повторение и поддержка слов" };
  }

  /* ---------- рекомендации по корректировке ---------- */
  // Возвращает {byTag: [{tag, total, wrong}], weakTags, tips:[], plan:[...]}
  function recommendations(course) {
    const p = profile();
    const errs = p.errors.filter(function (e) { return e.courseId === course.id; });
    const tagMap = {};
    // сколько всего вопросов по каждому тегу в курсе и сколько из них сейчас в ошибках
    const allByTag = {};
    (course.months || []).forEach(function (m) {
      m.weeks.forEach(function (w) {
        w.quiz.concat(w.listening.reduce(function (acc, l) { return acc.concat(l.qs); }, [])).forEach(function (it) {
          const tg = it.tag || "Общее";
          allByTag[tg] = allByTag[tg] || { total: 0 };
          allByTag[tg].total++;
        });
      });
      (m.exam ? m.exam.items : []).forEach(function (it) {
        const tg = it.tag || "Общее";
        allByTag[tg] = allByTag[tg] || { total: 0 };
        allByTag[tg].total++;
      });
    });
    errs.forEach(function (e) {
      const tg = e.tag || "Общее";
      if (!tagMap[tg]) tagMap[tg] = { tag: tg, wrong: 0, items: [] };
      tagMap[tg].wrong++;
      tagMap[tg].items.push(e);
    });
    const byTag = Object.keys(tagMap).map(function (k) { return tagMap[k]; }).sort(function (a, b) { return b.wrong - a.wrong; });
    const weakTags = byTag.filter(function (t) { return t.wrong >= 2; }).map(function (t) { return t.tag; });

    // корректировка следующего месяца: какие темы грамматики усилить
    const nextMonth = course.months.find(function (m) { return m.num === currentMonthNum(course) + 1; });
    const recommendations = [];
    if (weakTags.length) {
      recommendations.push({
        title: "Усилить темы",
        items: weakTags.map(function (t) { return t + " — " + tagMap[t].wrong + " ошиб."; }),
        hint: "В следующем месяце добавьте к каждому занятию 5 минут на эти правила: повторите блок грамматики и прогоните викторину ещё раз."
      });
    }
    // слова, которые «застряли» (box = 0, но уже встречались)
    const stuck = courseWords(course).filter(function (x) { return x.st && x.st.box === 0; });
    if (stuck.length) {
      recommendations.push({
        title: "Слова, которые не запоминаются",
        items: stuck.slice(0, 8).map(function (x) { return x.word.en + " — " + x.word.ru; }),
        hint: "Составьте с каждым словом одно предложение о своей работе и произнесите его вслух."
      });
    }
    const slow = [];
    (course.months || []).forEach(function (m) {
      m.weeks.forEach(function (w) {
        const s = weekStats(m, w);
        if (s.quiz && s.quizPct < 0.7) slow.push({ week: w, pct: Math.round(s.quizPct * 100) });
      });
    });
    if (slow.length) {
      recommendations.push({
        title: "Темы, которые стоит пройти заново",
        items: slow.map(function (x) { return x.week.title + " — результат " + x.pct + "%"; }),
        hint: "Перед следующим месяцем повторите словарь и грамматику этих недель, затем пересдайте проверку."
      });
    }
    return {
      byTag: byTag,
      weakTags: weakTags,
      tips: recommendations,
      nextMonth: nextMonth || null,
      totalErrors: errs.length,
      stuckCount: stuck.length
    };
  }
  function currentMonthNum(course) {
    // последний месяц, в котором есть хоть какая-то активность; иначе 1
    let num = 1;
    (course.months || []).forEach(function (m) {
      const active = m.weeks.some(function (w) { return !!profile().quiz[w.id]; }) || !!profile().exams[m.id] ||
        m.weeks.some(function (w) { return w.vocab.some(function (v) { return !!getWord(wordKey(w.id, v.en)); }); });
      if (active) num = m.num;
    });
    return num;
  }

  /* ---------- экспорт / импорт ---------- */
  function exportData() { return JSON.stringify(state, null, 2); }
  function importData(text) {
    const obj = JSON.parse(text);
    if (!obj || !obj.profiles) throw new Error("Неверный формат файла");
    Object.keys(state.profiles).forEach(function (id) {
      if (obj.profiles[id]) state.profiles[id] = mergeProfile(state.profiles[id], obj.profiles[id]);
    });
    if (obj.settings) state.settings = Object.assign(state.settings, obj.settings);
    save();
  }
  function resetProfile(id) {
    state.profiles[id] = blankProfile();
    save();
  }

  window.S = {
    state: state,
    save: save, profile: profile, setActive: setActive,
    today: today, addDays: addDays, esc: esc, attr: attr, normalize: normalize,
    touchActivity: touchActivity, streakNow: streakNow,
    ttsAvailable: ttsAvailable, speak: speak, speakQueue: speakQueue, stopSpeak: stopSpeak,
    isSpeaking: function () { return currentRate !== null; },
    enVoices: enVoices, pickVoice: pickVoice, reloadVoices: loadVoices,
    wordKey: wordKey, getWord: getWord, markWord: markWord, wordStatus: wordStatus,
    courseWords: courseWords, dueWords: dueWords, learningWords: learningWords,
    recordAnswers: recordAnswers, removeError: removeError, errorsFor: errorsFor, errorCount: errorCount,
    setQuiz: setQuiz, setExam: setExam, grade: grade, examPassed: examPassed,
    weekStats: weekStats, monthStats: monthStats, nextStep: nextStep,
    recommendations: recommendations, currentMonthNum: currentMonthNum,
    exportData: exportData, importData: importData, resetProfile: resetProfile,
    isMemoryOnly: function () { return memoryOnly || !storageOk; }
  };
})();
