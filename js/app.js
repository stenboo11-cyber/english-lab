/* ===== English Lab — события и запуск ===== */
(function () {
  "use strict";
  const UI = window.UI, APP = window.APP;

  function routeMonth() {
    const r = APP.parseHash();
    if (r.name !== "month") return null;
    const c = V.course();
    const m = V.findMonth(c, r.params[0]) || c.months[0];
    return m;
  }
  function curWeek(m) {
    return (m && UI.week && V.findWeek(m, UI.week)) || (m ? m.weeks[0] : null);
  }
  function stopAll() { S.stopSpeak(); }
  function focusQuiz() {
    requestAnimationFrame(function () {
      const el = document.querySelector(".quiz-shell");
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo(0, Math.max(0, top));
      }
    });
  }

  /* ---------- клики ---------- */
  document.addEventListener("click", function (e) {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const act = el.getAttribute("data-act");
    const c = V.course();

    switch (act) {
      case "go":
        e.preventDefault();
        stopAll(); UI.flash = null; UI.quiz = null; UI.roleShow = false;
        APP.go(el.getAttribute("data-href"));
        break;

      case "profile": {
        const id = el.getAttribute("data-id");
        if (id === S.state.active) break;
        stopAll(); UI.flash = null; UI.quiz = null; UI.role = null; UI.roleShow = false;
        UI.openWeeks = {}; UI.week = null; UI.tab = "overview";
        S.setActive(id);
        APP.go("#/dash");
        APP.toast("Курс: " + window.COURSES[id].name + " " + window.COURSES[id].emoji);
        break;
      }

      case "speak": {
        const btn = el;
        document.querySelectorAll(".speak-btn.playing").forEach(function (b) { b.classList.remove("playing"); });
        btn.classList.add("playing");
        S.speak(btn.getAttribute("data-text")).then(function () { btn.classList.remove("playing"); });
        break;
      }

      case "vocab-know":
        S.markWord(el.getAttribute("data-key"), true);
        APP.rerender(true);
        break;
      case "vocab-again":
        S.markWord(el.getAttribute("data-key"), false);
        APP.rerender(true);
        break;
      case "vocab-toggle-trans":
        UI.showTrans = !UI.showTrans;
        UI.revealWords = {};
        APP.rerender(true);
        break;
      case "reveal-word": {
        const key = el.getAttribute("data-key");
        if (!UI.showTrans && !UI.revealWords[key]) {
          UI.revealWords[key] = true;
          APP.rerender(true);
        }
        break;
      }
      case "speak-all-words": {
        const m = routeMonth(), w = V.findWeek(m, el.getAttribute("data-week"));
        if (!w) break;
        if (!S.ttsAvailable()) { APP.toast("Озвучка недоступна в этом браузере", "bad"); break; }
        stopAll();
        el.classList.add("playing");
        S.speakQueue(w.vocab.map(function (v) { return { text: v.en + ". " + v.ex, pause: 600 }; }), function (i) {
          if (i === -1) el.classList.remove("playing");
        });
        break;
      }

      case "flash-start":
        APP.openFlash("week", el.getAttribute("data-week"));
        break;
      case "due-flash": {
        const scope = el.getAttribute("data-scope");
        APP.openFlash(scope === "all" ? "all" : "month", scope);
        break;
      }
      case "flash-flip":
        if (UI.flash && !UI.flash.finished) { UI.flash.flipped = !UI.flash.flipped; APP.renderModal(); }
        break;
      case "flash-know":
        APP.flashAnswer(true);
        break;
      case "flash-again":
        APP.flashAnswer(false);
        break;
      case "flash-close":
        UI.flash = null;
        APP.rerender(true);
        break;
      case "flash-retry": {
        const f = UI.flash;
        if (!f) break;
        UI.flash = { title: "Сложные слова", cards: f.reviewCards.slice(), idx: 0, flipped: false, known: 0, again: 0, marks: [], reviewCards: [], finished: false };
        APP.renderModal();
        break;
      }
      case "flash-backdrop":
        if (e.target === el) { UI.flash = null; APP.rerender(true); }
        break;

      case "dlg-play": {
        const m = routeMonth(), w = V.findWeek(m, el.getAttribute("data-week"));
        const d = w && w.dialogues[Number(el.getAttribute("data-dlg"))];
        if (!d) break;
        if (!S.ttsAvailable()) { APP.toast("Озвучка недоступна в этом браузере", "bad"); break; }
        stopAll();
        document.querySelectorAll(".btn.playing").forEach(function (b) { b.classList.remove("playing"); });
        el.classList.add("playing");
        S.speakQueue(d.lines.map(function (l) { return { text: l.en, pause: 260 }; }), function (i) {
          if (i === -1) el.classList.remove("playing");
        });
        break;
      }
      case "dlg-stop":
        stopAll();
        document.querySelectorAll(".playing").forEach(function (b) { b.classList.remove("playing"); });
        break;
      case "dlg-ru":
        UI.showRu = !UI.showRu;
        APP.rerender(true);
        break;
      case "dlg-role":
        UI.role = el.getAttribute("data-role") || null;
        UI.roleShow = false;
        APP.rerender(true);
        break;
      case "dlg-role-show":
        UI.roleShow = !UI.roleShow;
        APP.rerender(true);
        break;

      case "listen-rate":
        UI.rate = Number(el.getAttribute("data-rate"));
        APP.rerender(true);
        break;
      case "listen-play":
      case "listen-lines": {
        const m = routeMonth(), w = V.findWeek(m, el.getAttribute("data-week"));
        const l = w && w.listening.find(function (x) { return x.id === el.getAttribute("data-id"); });
        if (!l) break;
        if (!UI.played[l.id]) {
          UI.played[l.id] = true;
          S.profile().listening[l.id] = true;
          S.touchActivity(1);
        }
        APP.rerender(true);
        if (!S.ttsAvailable()) { APP.toast("Озвучка недоступна — откройте раздел в Chrome или Edge", "bad"); break; }
        stopAll();
        const linesMode = act === "listen-lines";
        S.speakQueue(l.script.map(function (s) { return { text: s.en, rate: UI.rate, pause: linesMode ? 1200 : 420 }; }));
        break;
      }
      case "listen-ans": {
        const m = routeMonth(), w = V.findWeek(m, el.getAttribute("data-week"));
        const l = w && w.listening.find(function (x) { return x.id === el.getAttribute("data-id"); });
        if (!l) break;
        const qi = Number(el.getAttribute("data-qi")), oi = Number(el.getAttribute("data-oi"));
        const q = l.qs[qi];
        if (!UI.lAns[l.id]) UI.lAns[l.id] = {};
        if (UI.lAns[l.id][qi]) break;
        const correct = oi === q.a;
        UI.lAns[l.id][qi] = { given: oi, correct: correct };
        S.recordAnswers(
          { courseId: c.id, monthId: m.id, weekId: w.id },
          [{ type: "choice", q: q.q, options: q.options, a: q.a, tag: "Аудирование", explain: q.explain }],
          [{ correct: correct, given: q.options[oi] }]
        );
        if (correct) S.touchActivity(1);
        APP.rerender(true);
        break;
      }
      case "listen-script":
        UI.revealScript[el.getAttribute("data-id")] = !UI.revealScript[el.getAttribute("data-id")];
        APP.rerender(true);
        break;

      case "tab": {
        const m = routeMonth();
        UI.quiz = null; UI.roleShow = false;
        UI.tab = el.getAttribute("data-tab");
        APP.go(V.hMonth(m, UI.tab, UI.week || m.weeks[0].id));
        break;
      }
      case "week": {
        const m = routeMonth();
        UI.quiz = null;
        UI.week = el.getAttribute("data-week");
        APP.go(V.hMonth(m, UI.tab, UI.week));
        break;
      }
      case "open-week": {
        const key = el.getAttribute("data-week");
        const chev = el.querySelector(".chev");
        const wasOpen = chev && chev.classList.contains("open");
        UI.openWeeks[key] = !wasOpen;
        APP.rerender(true);
        break;
      }

      case "quiz-start": {
        const m = routeMonth();
        const kind = el.getAttribute("data-kind");
        if (kind === "exam") {
          APP.startQuiz("exam", m, null, m.exam.items.map(function (x) { return Object.assign({}, x); }));
        } else {
          const w = V.findWeek(m, el.getAttribute("data-week"));
          UI.week = w.id;
          APP.startQuiz("quiz", m, w, w.quiz.map(function (x) { return Object.assign({}, x); }));
        }
        focusQuiz();
        break;
      }
      case "quiz-answer":
        APP.submitAnswer(Number(el.getAttribute("data-i")));
        break;
      case "quiz-check": {
        const inp = document.getElementById("q-input");
        APP.submitAnswer(inp ? inp.value : "");
        break;
      }
      case "quiz-giveup":
        APP.giveUp();
        break;
      case "quiz-next":
        APP.nextQuestion();
        break;
      case "quiz-close":
        UI.quiz = null;
        APP.rerender(false);
        break;
      case "quiz-restart": {
        const qz = UI.quiz;
        if (!qz) break;
        const m = routeMonth();
        if (qz.kind === "exam") APP.startQuiz("exam", m, null, m.exam.items.map(function (x) { return Object.assign({}, x); }));
        else if (qz.kind === "quiz") {
          const w = V.findWeek(m, qz.weekId);
          APP.startQuiz("quiz", m, w, w.quiz.map(function (x) { return Object.assign({}, x); }));
        } else if (qz.kind === "review") {
          const items = qz.items.filter(function (it, i) { return !(qz.results[i] && qz.results[i].correct); });
          if (!items.length) { APP.toast("Ошибок не осталось 🎉", "ok"); break; }
          APP.startQuiz("review", m, null, items);
        }
        focusQuiz();
        break;
      }
      case "quiz-train-wrong": {
        const qz = UI.quiz;
        if (!qz) break;
        const items = qz.items
          .map(function (it, i) { return { it: it, r: qz.results[i] }; })
          .filter(function (x) { return !(x.r && x.r.correct); })
          .map(function (x) { return Object.assign({}, x.it, { _monthId: qz.monthId, _weekId: qz.weekId || null }); });
        if (!items.length) break;
        const m = routeMonth();
        APP.startQuiz("review", m, null, items);
        focusQuiz();
        break;
      }
      case "review-start": {
        const scope = el.getAttribute("data-scope");
        const m = routeMonth() || c.months[0];
        const errs = S.errorsFor(scope === "all" ? null : scope);
        if (!errs.length) { APP.toast("Ошибок нет 🎉", "ok"); break; }
        const items = errs.map(function (er) {
          return { type: er.type, q: er.q, options: er.options, a: er.a, accept: er.accept, explain: er.explain, tag: er.tag, _monthId: er.monthId, _weekId: er.weekId || null };
        });
        APP.startQuiz("review", m, null, items);
        focusQuiz();
        break;
      }
      case "error-remove":
        S.removeError(el.getAttribute("data-id"));
        APP.toast("Ошибка убрана из банка", "ok");
        APP.rerender(true);
        break;

      case "reload-voices":
        S.reloadVoices();
        setTimeout(function () {
          APP.rerender(true);
          APP.toast("Английских голосов: " + S.enVoices().length);
        }, 400);
        break;
      case "export": {
        try {
          const blob = new Blob([S.exportData()], { type: "application/json" });
          const a = document.createElement("a");
          const d = new Date();
          a.href = URL.createObjectURL(blob);
          a.download = "english-lab-backup-" + d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0") + ".json";
          document.body.appendChild(a);
          a.click();
          setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
          APP.toast("Резервная копия скачана", "ok");
        } catch (err) { APP.toast("Не удалось скачать копию", "bad"); }
        break;
      }
      case "reset-profile": {
        const nm = c.name;
        if (window.confirm("Сбросить весь прогресс курса «" + nm + "»? Слова, результаты, ошибки и серия дней будут удалены.")) {
          S.resetProfile(S.state.active);
          UI.quiz = null; UI.flash = null; UI.openWeeks = {}; UI.lAns = {}; UI.played = {};
          APP.toast("Прогресс курса «" + nm + "» сброшен");
          APP.render();
        }
        break;
      }
    }
  });

  /* ---------- change ---------- */
  document.addEventListener("change", function (e) {
    const el = e.target.closest("[data-change]");
    if (!el) return;
    const kind = el.getAttribute("data-change");
    if (kind === "set-voice") {
      S.state.settings.voiceURI = el.value;
      S.save();
      S.speak("Hello! This is your English voice.");
    } else if (kind === "set-showru") {
      S.state.settings.showRu = el.checked;
      UI.showRu = el.checked;
      S.save();
      APP.rerender(true);
    } else if (kind === "import-file") {
      const file = el.files && el.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        try {
          S.importData(String(reader.result));
          UI.quiz = null; UI.flash = null; UI.openWeeks = {}; UI.lAns = {}; UI.played = {};
          APP.toast("Данные загружены", "ok");
          APP.render();
        } catch (err) {
          APP.toast("Не удалось загрузить файл: " + err.message, "bad");
        }
      };
      reader.readAsText(file);
    }
  });

  /* ---------- input ---------- */
  document.addEventListener("input", function (e) {
    const el = e.target.closest("[data-input]");
    if (!el) return;
    if (el.getAttribute("data-input") === "set-rate") {
      const v = Number(el.value);
      S.state.settings.rate = v;
      S.save();
      const lab = document.getElementById("rate-val");
      if (lab) lab.textContent = v.toFixed(2);
    }
  });

  /* ---------- клавиатура ---------- */
  document.addEventListener("keydown", function (e) {
    const tag = (e.target && e.target.tagName) || "";
    const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

    if (UI.flash) {
      if (e.key === "Escape") { e.preventDefault(); UI.flash = null; APP.rerender(true); }
      else if (!typing && (e.key === " " || e.code === "Space")) { e.preventDefault(); if (!UI.flash.finished) { UI.flash.flipped = !UI.flash.flipped; APP.renderModal(); } }
      else if (!typing && e.key === "ArrowRight") { e.preventDefault(); if (!UI.flash.finished) APP.flashAnswer(true); }
      else if (!typing && e.key === "ArrowLeft") { e.preventDefault(); if (!UI.flash.finished) APP.flashAnswer(false); }
      return;
    }

    const qz = UI.quiz;
    if (qz && !qz.finished) {
      const q = qz.items[qz.idx];
      if (e.target && e.target.id === "q-input") {
        if (e.key === "Enter") {
          e.preventDefault();
          if (qz.checked) APP.nextQuestion();
          else APP.submitAnswer(e.target.value);
        }
        return;
      }
      if (e.key === "Enter" && qz.checked) { e.preventDefault(); APP.nextQuestion(); return; }
      if (!typing && q.type === "choice" && !qz.checked && /^[1-9]$/.test(e.key)) {
        const i = Number(e.key) - 1;
        if (i < q.options.length) { e.preventDefault(); APP.submitAnswer(i); }
      }
      return;
    }

    if (e.key === "Escape") stopAll();
  });

  /* ---------- hashchange ---------- */
  window.addEventListener("hashchange", function () {
    stopAll();
    UI.quiz = UI.quiz && false;
    UI.roleShow = false;
    if (UI.flash) UI.flash = null;
    APP.render();
  });

  /* ---------- запуск ---------- */
  if (!location.hash) {
    try { history.replaceState(null, "", "#/dash"); } catch (err) { location.hash = "#/dash"; }
  }
  UI.showRu = S.state.settings.showRu !== false;
  APP.render();

  // при возврате к вкладке голоса могут догрузиться
  if (window.speechSynthesis && "onvoiceschanged" in window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = function () { S.reloadVoices(); };
  }
})();
