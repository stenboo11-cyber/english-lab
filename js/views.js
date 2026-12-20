/* ===== English Lab — представления: оболочка, дашборд, разделы месяца ===== */
window.UI = {
  tab: "overview",
  week: null,
  openWeeks: {},
  showTrans: true,
  showRu: true,
  revealWords: {},
  role: null,
  roleShow: false,
  played: {},        // listening id -> true (в этой сессии)
  lAns: {},          // listening id -> {qi: {given, correct}}
  revealScript: {},
  rate: 1,           // скорость аудирования
  quiz: null,        // активный тест/экзамен/тренировка
  flash: null,       // активные карточки
  playingBtn: null
};

window.V = (function () {
  "use strict";

  const esc = S.esc, attr = S.attr;

  /* ---------- helpers ---------- */
  function course() { return window.COURSES[S.state.active]; }
  function pct(x) { return Math.round(x * 100) + "%"; }
  function hasCyr(s) { return /[А-Яа-яЁё]/.test(s); }
  function findMonth(c, id) { return c.months.find(function (m) { return m.id === id; }); }
  function findWeek(m, id) { return m.weeks.find(function (w) { return w.id === id; }); }
  function hMonth(m, tab, week) { return "#/month/" + m.id + "/" + (tab || "overview") + (week ? "/" + week : ""); }
  function tabLabel(t) {
    return ({ overview: "Обзор", vocab: "Словарь", grammar: "Грамматика", dialogue: "Диалоги", listening: "Аудирование", quiz: "Проверка", exam: "Экзамен", repeat: "Повторение" })[t] || t;
  }
  function tabIcon(t) {
    return ({ overview: "🗺️", vocab: "📚", grammar: "🧩", dialogue: "💬", listening: "🎧", quiz: "✅", exam: "🎓", repeat: "🔁" })[t] || "•";
  }
  function ring(p, color) {
    const deg = Math.max(0, Math.min(100, p)) * 3.6;
    return '<div class="result-ring" style="background: conic-gradient(' + (color || "var(--ok)") + " " + deg + 'deg, rgba(255,255,255,.08) 0)">' +
      '<div style="width:120px;height:120px;border-radius:50%;background:#111935;display:grid;place-items:center">' +
      '<div><div class="val">' + Math.round(p) + '%</div><div class="lab">результат</div></div></div></div>';
  }
  function gradeColor(cls) { return cls === "ok" ? "var(--ok)" : cls === "warn" ? "var(--warn)" : "var(--bad)"; }

  /* ================= SHELL ================= */
  function renderTopbar() {
    const c = course();
    const streak = S.streakNow();
    const errs = S.errorCount();
    const profiles = Object.keys(window.COURSES).map(function (id) {
      const cr = window.COURSES[id];
      return '<button class="profile-btn ' + (id === c.id ? "active" : "") + '" data-act="profile" data-id="' + id + '" title="Курс: ' + attr(cr.name) + '">' +
        '<span>' + cr.emoji + '</span><span class="pname">' + esc(cr.name) + "</span></button>";
    }).join("");
    document.getElementById("topbar").innerHTML =
      '<div class="brand" data-act="go" data-href="#/dash"><div class="brand-mark">EL</div><div><span class="bname">English Lab</span><small>' + esc(c.tagline) + "</small></div></div>" +
      '<div class="profiles">' + profiles + "</div>" +
      '<div class="top-spacer"></div>' +
      '<span class="streak-pill" title="Серия дней подряд">🔥 ' + streak + " " + plural(streak, ["день", "дня", "дней"]) + "</span>" +
      '<button class="icon-btn" data-act="go" data-href="#/review" title="Повторение ошибок">🔁' + (errs ? '<span class="dot">' + errs + "</span>" : "") + "</button>" +
      '<button class="icon-btn" data-act="go" data-href="#/settings" title="Настройки">⚙️</button>';
  }

  function plural(n, forms) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return forms[0];
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return forms[1];
    return forms[2];
  }

  function renderSidebar(route) {
    const c = course();
    const el = document.getElementById("sidebar");
    if (!el) return;
    const cur = route.name;
    let html = '<div class="side-label">Курс · ' + esc(c.name) + "</div>";
    html += navBtn("#/dash", "🏠", "Дашборд", cur === "dash");
    html += navBtn("#/roadmap", "🧭", "План на год", cur === "roadmap");
    html += navBtn("#/review", "🔁", "Повторение ошибок", cur === "review", S.errorCount() ? String(S.errorCount()) : (S.dueWords(c).length ? S.dueWords(c).length + " слов" : ""), !S.errorCount());
    html += navBtn("#/settings", "⚙️", "Настройки", cur === "settings");
    html += '<div class="side-label" style="margin-top:18px">Месяцы курса</div><div class="side-months">';
    c.months.forEach(function (m) {
      const ms = S.monthStats(m);
      const active = cur === "month" && route.params[0] === m.id;
      html += '<button class="side-month ' + (active ? "active " : "") + (ms.complete ? "done" : "") + '" data-act="go" data-href="' + hMonth(m, "overview") + '">' +
        '<span class="num">' + (ms.complete ? "✓" : m.num) + '</span><span class="t">' + esc(m.title.replace(/^Месяц \d+\.\s*/, "")) + "</span></button>";
    });
    c.roadmap.forEach(function (r) {
      html += '<button class="side-month locked" data-act="go" data-href="#/roadmap"><span class="num">' + r.num + '</span><span class="t">' + esc(r.theme) + "</span></button>";
    });
    html += "</div>";
    el.innerHTML = html;
  }

  function navBtn(href, ico, label, active, pill, pillOk) {
    return '<button class="nav-item ' + (active ? "active" : "") + '" data-act="go" data-href="' + href + '"><span class="ico">' + ico + "</span>" + esc(label) +
      (pill ? '<span class="pill ' + (pillOk ? "ok" : "") + '">' + esc(pill) + "</span>" : "") + "</button>";
  }

  function renderTabbar(route) {
    const c = course();
    const items = [
      { href: "#/dash", ico: "🏠", label: "Главная", on: route.name === "dash" },
      { href: "#/month/" + c.months[0].id + "/overview", ico: "🗺️", label: "Месяцы", on: route.name === "month" || route.name === "roadmap" },
      { href: "#/review", ico: "🔁", label: "Повторение", on: route.name === "review" },
      { href: "#/settings", ico: "⚙️", label: "Настройки", on: route.name === "settings" }
    ];
    document.getElementById("tabbar").innerHTML = items.map(function (it) {
      return '<button class="' + (it.on ? "active" : "") + '" data-act="go" data-href="' + it.href + '"><span class="ico">' + it.ico + "</span>" + it.label + "</button>";
    }).join("");
  }

  /* ================= DASHBOARD ================= */
  function viewDash() {
    const c = course();
    const p = S.profile();
    const step = S.nextStep(c);
    const words = S.courseWords(c);
    const learned = words.filter(function (x) { return x.st && x.st.box >= 1; }).length;
    const due = S.dueWords(c);
    const stuck = S.learningWords(c);
    const errs = S.errorsFor();
    const quizzes = c.months.reduce(function (acc, m) {
      m.weeks.forEach(function (w) { const q = p.quiz[w.id]; if (q) acc.push(q.best || q.pct); });
      return acc;
    }, []);
    const avgQuiz = quizzes.length ? Math.round(quizzes.reduce(function (a, b) { return a + b; }, 0) / quizzes.length) : null;
    const examsPassed = c.months.filter(function (m) { return S.examPassed(m.id); }).length;
    const rec = S.recommendations(c);
    const hour = new Date().getHours();
    const hi = hour < 5 ? "Доброй ночи" : hour < 12 ? "Доброе утро" : hour < 18 ? "Добрый день" : "Добрый вечер";

    let html = '<div class="page">';
    html += '<section class="hero"><div class="hero-deco">' + c.emoji + "</div>" +
      "<h1>" + hi + (c.greetName ? ", " + esc(c.greetName) : "") + "! 👋</h1>" +
      '<p class="lead">' + esc(step.label) + ". " + esc(step.month.subtitle) + ".</p>" +
      '<div class="hero-actions">' +
      '<button class="btn btn-primary btn-lg" data-act="go" data-href="' + hMonth(step.month, step.tab, step.week ? step.week.id : null) + '">▶ Продолжить обучение</button>' +
      (errs.length || due.length ? '<button class="btn btn-lg" data-act="go" data-href="#/review">🔁 Повторить: ' + (errs.length ? errs.length + " " + plural(errs.length, ["ошибка", "ошибки", "ошибок"]) : "") + (errs.length && due.length ? " · " : "") + (due.length ? due.length + " " + plural(due.length, ["слово", "слова", "слов"]) : "") + "</button>" : "") +
      "</div></section>";

    html += '<div class="grid-4 grid-3 stats-keep mb-3">' +
      stat(learned + " / " + words.length, "Слов изучено", "в " + c.months.length + " " + plural(c.months.length, ["месяце", "месяцах", "месяцах"]) + " курса") +
      stat(avgQuiz == null ? "—" : avgQuiz + "%", "Средний результат проверок", quizzes.length ? quizzes.length + " " + plural(quizzes.length, ["проверка", "проверки", "проверок"]) + " пройдено" : "проверок пока нет") +
      stat("🔥 " + S.streakNow(), "Серия дней", "лучшая: " + p.streak.best) +
      stat(examsPassed + " / " + c.months.length, "Экзаменов сдано", "проходной балл 70%") +
      "</div>";

    html += '<div class="section-head"><div><div class="eyebrow">Программа</div><h2>Месяцы курса</h2><p>Каждый месяц: план по неделям, словарь, грамматика, диалоги, аудирование, проверки, экзамен и работа над ошибками.</p></div></div>';
    html += '<div class="grid-2 mb-3">';
    c.months.forEach(function (m) {
      const ms = S.monthStats(m);
      const isNext = step.month.id === m.id;
      html += '<button class="month-card ' + (ms.complete ? "done " : "") + (isNext ? "current" : "") + '" data-act="go" data-href="' + hMonth(m, "overview") + '">' +
        '<div class="row"><div class="mc-num">' + (ms.complete ? "✓" : m.num) + '</div><div style="flex:1;min-width:0"><div class="mc-title">' + esc(m.title) + '</div><div class="mc-sub">' + esc(m.subtitle) + "</div></div>" +
        (ms.complete ? '<span class="badge ok">Пройден</span>' : isNext ? '<span class="badge info">Сейчас</span>' : '<span class="badge">В плане</span>') + "</div>" +
        '<div><div class="bar ' + (ms.complete ? "ok" : "") + '"><i style="width:' + Math.round(ms.progress * 100) + '%"></i></div>' +
        '<div class="mc-foot"><span>Недель пройдено: ' + ms.doneWeeks + " из " + ms.weeks + " · слов: " + ms.learned + "/" + ms.words + "</span><span>" + (ms.exam ? "Экзамен: " + (ms.exam.best != null ? ms.exam.best : ms.exam.pct) + "%" : "Экзамен впереди") + "</span></div></div></button>";
    });
    html += "</div>";

    // Банк ошибок и корректировка
    html += '<div class="grid-2">';
    if (rec.totalErrors || due.length) {
      html += '<div class="card"><div class="row between mb-1"><h3 style="margin:0">🔁 Повторение</h3><button class="btn btn-sm" data-act="go" data-href="#/review">Открыть</button></div>' +
        '<p class="muted small">' + (rec.totalErrors ? "В банке ошибок: <b>" + rec.totalErrors + "</b>. " : "Ошибок нет — отлично! ") +
        (due.length ? "К повторению сегодня: <b>" + due.length + "</b> " + plural(due.length, ["слово", "слова", "слов"]) + "." : "") + "</p>" +
        '<button class="btn btn-ok btn-block" data-act="due-flash" data-scope="all">🃏 Повторить слова (' + (due.length || stuck.length) + ")</button></div>";
    } else {
      html += '<div class="card"><h3>🔁 Повторение</h3><p class="muted small">Здесь появятся ошибки из проверок и экзаменов, а также слова, которые пора повторить. Ошибки автоматически формируют корректировку следующего месяца.</p></div>';
    }
    let roadText = "Все месяцы курса наполнены.";
    if (c.roadmap.length > 1) roadText = "Месяцы " + c.roadmap[0].num + "–" + c.roadmap[c.roadmap.length - 1].num + " уже расписаны по темам и грамматике — это карта вашего года.";
    else if (c.roadmap.length === 1) roadText = "Месяц " + c.roadmap[0].num + " уже расписан по темам и грамматике — это карта вашего года.";
    html += '<div class="card"><h3>🧭 План на год</h3><p class="muted small">Месяцы 1–' + c.months.length + ' доступны полностью. ' + roadText + "</p>" +
      '<button class="btn btn-block" data-act="go" data-href="#/roadmap">Смотреть программу года</button></div>';
    html += "</div></div>";
    return html;
  }
  function stat(v, l, sub) {
    return '<div class="stat"><div class="v">' + v + '</div><div class="l">' + esc(l) + "</div>" + (sub ? '<div class="sub">' + esc(sub) + "</div>" : "") + "</div>";
  }

  /* ================= MONTH SHELL ================= */
  function viewMonth(monthId, tab, weekId) {
    const c = course();
    const m = findMonth(c, monthId) || c.months[0];
    const ms = S.monthStats(m);
    let week = weekId ? findWeek(m, weekId) : null;
    if (!week) {
      // первая неполная неделя
      week = m.weeks.find(function (w) { return !S.weekStats(m, w).complete; }) || m.weeks[0];
    }
    UI.tab = tab || "overview";
    UI.week = week.id;

    // тренировка ошибок запускается поверх любой вкладки
    if (UI.quiz && UI.quiz.kind === "review") return '<div class="page">' + V.renderQuiz() + "</div>";

    let html = '<div class="page">';
    html += '<div class="month-head"><div style="flex:1;min-width:240px">' +
      '<div class="crumb"><a data-act="go" data-href="#/dash">← Дашборд</a> · ' + esc(c.name) + "</div>" +
      "<h1>" + esc(m.title) + '</h1><p class="muted" style="margin:0">' + esc(m.subtitle) + "</p></div>" +
      '<div style="min-width:200px;flex:0 1 260px"><div class="row between small muted mb-1"><span>Прогресс месяца</span><b style="color:#fff">' + pct(ms.progress) + '</b></div><div class="bar ' + (ms.complete ? "ok" : "") + '"><i style="width:' + Math.round(ms.progress * 100) + '%"></i></div>' +
      '<div class="tiny dim mt-1">Недель: ' + ms.doneWeeks + "/" + ms.weeks + " · Слов: " + ms.learned + "/" + ms.words + " · Экзамен: " + (ms.exam ? (ms.exam.best != null ? ms.exam.best : ms.exam.pct) + "%" : "—") + "</div></div></div>";

    html += '<div class="goal-box"><span>🎯</span><div><b>Цель месяца.</b> ' + esc(m.goal) + "</div></div>";

    const tabs = ["overview", "vocab", "grammar", "dialogue", "listening", "quiz", "exam", "repeat"];
    html += '<div class="tabs">' + tabs.map(function (t) {
      const done = t === "exam" ? S.examPassed(m.id) : t === "repeat" ? false : false;
      return '<button class="tab ' + (UI.tab === t ? "active" : "") + '" data-act="tab" data-tab="' + t + '">' + tabIcon(t) + " " + tabLabel(t) + (done ? ' <span class="t-dot"></span>' : "") + "</button>";
    }).join("") + "</div>";

    if (["vocab", "grammar", "dialogue", "listening", "quiz"].indexOf(UI.tab) >= 0) {
      html += '<div class="chips">' + m.weeks.map(function (w) {
        const ws = S.weekStats(m, w);
        return '<button class="chip ' + (w.id === week.id ? "active" : "") + '" data-act="week" data-week="' + w.id + '"><span class="num">' + w.num + "</span> " + esc(w.title.replace(/^Неделя \d+\.\s*/, "")) + ' <span class="st">' + (ws.complete ? "✓" : Math.round(ws.progress * 100) + "%") + "</span></button>";
      }).join("") + "</div>";
    }

    html += '<div id="tab-body">';
    if (UI.tab === "overview") html += tabOverview(m, week);
    else if (UI.tab === "vocab") html += tabVocab(m, week);
    else if (UI.tab === "grammar") html += tabGrammar(m, week);
    else if (UI.tab === "dialogue") html += tabDialogue(m, week);
    else if (UI.tab === "listening") html += tabListening(m, week);
    else if (UI.tab === "quiz") html += V.tabQuiz(m, week);
    else if (UI.tab === "exam") html += V.tabExam(m);
    else if (UI.tab === "repeat") html += V.tabRepeat(m);
    html += "</div></div>";
    return html;
  }

  /* ================= OVERVIEW ================= */
  function tabOverview(m, curWeek) {
    let html = "";
    const firstIncomplete = m.weeks.find(function (w) { return !S.weekStats(m, w).complete; });
    m.weeks.forEach(function (w, i) {
      const ws = S.weekStats(m, w);
      const key = w.id;
      let open = UI.openWeeks[key];
      if (open === undefined) open = firstIncomplete ? w.id === firstIncomplete.id : false;
      const q = ws.quiz;
      const lDone = w.listening.filter(function (l) { return isListeningDone(l); }).length;
      html += '<div class="week-block"><div class="wb-head" data-act="open-week" data-week="' + key + '">' +
        '<span class="chev ' + (open ? "open" : "") + '">▶</span>' +
        '<div class="wb-num">' + (ws.complete ? "✓" : w.num) + "</div>" +
        '<div style="min-width:0"><div class="wb-title">' + esc(w.title) + '</div><div class="wb-focus">' + esc(w.focus) + "</div></div>" +
        '<div class="wb-prog"><div class="bar ' + (ws.complete ? "ok" : "") + '"><i style="width:' + Math.round(ws.progress * 100) + '%"></i></div><span>' + Math.round(ws.progress * 100) + "%</span></div></div>";
      if (open) {
        html += '<div class="wb-body"><div class="ov-grid" style="margin-top:12px"><div>' +
          '<div class="tiny dim" style="text-transform:uppercase;letter-spacing:.1em;font-weight:700;margin-bottom:6px">Учебный план недели</div>' +
          '<table class="plan-table"><tbody>' + w.plan.map(function (p) {
            return '<tr><td class="pd">' + esc(p.d) + "</td><td>" + esc(p.t) + '</td><td class="pm">' + (p.m ? p.m + " мин" : "—") + "</td></tr>";
          }).join("") + "</tbody></table></div>" +
          '<div><div class="tiny dim" style="text-transform:uppercase;letter-spacing:.1em;font-weight:700;margin-bottom:6px">Материалы недели</div>' +
          '<div class="stack">' + linkRow("📚", "Словарь", w.vocab.length + " слов · изучено " + ws.learned, hMonth(m, "vocab", w.id), ws.learned === ws.total) +
          linkRow("🧩", "Грамматика и конструкции", w.grammar.length + " " + plural(w.grammar.length, ["блок", "блока", "блоков"]), hMonth(m, "grammar", w.id)) +
          linkRow("💬", "Практические диалоги", w.dialogues.length + " " + plural(w.dialogues.length, ["диалог", "диалога", "диалогов"]), hMonth(m, "dialogue", w.id)) +
          linkRow("🎧", "Аудирование", lDone + " из " + w.listening.length + " " + plural(w.listening.length, ["задание", "задания", "заданий"]), hMonth(m, "listening", w.id), lDone === w.listening.length) +
          linkRow("✅", "Проверка недели", q ? "лучший результат " + (q.best || q.pct) + "%" : w.quiz.length + " заданий", hMonth(m, "quiz", w.id), q && q.pct >= 60) +
          "</div></div></div></div>";
      }
      html += "</div>";
    });
    html += '<div class="card mt-3"><h3>💡 Как работать с месяцем</h3><ul class="muted small" style="margin:0;padding-left:18px">' +
      m.tips.map(function (t) { return "<li style='margin-bottom:5px'>" + esc(t) + "</li>"; }).join("") + "</ul></div>";
    return html;
  }
  function linkRow(ico, title, sub, href, done) {
    return '<button class="month-card" style="flex-direction:row;align-items:center;padding:11px 14px;border-radius:13px" data-act="go" data-href="' + href + '">' +
      '<span style="font-size:1.15rem">' + ico + '</span><span style="flex:1;min-width:0"><span style="display:block;font-weight:650;font-size:.92rem">' + esc(title) + '</span><span class="dim tiny">' + esc(sub) + "</span></span>" +
      (done ? '<span class="badge ok">✓</span>' : '<span class="chev">▶</span>') + "</button>";
  }
  function isListeningDone(l) {
    const ans = UI.lAns[l.id] || {};
    return l.qs.every(function (q, i) { return ans[i] && ans[i].correct; });
  }

  /* ================= VOCAB ================= */
  function tabVocab(m, w) {
    const total = w.vocab.length;
    let learned = 0;
    w.vocab.forEach(function (v) { if (S.wordStatus(S.wordKey(w.id, v.en)) === "known") learned++; });
    const pctv = total ? learned / total : 0;
    let html = '<div class="vocab-toolbar">' +
      '<div class="progress-inline"><span>Изучено <b style="color:#fff">' + learned + "</b> из " + total + '</span><div class="bar ok" style="width:140px"><i style="width:' + Math.round(pctv * 100) + '%"></i></div></div>' +
      '<div class="row row-wrap">' +
      '<button class="btn btn-primary btn-sm" data-act="flash-start" data-week="' + w.id + '">🃏 Карточки</button>' +
      '<button class="btn btn-sm" data-act="vocab-toggle-trans">' + (UI.showTrans ? "🙈 Скрыть перевод" : "👁 Показать перевод") + "</button>" +
      '<button class="btn btn-sm" data-act="speak-all-words" data-week="' + w.id + '">🔊 Озвучить все</button>' +
      "</div></div>";

    html += '<div class="vocab-grid">';
    w.vocab.forEach(function (v) {
      const key = S.wordKey(w.id, v.en);
      const st = S.getWord(key);
      const status = S.wordStatus(key);
      const statusText = status === "known" ? "✓ знаю" : status === "learning" ? "↻ повторить" : "новое";
      const masked = !UI.showTrans && !UI.revealWords[key];
      html += '<div class="vcard ' + (status === "known" ? "known" : status === "learning" ? "learning" : "") + '" data-act="reveal-word" data-key="' + attr(key) + '">' +
        '<div class="v-top"><div><div class="v-en">' + esc(v.en) + '</div><div class="v-ipa">' + esc(v.ipa) + "</div></div>" +
        '<button class="speak-btn" data-act="speak" data-text="' + attr(v.en) + '" title="Произношение">🔊</button></div>' +
        (masked ? '<div class="v-ru dim">••• нажмите, чтобы увидеть перевод</div>' : '<div class="v-ru">' + esc(v.ru) + "</div>") +
        '<div class="v-ex">' + (masked ? "•••" : esc(v.ex) + '<span class="ex-ru">' + esc(v.exRu) + "</span>") +
        ' <button class="speak-btn" style="width:26px;height:26px;flex-basis:26px;font-size:.75rem;display:inline-grid;vertical-align:middle" data-act="speak" data-text="' + attr(v.ex) + '" title="Пример">🔊</button></div>' +
        '<div class="v-actions">' +
        '<button class="btn btn-sm ' + (status === "known" ? "btn-ok" : "") + '" data-act="vocab-know" data-key="' + attr(key) + '">✓ Знаю</button>' +
        '<button class="btn btn-sm ' + (status === "learning" ? "btn-warn" : "") + '" data-act="vocab-again" data-key="' + attr(key) + '">↻ Повторить</button>' +
        '<span class="v-status ' + status + '">' + statusText + (st && st.box >= 1 ? " · ур. " + st.box : "") + "</span>" +
        "</div></div>";
    });
    html += "</div>";
    html += '<p class="dim small mt-2">Как это работает: «Знаю» повышает уровень слова и отодвигает дату повторения (1 → 2 → 4 → 8 → 16 → 32 дня). «Повторить» возвращает слово в начало очереди и в список «к повторению сегодня».</p>';
    return html;
  }

  /* ================= GRAMMAR ================= */
  function tabGrammar(m, w) {
    let html = '<div class="row between row-wrap mb-2"><div><h2 style="margin:0">' + esc(w.title) + '</h2><p class="muted small" style="margin:2px 0 0">Грамматика и разговорные конструкции недели</p></div>' +
      '<button class="btn btn-sm" data-act="go" data-href="' + hMonth(m, "quiz", w.id) + '">✅ Проверить себя</button></div>';
    w.grammar.forEach(function (g, i) {
      const lines = g.text.split("\n").map(function (ln) {
        if (!ln.trim()) return '<span class="line blank"></span>';
        const isEg = !hasCyr(ln) || /^[+−?]/.test(ln.trim());
        return '<span class="line ' + (isEg ? "eg" : "") + '">' + esc(ln) + "</span>";
      }).join("");
      html += '<div class="card grammar-block"><div class="g-head"><div class="g-num">' + (i + 1) + '</div><h3 style="margin:0">' + esc(g.title) + "</h3></div>" +
        '<div class="g-text">' + lines + "</div>";
      if (g.table) {
        html += '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + g.table.head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
          g.table.rows.map(function (r) { return "<tr>" + r.map(function (cell) { return "<td>" + esc(cell) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
      }
      if (g.tip) html += '<div class="g-tip"><span>💡</span><div>' + esc(g.tip) + "</div></div>";
      html += "</div>";
    });
    html += '<div class="card"><h3>🗣 Разговорные конструкции недели</h3><p class="muted small">Фразы из диалогов, которые стоит довести до автоматизма. Нажмите 🔊, чтобы услышать.</p>' +
      '<div class="vocab-grid">' + w.dialogues.map(function (d, di) {
        return d.lines.slice(0, 6).map(function (ln, li) {
          return '<div class="vcard"><div class="msg-en"><span class="txt" style="font-weight:600">' + esc(ln.en) + '</span><button class="speak-btn" data-act="speak" data-text="' + attr(ln.en) + '">🔊</button></div><div class="dim small">' + esc(ln.ru) + "</div></div>";
        }).join("");
      }).join("") + "</div></div>";
    return html;
  }

  /* ================= DIALOGUES ================= */
  function tabDialogue(m, w) {
    const showRu = UI.showRu;
    let html = '<div class="row between row-wrap mb-2"><div><h2 style="margin:0">' + esc(w.title) + '</h2><p class="muted small" style="margin:2px 0 0">Слушайте, повторяйте, затем проиграйте свою роль</p></div>' +
      '<button class="btn btn-sm" data-act="dlg-ru">' + (showRu ? "🙈 Скрыть перевод" : "👁 Показать перевод") + "</button></div>";

    if (UI.role) {
      html += '<div class="role-banner"><span>🎭 <b>Режим роли:</b> реплики ' + (UI.role === "A" ? "собеседника (A)" : "ваши (B)") + " скрыты. Произнесите их вслух, затем проверьте себя.</span>" +
        '<button class="btn btn-sm" data-act="dlg-role-show">' + (UI.roleShow ? "Скрыть снова" : "Показать скрытые") + "</button></div>";
    }

    w.dialogues.forEach(function (d, di) {
      html += '<div class="card dlg"><div class="dlg-head"><div><h3 style="margin:0">💬 ' + esc(d.title) + '</h3><p class="dlg-scene">' + esc(d.scene) + "</p></div>" +
        '<div class="dlg-tools">' +
        '<button class="btn btn-primary btn-sm" data-act="dlg-play" data-week="' + w.id + '" data-dlg="' + di + '">▶ Прослушать диалог</button>' +
        '<button class="btn btn-sm" data-act="dlg-stop">■ Стоп</button>' +
        '<span class="speed-pill" title="Роль"><button class="' + (!UI.role ? "active" : "") + '" data-act="dlg-role" data-role="">Все</button><button class="' + (UI.role === "A" ? "active" : "") + '" data-act="dlg-role" data-role="A">Я — B</button><button class="' + (UI.role === "B" ? "active" : "") + '" data-act="dlg-role" data-role="B">Я — A</button></span>' +
        "</div></div>";
      html += '<div class="chat">';
      d.lines.forEach(function (ln, li) {
        const isA = ln.who === "A";
        const who = isA ? "A" : "B";
        const hidden = UI.role && UI.role !== who;
        const roleLabel = UI.role ? (who === UI.role ? "Ваша реплика" : "Собеседник") : (isA ? "A · Собеседник" : "B · Вы");
        html += '<div class="msg ' + (isA ? "them" : "me") + (hidden && !UI.roleShow ? " hidden-role" : "") + '">' +
          '<div class="msg-who">' + (isA ? "A" : "B") + " · " + esc(UI.role ? (hidden ? "скрыто" : "ваша реплика") : (isA ? "собеседник" : "вы")) + "</div>" +
          '<div class="msg-en"><span class="txt">' + esc(ln.en) + '</span><button class="speak-btn" data-act="speak" data-text="' + attr(ln.en) + '">🔊</button></div>' +
          (showRu ? '<div class="msg-ru">' + esc(ln.ru) + "</div>" : "") + "</div>";
      });
      html += "</div>";
      if (d.note) html += '<div class="dlg-note"><span>💡</span><div>' + esc(d.note) + "</div></div>";
      html += "</div>";
    });
    return html;
  }

  /* ================= LISTENING ================= */
  function listeningItems(w) {
    return w.listening;
  }
  function tabListening(m, w) {
    let html = '<div class="row between row-wrap mb-2"><div><h2 style="margin:0">' + esc(w.title) + '</h2><p class="muted small" style="margin:2px 0 0">Слушайте без текста, отвечайте на вопросы, потом проверяйте по расшифровке</p></div>' +
      '<button class="btn btn-sm" data-act="dlg-ru">' + (UI.showRu ? "🙈 Скрыть перевод" : "👁 Показать перевод") + "</button></div>";
    if (!S.ttsAvailable()) {
      html += '<div class="rec-card"><h3>⚠️ Озвучка недоступна</h3><p class="small" style="margin:0">Ваш браузер не поддерживает синтез речи. Откройте приложение в Chrome или Edge — или читайте расшифровку ниже как текст для аудирования.</p></div>';
    }
    w.listening.forEach(function (l) {
      const played = UI.played[l.id] || !!S.profile().listening[l.id];
      const ans = UI.lAns[l.id] || {};
      const showScript = UI.revealScript[l.id];
      html += '<div class="card listen-card"><div class="row between row-wrap"><div><h3 style="margin:0">🎧 ' + esc(l.title) + '</h3><p class="dlg-scene">' + esc(l.note) + "</p></div>" +
        '<span class="badge ' + (isListeningDone(l) ? "ok" : played ? "info" : "") + '">' + (isListeningDone(l) ? "✓ выполнено" : played ? "прослушано" : "не начато") + "</span></div>";
      html += '<div class="l-audio">' +
        '<button class="btn btn-primary" data-act="listen-play" data-id="' + l.id + '" data-week="' + w.id + '">▶ Прослушать</button>' +
        '<button class="btn btn-sm" data-act="listen-lines" data-id="' + l.id + '" data-week="' + w.id + '">📢 По предложениям</button>' +
        '<span class="speed-pill" title="Скорость"><button class="' + (UI.rate === 0.7 ? "active" : "") + '" data-act="listen-rate" data-rate="0.7">Медленно</button><button class="' + (UI.rate === 1 ? "active" : "") + '" data-act="listen-rate" data-rate="1">Обычно</button></span>' +
        '<button class="btn btn-sm btn-ghost" data-act="dlg-stop">■ Стоп</button></div>';

      if (!played) {
        html += '<p class="dim small" style="margin:0">Сначала нажмите «Прослушать» — вопросы откроются после начала аудирования.</p>';
      } else {
        l.qs.forEach(function (q, qi) {
          const a = ans[qi];
          html += '<div class="l-q"><div class="q-title">' + (qi + 1) + ". " + esc(q.q) + "</div>";
          q.options.forEach(function (opt, oi) {
            let cls = "opt";
            if (a) { cls += " locked"; if (oi === q.a) cls += " correct"; else if (oi === a.given) cls += " wrong"; }
            html += '<button class="' + cls + '" ' + (a ? "" : 'data-act="listen-ans" data-id="' + l.id + '" data-qi="' + qi + '" data-oi="' + oi + '" data-week="' + w.id + '"') + '><span class="key">' + "ABC"[oi] + "</span>" + esc(opt) + "</button>";
          });
          if (a) html += '<div class="q-feedback ' + (a.correct ? "ok" : "bad") + '">' + (a.correct ? "✅ Верно! " : "❌ Неверно. ") + esc(q.explain || "") + "</div>";
          html += "</div>";
        });
      }

      html += '<div class="row row-wrap mt-2"><button class="btn btn-sm btn-ghost" data-act="listen-script" data-id="' + l.id + '">' + (showScript ? "🙈 Скрыть текст" : "📄 Показать расшифровку") + "</button></div>";
      if (showScript) {
        html += '<div class="l-script">' + l.script.map(function (s) {
          return '<div class="s-line"><div class="msg-en"><span class="txt">' + esc(s.en) + '</span><button class="speak-btn" data-act="speak" data-text="' + attr(s.en) + '">🔊</button></div>' + (UI.showRu ? '<span class="s-ru">' + esc(s.ru) + "</span>" : "") + "</div>";
        }).join("") + "</div>";
      }
      html += "</div>";
    });
    return html;
  }

  return {
    course: course, pct: pct, esc: esc, attr: attr, plural: plural, hMonth: hMonth, findMonth: findMonth, findWeek: findWeek,
    ring: ring, gradeColor: gradeColor, tabLabel: tabLabel, tabIcon: tabIcon, isListeningDone: isListeningDone,
    renderTopbar: renderTopbar, renderSidebar: renderSidebar, renderTabbar: renderTabbar,
    viewDash: viewDash, viewMonth: viewMonth, tabVocab: tabVocab, tabListening: tabListening
  };
})();
