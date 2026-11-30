(() => {
  const EXAM_QUESTIONS_COUNT = 65;
  const PASS_PERCENTAGE = 75;
  const EXAM_DURATION_SECONDS = 90 * 60; // 90 minutos
  const HISTORY_STORAGE_KEY = "aws_cp_moodle_history_v1";
  const LETTERS = ["A", "B", "C", "D", "E", "F"];

  // Estado del intento actual
  let state = {
    mode: "exam", // "exam" | "practice"
    questions: [], // preguntas preparadas para este intento
    currentIndex: 0,
    answers: {}, // { [index]: number[] }
    flagged: new Set(),
    checkedInPractice: new Set(),
    secondsLeft: EXAM_DURATION_SECONDS,
    timerId: null,
    startedAt: null,
    elapsedSeconds: 0,
    lastResult: null
  };

  // Referencias DOM
  const views = {
    home: document.getElementById("view-home"),
    quiz: document.getElementById("view-quiz"),
    summary: document.getElementById("view-summary"),
    results: document.getElementById("view-results")
  };

  // Utilidades
  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
  }

  function arraysEqualSorted(a = [], b = []) {
    if (a.length !== b.length) return false;
    const sa = [...a].sort((x, y) => x - y);
    const sb = [...b].sort((x, y) => x - y);
    return sa.every((val, idx) => val === sb[idx]);
  }

  function showView(name) {
    Object.values(views).forEach((v) => v.classList.remove("active"));
    views[name].classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== INICIALIZACIÓN HOME ====================
  function initHome() {
    const bankSize = (window.QUESTION_BANK || []).length;
    const quizSize = Math.min(EXAM_QUESTIONS_COUNT, bankSize);
    document.getElementById("bank-count-pill").textContent = `Banco: ${bankSize} preguntas`;
    document.getElementById("home-bank-size").textContent = bankSize;
    document.getElementById("home-total-q").textContent = quizSize;

    // Selector visual de modo
    document.querySelectorAll('input[name="quiz-mode"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        document.getElementById("label-mode-exam").classList.toggle("selected", radio.value === "exam" && radio.checked);
        document.getElementById("label-mode-practice").classList.toggle("selected", radio.value === "practice" && radio.checked);
      });
    });

    document.getElementById("btn-start-quiz").addEventListener("click", startQuiz);
    document.getElementById("btn-clear-history").addEventListener("click", () => {
      if (confirm("¿Deseas borrar todo el historial de intentos?")) {
        localStorage.removeItem(HISTORY_STORAGE_KEY);
        renderHistory();
      }
    });

    renderHistory();
  }

  function renderHistory() {
    const container = document.getElementById("history-container");
    const clearBtn = document.getElementById("btn-clear-history");
    const history = JSON.parse(localStorage.getItem(HISTORY_STORAGE_KEY) || "[]");

    if (!history.length) {
      container.innerHTML = '<p class="muted empty-msg">Aún no has completado ningún intento.</p>';
      clearBtn.style.display = "none";
      return;
    }

    clearBtn.style.display = "inline-flex";
    const rows = history
      .map((item, idx) => {
        const badge = item.passed
          ? '<span class="review-status-ok">✔ Aprobado</span>'
          : '<span class="review-status-bad">✘ No aprobado</span>';
        const modeLabel = item.mode === "exam" ? "Examen" : "Práctica";
        return `
          <tr>
            <td>#${history.length - idx}</td>
            <td>${item.date}</td>
            <td>${modeLabel}</td>
            <td><strong>${item.correct} / ${item.total}</strong> (${item.percentage.toFixed(1)}%)</td>
            <td>${formatTime(item.elapsedSeconds)}</td>
            <td>${badge}</td>
          </tr>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="table-wrap">
        <table class="moodle-table">
          <thead>
            <tr>
              <th>Intento</th>
              <th>Fecha</th>
              <th>Modo</th>
              <th>Puntaje</th>
              <th>Tiempo</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  // ==================== INICIAR INTENTO ====================
  function prepareQuestions(shuffleQ, shuffleOpts) {
    const bank = window.QUESTION_BANK || [];
    let selected = shuffleQ ? shuffleArray(bank) : [...bank];
    selected = selected.slice(0, Math.min(EXAM_QUESTIONS_COUNT, selected.length));

    return selected.map((q) => {
      const optionObjs = q.options.map((text, idx) => ({
        text,
        isCorrect: q.correct.includes(idx)
      }));
      const finalOpts = shuffleOpts ? shuffleArray(optionObjs) : optionObjs;
      const newCorrect = finalOpts
        .map((o, idx) => (o.isCorrect ? idx : -1))
        .filter((idx) => idx !== -1);

      return {
        id: q.id,
        question: q.question,
        options: finalOpts.map((o) => o.text),
        correct: newCorrect,
        multiple: q.multiple || newCorrect.length > 1,
        explanation: q.explanation || ""
      };
    });
  }

  function startQuiz() {
    const mode = document.querySelector('input[name="quiz-mode"]:checked').value;
    const shuffleQ = document.getElementById("opt-shuffle-questions").checked;
    const shuffleOpts = document.getElementById("opt-shuffle-options").checked;

    clearTimer();
    state = {
      mode,
      questions: prepareQuestions(shuffleQ, shuffleOpts),
      currentIndex: 0,
      answers: {},
      flagged: new Set(),
      checkedInPractice: new Set(),
      secondsLeft: EXAM_DURATION_SECONDS,
      timerId: null,
      startedAt: Date.now(),
      elapsedSeconds: 0,
      lastResult: null
    };

    const timerBox = document.getElementById("timer-box");
    timerBox.classList.remove("warning", "danger");
    if (mode === "exam") {
      timerBox.style.display = "block";
      document.getElementById("timer-display").textContent = formatTime(state.secondsLeft);
      startTimer();
    } else {
      timerBox.style.display = "none";
    }

    buildNavGrid();
    renderQuestion();
    showView("quiz");
  }

  function startTimer() {
    clearTimer();
    state.timerId = setInterval(() => {
      state.secondsLeft -= 1;
      const display = document.getElementById("timer-display");
      const box = document.getElementById("timer-box");
      display.textContent = formatTime(state.secondsLeft);

      if (state.secondsLeft <= 300) {
        box.classList.add("danger");
        box.classList.remove("warning");
      } else if (state.secondsLeft <= 600) {
        box.classList.add("warning");
      }

      if (state.secondsLeft <= 0) {
        clearTimer();
        alert("El tiempo del simulacro (90 minutos) ha finalizado. Se enviarán tus respuestas automáticamente.");
        finishAndGrade();
      }
    }, 1000);
  }

  function clearTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  // ==================== RENDER PREGUNTA Y NAVEGACIÓN ====================
  function buildNavGrid() {
    const grid = document.getElementById("nav-grid");
    grid.innerHTML = "";
    state.questions.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-cell";
      btn.textContent = idx + 1;
      btn.dataset.index = idx;
      btn.addEventListener("click", () => {
        state.currentIndex = idx;
        renderQuestion();
      });
      grid.appendChild(btn);
    });
    updateNavGrid();
  }

  function updateNavGrid() {
    const cells = document.querySelectorAll("#nav-grid .nav-cell");
    let answeredCount = 0;

    cells.forEach((cell, idx) => {
      const ans = state.answers[idx] || [];
      const isAnswered = ans.length > 0;
      if (isAnswered) answeredCount++;

      cell.classList.toggle("current", idx === state.currentIndex);
      cell.classList.toggle("answered", isAnswered);
      cell.classList.toggle("flagged", state.flagged.has(idx));
    });

    document.getElementById("nav-answered-count").textContent =
      `${answeredCount} / ${state.questions.length} respondidas`;
  }

  function renderQuestion() {
    const idx = state.currentIndex;
    const q = state.questions[idx];
    const selected = state.answers[idx] || [];
    const isFlagged = state.flagged.has(idx);
    const isCheckedPractice = state.mode === "practice" && state.checkedInPractice.has(idx);

    // Metadatos izquierda
    document.getElementById("q-number").textContent = idx + 1;
    document.getElementById("q-status-text").textContent =
      selected.length > 0 ? "Respuesta guardada" : "Sin responder aún";

    const flagBtn = document.getElementById("btn-flag");
    flagBtn.classList.toggle("flagged", isFlagged);
    document.getElementById("btn-flag-text").textContent = isFlagged
      ? "Quitar bandera"
      : "Marcar pregunta";

    // Badges
    const badgeRow = document.getElementById("q-badge-row");
    badgeRow.innerHTML = q.multiple
      ? `<span class="badge-multi">Seleccione ${q.correct.length} opciones</span>`
      : "";

    // Texto de pregunta
    document.getElementById("q-text").textContent = q.question;

    // Opciones
    const optionsEl = document.getElementById("q-options");
    optionsEl.innerHTML = "";
    const inputType = q.multiple ? "checkbox" : "radio";

    q.options.forEach((optText, optIdx) => {
      const label = document.createElement("label");
      label.className = "option-item";
      const isSelected = selected.includes(optIdx);
      if (isSelected) label.classList.add("selected");

      if (isCheckedPractice) {
        if (q.correct.includes(optIdx)) {
          label.classList.add("correct-highlight");
        } else if (isSelected && !q.correct.includes(optIdx)) {
          label.classList.add("incorrect-highlight");
        }
      }

      const input = document.createElement("input");
      input.type = inputType;
      input.name = `q-${idx}`;
      input.value = optIdx;
      input.checked = isSelected;
      input.addEventListener("change", () => handleSelectOption(idx, optIdx, q.multiple));

      const letterSpan = document.createElement("span");
      letterSpan.className = "option-letter";
      letterSpan.textContent = `${LETTERS[optIdx]}.`;

      const textSpan = document.createElement("span");
      textSpan.textContent = optText;

      label.appendChild(input);
      label.appendChild(letterSpan);
      label.appendChild(textSpan);
      optionsEl.appendChild(label);
    });

    // Barra y feedback de Modo Práctica
    const practiceBar = document.getElementById("practice-bar");
    const feedbackBox = document.getElementById("practice-feedback");
    if (state.mode === "practice") {
      practiceBar.style.display = "block";
      if (isCheckedPractice) {
        const isCorrect = arraysEqualSorted(selected, q.correct);
        feedbackBox.style.display = "block";
        feedbackBox.className = `feedback-box ${isCorrect ? "correct" : "incorrect"}`;
        const correctLetters = q.correct.map((i) => LETTERS[i]).join(", ");
        feedbackBox.innerHTML = `
          <strong>${isCorrect ? "✔ ¡Respuesta correcta!" : `✘ Respuesta incorrecta. Correcta: ${correctLetters}`}</strong>
          <p style="margin-top:6px;">${q.explanation}</p>
        `;
      } else {
        feedbackBox.style.display = "none";
      }
    } else {
      practiceBar.style.display = "none";
      feedbackBox.style.display = "none";
    }

    // Botones inferior
    document.getElementById("btn-prev").disabled = idx === 0;
    const nextBtn = document.getElementById("btn-next");
    nextBtn.textContent =
      idx === state.questions.length - 1 ? "Terminar intento →" : "Siguiente página →";
    document.getElementById("q-progress-text").textContent =
      `Pregunta ${idx + 1} de ${state.questions.length}`;

    updateNavGrid();
  }

  function handleSelectOption(qIdx, optIdx, isMultiple) {
    if (isMultiple) {
      const current = new Set(state.answers[qIdx] || []);
      if (current.has(optIdx)) {
        current.delete(optIdx);
      } else {
        current.add(optIdx);
      }
      state.answers[qIdx] = Array.from(current);
    } else {
      state.answers[qIdx] = [optIdx];
    }
    state.checkedInPractice.delete(qIdx);
    renderQuestion();
  }

  // ==================== RESUMEN DEL INTENTO ====================
  function openSummary() {
    const tbody = document.getElementById("summary-tbody");
    tbody.innerHTML = "";
    let answered = 0;
    let flagged = 0;

    state.questions.forEach((_, idx) => {
      const isAns = (state.answers[idx] || []).length > 0;
      const isFlag = state.flagged.has(idx);
      if (isAns) answered++;
      if (isFlag) flagged++;

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>Pregunta ${idx + 1}</strong></td>
        <td>${isAns ? "Respuesta guardada" : '<span class="muted">Sin responder aún</span>'}</td>
        <td>${isFlag ? "⚑ Marcada" : "—"}</td>
        <td><button type="button" class="btn btn-secondary btn-sm" data-goto="${idx}">Ir a pregunta</button></td>
      `;
      tr.querySelector("button").addEventListener("click", () => {
        state.currentIndex = idx;
        renderQuestion();
        showView("quiz");
      });
      tbody.appendChild(tr);
    });

    document.getElementById("sum-answered").textContent = `${answered} respondidas`;
    document.getElementById("sum-unanswered").textContent = `${state.questions.length - answered} sin responder`;
    document.getElementById("sum-flagged").textContent = `${flagged} marcadas`;

    showView("summary");
  }

  // ==================== CALIFICACIÓN Y RESULTADOS ====================
  function finishAndGrade() {
    clearTimer();
    const total = state.questions.length;
    state.elapsedSeconds = Math.floor((Date.now() - state.startedAt) / 1000);

    let correctCount = 0;
    const details = state.questions.map((q, idx) => {
      const userAns = state.answers[idx] || [];
      const isCorrect = arraysEqualSorted(userAns, q.correct);
      if (isCorrect) correctCount++;
      return {
        index: idx,
        question: q,
        userAns,
        isCorrect,
        isFlagged: state.flagged.has(idx)
      };
    });

    const percentage = total > 0 ? (correctCount / total) * 100 : 0;
    const passed = percentage >= PASS_PERCENTAGE;

    state.lastResult = {
      total,
      correctCount,
      percentage,
      passed,
      elapsedSeconds: state.elapsedSeconds,
      details
    };

    // Guardar en historial
    const history = JSON.parse(localStorage.getItem(HISTORY_STORAGE_KEY) || "[]");
    history.unshift({
      date: new Date().toLocaleString("es-ES", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }),
      mode: state.mode,
      correct: correctCount,
      total,
      percentage,
      passed,
      elapsedSeconds: state.elapsedSeconds
    });
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history.slice(0, 20)));

    renderResults();
    showView("results");
  }

  function renderResults() {
    const r = state.lastResult;
    const banner = document.getElementById("results-banner");
    banner.classList.remove("passed", "failed");
    banner.classList.add(r.passed ? "passed" : "failed");

    document.getElementById("results-status-badge").textContent = r.passed ? "APROBADO" : "NO APROBADO";
    document.getElementById("results-headline").textContent = r.passed
      ? "¡Felicidades! Has superado el 75% requerido"
      : "No alcanzaste el 75% mínimo requerido";
    document.getElementById("results-subtext").textContent = r.passed
      ? "Excelente desempeño. Revisa las explicaciones abajo para reforzar tus conocimientos."
      : "Revisa las preguntas incorrectas abajo y vuelve a intentarlo para mejorar tu puntaje.";

    document.getElementById("res-percentage").textContent = `${r.percentage.toFixed(1)}%`;
    document.getElementById("res-score").textContent = `${r.correctCount} / ${r.total}`;
    document.getElementById("res-time").textContent = formatTime(r.elapsedSeconds);
    document.getElementById("res-bar-fill").style.width = `${Math.min(100, r.percentage)}%`;

    // Reset filtro a "Todas"
    document.querySelectorAll("#review-filters .filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === "all");
    });
    renderReviewList("all");
  }

  function renderReviewList(filter) {
    const container = document.getElementById("review-list");
    const items = state.lastResult.details.filter((d) => {
      if (filter === "incorrect") return !d.isCorrect;
      if (filter === "correct") return d.isCorrect;
      if (filter === "flagged") return d.isFlagged;
      return true;
    });

    if (!items.length) {
      container.innerHTML = '<p class="muted">No hay preguntas en esta categoría.</p>';
      return;
    }

    container.innerHTML = items
      .map((d) => {
        const optsHtml = d.question.options
          .map((optText, i) => {
            const isCorrect = d.question.correct.includes(i);
            const isChosen = d.userAns.includes(i);
            let cls = "review-opt";
            let tag = "";
            if (isCorrect) {
              cls += " opt-correct";
              tag = isChosen ? " ✔ (Tu respuesta — Correcta)" : " ✔ (Respuesta correcta)";
            } else if (isChosen) {
              cls += " opt-wrong";
              tag = " ✘ (Tu respuesta)";
            }
            return `<div class="${cls}"><strong>${LETTERS[i]}.</strong> ${optText}<span>${tag}</span></div>`;
          })
          .join("");

        return `
          <div class="review-item ${d.isCorrect ? "is-correct" : "is-incorrect"}">
            <div class="review-item-head">
              <span>Pregunta ${d.index + 1} ${d.isFlagged ? "⚑" : ""}</span>
              <span class="${d.isCorrect ? "review-status-ok" : "review-status-bad"}">
                ${d.isCorrect ? "✔ Correcta (1/1)" : "✘ Incorrecta (0/1)"}
              </span>
            </div>
            <div class="review-q-text">${d.question.question}</div>
            <div>${optsHtml}</div>
            ${
              d.question.explanation
                ? `<div class="review-explanation"><strong>Explicación:</strong> ${d.question.explanation}</div>`
                : ""
            }
          </div>
        `;
      })
      .join("");
  }

  // ==================== EVENTOS GLOBALES ====================
  function bindEvents() {
    document.getElementById("btn-prev").addEventListener("click", () => {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        renderQuestion();
      }
    });

    document.getElementById("btn-next").addEventListener("click", () => {
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
        renderQuestion();
      } else {
        openSummary();
      }
    });

    document.getElementById("btn-flag").addEventListener("click", () => {
      if (state.flagged.has(state.currentIndex)) {
        state.flagged.delete(state.currentIndex);
      } else {
        state.flagged.add(state.currentIndex);
      }
      renderQuestion();
    });

    document.getElementById("btn-check-answer").addEventListener("click", () => {
      const ans = state.answers[state.currentIndex] || [];
      if (!ans.length) {
        alert("Selecciona al menos una opción antes de comprobar.");
        return;
      }
      state.checkedInPractice.add(state.currentIndex);
      renderQuestion();
    });

    document.getElementById("btn-go-summary").addEventListener("click", openSummary);

    document.getElementById("btn-quit-quiz").addEventListener("click", () => {
      if (confirm("¿Seguro que deseas cancelar este intento? Se perderá el progreso actual.")) {
        clearTimer();
        renderHistory();
        showView("home");
      }
    });

    document.getElementById("btn-return-attempt").addEventListener("click", () => {
      showView("quiz");
    });

    document.getElementById("btn-submit-exam").addEventListener("click", () => {
      const unanswered = state.questions.length - Object.values(state.answers).filter((a) => a.length > 0).length;
      const msg =
        unanswered > 0
          ? `Tienes ${unanswered} pregunta(s) sin responder. ¿Deseas enviar todo y terminar de todas formas?`
          : "¿Confirmas que deseas enviar todo y terminar el intento?";
      if (confirm(msg)) {
        finishAndGrade();
      }
    });

    document.getElementById("btn-new-attempt").addEventListener("click", () => {
      renderHistory();
      showView("home");
    });

    document.getElementById("btn-back-home").addEventListener("click", () => {
      renderHistory();
      showView("home");
    });

    document.querySelectorAll("#review-filters .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#review-filters .filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderReviewList(btn.dataset.filter);
      });
    });
  }

  // Arrancar
  initHome();
  bindEvents();
})();
