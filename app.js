// ============================================================
//  ИНТЕРАКТИВНАЯ LMS-ПЛАТФОРМА «ARDUINO LAB»
//  Модули + круговые кольца прогресса + кружки заданий + 6W + тесты
// ============================================================

(function () {
  const STORE_KEY = "arduino_lab_lms_v2";
  const modules = window.COURSE_MODULES || [];

  let state = loadState();
  let activeModuleIdx = 0;
  let activeFilter = "all"; // "all" | "todo"
  let activeTrack = "scratch"; // "scratch" | "python"
  let openTask = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      return raw ? JSON.parse(raw) : { scores: {} };
    } catch {
      return { scores: {} };
    }
  }

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
  }

  function getTaskScore(task) {
    return Math.min(task.total, state.scores[task.id] || 0);
  }

  function isTaskDone(task) {
    return getTaskScore(task) >= task.total;
  }

  function getAllTasks() {
    const out = [];
    modules.forEach(m => m.lessons.forEach(l => l.tasks.forEach(t => out.push({ mod: m, task: t }))));
    return out;
  }

  function calcTotalXp() {
    let xp = 0;
    getAllTasks().forEach(({ task }) => {
      const sc = getTaskScore(task);
      if (sc > 0) xp += Math.round((sc / task.total) * task.xp);
    });
    return xp;
  }

  function getModuleProgress(mod) {
    let done = 0, total = 0;
    mod.lessons.forEach(l => l.tasks.forEach(t => {
      total += t.total;
      done += getTaskScore(t);
    }));
    return total ? done / total : 0;
  }

  function makeRingSvg(ratio) {
    const r = 9;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - ratio);
    const stroke = ratio > 0 ? "#10b981" : "#cbd5e1";
    return `
      <svg class="ring-svg" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="3.2"/>
        <circle cx="12" cy="12" r="${r}" fill="none" stroke="${stroke}" stroke-width="3.2"
          stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" stroke-linecap="round"/>
      </svg>
    `;
  }

  // ==================== HEADER & PAGES ====================
  function updateHeader() {
    const xp = calcTotalXp();
    document.getElementById("header-xp").textContent = `${xp} XP`;
    renderHallOfFame(xp);
  }

  document.querySelectorAll(".top-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".top-tab").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("page-" + btn.dataset.page).classList.add("active");
    });
  });

  document.querySelectorAll(".track-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeTrack = btn.dataset.track;
      document.querySelectorAll(".track-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      if (openTask) renderTaskView(openTask);
    });
  });

  // ==================== SIDEBAR MODULES ====================
  function renderSidebar() {
    const list = document.getElementById("modules-list");
    list.innerHTML = "";
    modules.forEach((m, idx) => {
      const btn = document.createElement("button");
      btn.className = "mod-btn" + (idx === activeModuleIdx ? " active" : "");
      btn.innerHTML = `${makeRingSvg(getModuleProgress(m))}<span>${m.number}. ${m.title}</span>`;
      btn.addEventListener("click", () => {
        activeModuleIdx = idx;
        closeTask();
        renderSidebar();
        renderModuleMap();
      });
      list.appendChild(btn);
    });
  }

  // ==================== MODULE MAP (CIRCULAR NODES) ====================
  function iconSymbol(task) {
    if (isTaskDone(task)) return "✓";
    if (task.icon === "doc") return "📄";
    if (task.icon === "chip") return "🔌";
    if (task.icon === "star") return "★";
    return task.icon || "1";
  }

  function renderModuleMap() {
    const mod = modules[activeModuleIdx];
    if (!mod) return;
    document.getElementById("mod-title").textContent = `${mod.number}. ${mod.title}`;
    document.getElementById("mod-subtitle").textContent = mod.subtitle;

    let allCount = 0, todoCount = 0;
    mod.lessons.forEach(l => l.tasks.forEach(t => {
      allCount++;
      if (!isTaskDone(t)) todoCount++;
    }));
    document.getElementById("cnt-all").textContent = allCount;
    document.getElementById("cnt-todo").textContent = todoCount;

    const container = document.getElementById("lessons-container");
    container.innerHTML = "";

    mod.lessons.forEach(lesson => {
      const visibleTasks = lesson.tasks.filter(t => activeFilter === "all" || !isTaskDone(t));
      if (!visibleTasks.length) return;

      const group = document.createElement("div");
      group.className = "lesson-group";
      group.innerHTML = `<div class="lesson-group-title">${lesson.label}</div>`;
      const grid = document.createElement("div");
      grid.className = "task-nodes-grid";

      visibleTasks.forEach(task => {
        const sc = getTaskScore(task);
        const done = isTaskDone(task);
        const node = document.createElement("button");
        node.className = "task-node";
        const extraCls = done ? " done" : (task.kind === "bonus" || task.icon === "star" ? " bonus-style" : "");
        node.innerHTML = `
          <div class="node-circle-wrap">
            <div class="node-circle${extraCls}">${iconSymbol(task)}</div>
            <span class="node-counter">${sc}/${task.total}</span>
          </div>
          <div class="node-title">${task.title}</div>
        `;
        node.addEventListener("click", () => openTaskView(task));
        grid.appendChild(node);
      });

      group.appendChild(grid);
      container.appendChild(group);
    });

    if (!container.children.length) {
      container.innerHTML = `<p class="muted">🎉 Все задания этого модуля решены! Переходи к следующему модулю слева.</p>`;
    }
  }

  document.querySelectorAll(".filter-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderModuleMap();
    });
  });

  // ==================== TASK DETAIL VIEW ====================
  function openTaskView(task) {
    openTask = task;
    document.getElementById("module-map-view").classList.add("hidden");
    document.getElementById("task-detail-view").classList.remove("hidden");
    renderTaskView(task);
  }

  function closeTask() {
    openTask = null;
    document.getElementById("task-detail-view").classList.add("hidden");
    document.getElementById("module-map-view").classList.remove("hidden");
  }

  document.getElementById("btn-back-module").addEventListener("click", () => {
    closeTask();
    renderSidebar();
    renderModuleMap();
  });

  function updateScoreChip(task) {
    document.getElementById("task-score-chip").textContent = `${getTaskScore(task)}/${task.total}`;
  }

  function setTaskProgress(task, value) {
    state.scores[task.id] = Math.max(state.scores[task.id] || 0, Math.min(task.total, value));
    saveState();
    updateScoreChip(task);
    updateHeader();
    renderSidebar();
  }

  function buildAiPrompt(task, forAgy) {
    const mod = modules[activeModuleIdx];
    const trackText = activeTrack === "python"
      ? "Я уже учил Python, помоги связать это с C++ для Arduino."
      : "Я учил Scratch, объясняй через цветные блоки Tinkercad, а потом показывай код.";
    const intro = forAgy
      ? "Прочитай файл INSTRUKCIYA_DLYA_ANTIGRAVITY_BRATA.md и работай по нему.\n"
      : "Привет! Я учусь электронике и Arduino (10–14 лет). Объясняй коротко и понятно на русском, при схемах указывай точные дырочки макетки и помни про разрыв шины питания на макетке между 25 и 30 столбцом.\n";
    return `${intro}${trackText}\nМодуль: ${mod.title}\nЗадание: ${task.title}\n\nПомоги мне разобраться или проверить мою схему (прикрепляю скрин/фото): `;
  }

  function renderTaskView(task) {
    document.getElementById("task-title").textContent = task.title;
    updateScoreChip(task);
    const body = document.getElementById("task-body");
    const toast = document.getElementById("task-toast");
    toast.textContent = "";
    body.innerHTML = "";

    const completeBtn = document.getElementById("btn-complete-task");
    completeBtn.style.display = (task.kind === "quiz" || task.contentType === "checklist-lesson") ? "none" : "inline-flex";
    completeBtn.textContent = isTaskDone(task) ? "Задание выполнено ✓ (Вернуться)" : "Завершить задание ✓";
    completeBtn.onclick = () => {
      setTaskProgress(task, task.total);
      closeTask();
      renderSidebar();
      renderModuleMap();
    };

    // 1. 6W Theory
    if (task.contentType === "six-w") {
      body.innerHTML = `
        <div class="sixw-grid">
          ${task.sixW.map(c => `
            <div class="sixw-card" style="border-top-color:${c.color}">
              <div class="sixw-q" style="color:${c.color}">${c.q}</div>
              <h4>${c.title}</h4>
              <p>${c.text}</p>
            </div>
          `).join("")}
        </div>
        <h3>🚀 Почему этот курс идеален после Scratch, Python и ГеймДизайна?</h3>
        <div class="bridges-grid">
          ${task.bridges.map(b => `
            <div class="bridge-card">
              <div style="font-size:1.5rem">${b.icon}</div>
              <h4>${b.title}</h4>
              <p>${b.text}</p>
            </div>
          `).join("")}
        </div>
      `;
    }

    // 2. Controllers
    else if (task.contentType === "controllers") {
      body.innerHTML = `
        <div class="ctrl-grid">
          ${task.controllers.map(c => `
            <div class="ctrl-card" style="border-left-color:${c.color}">
              <span class="ctrl-tag">${c.tag}</span>
              <h4 style="margin:4px 0">${c.name}</h4>
              <div style="font-size:0.82rem;font-weight:700;color:#475569;margin-bottom:6px;">${c.pins}</div>
              <p style="margin:0;font-size:0.88rem;color:#334155;">${c.bestFor}</p>
            </div>
          `).join("")}
        </div>
        <div class="hint-bar" style="margin-top:16px;">💡 ${task.comparisonNote}</div>
      `;
    }

    // 3. Checklist bonus lesson
    else if (task.contentType === "checklist-lesson") {
      body.innerHTML = `<p class="muted" style="margin-bottom:14px;">${task.intro}</p>`;
      const checkedSet = new Set();
      const prevScore = getTaskScore(task);
      task.items.forEach((it, idx) => {
        const lbl = document.createElement("label");
        lbl.className = "safety-rule-card";
        const isChecked = idx < prevScore;
        if (isChecked) checkedSet.add(idx);
        lbl.innerHTML = `
          <input type="checkbox" ${isChecked ? "checked" : ""} />
          <div><strong>${it.title}</strong><div class="muted" style="font-size:0.86rem;">${it.desc}</div></div>
        `;
        lbl.querySelector("input").addEventListener("change", (e) => {
          if (e.target.checked) checkedSet.add(idx); else checkedSet.delete(idx);
          setTaskProgress(task, checkedSet.size);
          if (checkedSet.size === task.total) {
            toast.textContent = "🛡️ Отлично! Все 5 правил безопасности пройдены (+80 XP)!";
          }
        });
        body.appendChild(lbl);
      });
    }

    // 4. Circuit Practice (Tinkercad SVG)
    else if (task.contentType === "circuit") {
      const ld = task.lessonData;
      body.innerHTML = `
        <ul class="parts-list">${ld.parts.map(p => `<li>🧰 ${p}</li>`).join("")}</ul>
        <div class="step-pills" id="td-steps"></div>
        <div class="schematic-wrap" id="td-svg-mount"></div>
        <div class="hint-bar" id="td-hint">Наводи мышкой (или кликай) на любой провод или деталь — покажу точную дырочку!</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Откуда</th><th>Куда</th><th>Провод</th><th>Заметка</th></tr></thead>
            <tbody>${ld.pinTable.map(r => `<tr><td><strong>${r.from}</strong></td><td>${r.to}</td><td>${r.wire}</td><td>${r.note}</td></tr>`).join("")}</tbody>
          </table>
        </div>
      `;
      const hintEl = body.querySelector("#td-hint");
      const ctrl = window.renderTinkercadSchematic(
        body.querySelector("#td-svg-mount"),
        ld,
        (txt) => { hintEl.textContent = "💡 " + txt; }
      );
      const sw = body.querySelector("#td-steps");
      const allBtn = document.createElement("button");
      allBtn.className = "step-pill active";
      allBtn.textContent = "Все шаги";
      const btns = [allBtn];
      allBtn.addEventListener("click", () => {
        btns.forEach(b => b.classList.remove("active"));
        allBtn.classList.add("active");
        ctrl.setStep(0);
      });
      sw.appendChild(allBtn);
      ld.steps.forEach(st => {
        const b = document.createElement("button");
        b.className = "step-pill";
        b.textContent = st.label;
        b.addEventListener("click", () => {
          btns.forEach(x => x.classList.remove("active"));
          b.classList.add("active");
          ctrl.setStep(st.id);
        });
        btns.push(b);
        sw.appendChild(b);
      });
    }

    // 5. Code Bridge (Scratch Blocks OR Python -> Arduino C++)
    else if (task.contentType === "code-bridge") {
      const isPy = activeTrack === "python";
      const headerNote = isPy
        ? "Режим <strong>🐍 Python → C++</strong>: посмотри, как знакомые команды Python выглядят в Arduino C++!"
        : "Режим <strong>🧩 Scratch / Блоки</strong>: сначала собери цветные блоки в Tinkercad, потом переключи на <strong>Blocks + Text</strong>!";
      body.innerHTML = `
        <div class="hint-bar" style="margin-bottom:14px;">${headerNote}</div>
        ${task.blocks.map(b => `
          <div class="code-compare-row">
            <div class="left-pill" style="background:${isPy ? "#0f172a" : b.color};font-family:${isPy ? "Consolas,monospace" : "inherit"}">
              ${isPy ? b.py : b.scratch}
            </div>
            <div style="font-weight:800;text-align:center;color:#64748b;">➜</div>
            <div class="code-pill">${b.cpp}</div>
            <div class="block-exp">${b.explain}</div>
          </div>
        `).join("")}
        <div style="display:flex;justify-content:space-between;align-items:center;margin:16px 0 8px;flex-wrap:wrap;gap:8px;">
          <strong>💻 Полный код для Arduino IDE / Tinkercad (Text):</strong>
          <button class="btn btn-outline" id="btn-copy-sketch">📋 Скопировать код</button>
        </div>
        <pre><code></code></pre>
      `;
      body.querySelector("code").textContent = task.arduinoCode;
      body.querySelector("#btn-copy-sketch").onclick = async (e) => {
        await navigator.clipboard.writeText(task.arduinoCode);
        e.target.textContent = "✅ Скопировано!";
        setTimeout(() => { e.target.textContent = "📋 Скопировать код"; }, 1600);
      };
    }

    // 6. Multi-question Quiz
    else if (task.kind === "quiz") {
      const solved = new Set();
      task.questions.forEach((qObj, qIdx) => {
        const box = document.createElement("div");
        box.className = "quiz-item";
        box.innerHTML = `<h4>${qIdx + 1}. ${qObj.q}</h4><div class="quiz-opts"></div><div class="quiz-exp"></div>`;
        const optsEl = box.querySelector(".quiz-opts");
        const expEl = box.querySelector(".quiz-exp");

        qObj.options.forEach((optText, oIdx) => {
          const ob = document.createElement("button");
          ob.className = "quiz-opt";
          ob.textContent = optText;
          ob.addEventListener("click", () => {
            optsEl.querySelectorAll(".quiz-opt").forEach(x => x.classList.remove("correct", "wrong"));
            if (oIdx === qObj.correct) {
              ob.classList.add("correct");
              expEl.textContent = "✅ " + qObj.explain;
              solved.add(qIdx);
              setTaskProgress(task, solved.size);
              if (solved.size === task.total) {
                toast.textContent = `🏆 Тест сдан на пять (${task.total}/${task.total})! +${task.xp} XP!`;
              }
            } else {
              ob.classList.add("wrong");
              expEl.textContent = "Попробуй ещё раз — подумай внимательно 😉";
            }
          });
          optsEl.appendChild(ob);
        });
        body.appendChild(box);
      });
    }

    // AI Help Buttons
    document.getElementById("task-ask-gemini").onclick = async () => {
      try { await navigator.clipboard.writeText(buildAiPrompt(task, false)); } catch {}
      toast.textContent = "✅ Вопрос скопирован! Открываю бесплатный Google Gemini — нажми Ctrl+V.";
      window.open("https://gemini.google.com/app", "_blank", "noopener");
    };
    document.getElementById("task-copy-agy").onclick = async () => {
      try { await navigator.clipboard.writeText(buildAiPrompt(task, true)); } catch {}
      toast.textContent = "✅ Вопрос для Antigravity скопирован в буфер (Ctrl+V)!";
    };
  }

  // ==================== ЗАЛ СЛАВЫ ====================
  function renderHallOfFame(xp) {
    let rank = "Новичок 🌱";
    if (xp >= 150) rank = "Знаток 6W 💡";
    if (xp >= 400) rank = "Сборщик схем 🔧";
    if (xp >= 700) rank = "Мастер Tinkercad ⚡";
    if (xp >= 1000) rank = "Юный Инженер 🏆";
    document.getElementById("hall-rank").textContent = `${rank} • ${xp} XP`;

    const achs = [
      { icon: "🧠", title: "Мастер 6W", desc: "Пройти модуль 1 «Знакомство с Arduino»", ok: getModuleProgress(modules[0]) >= 1 },
      { icon: "🛡️", title: "Ничего не сгорит!", desc: "Отметить все 5 правил безопасности", ok: (state.scores["m1-safety-bonus"] || 0) >= 5 },
      { icon: "🚦", title: "Повелитель светофора", desc: "Завершить модуль 2 «Светофор»", ok: getModuleProgress(modules[1]) >= 1 },
      { icon: "🔔", title: "Мастер логики и звука", desc: "Завершить модуль 3 с кнопкой и пищалкой", ok: getModuleProgress(modules[2]) >= 1 },
      { icon: "🌈", title: "Создатель умного света", desc: "Завершить модуль 4 с RGB HW-479", ok: getModuleProgress(modules[3]) >= 1 }
    ];
    document.getElementById("achievements-grid").innerHTML = achs.map(a => `
      <div class="ach-card ${a.ok ? "unlocked" : ""}">
        <div class="ach-icon">${a.icon}</div>
        <div class="ach-title">${a.title}</div>
        <div class="ach-desc">${a.desc}</div>
      </div>
    `).join("");
  }

  // ==================== ЛАБОРАТОРИЯ (ТРЕНАЖЁР + РЕЗИСТОРЫ) ====================
  function buildBreadboardTrainer() {
    const wrap = document.getElementById("breadboard-trainer");
    const hint = document.getElementById("trainer-hint");
    const NS = "http://www.w3.org/2000/svg";
    const cols = 34, step = 22, startX = 50, W = 820, H = 260;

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
    rect(leftEnd + 2, 14, rightStart - leftEnd - 4, 34, "#fef08a", "#ca8a04", 3);

    const rowsY = { "-": 25, "+": 37, A: 68, B: 84, C: 100, D: 116, E: 132, F: 174, G: 190, H: 206, I: 222, J: 238 };
    const holes = [];
    const addHole = (cx, cy, group, desc) => {
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", cx); c.setAttribute("cy", cy); c.setAttribute("r", "4.3");
      c.setAttribute("fill", "#334155"); c.style.cursor = "pointer"; c.dataset.group = group;
      c.addEventListener("click", () => {
        holes.forEach(h => {
          const same = h.dataset.group === group;
          h.setAttribute("fill", same ? "#10b981" : "#334155");
          h.setAttribute("r", same ? "5.4" : "4.3");
        });
        hint.textContent = desc;
      });
      svg.appendChild(c); holes.push(c);
    };

    for (let c = 1; c <= cols; c++) {
      const x = startX + (c - 1) * step;
      const half = c <= splitCol ? "L" : "R";
      const halfName = c <= splitCol ? "ЛЕВОЙ половины" : "ПРАВОЙ половины";
      addHole(x, rowsY["-"], `neg-${half}`, `Синяя шина (−) ${halfName}: соединена до жёлтого разрыва посередине!`);
      addHole(x, rowsY["+"], `pos-${half}`, `Красная шина (+) ${halfName}: через жёлтый разрыв ток НЕ идёт без перемычки!`);
      ["A", "B", "C", "D", "E"].forEach(r => addHole(x, rowsY[r], `t-${c}`, `Столбец ${c}, верхняя половинка (A–E): соединены эти 5 дырочек!`));
      ["F", "G", "H", "I", "J"].forEach(r => addHole(x, rowsY[r], `b-${c}`, `Столбец ${c}, нижняя половинка (F–J): соединены эти 5 дырочек!`));
    }
  }

  const RES_DATA = {
    "220": { title: "220 Ом — защита светодиодов и подсветки LCD", bands: ["#ef4444", "#ef4444", "#7c2d12", "#ca8a04"], names: "Красный — Красный — Коричневый — Золотой" },
    "1000": { title: "1 кОм — контраст V0 экрана LCD и строки матрицы 8×8", bands: ["#7c2d12", "#0f172a", "#ef4444", "#ca8a04"], names: "Коричневый — Чёрный — Красный — Золотой" },
    "10000": { title: "10 кОм — делитель напряжения для фоторезистора и датчиков", bands: ["#7c2d12", "#0f172a", "#f97316", "#ca8a04"], names: "Коричневый — Чёрный — Оранжевый — Золотой" }
  };

  function showResistor(val) {
    const info = RES_DATA[val];
    document.getElementById("res-visual").innerHTML = `
      <svg width="210" height="64" viewBox="0 0 210 64">
        <line x1="8" y1="32" x2="202" y2="32" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
        <rect x="44" y="12" width="122" height="40" rx="14" fill="#e7c697" stroke="#92400e" stroke-width="2"/>
        <rect x="64" y="13" width="12" height="38" fill="${info.bands[0]}"/>
        <rect x="88" y="13" width="12" height="38" fill="${info.bands[1]}"/>
        <rect x="112" y="13" width="12" height="38" fill="${info.bands[2]}"/>
        <rect x="142" y="13" width="10" height="38" fill="${info.bands[3]}"/>
      </svg>
      <div><strong>${info.title}</strong><div class="muted" style="font-size:0.88rem;">Полоски: ${info.names}</div></div>
    `;
  }

  document.querySelectorAll(".res-preset").forEach(b => b.addEventListener("click", () => showResistor(b.dataset.r)));

  // Boot
  renderSidebar();
  renderModuleMap();
  updateHeader();
  buildBreadboardTrainer();
  showResistor("220");
})();
