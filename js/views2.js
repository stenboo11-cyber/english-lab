/* ===== English Lab — тесты, экзамен, повторение, карточки, план года, настройки ===== */
(function () {
  "use strict";
  const esc = S.esc, attr = S.attr;
  const V = window.V, UI = window.UI;

  /* ================= ROUTER / RENDER ================= */
  function parseHash() {
    const h = (location.hash || "#/dash").replace(/^#\/?/, "");
    const parts = h.split("/").filter(Boolean).map(decodeURIComponent);
    return { name: parts[0] || "dash", params: parts.slice(1) };
  }
  let lastRouteKey = "";
  function go(href) {
    if (location.hash === href) { render(); return; }
    location.hash = href;
  }
  function rerender(keepScroll) {
    const y = window.scrollY;
    render(true);
    if (keepScroll) window.scrollTo(0, y);
  }
  function toast(msg, type) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.className = "toast show " + (type || "");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.className = "toast " + (type || ""); }, 2600);
  }

  function render(keepScroll) {
    const y = window.scrollY;
    const route = parseHash();
    const c = V.course();
    document.body.className = "theme-" + c.id;
    V.renderTopbar();
    V.renderSidebar(route);
    V.renderTabbar(route);
    const main = document.getElementById("main");
    let html = "";
    if (route.name === "month") html = V.viewMonth(route.params[0], route.params[1] || "overview", route.params[2]);
    else if (route.name === "review") html = viewReview();
    else if (route.name === "roadmap") html = viewRoadmap();
    else if (route.name === "settings") html = viewSettings();
    else html = V.viewDash();
    main.innerHTML = html;
    renderModal();
    const qi = document.getElementById("q-input");
    if (qi && !qi.readOnly) { try { qi.focus({ preventScroll: true }); } catch (e) { qi.focus(); } }
    window.scrollTo(0, keepScroll ? y : 0);
  }

  /* ================= QUIZ ENGINE ================= */
  function isAccepted(q, given) {
    const norm = S.normalize(given);
    if (!norm) return false;
    const cands = [q.a].concat(q.accept || []).map(S.normalize);
    return cands.indexOf(norm) >= 0;
  }
  function typeLabel(t) {
    return t === "choice" ? "Выберите правильный вариант" : t === "gap" ? "Впишите пропущенное слово" : "Переведите на английский";
  }
  function questionHTML(q) {
    return esc(q.q).replace(/_{3,}/g, '<span class="blank">___</span>');
  }
  function startQuiz(kind, month, week, items) {
    UI.quiz = {
      kind: kind, monthId: month.id, weekId: week ? week.id : null,
      items: items, idx: 0, given: null, checked: false, correct: false,
      results: [], finished: false, summary: null
    };
    rerender(false);
  }
  function submitAnswer(given) {
    const qz = UI.quiz;
    if (!qz || qz.finished || qz.checked) return;
    const q = qz.items[qz.idx];
    let correct;
    if (q.type === "choice") correct = Number(given) === q.a;
    else correct = isAccepted(q, given);
    qz.given = given;
    qz.correct = correct;
    qz.checked = true;
    qz.results[qz.idx] = { correct: correct, given: String(given == null ? "" : given) };
    rerender(true);
  }
  function giveUp() {
    const qz = UI.quiz;
    if (!qz || qz.finished || qz.checked) return;
    const q = qz.items[qz.idx];
    qz.given = "";
    qz.correct = false;
    qz.checked = true;
    qz.results[qz.idx] = { correct: false, given: "" };
    rerender(true);
  }
  function nextQuestion() {
    const qz = UI.quiz;
    if (!qz || !qz.checked) return;
    if (qz.idx < qz.items.length - 1) {
      qz.idx++;
      qz.checked = false;
      qz.given = null;
      qz.correct = false;
      rerender(true);
      scrollQuizTop();
      return;
    }
    finishQuiz();
  }
  function scrollQuizTop() {
    const el = document.querySelector(".quiz-shell");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      if (window.scrollY > top) window.scrollTo(0, Math.max(0, top));
    }
  }
  function finishQuiz() {
    const qz = UI.quiz;
    const c = V.course();
    const total = qz.items.length;
    const score = qz.results.filter(function (r) { return r && r.correct; }).length;
    const pct = Math.round(score / total * 100);
    const results = qz.items.map(function (it, i) { return qz.results[i] || { correct: false, given: "" }; });
    if (qz.kind === "quiz") {
      S.setQuiz(qz.weekId, pct, score, total, { courseId: c.id, monthId: qz.monthId, weekId: qz.weekId }, qz.items, results);
    } else if (qz.kind === "exam") {
      S.setExam(qz.monthId, pct, score, total, { courseId: c.id, monthId: qz.monthId }, qz.items, results);
    } else if (qz.kind === "review") {
      qz.items.forEach(function (it, i) {
        S.recordAnswers({ courseId: c.id, monthId: it._monthId, weekId: it._weekId || null }, [it], [results[i]]);
      });
      S.touchActivity(2);
    }
    qz.finished = true;
    qz.summary = { score: score, total: total, pct: pct };
    rerender(false);
    scrollQuizTop();
  }

  function renderQuiz() {
    const qz = UI.quiz;
    const c = V.course();
    if (qz.finished) return renderQuizResult();
    const q = qz.items[qz.idx];
    const n = qz.items.length;
    const title = qz.kind === "quiz" ? "Проверка недели" : qz.kind === "exam" ? "Экзамен месяца" : "Тренировка ошибок";

    let html = '<div class="quiz-shell">';
    html += '<div class="quiz-top"><button class="btn btn-sm btn-ghost" data-act="quiz-close">← Выйти</button><span>' + title + ' · <b style="color:#fff">' + (qz.idx + 1) + "</b> из " + n + "</span></div>";
    html += '<div class="bar mb-2"><i style="width:' + Math.round(qz.idx / n * 100) + '%"></i></div>';
    html += '<div class="q-card"><div class="row between row-wrap mb-1"><div class="q-type">' + typeLabel(q.type) + '</div>' + (q.tag ? '<span class="badge violet q-tag">' + esc(q.tag) + "</span>" : "") + "</div>";
    html += '<div class="q-text">' + questionHTML(q) + "</div>";

    if (q.type === "choice") {
      q.options.forEach(function (opt, oi) {
        let cls = "opt";
        if (qz.checked) {
          cls += " locked";
          if (oi === q.a) cls += " correct";
          else if (oi === qz.given) cls += " wrong";
        }
        html += '<button class="' + cls + '" ' + (qz.checked ? "" : 'data-act="quiz-answer" data-i="' + oi + '"') + '><span class="key">' + "ABCD"[oi] + "</span><span>" + esc(opt) + "</span></button>";
      });
    } else {
      const cls = qz.checked ? (qz.correct ? "correct" : "wrong") : "";
      html += '<input class="q-input ' + cls + '" id="q-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + (q.type === "gap" ? "Введите слово..." : "Type your translation...") + '" value="' + (qz.checked ? attr(qz.given) : "") + '" ' + (qz.checked ? "readonly" : "") + '>' +
        '<div class="q-hint">' + (q.type === "gap" ? "Впишите слово в начальной форме или нужной форме — как требует предложение." : "Можно без точки в конце. Регистр и знаки препинания не важны. Подсказка: " + hintFor(q)) + "</div>";
    }

    if (qz.checked) {
      const attempts = q.accept && q.accept.length && q.type !== "choice" ? " (также верно: " + q.accept.map(esc).join(" / ") + ")" : "";
      html += '<div class="q-feedback ' + (qz.correct ? "ok" : "bad") + '">' +
        (qz.correct ? "✅ <b>Верно!</b>" : "❌ <b>Неверно.</b> Правильный ответ: <b>" + esc(displayA(q)) + "</b>" + (q.type === "choice" ? "" : attempts)) +
        (q.explain ? '<div style="margin-top:4px;opacity:.92">' + esc(q.explain) + "</div>" : "") + "</div>";
    }

    html += '<div class="q-actions">';
    if (!qz.checked) {
      html += '<button class="btn btn-ghost btn-sm" data-act="quiz-giveup">Не знаю, показать ответ</button>';
      html += q.type === "choice"
        ? '<span class="dim small">Выберите вариант выше</span>'
        : '<button class="btn btn-primary" data-act="quiz-check">Проверить</button>';
    } else {
      html += '<span></span><button class="btn btn-primary" data-act="quiz-next">' + (qz.idx < n - 1 ? "Далее →" : "Завершить") + "</button>";
    }
    html += "</div></div></div>";
    return html;
  }
  function displayA(q) { return q.type === "choice" ? q.options[q.a] : q.a; }
  function hintFor(q) {
    // первые буквы первого слова + количество слов
    const words = q.a.split(/\s+/);
    return words.length + " " + V.plural(words.length, ["слово", "слова", "слов"]) + ", начинается на «" + q.a.charAt(0) + "»";
  }

  function renderQuizResult() {
    const qz = UI.quiz, c = V.course();
    const sm = qz.summary;
    const g = S.grade(sm.pct);
    const m = V.findMonth(c, qz.monthId);
    let html = '<div class="quiz-shell"><div class="result">' + V.ring(sm.pct, V.gradeColor(g.cls)) +
      '<div class="result-grade" style="color:' + V.gradeColor(g.cls) + '">' + esc(g.label) + " · " + g.mark + "</div>" +
      "<h2>" + (qz.kind === "quiz" ? "Проверка недели завершена" : qz.kind === "exam" ? "Экзамен завершён" : "Тренировка завершена") + "</h2>" +
      '<p class="muted">Правильных ответов: <b style="color:#fff">' + sm.score + "</b> из " + sm.total + ". " + esc(g.note) + "</p>";

    const wrong = [];
    qz.items.forEach(function (it, i) { const r = qz.results[i]; if (!r || !r.correct) wrong.push({ it: it, r: r || { given: "" } }); });
    if (wrong.length) {
      html += '<div class="wrong-list"><div class="small muted" style="font-weight:700;text-transform:uppercase;letter-spacing:.08em">Разбор ошибок · добавлены в «Повторение»</div>';
      wrong.forEach(function (w) {
        html += '<div class="wrong-item"><div class="wi-q">' + questionHTML(w.it) + "</div>" +
          (w.r.given ? '<div class="wi-y">Ваш ответ: ' + esc(w.r.given) + "</div>" : '<div class="wi-y">Ответ не дан</div>') +
          '<div class="wi-a">Правильно: ' + esc(displayA(w.it)) + "</div>" +
          (w.it.explain ? '<div class="wi-ex">' + esc(w.it.explain) + "</div>" : "") + "</div>";
      });
      html += "</div>";
    } else {
      html += '<div class="q-feedback ok mt-2">🏆 Ни одной ошибки — отличная работа!</div>';
    }

    html += '<div class="row row-wrap mt-3" style="justify-content:center">';
    if (qz.kind === "review") {
      html += '<button class="btn btn-primary" data-act="quiz-close">Готово</button>';
    } else {
      html += '<button class="btn" data-act="quiz-restart">↻ Пройти ещё раз</button>';
      if (qz.kind === "quiz") {
        html += '<button class="btn" data-act="go" data-href="' + V.hMonth(m, "overview") + '">К плану недель</button>';
      } else {
        html += '<button class="btn ' + (wrong.length ? "" : "btn-ghost") + '" data-act="go" data-href="' + V.hMonth(m, "repeat") + '">К повторению ошибок</button>';
      }
      if (wrong.length) html += '<button class="btn btn-primary" data-act="quiz-train-wrong">🎯 Проработать ошибки сейчас</button>';
    }
    html += "</div></div></div>";
    return html;
  }

  /* ---------- вкладки «Проверка» и «Экзамен» ---------- */
  function tabQuiz(m, w) {
    const qz = UI.quiz;
    if (qz && ((qz.kind === "quiz" && qz.weekId === w.id) || qz.kind === "review")) return renderQuiz();
    const rec = S.profile().quiz[w.id];
    const ws = S.weekStats(m, w);
    const tags = [];
    w.quiz.forEach(function (q) { if (q.tag && tags.indexOf(q.tag) < 0) tags.push(q.tag); });
    let html = '<div class="card" style="max-width:760px;margin:0 auto"><div class="row between row-wrap mb-2"><div><div class="eyebrow" style="color:var(--accent-2);font-size:.74rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase">Еженедельная проверка</div><h2 style="margin:4px 0 2px">' + esc(w.title.replace(/^Неделя \d+\.\s*/, "")) + '</h2><p class="muted small" style="margin:0">' + esc(w.focus) + "</p></div>" +
      (rec ? '<span class="badge ' + (rec.pct >= 60 ? "ok" : "warn") + '">Лучший результат: ' + (rec.best || rec.pct) + "%</span>" : '<span class="badge">Ещё не пройдена</span>') + "</div>" +
      '<div class="grid-3 mb-2">' + '<div class="stat"><div class="v">' + w.quiz.length + '</div><div class="l">заданий</div></div>' +
      '<div class="stat"><div class="v">' + (rec ? rec.best || rec.pct : "—") + '%</div><div class="l">лучший результат</div></div>' +
      '<div class="stat"><div class="v">' + (rec ? rec.attempts : 0) + '</div><div class="l">попыток</div></div></div>' +
      '<p class="muted small">Типы заданий: выбор варианта, пропущенное слово, перевод на английский. Проходной результат — 60%. Ошибки автоматически попадут в банк ошибок, а исправленные — исчезнут из него.</p>' +
      '<div class="row row-wrap mb-2">' + tags.map(function (t) { return '<span class="badge violet">' + esc(t) + "</span>"; }).join(" ") + "</div>" +
      '<button class="btn btn-primary btn-lg btn-block" data-act="quiz-start" data-kind="quiz" data-week="' + w.id + '">' + (rec ? "↻ Пройти ещё раз" : "▶ Начать проверку") + "</button>";
    html += "</div>";
    return html;
  }

  function tabExam(m) {
    const qz = UI.quiz;
    if (qz && qz.kind === "exam" && qz.monthId === m.id) return renderQuiz();
    const ex = S.profile().exams[m.id];
    const best = ex ? (ex.best != null ? ex.best : ex.pct) : 0;
    const g = ex ? S.grade(best) : null;
    let html = '<div class="card" style="max-width:760px;margin:0 auto"><div class="row between row-wrap mb-2"><div><div class="eyebrow" style="color:var(--accent-2);font-size:.74rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase">Итоговый мини-экзамен</div><h2 style="margin:4px 0 2px">' + esc(m.exam.title) + '</h2><p class="muted small" style="margin:0">' + esc(m.exam.note) + "</p></div>" +
      (ex ? '<span class="badge ' + g.cls + '">' + esc(g.label) + " · " + g.mark + "</span>" : '<span class="badge">Не сдан</span>') + "</div>";
    html += '<div class="grid-3 mb-2"><div class="stat"><div class="v">' + m.exam.items.length + '</div><div class="l">заданий</div></div>' +
      '<div class="stat"><div class="v">' + (ex ? best : "—") + '%</div><div class="l">лучший результат</div></div>' +
      '<div class="stat"><div class="v">' + (ex ? ex.attempts : 0) + '</div><div class="l">попыток</div></div></div>';
    html += '<div class="goal-box"><span>🎓</span><div><b>Шкала оценок:</b> 90%+ — «Отлично» (A) · 80–89% — «Хорошо» (B) · 70–79% — «Зачёт» (C) · 60–69% — «Почти» (D) · ниже 60% — «Нужно повторить» (F). Проходной балл — 70%.</div></div>';
    if (ex) {
      const hist = (ex.history || []).map(function (h) { return h.pct + "% (" + h.date + ")"; }).join(" → ");
      html += '<p class="small muted">Последняя попытка: <b style="color:#fff">' + ex.pct + "%</b> (" + ex.score + " из " + ex.total + ", " + ex.date + ")." + (hist ? " История: " + esc(hist) + "." : "") + "</p>";
      if (best < 70) html += '<div class="q-feedback bad">Пока ниже проходного балла. Загляните в «Повторение»: там разбор ошибок и рекомендации, что подтянуть перед пересдачей.</div>';
      else if (ex.pct < 70) html += '<div class="q-feedback bad">Экзамен уже сдан (лучший результат ' + best + '%), но последняя попытка ниже. Загляните в «Повторение» и закрепите слабые темы.</div>';
      else html += '<div class="q-feedback ok">Экзамен сдан. Загляните в «Повторение» — там видно, какие темы стоит укрепить в следующем месяце.</div>';
    }
    html += '<div class="row row-wrap mt-2">' +
      '<button class="btn btn-primary btn-lg" data-act="quiz-start" data-kind="exam">' + (ex ? "↻ Пересдать экзамен" : "▶ Начать экзамен") + "</button>" +
      '<button class="btn" data-act="go" data-href="' + V.hMonth(m, "repeat") + '">🔁 Повторение и корректировка</button></div>';
    html += "</div>";
    return html;
  }

  /* ================= REPEAT TAB (внутри месяца) ================= */
  function errLabel(e) {
    const c = V.course();
    const m = V.findMonth(c, e.monthId);
    const w = m && e.weekId ? V.findWeek(m, e.weekId) : null;
    return w ? w.title.replace(/^Неделя \d+\.\s*/, "Неделя " + w.num + ": ") : (m ? m.title : "");
  }
  function errorItemHTML(e, showRemove) {
    return '<div class="review-item"><div class="ri-body">' +
      '<div class="ri-q">' + esc(e.q).replace(/_{3,}/g, "___") + "</div>" +
      '<div class="ri-meta"><span class="badge violet">' + esc(e.tag) + "</span><span>" + esc(errLabel(e)) + "</span><span>· ошибок: " + (e.count || 1) + "</span></div>" +
      (e.given ? '<div class="small" style="color:#fca5a5;margin-top:4px">Ваш ответ: ' + esc(e.given) + "</div>" : "") +
      '<div class="ri-a">✓ ' + esc(e.displayA) + "</div>" +
      (e.explain ? '<div class="dim small" style="margin-top:3px">' + esc(e.explain) + "</div>" : "") +
      "</div>" +
      (e.type !== "choice" || /[A-Za-z]/.test(e.displayA) ? '<button class="speak-btn" data-act="speak" data-text="' + attr(e.displayA) + '" title="Озвучить ответ">🔊</button>' : "") +
      (showRemove ? '<button class="btn btn-sm btn-ghost" data-act="error-remove" data-id="' + attr(e.id) + '" title="Убрать из банка">✕</button>' : "") +
      "</div>";
  }
  function recCardsHTML(c) {
    const rec = S.recommendations(c);
    let html = "";
    if (!rec.tips.length) {
      html += '<div class="card mb-2"><h3>🧭 Корректировка следующего месяца</h3><p class="muted small" style="margin:0">Ошибок пока недостаточно для корректировки. Когда появятся повторяющиеся ошибки, здесь будет план: какие темы усилить в следующем месяце и какие слова добрать.</p></div>';
      return html;
    }
    html += '<div class="rec-card"><h3>🧭 Корректировка следующего месяца</h3>' +
      '<p class="small" style="margin:4px 0 10px;color:var(--muted)">План строится автоматически по вашим ошибкам и словам, которые не запоминаются.' +
      (rec.nextMonth ? " В месяце «" + esc(rec.nextMonth.title) + "» уделите этому дополнительные 5–10 минут на занятии." : "") + "</p>";
    rec.tips.forEach(function (t) {
      html += '<div style="margin-bottom:10px"><div style="font-weight:700;margin-bottom:3px">' + esc(t.title) + "</div><div>" +
        t.items.map(function (x) { return '<span class="rec-tag" style="margin-bottom:4px;display:inline-block">' + esc(x) + "</span>"; }).join(" ") +
        '</div><div class="dim small" style="margin-top:4px">' + esc(t.hint) + "</div></div>";
    });
    html += "</div>";
    return html;
  }

  function tabRepeat(m) {
    const c = V.course();
    const errs = S.errorsFor(m.id);
    const due = S.dueWords(c).filter(function (x) { return x.month.id === m.id; });
    const stuck = S.learningWords(c).filter(function (x) { return x.month.id === m.id; });
    const ex = S.profile().exams[m.id];
    let html = '<div class="row between row-wrap mb-2"><div><h2 style="margin:0">Повторение и корректировка</h2><p class="muted small" style="margin:2px 0 0">Ошибки месяца, слова к повторению и план коррекции следующего месяца</p></div></div>';

    html += '<div class="grid-2" style="align-items:start"><div>';
    html += '<div class="card mb-2"><div class="row between row-wrap mb-1"><h3 style="margin:0">❌ Ошибки месяца</h3><span class="badge ' + (errs.length ? "bad" : "ok") + '">' + errs.length + "</span></div>";
    if (errs.length) {
      html += '<p class="muted small">Потренируйте их сейчас: правильный ответ убирает ошибку из банка. Ошибка остаётся, пока вы не ответите верно.</p>' +
        '<button class="btn btn-primary btn-block mb-2" data-act="review-start" data-scope="' + m.id + '">🎯 Тренировать ошибки месяца (' + errs.length + ")</button>";
      html += errs.map(function (e) { return errorItemHTML(e, true); }).join("");
    } else {
      html += '<p class="muted small" style="margin:0">Ошибок за этот месяц нет. ' + (ex && ex.pct < 70 ? "Но экзамен ниже проходного балла — пересдайте его после повторения слов." : "Так держать!") + "</p>";
    }
    html += "</div></div><div>";
    html += recCardsHTML(c);
    html += '<div class="card"><div class="row between row-wrap mb-1"><h3 style="margin:0">📚 Слова к повторению</h3><span class="badge ' + (due.length + stuck.length ? "warn" : "ok") + '">' + (due.length + stuck.length) + "</span></div>";
    if (due.length + stuck.length) {
      html += '<p class="muted small">Слова, у которых подошла дата повторения, и слова, которые пока не запомнились.</p>' +
        '<button class="btn btn-primary btn-block mb-2" data-act="due-flash" data-scope="' + m.id + '">🃏 Карточки: повторить (' + (due.length + stuck.length) + ")</button>";
      const list = due.concat(stuck.filter(function (s) { return due.indexOf(s) < 0; }));
      html += list.map(function (x) {
        return '<div class="row" style="padding:7px 0;border-bottom:1px solid var(--line)"><div style="flex:1;min-width:0"><b>' + esc(x.word.en) + '</b> <span class="dim small">' + esc(x.word.ipa) + "</span><div class='dim small'>" + esc(x.word.ru) + " · " + esc(x.week.title.replace(/^Неделя \d+\.\s*/, "Нед. " + x.week.num + ": ")) + "</div></div>" +
          '<button class="speak-btn" data-act="speak" data-text="' + attr(x.word.en) + '">🔊</button>' +
          '<button class="btn btn-sm btn-ok" data-act="vocab-know" data-key="' + attr(x.key) + '">✓</button>' +
          '<button class="btn btn-sm btn-warn" data-act="vocab-again" data-key="' + attr(x.key) + '">↻</button></div>';
      }).join("");
    } else {
      html += '<p class="muted small" style="margin:0">Сейчас повторять нечего: все слова месяца в очереди на будущие даты.</p>';
    }
    html += "</div></div></div>";
    return html;
  }

  /* ================= GLOBAL REVIEW PAGE ================= */
  function viewReview() {
    if (UI.quiz && UI.quiz.kind === "review") return '<div class="page">' + renderQuiz() + "</div>";
    const c = V.course();
    const errs = S.errorsFor();
    const due = S.dueWords(c);
    const stuck = S.learningWords(c);
    const rec = S.recommendations(c);
    let html = '<div class="page"><div class="section-head"><div><div class="eyebrow">Работа над ошибками</div><h2>Повторение ошибок</h2><p>Ошибки из проверок, аудирования и экзаменов. Исправленная ошибка исчезает из банка, а темы с повторяющимися ошибками попадают в корректировку следующего месяца.</p></div></div>';

    const focus = due.concat(stuck.filter(function (s) { return due.indexOf(s) < 0; }));
    html += '<div class="grid-4 stats-keep mb-3">' +
      '<div class="stat"><div class="v">' + errs.length + '</div><div class="l">ошибок в банке</div></div>' +
      '<div class="stat"><div class="v">' + due.length + '</div><div class="l">слов к повторению сегодня</div></div>' +
      '<div class="stat"><div class="v">' + rec.weakTags.length + '</div><div class="l">слабых тем</div></div>' +
      '<div class="stat"><div class="v">' + (S.profile().streak.best || 0) + '</div><div class="l">лучшая серия дней</div></div></div>';

    html += '<div class="grid-2" style="align-items:start"><div>';
    html += '<div class="card mb-2"><div class="row between row-wrap mb-1"><h3 style="margin:0">❌ Банк ошибок</h3>' +
      (errs.length ? '<button class="btn btn-primary btn-sm" data-act="review-start" data-scope="all">🎯 Тренировать все (' + errs.length + ")</button>" : '<span class="badge ok">чисто</span>') + "</div>";
    if (!errs.length) {
      html += '<div class="empty"><div class="e-ico">🎉</div><div>Ошибок нет. Пройдите проверку недели или экзамен — ошибки появятся здесь автоматически.</div></div>';
    } else {
      // группировка по месяцам
      c.months.forEach(function (m) {
        const list = errs.filter(function (e) { return e.monthId === m.id; });
        if (!list.length) return;
        html += '<div class="row between mt-2 mb-1"><div class="small" style="font-weight:700;color:var(--muted)">' + esc(m.title) + '</div><span class="dim tiny">' + list.length + " " + V.plural(list.length, ["ошибка", "ошибки", "ошибок"]) + "</span></div>";
        html += list.map(function (e) { return errorItemHTML(e, true); }).join("");
      });
      const other = errs.filter(function (e) { return !c.months.some(function (m) { return m.id === e.monthId; }); });
      if (other.length) html += other.map(function (e) { return errorItemHTML(e, true); }).join("");
    }
    html += "</div></div><div>";
    html += recCardsHTML(c);
    html += '<div class="card"><div class="row between row-wrap mb-1"><h3 style="margin:0">📚 Слова: очередь повторения</h3>' +
      (focus.length ? '<button class="btn btn-primary btn-sm" data-act="due-flash" data-scope="all">🃏 Карточки (' + focus.length + ")</button>" : '<span class="badge ok">всё повторено</span>') + "</div>";
    if (!focus.length) {
      html += '<p class="muted small" style="margin:0">На сегодня очередь пуста. Новые слова появятся здесь, когда подойдёт дата повторения: через 1, 2, 4, 8, 16 и 32 дня после того, как вы их отметили.</p>';
    } else {
      html += '<p class="muted small">Сначала — слова с наступившей датой повторения, затем — те, что пока не запомнились.</p>';
      focus.slice(0, 40).forEach(function (x) {
        const isDue = x.st && x.st.due <= S.today();
        html += '<div class="row" style="padding:7px 0;border-bottom:1px solid var(--line)"><div style="flex:1;min-width:0"><b>' + esc(x.word.en) + '</b> <span class="dim small">' + esc(x.word.ipa) + "</span>" +
          (isDue ? ' <span class="badge warn">пора</span>' : "") +
          "<div class='dim small'>" + esc(x.word.ru) + " · " + esc(x.week.title.replace(/^Неделя \d+\.\s*/, "Нед. " + x.week.num + ": ")) + "</div></div>" +
          '<button class="speak-btn" data-act="speak" data-text="' + attr(x.word.en) + '">🔊</button>' +
          '<button class="btn btn-sm btn-ok" data-act="vocab-know" data-key="' + attr(x.key) + '" title="Знаю">✓</button>' +
          '<button class="btn btn-sm btn-warn" data-act="vocab-again" data-key="' + attr(x.key) + '" title="Повторить">↻</button></div>';
      });
      if (focus.length > 40) html += '<p class="dim small mt-1">Показаны первые 40 — остальные удобнее повторить в карточках.</p>';
    }
    html += "</div></div></div></div>";
    return html;
  }

  /* ================= ROADMAP ================= */
  function viewRoadmap() {
    const c = V.course();
    let roadSub = "Все " + c.months.length + " месяцев курса доступны полностью: темы и грамматика по месяцам.";
    if (c.roadmap.length) roadSub = "Темы и грамматика по месяцам. Месяцы 1–" + c.months.length + " доступны полностью, остальные открываются по мере готовности материала.";
    let html = '<div class="page"><div class="section-head"><div><div class="eyebrow">Годовая программа</div><h2>План на год · ' + esc(c.name) + "</h2><p>" + roadSub + "</p></div></div>";
    html += '<div class="grid-2 mb-3">' + c.months.map(function (m) {
      const ms = S.monthStats(m);
      return '<button class="month-card ' + (ms.complete ? "done" : "") + '" data-act="go" data-href="' + V.hMonth(m, "overview") + '"><div class="row"><div class="mc-num">' + m.num + '</div><div style="flex:1"><div class="mc-title">' + esc(m.title) + '</div><div class="mc-sub">' + esc(m.subtitle) + '</div></div><span class="badge ok">Доступен</span></div></button>';
    }).join("") + "</div>";
    if (c.roadmap.length > 1) html += '<div class="side-label" style="margin-left:0">Месяцы ' + c.roadmap[0].num + "–" + c.roadmap[c.roadmap.length - 1].num + " · программа и грамматика</div>";
    else if (c.roadmap.length === 1) html += '<div class="side-label" style="margin-left:0">Месяц ' + c.roadmap[0].num + " · программа и грамматика</div>";
    c.roadmap.forEach(function (r) {
      html += '<div class="rm-month"><div class="rm-num">' + r.num + '</div><div class="rm-body"><div class="rm-theme">' + esc(r.theme) + '</div><div class="rm-weeks">' +
        r.weeks.map(function (w, i) { return "<div><b>Неделя " + (i + 1) + ":</b> " + esc(w.t) + ' <span class="g">· ' + esc(w.g) + "</span></div>"; }).join("") +
        "</div></div></div>";
    });
    html += "</div>";
    return html;
  }

  /* ================= SETTINGS ================= */
  function viewSettings() {
    const c = V.course();
    const st = S.state.settings;
    const voices = S.enVoices();
    let html = '<div class="page"><div class="section-head"><div><div class="eyebrow">Настройки</div><h2>Голос, скорость и данные</h2></div></div>';
    if (!S.ttsAvailable()) {
      html += '<div class="rec-card"><h3>⚠️ Синтез речи не поддерживается</h3><p class="small" style="margin:0">Откройте приложение в Chrome или Edge, чтобы слышать слова, диалоги и аудирование.</p></div>';
    }
    html += '<div class="grid-2" style="align-items:start"><div><div class="card mb-2"><h3>🔊 Речь и произношение</h3>' +
      '<div class="setting-row"><div><div class="sr-t">Голос</div><div class="sr-d">' + (voices.length ? "Найдено английских голосов: " + voices.length : "Голоса ещё не загрузились — подождите пару секунд или нажмите «Обновить»") + '</div></div>' +
      '<div class="row"><select data-change="set-voice"><option value="">Авто (лучший)</option>' + voices.map(function (v) {
        return '<option value="' + attr(v.voiceURI) + '" ' + (st.voiceURI === v.voiceURI ? "selected" : "") + ">" + esc(v.name) + " (" + esc(v.lang) + ")</option>";
      }).join("") + '</select><button class="btn btn-sm" data-act="reload-voices">↻</button></div></div>' +
      '<div class="setting-row"><div><div class="sr-t">Скорость речи</div><div class="sr-d">Значение: <b id="rate-val">' + st.rate.toFixed(2) + '</b>. Начинайте с 0.85–0.9, если речь кажется быстрой.</div></div>' +
      '<input type="range" min="0.6" max="1.3" step="0.05" value="' + st.rate + '" data-input="set-rate"></div>' +
      '<div class="setting-row"><div><div class="sr-t">Проверка голоса</div><div class="sr-d">Произнести пробную фразу</div></div><button class="btn btn-sm" data-act="speak" data-text="Good morning. Let us check the wiring before the shift starts.">▶ Проверить</button></div>' +
      "</div>" +
      '<div class="card mb-2"><h3>👁 Отображение</h3><div class="setting-row"><div><div class="sr-t">Перевод в диалогах и аудировании</div><div class="sr-d">Можно переключать кнопкой в самом разделе. В словаре перевод скрывается отдельно.</div></div>' +
      '<label class="switch"><input type="checkbox" ' + (st.showRu ? "checked" : "") + ' data-change="set-showru"><span></span></label></div></div>' +
      "</div><div>" +
      '<div class="card mb-2"><h3>💾 Данные и резервная копия</h3>' +
      '<p class="muted small">Прогресс хранится в этом браузере (localStorage) отдельно для каждого курса. Сделайте копию, чтобы перенести его на другое устройство или не потерять при очистке браузера.</p>' +
      '<div class="row row-wrap mb-2"><button class="btn btn-primary btn-sm" data-act="export">⬇ Скачать резервную копию</button>' +
      '<label class="btn btn-sm" style="cursor:pointer">⬆ Загрузить копию<input type="file" accept="application/json,.json" id="import-file" data-change="import-file" style="display:none"></label></div>' +
      (S.isMemoryOnly() ? '<div class="q-feedback bad">Хранилище браузера недоступно: прогресс не сохранится после закрытия вкладки. Откройте приложение через start.bat (локальный сервер).</div>' : "") +
      '<div class="setting-row"><div><div class="sr-t">Сбросить прогресс курса «' + esc(c.name) + "»</div><div class='sr-d'>Слова, результаты, ошибки и серия дней будут удалены безвозвратно.</div></div>" +
      '<button class="btn btn-bad btn-sm" data-act="reset-profile">Сбросить</button></div></div>' +
      '<div class="card"><h3>📖 Как заниматься</h3><ul class="muted small" style="margin:0;padding-left:18px">' +
      "<li style='margin-bottom:6px'><b>20–25 минут в день, 5–6 дней в неделю.</b> План каждой недели уже разложен по дням.</li>" +
      "<li style='margin-bottom:6px'><b>Словарь:</b> слушайте слово, повторяйте вслух, отмечайте «Знаю» или «Повторить». Слова возвращаются в «Повторение» по интервалам.</li>" +
      "<li style='margin-bottom:6px'><b>Диалоги:</b> сначала прослушайте целиком, потом включите режим роли и говорите свои реплики вслух.</li>" +
      "<li style='margin-bottom:6px'><b>Проверка недели</b> — в пятницу. <b>Экзамен месяца</b> — в конце четвёртой недели, проходной балл 70%.</li>" +
      "<li><b>Ошибки</b> попадают в «Повторение». Тренируйте их, пока банк не опустеет, — тогда следующий месяц пройдёт легче.</li></ul></div>" +
      "</div></div></div>";
    return html;
  }

  /* ================= FLASHCARDS ================= */
  function buildCards(scope, monthId) {
    const c = V.course();
    let words = [];
    if (scope === "week") {
      const m = c.months.find(function (mm) { return mm.weeks.some(function (w) { return w.id === monthId; }); });
      const w = V.findWeek(m, monthId);
      words = w.vocab.map(function (v) { return { key: S.wordKey(w.id, v.en), word: v }; });
      return { title: w.title, cards: words };
    }
    if (scope === "all") {
      const due = S.dueWords(c);
      words = due.length ? due : S.learningWords(c);
    } else {
      // месяц: сначала просроченные, затем «в работе»
      const due = S.dueWords(c).filter(function (x) { return x.month.id === monthId; });
      const stuck = S.learningWords(c).filter(function (x) { return x.month.id === monthId && due.indexOf(x) < 0; });
      words = due.concat(stuck);
    }
    const m = words.length ? words[0].month : null;
    return { title: m ? m.title + " · повторение" : "Повторение слов", cards: words.map(function (x) { return { key: x.key, word: x.word, weekTitle: x.week.title }; }) };
  }
  function openFlash(scope, id) {
    const built = buildCards(scope, id);
    if (!built.cards.length) { toast("Сейчас нет слов для повторения — всё изучено!", "ok"); return; }
    UI.flash = { title: built.title, cards: built.cards, idx: 0, flipped: false, known: 0, again: 0, marks: [], reviewCards: [], finished: false };
    rerender(true);
  }
  function flashAnswer(known) {
    const f = UI.flash;
    if (!f || f.finished) return;
    const card = f.cards[f.idx];
    S.markWord(card.key, known);
    f.marks[f.idx] = known ? "known" : "again";
    if (known) f.known++; else { f.again++; f.reviewCards.push(card); }
    if (f.idx < f.cards.length - 1) {
      f.idx++;
      f.flipped = false;
    } else {
      f.finished = true;
      const c = V.course();
      if (S.dueWords(c).length === 0 && S.learningWords(c).length === 0) toast("Очередь повторения пуста 🎉", "ok");
    }
    rerender(true);
    // обновим и основную страницу под модалкой
    const y = window.scrollY;
    render(true);
    window.scrollTo(0, y);
  }
  function renderModal() {
    const root = document.getElementById("modal-root");
    const f = UI.flash;
    if (!f) { root.innerHTML = ""; document.body.style.overflow = ""; return; }
    document.body.style.overflow = "hidden";
    const total = f.cards.length;
    let html = '<div class="modal-backdrop" data-act="flash-backdrop"><div class="modal" data-stop="1">';
    html += '<div class="modal-top"><div><div class="tiny dim" style="text-transform:uppercase;letter-spacing:.1em;font-weight:700">Карточки</div><b>' + esc(f.title) + "</b></div>" +
      '<button class="icon-btn" data-act="flash-close" title="Закрыть (Esc)">✕</button></div>';

    if (f.finished) {
      html += '<div class="center" style="padding:16px 0"><div style="font-size:2.6rem">🎉</div><h2>Колода пройдена!</h2>' +
        '<p class="muted">Знаю: <b style="color:var(--ok)">' + f.known + "</b> · Повторить: <b style='color:var(--warn)'>" + f.again + "</b></p>" +
        (f.again ? '<p class="small dim">Слова, отмеченные «Повторить», вернулись в начало очереди и появятся в «Повторении».</p>' : '<p class="small dim">Отличная работа — все слова уверенно знакомы.</p>') +
        '<div class="row row-wrap mt-2" style="justify-content:center">' +
        (f.again ? '<button class="btn btn-warn" data-act="flash-retry">↻ Прогнать сложные (' + f.again + ")</button>" : "") +
        '<button class="btn btn-primary" data-act="flash-close">Готово</button></div></div></div></div>';
      root.innerHTML = html;
      return;
    }

    html += '<div class="fc-progress">' + f.cards.map(function (_, i) {
      const m = f.marks[i];
      return '<i class="' + (m === "known" ? "done" : m === "again" ? "skip" : i === f.idx ? "cur" : "") + '"></i>';
    }).join("") + "</div>";
    html += '<div class="row between small muted mb-1"><span>' + (f.idx + 1) + " / " + total + '</span><span>Знаю: ' + f.known + " · Повторить: " + f.again + "</span></div>";

    const card = f.cards[f.idx];
    const w = card.word;
    html += '<div class="flashcard" data-act="flash-flip">';
    html += '<div class="fc-word">' + esc(w.en) + '</div><div class="fc-ipa">' + esc(w.ipa) + "</div>";
    html += '<button class="btn btn-sm" data-act="speak" data-text="' + attr(w.en) + '">🔊 Послушать</button>';
    if (f.flipped) {
      html += '<div class="fc-ru">' + esc(w.ru) + '</div><div class="fc-ex">' + esc(w.ex) + '<br><span class="dim">' + esc(w.exRu) + '</span></div>' +
        '<button class="btn btn-sm btn-ghost" data-act="speak" data-text="' + attr(w.ex) + '">🔊 Пример</button>';
    } else {
      html += '<div class="fc-hint">Нажмите на карточку, чтобы увидеть перевод<br><span class="kbd">Пробел</span> — перевернуть · <span class="kbd">←</span> повторить · <span class="kbd">→</span> знаю</div>';
    }
    html += "</div>";
    html += '<div class="fc-controls"><button class="btn btn-warn" data-act="flash-again">↻ Повторить <span class="kbd" style="background:rgba(0,0,0,.2)">←</span></button>' +
      '<button class="btn btn-ok" data-act="flash-know">✓ Знаю <span class="kbd" style="background:rgba(0,0,0,.2)">→</span></button></div>';
    html += "</div></div>";
    root.innerHTML = html;
  }

  /* ================= EXPORT ================= */
  V.tabQuiz = tabQuiz;
  V.renderQuiz = renderQuiz;
  V.tabExam = tabExam;
  V.tabRepeat = tabRepeat;
  V.viewReview = viewReview;
  V.viewRoadmap = viewRoadmap;
  V.viewSettings = viewSettings;

  window.APP = {
    parseHash: parseHash, go: go, render: render, rerender: rerender, toast: toast,
    startQuiz: startQuiz, submitAnswer: submitAnswer, giveUp: giveUp, nextQuestion: nextQuestion,
    finishQuiz: finishQuiz, openFlash: openFlash, flashAnswer: flashAnswer, renderModal: renderModal,
    errorItemHTML: errorItemHTML
  };
})();
