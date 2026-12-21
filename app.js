// ============================================================
//  ГЛАВНАЯ ЛОГИКА САЙТА «АРДУИНО-ЛАБОРАТОРИЯ СТАСА»
// ============================================================

(function () {
  const STORAGE_KEY = "stas_arduino_progress_v1";
  const lessons = window.STAS_LESSONS || [];
  let currentLessonIdx = 0;
  let progress = loadProgress();

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { completed: [] };
    } catch {
      return { completed: [] };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {}
  }

  function updateXpHeader() {
    const totalXp = lessons.reduce((sum, l) => sum + (progress.completed.includes(l.id) ? l.xp : 0), 0);
    const maxXp = lessons.reduce((sum, l) => sum + l.xp, 0) || 1;
    const pct = Math.round((totalXp / maxXp) * 100);

    let rank = "Новичок 🌱";
    if (progress.completed.length >= 1) rank = "Сборщик схем 🔧";
    if (progress.completed.length >= 2) rank = "Мастер Tinkercad ⚡";
    if (progress.completed.length >= lessons.length) rank = "Юный Инженер 🏆";

    document.getElementById("rank-label").textContent = rank;
    document.getElementById("xp-bar").style.width = pct + "%";
    document.getElementById("xp-value").textContent = `${totalXp} XP`;
    document.getElementById("done-count").textContent = `${progress.completed.length}/${lessons.length} уроков`;
  }

  // ==================== ВКЛАДКИ ====================
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
    });
  });

  // ==================== РЕНДЕР УРОКОВ ====================
  function renderLessonPills() {
    const wrap = document.getElementById("lesson-pills");
    wrap.innerHTML = "";
    lessons.forEach((l, idx) => {
      const btn = document.createElement("button");
      btn.className = "lesson-pill" +
        (idx === currentLessonIdx ? " active" : "") +
        (progress.completed.includes(l.id) ? " done" : "");
      btn.textContent = `${l.number}. ${l.title}`;
      btn.addEventListener("click", () => {
        currentLessonIdx = idx;
        renderLessonPills();
        renderCurrentLesson();
      });
      wrap.appendChild(btn);
    });
  }

  function buildHelpPrompt(lesson, forAntigravity) {
    const pins = lesson.pinTable.map(r => `- ${r.from} -> ${r.to} (${r.wire})`).join("\n");
    const intro = forAntigravity
      ? "Прочитай файл INSTRUKCIYA_DLYA_ANTIGRAVITY_BRATA.md и работай строго по нему.\n"
      : "Привет! Я Стас, мне 11 лет, учусь собирать Arduino на русском языке.\nПравила для тебя: объясняй коротко и просто, рисуй схему как в Tinkercad (точная распиновка по дырочкам макетки), напоминай про безопасность и разрыв шины макетки между 25 и 30 столбцом.\n";
    return `${intro}\nЯ сейчас делаю «${lesson.badge}: ${lesson.title}».\nМои подключения по схеме:\n${pins}\n\nПомоги мне разобраться / проверить схему (сейчас прикреплю скрин Tinkercad или фото макетки): `;
  }

  function renderCurrentLesson() {
    const l = lessons[currentLessonIdx];
    if (!l) return;

    document.getElementById("l-badge").textContent = `${l.badge} • ${l.difficulty}`;
    document.getElementById("l-title").textContent = l.title;
    document.getElementById("l-subtitle").textContent = l.subtitle;

    // Parts
    const partsEl = document.getElementById("l-parts");
    partsEl.innerHTML = l.parts.map(p => `<li>${p}</li>`).join("");

    // Schematic
    const hintEl = document.getElementById("schematic-hint");
    hintEl.textContent = "Наводи мышкой (или кликай) на любой провод или деталь — покажу точную дырочку на макетке!";
    const ctrl = window.renderTinkercadSchematic(
      document.getElementById("schematic-mount"),
      l,
      (txt) => { hintEl.textContent = "💡 " + txt; }
    );

    const stepWrap = document.getElementById("step-pills");
    stepWrap.innerHTML = "";
    const allBtn = document.createElement("button");
    allBtn.className = "step-pill active";
    allBtn.textContent = "Все шаги";
    const stepBtns = [allBtn];
    allBtn.addEventListener("click", () => {
      stepBtns.forEach(b => b.classList.remove("active"));
      allBtn.classList.add("active");
      ctrl.setStep(0);
    });
    stepWrap.appendChild(allBtn);

    l.steps.forEach(st => {
      const sb = document.createElement("button");
      sb.className = "step-pill";
      sb.textContent = st.label;
      sb.addEventListener("click", () => {
        stepBtns.forEach(b => b.classList.remove("active"));
        sb.classList.add("active");
        ctrl.setStep(st.id);
        hintEl.textContent = `Показаны шаги до: «${st.label}». Наведи на провода для деталей!`;
      });
      stepBtns.push(sb);
      stepWrap.appendChild(sb);
    });

    // Pin Table
    document.getElementById("l-pintable").innerHTML = l.pinTable
      .map(r => `<tr><td><strong>${r.from}</strong></td><td>${r.to}</td><td>${r.wire}</td><td>${r.note}</td></tr>`)
      .join("");

    // Safety Checklist
    document.getElementById("l-checklist").innerHTML = l.safetyChecklist
      .map(item => `<label class="check-item"><input type="checkbox" /> <span>${item}</span></label>`)
      .join("");

    // Blocks -> Code
    document.getElementById("l-blocks").innerHTML = l.blocksToCode
      .map(b => `
        <div class="block-row">
          <div class="scratch-block" style="background:${b.blockColor}">${b.blockText}</div>
          <div class="arrow">➜</div>
          <div class="code-pill">${b.codeLine}</div>
          <div class="block-explain">${b.explain}</div>
        </div>
      `).join("");

    document.getElementById("l-code").textContent = l.arduinoCode;
    const copyCodeBtn = document.getElementById("copy-code-btn");
    copyCodeBtn.onclick = async () => {
      await navigator.clipboard.writeText(l.arduinoCode);
      copyCodeBtn.textContent = "✅ Скопировано!";
      setTimeout(() => { copyCodeBtn.textContent = "📋 Скопировать код"; }, 1800);
    };

    // Quiz
    document.getElementById("l-xp").textContent = l.xp;
    document.getElementById("l-quiz-q").textContent = l.quiz.question;
    const optsWrap = document.getElementById("l-quiz-opts");
    const fbEl = document.getElementById("l-quiz-fb");
    optsWrap.innerHTML = "";
    fbEl.textContent = progress.completed.includes(l.id) ? "✅ Ты уже прошёл этот урок! " + l.quiz.explanation : "";

    l.quiz.options.forEach((optText, i) => {
      const ob = document.createElement("button");
      ob.className = "quiz-opt";
      ob.textContent = optText;
      ob.addEventListener("click", () => {
        optsWrap.querySelectorAll(".quiz-opt").forEach(x => x.classList.remove("correct", "wrong"));
        if (i === l.quiz.correct) {
          ob.classList.add("correct");
          fbEl.textContent = "🎉 Верно! " + l.quiz.explanation;
          if (!progress.completed.includes(l.id)) {
            progress.completed.push(l.id);
            saveProgress();
            updateXpHeader();
            renderLessonPills();
          }
        } else {
          ob.classList.add("wrong");
          fbEl.textContent = "Почти! Попробуй подумать ещё раз 😉";
        }
      });
      optsWrap.appendChild(ob);
    });

    // Help Buttons
    const toast = document.getElementById("help-toast");
    toast.textContent = "";
    document.getElementById("btn-ask-gemini").onclick = async () => {
      const prompt = buildHelpPrompt(l, false);
      try { await navigator.clipboard.writeText(prompt); } catch {}
      toast.textContent = "✅ Промпт скопирован! Открываю Google Gemini — просто нажми Ctrl+V в чате.";
      window.open("https://gemini.google.com/app", "_blank", "noopener");
    };
    document.getElementById("btn-copy-agy").onclick = async () => {
      const prompt = buildHelpPrompt(l, true);
      try { await navigator.clipboard.writeText(prompt); } catch {}
      toast.textContent = "✅ Промпт для Antigravity скопирован в буфер — вставь его (Ctrl+V) в новом чате!";
    };
  }

  // ==================== ТРЕНАЖЁР МАКЕТКИ ====================
  function buildBreadboardTrainer() {
    const wrap = document.getElementById("breadboard-trainer");
    const hint = document.getElementById("trainer-hint");
    const NS = "http://www.w3.org/2000/svg";
    const cols = 34;
    const step = 22;
    const startX = 50;
    const W = 820, H = 260;

    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("class", "tc-svg");
    wrap.appendChild(svg);

    const rect = (x, y, w, h, fill, stroke = "none", rx = 6) => {
      const r = document.createElementNS(NS, "rect");
      r.setAttribute("x", x); r.setAttribute("y", y); r.setAttribute("width", w); r.setAttribute("height", h);
      r.setAttribute("fill", fill); r.setAttribute("stroke", stroke); r.setAttribute("rx", rx);
      svg.appendChild(r);
    };
    rect(4, 4, W - 8, H - 8, "#eef2f6", "#94a3b8", 12);
    rect(26, 146, W - 52, 16, "#cbd5e1", "none", 4);

    // Rail lines split at col 17 (illustrating center split clearly!)
    const splitCol = 17;
    const addLine = (x1, y1, x2, y2, color) => {
      const ln = document.createElementNS(NS, "line");
      ln.setAttribute("x1", x1); ln.setAttribute("y1", y1); ln.setAttribute("x2", x2); ln.setAttribute("y2", y2);
      ln.setAttribute("stroke", color); ln.setAttribute("stroke-width", "2.2");
      svg.appendChild(ln);
    };
    const leftEnd = startX + (splitCol - 1) * step + 6;
    const rightStart = startX + splitCol * step - 6;
    addLine(startX - 8, 18, leftEnd, 18, "#2563eb");
    addLine(startX - 8, 44, leftEnd, 44, "#ef4444");
    addLine(rightStart, 18, startX + (cols - 1) * step + 8, 18, "#2563eb");
    addLine(rightStart, 44, startX + (cols - 1) * step + 8, 44, "#ef4444");

    // Split marker
    rect(leftEnd + 2, 14, rightStart - leftEnd - 4, 34, "#fef08a", "#ca8a04", 3);

    const rowsY = {
      "-": 25, "+": 37,
      A: 68, B: 84, C: 100, D: 116, E: 132,
      F: 174, G: 190, H: 206, I: 222, J: 238
    };

    const holes = [];
    const addHole = (cx, cy, group, desc) => {
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", cx); c.setAttribute("cy", cy); c.setAttribute("r", "4.3");
      c.setAttribute("fill", "#334155");
      c.style.cursor = "pointer";
      c.dataset.group = group;
      c.addEventListener("click", () => {
        holes.forEach(h => {
          const same = h.dataset.group === group;
          h.setAttribute("fill", same ? "#22c55e" : "#334155");
          h.setAttribute("r", same ? "5.4" : "4.3");
        });
        hint.textContent = desc;
      });
      svg.appendChild(c);
      holes.push(c);
    };

    for (let c = 1; c <= cols; c++) {
      const x = startX + (c - 1) * step;
      const half = c <= splitCol ? "L" : "R";
      const halfName = c <= splitCol ? "ЛЕВОЙ половины" : "ПРАВОЙ половины";
      addHole(x, rowsY["-"], `rail-neg-${half}`, `Синяя шина (−) ${halfName}: все зелёные дырочки соединены, но через жёлтый разрыв посередине ток НЕ переходит без перемычки!`);
      addHole(x, rowsY["+"], `rail-pos-${half}`, `Красная шина (+) ${halfName}: все зелёные дырочки соединены, но правая и левая половины разделены разрывом!`);
      ["A", "B", "C", "D", "E"].forEach(r => {
        addHole(x, rowsY[r], `top-${c}`, `Столбец ${c}, верхняя половинка (A–E): соединены ТОЛЬКО эти 5 вертикальных дырочек — через канавку в F–J ток не проходит!`);
      });
      ["F", "G", "H", "I", "J"].forEach(r => {
        addHole(x, rowsY[r], `bot-${c}`, `Столбец ${c}, нижняя половинка (F–J): соединены ТОЛЬКО эти 5 вертикальных дырочек!`);
      });
    }
  }

  // ==================== ОПРЕДЕЛИТЕЛЬ РЕЗИСТОРОВ ====================
  const RES_DATA = {
    "220": {
      title: "220 Ом — защищает светодиоды и подсветку LCD",
      bands: ["#ef4444", "#ef4444", "#7c2d12", "#ca8a04"],
      names: "Красный — Красный — Коричневый — Золотой (или синий 5-полосный: красн-красн-чёрн-чёрн)"
    },
    "1000": {
      title: "1 кОм (1000 Ом) — контраст V0 на LCD и строки матрицы 8×8",
      bands: ["#7c2d12", "#0f172a", "#ef4444", "#ca8a04"],
      names: "Коричневый — Чёрный — Красный — Золотой (или синий 5-полосный: коричн-чёрн-чёрн-коричн)"
    },
    "10000": {
      title: "10 кОм (10 000 Ом) — делитель для фоторезистора и датчиков",
      bands: ["#7c2d12", "#0f172a", "#f97316", "#ca8a04"],
      names: "Коричневый — Чёрный — Оранжевый — Золотой (или синий 5-полосный: коричн-чёрн-чёрн-красн)"
    }
  };

  function showResistor(val) {
    const info = RES_DATA[val];
    const box = document.getElementById("res-visual");
    box.innerHTML = `
      <svg width="210" height="64" viewBox="0 0 210 64" aria-label="Резистор ${val} Ом">
        <line x1="8" y1="32" x2="202" y2="32" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
        <rect x="44" y="12" width="122" height="40" rx="14" fill="#e7c697" stroke="#92400e" stroke-width="2"/>
        <rect x="64" y="13" width="12" height="38" fill="${info.bands[0]}"/>
        <rect x="88" y="13" width="12" height="38" fill="${info.bands[1]}"/>
        <rect x="112" y="13" width="12" height="38" fill="${info.bands[2]}"/>
        <rect x="142" y="13" width="10" height="38" fill="${info.bands[3]}"/>
      </svg>
      <div>
        <div style="font-weight:800;font-size:1.05rem;">${info.title}</div>
        <div class="muted small" style="margin-top:4px;">Полоски: <strong>${info.names}</strong></div>
      </div>
    `;
  }

  document.querySelectorAll(".res-preset").forEach(btn => {
    btn.addEventListener("click", () => showResistor(btn.dataset.r));
  });

  // Init
  updateXpHeader();
  renderLessonPills();
  renderCurrentLesson();
  buildBreadboardTrainer();
  showResistor("220");
})();
