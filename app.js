// ============================================================
//  ARDUINOLAB V3.0 — ИНТЕРАКТИВНЫЙ ДВИЖОК УРОВНЕЙ + ДОКТОР СХЕМ
// ============================================================

(function () {
  const STORE_KEY = "arduino_lab_lms_v3";
  const modules = window.COURSE_MODULES || [];
  const bugs = window.CIRCUIT_BUGS || [];

  const UI_STR = {
    ru: {
      nav_course: "Курс", nav_lab: "Лаборатория", nav_hall: "Зал славы",
      course_sub: "От первых схем до умных гаджетов", open_tc: "🔌 Открыть Tinkercad ↗",
      filter_all: "Все задания", filter_todo: "Не решено", back_btn: "← К модулю",
      ask_gemini: "✨ Помощь в Gemini", ask_agy: "🚀 Для Antigravity",
      copy_link: "🔗 Копировать ссылку",
      turnin_png: "📸 Карточка результата (PNG)",
      lab_tab_doctor: "🩺 Доктор схем (12 кейсов)",
      lab_tab_errors: "🛠️ Переводчик ошибок C++",
      lab_tab_bb: "🧪 Макетка и Резисторы",
      doc_title: "🩺 Доктор схем — Найди ошибку до запуска в Tinkercad!",
      doc_sub: "В каждой схеме спрятана частая ошибка, из-за которой схема не работает или сгорает. Найди её!",
      bb_title: "🧪 Интерактивный тренажёр макетной платы (830 точек)",
      bb_sub: "Кликни по любой дырочке — зелёным подсветятся все контакты, соединённые с ней внутри!",
      res_title: "🎨 Определитель резисторов по цветным полоскам",
      hall_title: "🏆 Зал славы и достижения",
      hall_sub: "Проходи уроки, чини код и лечи схемы в «Докторе схем», чтобы открыть все значки!",
      next_stage: "Следующий уровень →", finish_task: "Завершить задание ✓",
      check_btn: "Проверить ответ ✓", reset_btn: "Сбросить",
      page_title: "ArduinoLab — Интерактивный курс электроники",
      theme_title: "Светлая / Тёмная тема",
      teacher_title: "Режим преподавателя",
      copy_task_title: "Скопировать прямую ссылку на задание",
      err_placeholder: "Например: expected ';', was not declared, redefinition, expected '}'...",
      trainer_hint_default: "Кликни на любую дырочку, чтобы увидеть, куда течёт ток!",
      track_scratch: "🧩 Scratch (Блоки)",
      track_python: "🐍 Python → C++",
      prog_full: "🎓 Полный курс (23)",
      prog_camp: "🏕️ Лагерь (10 ур.)",
      mentor_btn: "🆘 Не работает"
    },
    uk: {
      nav_course: "Курс", nav_lab: "Лабораторія", nav_hall: "Зал слави",
      course_sub: "Від перших схем до розумних гаджетів", open_tc: "🔌 Відкрити Tinkercad ↗",
      filter_all: "Усі завдання", filter_todo: "Не вирішено", back_btn: "← До модуля",
      ask_gemini: "✨ Допомога в Gemini", ask_agy: "🚀 Для Antigravity",
      copy_link: "🔗 Копіювати посилання",
      turnin_png: "📸 Картка результату (PNG)",
      lab_tab_doctor: "🩺 Доктор схем (12 кейсів)",
      lab_tab_errors: "🛠️ Перекладач помилок C++",
      lab_tab_bb: "🧪 Макетка і Резистори",
      doc_title: "🩺 Доктор схем — Знайди помилку до запуску в Tinkercad!",
      doc_sub: "У кожній схемі захована часта помилка, через яку схема не працює або згорає. Знайдеш її?",
      bb_title: "🧪 Інтерактивний тренажер макетної плати (830 точок)",
      bb_sub: "Клікни по будь-якому отвору — зеленим підсвітяться всі контакти, з'єднані з ним всередині!",
      res_title: "🎨 Визначник резисторів за кольоровими смужками",
      hall_title: "🏆 Зал слави та досягнення",
      hall_sub: "Проходь уроки, лагодь код і лікуй схеми в «Докторі схем», щоб відкрити всі значки!",
      next_stage: "Наступний рівень →", finish_task: "Завершити завдання ✓",
      check_btn: "Перевірити відповідь ✓", reset_btn: "Скинути",
      page_title: "ArduinoLab — Інтерактивний курс електроніки",
      theme_title: "Світла / Темна тема",
      teacher_title: "Режим викладача",
      copy_task_title: "Скопіювати пряме посилання на завдання",
      err_placeholder: "Наприклад: expected ';', was not declared, redefinition, expected '}'...",
      trainer_hint_default: "Клікни по будь-якому отвору, щоб побачити, куди тече струм!",
      track_scratch: "🧩 Scratch (Блоки)",
      track_python: "🐍 Python → C++",
      prog_full: "🎓 Повний курс (23)",
      prog_camp: "🏕️ Табір (10 ур.)",
      mentor_btn: "🆘 Не працює"
    }
  };

  const TRACK_KEY = "arduinolab_track_v8";
  const PROG_KEY = "arduinolab_program_v8";
  let lang = "ru";
  let track = "scratch";
  let program = "full"; // "full" (6 modules / 23 topics) | "camp" (5 days / 10 lessons)
  try {
    const stT = localStorage.getItem(TRACK_KEY);
    if (stT === "scratch" || stT === "python") track = stT;
    const stP = localStorage.getItem(PROG_KEY);
    if (stP === "full" || stP === "camp") program = stP;
  } catch {}
  let activeModuleIdx = 0;
  let activeCampDayIdx = 0;
  let activeFilter = "all";
  let activeLevel = "all";
  let openTask = null;
  let activeStageIdx = 0;
  let activeSlidesMode = false;
  let activeSlidesPart = "A";
  let activeBugIdx = 0;

  // ==================== GOOGLE SLIDES CONFIG HELPERS ====================
  function getFlatLessons() {
    const out = [];
    let num = 1;
    modules.forEach((mod, modIdx) => {
      (mod.lessons || []).forEach((lesson, lesIdx) => {
        const ruLbl = (lesson.label && typeof lesson.label === "object") ? (lesson.label.ru || "") : String(lesson.label || "");
        if (/^ПРАКТИКУМ СХЕМ/i.test(ruLbl.trim())) return;
        out.push({ modIdx, lesIdx, globalNum: num++, mod, lesson });
      });
    });
    return out;
  }

  function getLessonContextForTask(tk) {
    if (!tk) return null;
    const flat = getFlatLessons();
    for (const item of flat) {
      if ((item.lesson.tasks || []).some(x => x.id === tk.id)) return item;
    }
    return flat[0] || null;
  }

  function normalizeSlidesUrl(raw) {
    const s = String(raw || "").trim();
    if (!s || !/^https:\/\//i.test(s)) return "";
    // Graceful conversion if an /edit link is pasted instead of /embed
    if (/^https:\/\/docs\.google\.com\/presentation\/d\/[^/]+\/edit/i.test(s)) {
      return s.replace(/\/edit.*$/i, "/embed");
    }
    return s;
  }

  function getSlidesEmbedUrl(globalNum, part, curLang) {
    const cfg = window.SLIDES_CONFIG || {};
    const entry = cfg[globalNum];
    if (!entry) return "";
    const partObj = entry[part === "B" ? "B" : "A"];
    if (!partObj) return "";
    return normalizeSlidesUrl(partObj[curLang === "uk" ? "uk" : "ru"]);
  }

  function openLessonSlides(ctx, part = "A") {
    if (!ctx || !ctx.lesson || !ctx.lesson.tasks || !ctx.lesson.tasks.length) return;
    activeModuleIdx = ctx.modIdx;
    switchTopPage("course");
    renderSidebar();
    renderModuleMap();
    openTask = ctx.lesson.tasks[0];
    activeStageIdx = 0;
    activeSlidesMode = true;
    activeSlidesPart = (String(part || "A").toUpperCase() === "B") ? "B" : "A";
    document.getElementById("module-map-view").classList.add("hidden");
    document.getElementById("task-detail-view").classList.remove("hidden");
    renderOpenTask();
  }

  const CAMP_DAYS = [
    {
      day: 1,
      title: { ru: "День 1 • Старт и Маяк", uk: "День 1 • Старт і Маяк" },
      subtitle: { ru: "Знакомство с Arduino Uno (6W), макетная плата и первый мигающий Маяк!", uk: "Знайомство з Arduino Uno (6W), макетна плата та перший миготливий Маяк!" },
      picks: [{ m: 0, l: 0 }, { m: 0, l: 1 }]
    },
    {
      day: 2,
      title: { ru: "День 2 • Огни городка", uk: "День 2 • Вогні містечка" },
      subtitle: { ru: "Светофор на 3 светодиодах и плавный фонарь на ~ШИМ (PWM)!", uk: "Світлофор на 3 світлодіодах і плавний ліхтар на ~ШІМ (PWM)!" },
      picks: [{ m: 0, l: 2 }, { m: 0, l: 3 }]
    },
    {
      day: 3,
      title: { ru: "День 3 • Звук и Кнопка", uk: "День 3 • Звук і Кнопка" },
      subtitle: { ru: "Пассивный зуммер с мелодией и умная кнопка с условием if / else!", uk: "Пасивний зумер із мелодією та розумна кнопка з умовою if / else!" },
      picks: [{ m: 0, l: 4 }, { m: 1, l: 0 }]
    },
    {
      day: 4,
      title: { ru: "День 4 • Датчики и Ворота", uk: "День 4 • Датчики та Ворота" },
      subtitle: { ru: "Ночной фонарь с фоторезистором и шлагбаум на сервоприводе SG90!", uk: "Нічний ліхтар із фоторезистором і шлагбаум на сервоприводі SG90!" },
      picks: [{ m: 1, l: 2 }, { m: 2, l: 0 }]
    },
    {
      day: 5,
      title: { ru: "День 5 • Табло и 3D-финал", uk: "День 5 • Табло та 3D-фінал" },
      subtitle: { ru: "Экран LCD 1602 (I2C) + 3D-корпус в Tinkercad для 3D-принтера и Roblox!", uk: "Екран LCD 1602 (I2C) + 3D-корпус у Tinkercad для 3D-принтера та Roblox!" },
      picks: [{ m: 3, l: 1 }, { m: 5, l: 0 }]
    }
  ];

  function getCampLessons(dayObj) {
    const out = [];
    dayObj.picks.forEach(p => {
      const mod = modules[p.m];
      if (mod && mod.lessons && mod.lessons[p.l]) out.push(mod.lessons[p.l]);
    });
    return out;
  }

  function getCampDayProgress(dayObj) {
    let d = 0, tot = 0;
    getCampLessons(dayObj).forEach(l => l.tasks.forEach(tk => { tot += tk.stages.length; d += getTaskScore(tk); }));
    return tot ? d / tot : 0;
  }

  function localizeCircuitText(str) {
    if (!str || lang !== "uk") return str || "";
    const MAP = [
      ["Шаг ", "Крок "], ["Питание", "Живлення"], ["питание", "живлення"],
      ["Светодиод", "Світлодіод"], ["светодиод", "світлодіод"],
      ["Красный", "Червоний"], ["красный", "червоний"],
      ["Зелёный", "Зелений"], ["зелёный", "зелений"],
      ["Жёлтый", "Жовтий"], ["жёлтый", "жовтий"],
      ["Синий", "Синій"], ["синий", "синій"],
      ["Чёрный", "Чорний"], ["чёрный", "чорний"],
      ["Оранжевый", "Помаранчевий"], ["оранжевый", "помаранчевий"],
      ["Коричневый", "Коричневий"], ["коричневый", "коричневий"],
      ["Белый", "Білий"], ["белый", "білий"],
      ["Провод", "Дріт"], ["провод", "дріт"],
      ["Синяя шина", "Синя шина"], ["синяя шина", "синя шина"],
      ["Красная шина", "Червона шина"], ["красная шина", "червона шина"],
      ["Общий минус", "Спільний мінус"], ["общий минус", "спільний мінус"],
      ["Защита", "Захист"], ["защита", "захист"],
      ["Макетная плата", "Макетна плата"], ["макетная плата", "макетна плата"],
      ["Фонарь", "Ліхтар"], ["фонарь", "ліхтар"],
      ["Зуммер", "Зумер"], ["зуммер", "зумер"],
      ["Пищалка", "Пищалка"], ["Сервопривод", "Сервопривід"],
      ["Датчик движения", "Датчик руху"], ["Датчик газа", "Датчик газу"],
      ["Датчик почвы", "Датчик ґрунту"], ["Фоторезистор", "Фоторезистор"],
      ["Потенциометр", "Потенціометр"], ["Экран", "Екран"],
      ["Замыкаем цепь", "Замикаємо коло"], ["через канавку", "через канавку"],
      ["к резистору", "до резистора"], ["от пина", "від піна"],
      ["Сигнал", "Сигнал"], ["Напряжение", "Напруга"],
      ["Перемычки", "Перемички"], ["шт.", "шт."],
      ["(земля)", "(земля)"], ["кнопки", "кнопки"]
    ];
    let out = String(str);
    for (const [ru, uk] of MAP) out = out.split(ru).join(uk);
    return out;
  }

  let state = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      return raw ? JSON.parse(raw) : { stages: {}, bugs: {} };
    } catch { return { stages: {}, bugs: {} }; }
  }
  function saveState() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {} }

  const t = (obj) => (typeof obj === "string" ? obj : (obj[lang] || obj.ru || ""));
  const ui = (k) => UI_STR[lang][k] || k;

  function stageKey(task, sIdx) { return `${task.id}__${sIdx}`; }
  function isStageSolved(task, sIdx) { return !!state.stages[stageKey(task, sIdx)]; }
  function markStageSolved(task, sIdx) {
    state.stages[stageKey(task, sIdx)] = true;
    saveState();
    updateHeader();
    renderSidebar();
  }
  function getTaskScore(task) {
    let n = 0;
    task.stages.forEach((_, i) => { if (isStageSolved(task, i)) n++; });
    return n;
  }
  function isTaskDone(task) { return getTaskScore(task) >= task.stages.length; }

  function getModuleProgress(mod) {
    let d = 0, tot = 0;
    mod.lessons.forEach(l => l.tasks.forEach(tk => { tot += tk.stages.length; d += getTaskScore(tk); }));
    return tot ? d / tot : 0;
  }

  function calcXp() {
    let xp = 0;
    modules.forEach(m => m.lessons.forEach(l => l.tasks.forEach(tk => {
      const sc = getTaskScore(tk);
      if (sc) xp += Math.round((sc / tk.stages.length) * tk.xp);
    })));
    xp += Object.keys(state.bugs).length * 40;
    return xp;
  }

  let activeResVal = "220";

  function applyStaticI18n() {
    window.ARD_LANG = lang;
    document.documentElement.lang = lang;
    document.title = ui("page_title");
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = ui(el.dataset.i18n);
    });
    const themeBtn = document.getElementById("btn-theme-toggle");
    if (themeBtn) themeBtn.title = ui("theme_title");
    const teacherBtn = document.getElementById("btn-teacher-toggle");
    if (teacherBtn) teacherBtn.title = ui("teacher_title");
    const copyTaskBtn = document.getElementById("btn-copy-task-link");
    if (copyTaskBtn) copyTaskBtn.title = ui("copy_task_title");
    const errIn = document.getElementById("err-search-input");
    if (errIn) errIn.placeholder = ui("err_placeholder");
    const trHint = document.getElementById("trainer-hint");
    if (trHint) trHint.textContent = ui("trainer_hint_default");
  }

  function makeRingSvg(ratio) {
    const r = 9, circ = 2 * Math.PI * r, offset = circ * (1 - ratio);
    return `<svg class="ring-svg" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="3.2"/>
      <circle cx="12" cy="12" r="${r}" fill="none" stroke="${ratio > 0 ? "#10b981" : "#cbd5e1"}" stroke-width="3.2"
        stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" stroke-linecap="round"/>
    </svg>`;
  }

  function updateHeader() {
    const xp = calcXp();
    document.getElementById("header-xp").textContent = `${xp} XP`;
    renderHall(xp);
  }

  // ==================== NAVIGATION & SWITCHES ====================
  let activeLabTab = "doctor";

  function switchTopPage(pageName) {
    document.querySelectorAll(".top-tab").forEach(b => b.classList.toggle("active", b.dataset.page === pageName));
    document.querySelectorAll(".page").forEach(p => p.classList.toggle("active", p.id === "page-" + pageName));
    if (pageName === "course" && !openTask) {
      if (!activeLevel) activeLevel = "all";
      renderModuleMap();
    }
  }

  function switchLabTab(tabName) {
    activeLabTab = tabName;
    document.querySelectorAll("#lab-subtabs .level-pill").forEach(b => b.classList.toggle("active", b.dataset.labtab === tabName));
    ["doctor", "errors", "breadboard"].forEach(k => {
      const sec = document.getElementById("lab-sec-" + k);
      if (sec) sec.classList.toggle("hidden", k !== tabName);
    });
    if (tabName === "errors" && window.ArduinoLabV8) {
      const inp = document.getElementById("err-search-input");
      window.ArduinoLabV8.renderErrorTranslator(lang, inp ? inp.value : "");
    }
  }

  document.querySelectorAll(".top-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      switchTopPage(btn.dataset.page);
      if (btn.dataset.page === "lab") syncHash(`lab=${activeLabTab}${activeLabTab === "doctor" ? "&bug=" + (activeBugIdx + 1) : ""}`);
      else if (btn.dataset.page === "hall") syncHash("hall=1");
      else syncHash(`module=${modules[activeModuleIdx].number}`);
    });
  });

  document.querySelectorAll("#lab-subtabs .level-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      switchLabTab(btn.dataset.labtab);
      syncHash(`lab=${btn.dataset.labtab}${btn.dataset.labtab === "doctor" ? "&bug=" + (activeBugIdx + 1) : ""}`);
    });
  });

  function syncHash(h) {
    try { history.replaceState(null, "", "#" + h); } catch {}
  }

  function setLang(newLang) {
    lang = (newLang === "uk") ? "uk" : "ru";
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
    applyStaticI18n();
    renderSidebar();
    renderModuleMap();
    renderDoctor();
    updateHeader();
    showResistor(activeResVal);
    if (window.ArduinoLabV8) {
      const inp = document.getElementById("err-search-input");
      window.ArduinoLabV8.renderErrorTranslator(lang, inp ? inp.value : "");
    }
    if (openTask) renderOpenTask();
  }

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });

  function setTrack(newTrack) {
    track = (newTrack === "python") ? "python" : "scratch";
    try { localStorage.setItem(TRACK_KEY, track); } catch {}
    document.querySelectorAll(".track-btn").forEach(b => b.classList.toggle("active", b.dataset.track === track));
    renderTrackBanner();
    if (openTask) renderOpenTask();
  }

  function setProgram(newProg) {
    program = (newProg === "camp") ? "camp" : "full";
    try { localStorage.setItem(PROG_KEY, program); } catch {}
    document.querySelectorAll(".prog-btn").forEach(b => b.classList.toggle("active", b.dataset.program === program));
    closeTask();
    renderSidebar();
    renderModuleMap();
  }

  function renderTrackBanner() {
    const el = document.getElementById("track-banner");
    if (!el) return;
    el.className = "track-banner " + (track === "python" ? "mode-python" : "mode-scratch");
    if (track === "scratch") {
      el.innerHTML = lang === "uk"
        ? `<span>🧩 <strong>Режим Scratch (Блоки):</strong> у теорії й завданнях на першому плані візуальні блоки Tinkercad (код C++ — під спойлером).</span>`
        : `<span>🧩 <strong>Режим Scratch (Блоки):</strong> в теории и заданиях на первом плане визуальные блоки Tinkercad (код C++ — под спойлером).</span>`;
    } else {
      el.innerHTML = lang === "uk"
        ? `<span>🐍 <strong>Режим Python → C++:</strong> одразу відкритий код C++ із містками-аналогіями (<code>time.sleep → delay</code>, <code>{ }</code> замість відступів).</span>`
        : `<span>🐍 <strong>Режим Python → C++:</strong> сразу открыт код C++ с мостиками-аналогиями (<code>time.sleep → delay</code>, <code>{ }</code> вместо отступов).</span>`;
    }
  }

  document.querySelectorAll(".track-btn").forEach(btn => {
    btn.addEventListener("click", () => setTrack(btn.dataset.track));
  });

  document.querySelectorAll(".prog-btn").forEach(btn => {
    btn.addEventListener("click", () => setProgram(btn.dataset.program));
  });

  // ==================== SIDEBAR & MODULE MAP ====================
  function renderSidebar() {
    const list = document.getElementById("modules-list");
    list.innerHTML = "";
    if (program === "camp") {
      CAMP_DAYS.forEach((d, idx) => {
        const btn = document.createElement("button");
        btn.className = "mod-btn" + (idx === activeCampDayIdx ? " active" : "");
        btn.innerHTML = `${makeRingSvg(getCampDayProgress(d))}<span>${t(d.title)}</span>`;
        btn.addEventListener("click", () => {
          activeCampDayIdx = idx;
          closeTask();
          renderSidebar();
          renderModuleMap();
        });
        list.appendChild(btn);
      });
      return;
    }
    modules.forEach((m, idx) => {
      const btn = document.createElement("button");
      btn.className = "mod-btn" + (idx === activeModuleIdx ? " active" : "");
      btn.innerHTML = `${makeRingSvg(getModuleProgress(m))}<span>${m.number}. ${t(m.title)}</span>`;
      btn.addEventListener("click", () => {
        activeModuleIdx = idx;
        closeTask();
        renderSidebar();
        renderModuleMap();
      });
      list.appendChild(btn);
    });
  }

  function iconSymbol(task) {
    if (isTaskDone(task)) return "✓";
    if (task.icon === "doc") return "📄";
    if (task.icon === "chip") return "🔌";
    if (task.icon === "star") return "★";
    return task.icon || "1";
  }

  function getTaskLevel(tk) {
    if (tk.level) return tk.level;
    if (tk.kind === "bonus" || tk.icon === "star") return "pro";
    if (tk.kind === "theory") return "base";
    return tk.icon === "1" ? "base" : "mid";
  }

  function levelBadgeHtml(lvl) {
    const map = {
      base: { cls: "lvl-base", ru: "🟢 База", uk: "🟢 База" },
      mid:  { cls: "lvl-mid",  ru: "🟡 Средний", uk: "🟡 Середній" },
      pro:  { cls: "lvl-pro",  ru: "🔥 Профи", uk: "🔥 Профі" }
    };
    const m = map[lvl] || map.base;
    return `<span class="node-lvl-badge ${m.cls}">${lang === "uk" ? m.uk : m.ru}</span>`;
  }

  function renderModuleMap() {
    renderTrackBanner();
    const isCamp = program === "camp";
    const dayObj = CAMP_DAYS[activeCampDayIdx];
    const mod = modules[activeModuleIdx];
    const activeLessons = isCamp ? getCampLessons(dayObj) : mod.lessons;

    document.getElementById("mod-title").textContent = isCamp
      ? `🏕️ ${t(dayObj.title)}`
      : `${mod.number}. ${t(mod.title)}`;
    document.getElementById("mod-subtitle").textContent = isCamp ? t(dayObj.subtitle) : t(mod.subtitle);

    let allC = 0, todoC = 0;
    activeLessons.forEach(l => l.tasks.forEach(tk => { allC++; if (!isTaskDone(tk)) todoC++; }));
    document.getElementById("cnt-all").textContent = allC;
    document.getElementById("cnt-todo").textContent = todoC;

    // Update level filter labels for RU/UA
    const lvlLabels = lang === "uk"
      ? { all: "🎯 Усі", base: "🟢 База", mid: "🟡 Середній", pro: "🔥 Профі" }
      : { all: "🎯 Все", base: "🟢 База", mid: "🟡 Средний", pro: "🔥 Профи" };
    document.querySelectorAll(".level-pill").forEach(b => {
      if (lvlLabels[b.dataset.level]) b.textContent = lvlLabels[b.dataset.level];
    });

    const wrap = document.getElementById("lessons-container");
    wrap.innerHTML = "";
    activeLessons.forEach(lesson => {
      const visible = lesson.tasks.filter(tk => {
        const okStatus = activeFilter === "all" || !isTaskDone(tk);
        const okLevel = activeLevel === "all" || getTaskLevel(tk) === activeLevel;
        return okStatus && okLevel;
      });
      if (!visible.length) return;
      const g = document.createElement("div");
      g.className = "lesson-group";
      const lessonCtx = getFlatLessons().find(x => x.lesson === lesson);
      const slidesBtnLabel = lang === "uk" ? "📽 Презентація" : "📽 Презентация";
      const titleBar = document.createElement("div");
      titleBar.className = "lesson-group-title";
      const titleSpan = document.createElement("span");
      titleSpan.textContent = t(lesson.label);
      titleBar.appendChild(titleSpan);
      if (lessonCtx) {
        const sBtn = document.createElement("button");
        sBtn.type = "button";
        sBtn.className = "btn-lesson-slides";
        sBtn.textContent = slidesBtnLabel;
        sBtn.addEventListener("click", () => openLessonSlides(lessonCtx, "A"));
        titleBar.appendChild(sBtn);
      }
      g.appendChild(titleBar);
      const grid = document.createElement("div");
      grid.className = "task-nodes-grid";

      visible.forEach(tk => {
        const done = isTaskDone(tk);
        const lvl = getTaskLevel(tk);
        const node = document.createElement("button");
        node.className = "task-node";
        const cls = done ? " done" : (lvl === "pro" ? " bonus-style" : (lvl === "mid" ? " mid-style" : ""));
        node.innerHTML = `
          <div class="node-circle-wrap">
            <div class="node-circle${cls}">${iconSymbol(tk)}</div>
            <span class="node-counter">${getTaskScore(tk)}/${tk.stages.length}</span>
          </div>
          ${levelBadgeHtml(lvl)}
          <div class="node-title">${t(tk.title)}</div>
        `;
        node.addEventListener("click", () => {
          openTask = tk;
          activeStageIdx = 0;
          activeSlidesMode = false;
          document.getElementById("module-map-view").classList.add("hidden");
          document.getElementById("task-detail-view").classList.remove("hidden");
          renderOpenTask();
        });
        grid.appendChild(node);
      });
      g.appendChild(grid);
      wrap.appendChild(g);
    });
  }

  document.querySelectorAll(".filter-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderModuleMap();
    });
  });

  document.querySelectorAll("#level-filters .level-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      activeLevel = btn.dataset.level || "all";
      document.querySelectorAll("#level-filters .level-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderModuleMap();
    });
  });

  function closeTask() {
    openTask = null;
    activeSlidesMode = false;
    document.getElementById("task-detail-view").classList.add("hidden");
    document.getElementById("module-map-view").classList.remove("hidden");
  }
  document.getElementById("btn-back-module").addEventListener("click", () => {
    closeTask(); renderSidebar(); renderModuleMap();
  });

  // ==================== STAGE RENDERER (ALL 7 MECHANICS + SLIDES ROOM!) ====================
  function renderLessonFlowStrip(st) {
    const strip = document.getElementById("lesson-flow-strip");
    if (!strip || !st) return;
    const activeKind = activeSlidesMode ? "slides" : (
      st.type === "slides" ? "theory" :
      (st.type === "circuit" || st.type === "anatomy" || st.type === "component_anatomy") ? "scheme" :
      (st.type === "wire_fix" || st.type.endsWith("_sim") || st.type === "tinkercad_mission") ? "sim" :
      st.type === "code_fix" ? "code" : "test"
    );
    const steps = [
      { k: "slides", ru: "📽 Презентация", uk: "📽 Презентація" },
      { k: "theory", ru: "📄 Теория", uk: "📄 Теорія" },
      { k: "scheme", ru: "🔌 Схема", uk: "🔌 Схема" },
      { k: "sim",    ru: "🎛️ Симулятор / Доктор", uk: "🎛️ Симулятор / Доктор" },
      { k: "code",   ru: "💻 Код", uk: "💻 Код" },
      { k: "test",   ru: "✅ Тест", uk: "✅ Тест" }
    ];
    strip.innerHTML = steps.map((item, idx) =>
      `<button type="button" class="flow-pill flow-pill-btn ${item.k === activeKind ? "active" : ""}" data-flow="${item.k}">${lang === "uk" ? item.uk : item.ru}</button>` +
      (idx < steps.length - 1 ? `<span class="flow-sep">→</span>` : "")
    ).join("");

    strip.querySelectorAll("[data-flow]").forEach(btn => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.flow;
        if (k === "slides") {
          activeSlidesMode = true;
          renderOpenTask();
          return;
        }
        activeSlidesMode = false;
        const ctx = getLessonContextForTask(openTask);
        if (ctx) {
          const wantTypes =
            k === "theory" ? ["slides"] :
            k === "scheme" ? ["circuit", "anatomy", "component_anatomy"] :
            k === "sim"    ? ["wire_fix", "pwm_sim", "serial_sim", "servo_sim", "lcd_sim", "seg7_sim", "keypad_sim", "tinkercad_mission"] :
            k === "code"   ? ["code_fix"] :
            ["quiz_single", "multi_trap", "match"];
          // First check current task
          const curIdx = openTask.stages.findIndex(s => wantTypes.includes(s.type));
          if (curIdx >= 0) { activeStageIdx = curIdx; renderOpenTask(); return; }
          // Otherwise check sibling tasks in same lesson
          for (const tk of (ctx.lesson.tasks || [])) {
            const si = tk.stages.findIndex(s => wantTypes.includes(s.type));
            if (si >= 0) { openTask = tk; activeStageIdx = si; renderOpenTask(); return; }
          }
        }
        renderOpenTask();
      });
    });
  }

  function renderSlidesRoom(ctx, mount, toast) {
    const num = ctx ? ctx.globalNum : 1;
    const lesLabel = ctx ? t(ctx.lesson.label) : "";
    const embedUrl = getSlidesEmbedUrl(num, activeSlidesPart, lang);
    const isUk = lang === "uk";
    const partLabel = activeSlidesPart === "B" ? (isUk ? "Частина Б" : "Часть Б") : (isUk ? "Частина А" : "Часть А");
    const langLabel = isUk ? "UA" : "RU";
    const fsOpenTxt = isUk ? "⛶ Відкрити на весь екран" : "⛶ Открыть на весь экран";
    const fsExitTxt = isUk ? "✕ Вийти з повного екрана" : "✕ Выйти из полного экрана";

    mount.innerHTML = `
      <div class="slides-room-card">
        <div class="slides-room-bar">
          <div class="slides-part-switch" role="group">
            <button type="button" class="slides-part-btn ${activeSlidesPart === "A" ? "active" : ""}" data-part="A">${isUk ? "Частина А" : "Часть А"}</button>
            <button type="button" class="slides-part-btn ${activeSlidesPart === "B" ? "active" : ""}" data-part="B">${isUk ? "Частина Б" : "Часть Б"}</button>
          </div>
          <div class="slides-bar-right">
            <span class="slides-lang-badge">🌐 ${langLabel}</span>
            ${embedUrl ? `<button type="button" class="btn-slides-fs" id="btn-slides-fs">${fsOpenTxt}</button>` : ""}
          </div>
        </div>
        ${embedUrl ? `
          <div class="slides-frame-wrap" id="slides-frame-wrap">
            <iframe
              class="slides-iframe"
              src="${embedUrl.replace(/"/g, "&quot;")}"
              title="${isUk ? "Презентація уроку" : "Презентация урока"} ${num}${activeSlidesPart} (${langLabel})"
              allowfullscreen="true"
              mozallowfullscreen="true"
              webkitallowfullscreen="true"
              loading="lazy">
            </iframe>
          </div>
        ` : `
          <div class="slides-empty-card">
            <div class="slides-empty-icon">📽️</div>
            <h3 class="slides-empty-title">${isUk ? "Презентація готується" : "Презентация готовится"}</h3>
            <p class="slides-empty-sub">${
              isUk
                ? `Посилання Google Slides для цього уроку (${partLabel}, ${langLabel}) ще не додане. Встав embed-посилання у файл <code>slides-config.js</code>.`
                : `Ссылка Google Slides для этого урока (${partLabel}, ${langLabel}) ещё не добавлена. Вставь embed-ссылку в файл <code>slides-config.js</code>.`
            }</p>
            <div class="slides-empty-meta">${lesLabel ? lesLabel + " • " : ""}#lesson=${num}&amp;part=${activeSlidesPart}&amp;tab=slides</div>
            <button type="button" class="btn btn-primary" id="btn-slides-go-tasks" style="margin-top:6px;">
              ${isUk ? "Перейти до завдань уроку →" : "Перейти к заданиям урока →"}
            </button>
          </div>
        `}
      </div>
    `;

    mount.querySelectorAll(".slides-part-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeSlidesPart = btn.dataset.part === "B" ? "B" : "A";
        renderOpenTask();
      });
    });

    const goTasksBtn = mount.querySelector("#btn-slides-go-tasks");
    if (goTasksBtn) {
      goTasksBtn.addEventListener("click", () => {
        activeSlidesMode = false;
        activeStageIdx = 0;
        renderOpenTask();
      });
    }

    const fsBtn = mount.querySelector("#btn-slides-fs");
    const frameWrap = mount.querySelector("#slides-frame-wrap");
    if (fsBtn && frameWrap) {
      fsBtn.addEventListener("click", () => {
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
        if (fsEl) {
          if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
          else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        } else {
          if (frameWrap.requestFullscreen) frameWrap.requestFullscreen().catch(() => {});
          else if (frameWrap.webkitRequestFullscreen) frameWrap.webkitRequestFullscreen();
          else if (toast) toast.textContent = isUk ? "Повноекранний режим не підтримується браузером" : "Полноэкранный режим не поддерживается браузером";
        }
      });
      const updateFsLabel = () => {
        const active = (document.fullscreenElement || document.webkitFullscreenElement) === frameWrap;
        fsBtn.textContent = active ? fsExitTxt : fsOpenTxt;
      };
      frameWrap.addEventListener("fullscreenchange", updateFsLabel);
      frameWrap.addEventListener("webkitfullscreenchange", updateFsLabel);
    }

    const nextBtn = document.getElementById("btn-next-stage");
    if (nextBtn) {
      nextBtn.textContent = isUk ? "Перейти до уроку →" : "Перейти к уроку →";
      nextBtn.onclick = () => {
        activeSlidesMode = false;
        activeStageIdx = 0;
        renderOpenTask();
      };
    }

    syncHash(`lesson=${num}&part=${activeSlidesPart}&tab=slides`);
    const copyTaskBtn = document.getElementById("btn-copy-task-link");
    if (copyTaskBtn) {
      copyTaskBtn.onclick = async () => {
        try { await navigator.clipboard.writeText(window.location.href); } catch {}
        if (toast) toast.textContent = isUk ? "🔗 Пряме посилання на презентацію скопійовано!" : "🔗 Прямая ссылка на презентацию скопирована!";
      };
    }
    const turnInBox = document.getElementById("turnin-modal");
    if (turnInBox) turnInBox.classList.add("hidden");
    const turnInBtn = document.getElementById("task-turnin-png");
    if (turnInBtn && window.ArduinoLabV8) {
      turnInBtn.onclick = () => window.ArduinoLabV8.toggleTurnInCard({
        taskTitle: lesLabel || t(openTask.title),
        modTitle: `${modules[activeModuleIdx].number}. ${t(modules[activeModuleIdx].title)}`,
        score: getTaskScore(openTask),
        total: openTask.stages.length,
        level: getTaskLevel(openTask),
        lang
      });
    }
    if (window.ArduinoLabV8) {
      window.ArduinoLabV8.renderTeacherBar(openTask, openTask.stages[0], lang, t);
    }
  }

  function renderRewardBanner() {
    const rb = document.getElementById("task-reward-banner");
    if (!rb || !openTask) return;
    if (!isTaskDone(openTask)) {
      rb.classList.add("hidden");
      rb.innerHTML = "";
      return;
    }
    rb.classList.remove("hidden");
    rb.innerHTML = `
      <div>
        <strong>🏆 ${lang === "uk" ? "Завдання виконано на 100%!" : "Задание выполнено на 100%!"}</strong>
        <div style="font-size:0.86rem;margin-top:2px;">+${openTask.xp} XP • ${lang === "uk" ? "Можеш завантажити картку результату для чату!" : "Можешь скачать карточку результата для чата!"}</div>
      </div>
      <button class="btn btn-primary" id="rb-turnin">📸 ${lang === "uk" ? "Картка результату (PNG)" : "Карточка результата (PNG)"}</button>
    `;
    rb.querySelector("#rb-turnin").onclick = () => {
      const btn = document.getElementById("task-turnin-png");
      if (btn) btn.click();
    };
  }

  function renderStageDots() {
    const wrap = document.getElementById("stage-dots");
    wrap.innerHTML = "";
    openTask.stages.forEach((st, idx) => {
      const d = document.createElement("button");
      d.className = "stage-dot" + (!activeSlidesMode && idx === activeStageIdx ? " active" : "") + (isStageSolved(openTask, idx) ? " solved" : "");
      d.textContent = isStageSolved(openTask, idx) && (activeSlidesMode || idx !== activeStageIdx) ? "✓" : (st.badge || (idx + 1));
      d.addEventListener("click", () => { activeSlidesMode = false; activeStageIdx = idx; renderOpenTask(); });
      wrap.appendChild(d);
    });
    document.getElementById("task-score-chip").textContent = `${getTaskScore(openTask)}/${openTask.stages.length}`;
    renderRewardBanner();
  }

  function renderOpenTask() {
    if (!openTask) return;
    document.getElementById("task-title").innerHTML = `${levelBadgeHtml(getTaskLevel(openTask))} <span>${t(openTask.title)}</span>`;
    renderStageDots();

    const mount = document.getElementById("stage-mount");
    const toast = document.getElementById("task-toast");
    toast.textContent = "";
    mount.innerHTML = "";

    const st = openTask.stages[activeStageIdx];
    renderLessonFlowStrip(st);
    if (activeSlidesMode) {
      const ctx = getLessonContextForTask(openTask);
      const slidesPartTxt = activeSlidesPart === "B" ? (lang === "uk" ? "Частина Б" : "Часть Б") : (lang === "uk" ? "Частина А" : "Часть А");
      document.getElementById("task-title").innerHTML =
        `<span class="slides-head-badge">📽 ${lang === "uk" ? "Презентація" : "Презентация"} • ${slidesPartTxt}</span> <span>${ctx ? t(ctx.lesson.label) : t(openTask.title)}</span>`;
      renderSlidesRoom(ctx, mount, toast);
      return;
    }
    const nextBtn = document.getElementById("btn-next-stage");
    const isLast = activeStageIdx >= openTask.stages.length - 1;
    nextBtn.textContent = isLast ? ui("finish_task") : ui("next_stage");
    nextBtn.onclick = () => {
      if (st.type === "slides" || st.type === "circuit") markStageSolved(openTask, activeStageIdx);
      if (!isLast) { activeStageIdx++; renderOpenTask(); }
      else { closeTask(); renderSidebar(); renderModuleMap(); }
    };

    // 1. SLIDES
    if (st.type === "slides") {
      let sIdx = 0;
      const drawSlide = () => {
        const s = st.slides[sIdx];
        if (sIdx === st.slides.length - 1) markStageSolved(openTask, activeStageIdx);
        renderStageDots();
        const leadHtml = s.lead ? `<p class="slide-lead">${t(s.lead)}</p>` : "";
        const visualHtml = (s.visual && window.getSlideVisual)
          ? `<div class="slide-visual">${window.getSlideVisual(s.visual, lang)}</div>` : "";
        const specsHtml = s.specs
          ? `<div class="slide-specs">${s.specs.map(sp => `<div class="spec-chip"><span class="spec-k">${t(sp.k)}</span><strong class="spec-v">${t(sp.v)}</strong></div>`).join("")}</div>`
          : "";
        const bulletsHtml = s.bullets ? `<ul class="slide-bullets">${t(s.bullets).map(b => `<li>${b}</li>`).join("")}</ul>` : "";
        const rawCode = s.code ? String(typeof s.code === "object" ? t(s.code) : s.code) : "";
        const codeHtml = rawCode
          ? (window.ArduinoLabV8 ? window.ArduinoLabV8.renderTrackCodeSection(rawCode, track, lang) : `<pre class="slide-code">${rawCode.replace(/</g, "&lt;")}</pre>`)
          : "";
        const warnHtml = s.warn ? `<div class="slide-warn">⚠️ ${t(s.warn)}</div>` : "";
        const calloutHtml = s.callout ? `<div class="slide-callout">💡 ${t(s.callout)}</div>` : "";
        mount.innerHTML = `
          <div class="slide-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                <span class="slide-tag" style="background:${s.color || "#0f766e"}">${typeof s.tag === "object" ? t(s.tag) : s.tag}</span>
                <span class="slide-counter">${lang === "uk" ? "Слайд" : "Слайд"} ${sIdx + 1} / ${st.slides.length}</span>
              </div>
              <h3 class="slide-title">${t(s.title)}</h3>
              ${visualHtml}
              ${leadHtml}
              ${specsHtml}
              ${bulletsHtml}
              ${codeHtml}
              ${warnHtml}
              ${calloutHtml}
            </div>
            <div class="slide-nav">
              <button class="btn btn-outline" id="sl-prev" ${sIdx === 0 ? "disabled" : ""}>← ${lang === "uk" ? "Назад" : "Назад"}</button>
              <div class="slide-pips">${st.slides.map((_, i) => `<span class="slide-pip ${i === sIdx ? "active" : ""}" data-i="${i}"></span>`).join("")}</div>
              <button class="btn btn-primary" id="sl-next">${sIdx === st.slides.length - 1 ? (lang === "uk" ? "Прочитано ✓" : "Прочитано ✓") : (lang === "uk" ? "Далі →" : "Дальше →")}</button>
            </div>
          </div>
        `;
        mount.querySelector("#sl-prev").onclick = () => { if (sIdx > 0) { sIdx--; drawSlide(); } };
        mount.querySelector("#sl-next").onclick = () => {
          if (sIdx < st.slides.length - 1) { sIdx++; drawSlide(); }
          else { markStageSolved(openTask, activeStageIdx); renderStageDots(); toast.textContent = lang === "uk" ? "✅ Слайд-урок пройдено!" : "✅ Слайд-урок пройден!"; }
        };
        mount.querySelectorAll(".slide-pip").forEach(p => p.onclick = () => { sIdx = +p.dataset.i; drawSlide(); });
        if (window.ArduinoLabV8) window.ArduinoLabV8.attachCopyHandlers(mount, lang);
      };
      drawSlide();
    }

    // 2. INTERACTIVE ARDUINO UNO ANATOMY
    else if (st.type === "anatomy") {
      const ZONES = [
        { id: "usb", x: 14, y: 46, w: 62, h: 48, title: { ru: "USB-порт (Type-B)", uk: "USB-порт (Type-B)" }, ru: "Через него плата получает 5V питания и принимает твой код с компьютера. Выдёргивай кабель именно отсюда!", uk: "Через нього плата отримує 5V живлення і приймає твій код з комп'ютера. Витягуй кабель саме звідси!" },
        { id: "reset", x: 74, y: 20, w: 28, h: 28, title: { ru: "Кнопка RESET", uk: "Кнопка RESET" }, ru: "Перезапускает программу с самого начала (строчка setup()), не стирая код.", uk: "Перезапускає програму спочатку (setup()), не стираючи код." },
        { id: "dig", x: 146, y: 14, w: 256, h: 32, title: { ru: "Цифровые пины D0–D13 (и ~PWM)", uk: "Цифрові піни D0–D13 (і ~PWM)" }, ru: "Главные «руки» Arduino! Подают 5V (HIGH) или 0V (LOW) и читают кнопки. Пины с волной ~ (3,5,6,9,10,11) умеют плавно менять яркость! D0 и D1 не трогаем (там USB).", uk: "Головні «руки» Arduino! Подають 5V (HIGH) або 0V (LOW) і читають кнопки. Піни з хвилею ~ (3,5,6,9,10,11) змінюють яскравість плавно! D0 і D1 не чіпаємо." },
        { id: "mcu", x: 196, y: 122, w: 170, h: 44, title: { ru: "Микроконтроллер ATmega328P", uk: "Мікроконтролер ATmega328P" }, ru: "Настоящий «мозг» платы! Внутри хранится твоя программа (32 КБ памяти) и выполняется 16 миллионов операций в секунду!", uk: "Справжній «мозок» плати! Всередині зберігається твоя програма (32 КБ) і виконується 16 млн операцій за секунду!" },
        { id: "pwr", x: 178, y: 178, w: 102, h: 30, title: { ru: "Питание: 5V, 3.3V, GND, Vin", uk: "Живлення: 5V, 3.3V, GND, Vin" }, ru: "5V — главный плюс для датчиков и экрана. GND — общий минус (земля, на плате их 3 шт., все соединены внутри!). Никогда не замыкай 5V напрямую на GND!", uk: "5V — головний плюс для датчиків та екрана. GND — спільний мінус (земля, їх 3 шт., усі з'єднані всередині!). Ніколи не замикай 5V на GND!" },
        { id: "ana", x: 294, y: 178, w: 112, h: 30, title: { ru: "Аналоговые входы A0–A5", uk: "Аналогові входи A0–A5" }, ru: "Читают плавные сигналы датчиков от 0 до 1023 (фоторезистор, потенциометр, звук). А A4 и A5 также работают для связи двух Arduino (I2C)!", uk: "Читають плавні сигнали датчиків від 0 до 1023 (фоторезистор, потенціометр, звук). А A4 і A5 також з'єднують дві Arduino (I2C)!" }
      ];
      const visited = new Set();
      mount.innerHTML = `
        <p class="muted" style="margin-bottom:12px;">${t(st.intro)}</p>
        <div class="anatomy-grid">
          <svg viewBox="0 0 430 225" style="width:100%;background:#f8fafc;border:1px solid #cbd5e1;border-radius:14px;">
            <rect x="64" y="14" width="350" height="196" rx="10" fill="#02779e" stroke="#015a78" stroke-width="2"/>
            <rect x="18" y="50" width="54" height="40" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
            <text x="45" y="75" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">USB</text>
            <rect x="76" y="22" width="22" height="22" rx="4" fill="#e2e8f0"/><circle cx="87" cy="33" r="6" fill="#dc2626"/>
            <rect x="150" y="18" width="248" height="22" rx="3" fill="#0f172a"/>
            <text x="274" y="33" text-anchor="middle" font-size="11" font-weight="700" fill="#bae6fd">GND 13 12 ~11 ~10 ~9 8 | 7 ~6 ~5 4 ~3 2 1 0</text>
            <text x="240" y="92" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">ARDUINO UNO R3</text>
            <rect x="200" y="126" width="162" height="36" rx="4" fill="#1e293b"/>
            <text x="281" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#94a3b8">ATmega328P</text>
            <rect x="182" y="182" width="94" height="22" rx="3" fill="#0f172a"/>
            <text x="229" y="197" text-anchor="middle" font-size="11" font-weight="700" fill="#fca5a5">3.3V 5V GND Vin</text>
            <rect x="298" y="182" width="104" height="22" rx="3" fill="#0f172a"/>
            <text x="350" y="197" text-anchor="middle" font-size="11" font-weight="700" fill="#fde047">A0 A1 A2 A3 A4 A5</text>
            ${ZONES.map(z => `<rect class="hotspot" data-zid="${z.id}" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="6" fill="#facc15" fill-opacity="0.22" stroke="#facc15" stroke-width="2" stroke-dasharray="4 3"/>`).join("")}
          </svg>
          <div class="anatomy-info" id="ana-box">
            <span class="anatomy-chip">${lang === "uk" ? "Вивчено" : "Изучено"}: 0 / ${ZONES.length}</span>
            <h3 style="margin:6px 0;">${lang === "uk" ? "Клікни по будь-якій жовтій зоні на платі!" : "Кликни на любую жёлтую зону на плате!"}</h3>
            <p class="muted">${lang === "uk" ? "Дізнайся, за що відповідає кожен роз'єм Arduino Uno R3." : "Узнай, за что отвечает каждый разъём Arduino Uno R3."}</p>
          </div>
        </div>
      `;
      mount.querySelectorAll(".hotspot").forEach(hs => {
        hs.addEventListener("click", () => {
          const z = ZONES.find(x => x.id === hs.dataset.zid);
          visited.add(z.id);
          hs.setAttribute("stroke", "#22c55e");
          hs.setAttribute("fill", "#22c55e");
          mount.querySelector("#ana-box").innerHTML = `
            <span class="anatomy-chip">${lang === "uk" ? "Вивчено" : "Изучено"}: ${visited.size} / ${ZONES.length}</span>
            <h3 style="margin:6px 0;">${t(z.title)}</h3>
            <p style="margin:0;font-size:0.95rem;">${z[lang]}</p>
          `;
          if (visited.size >= 5) {
            markStageSolved(openTask, activeStageIdx);
            renderStageDots();
            toast.textContent = lang === "uk" ? "🎉 Чудово! Ти розібрався з анатомією Arduino Uno!" : "🎉 Отлично! Ты разобрался с анатомией Arduino Uno!";
          }
        });
      });
    }

    // 3. MATCH PAIRS
    else if (st.type === "match") {
      const shuffledRight = st.pairs.map((p, i) => ({ text: p.right, origIdx: i })).sort(() => Math.random() - 0.5);
      let selLeft = null;
      const assignments = {}; // leftIdx -> origRightIdx

      const drawMatch = () => {
        mount.innerHTML = `
          <p style="font-weight:700;margin:0 0 12px;">${t(st.prompt)}</p>
          <div class="match-grid">
            <div class="match-col" id="m-left"></div>
            <div class="match-col" id="m-right"></div>
          </div>
          <div style="margin-top:14px;display:flex;gap:10px;">
            <button class="btn btn-check-cta" id="m-check">${ui("check_btn")}</button>
            <button class="btn btn-outline" id="m-reset">${ui("reset_btn")}</button>
          </div>
        `;
        const colL = mount.querySelector("#m-left");
        const colR = mount.querySelector("#m-right");

        st.pairs.forEach((p, lIdx) => {
          const b = document.createElement("button");
          b.className = "match-item" + (selLeft === lIdx ? " selected" : "") + (assignments[lIdx] !== undefined ? " paired" : "");
          b.innerHTML = `<span class="pair-badge">${lIdx + 1}</span>${t(p.left)}`;
          b.onclick = () => { selLeft = lIdx; drawMatch(); };
          colL.appendChild(b);
        });

        shuffledRight.forEach(item => {
          const pairedLeft = Object.keys(assignments).find(k => assignments[k] === item.origIdx);
          const b = document.createElement("button");
          b.className = "match-item" + (pairedLeft !== undefined ? " paired" : "");
          b.innerHTML = (pairedLeft !== undefined ? `<span class="pair-badge">${+pairedLeft + 1}</span>` : "") + t(item.text);
          b.onclick = () => {
            if (selLeft === null) { toast.textContent = lang === "uk" ? "Спочатку обери опис ліворуч!" : "Сначала выбери описание слева!"; return; }
            Object.keys(assignments).forEach(k => { if (assignments[k] === item.origIdx) delete assignments[k]; });
            assignments[selLeft] = item.origIdx;
            selLeft = null;
            drawMatch();
          };
          colR.appendChild(b);
        });

        mount.querySelector("#m-reset").onclick = () => { Object.keys(assignments).forEach(k => delete assignments[k]); selLeft = null; drawMatch(); };
        mount.querySelector("#m-check").onclick = () => {
          let okCount = 0;
          st.pairs.forEach((_, i) => { if (assignments[i] === i) okCount++; });
          if (okCount === st.pairs.length) {
            markStageSolved(openTask, activeStageIdx);
            renderStageDots();
            toast.textContent = lang === "uk"
              ? `🏆 Усі ${okCount}/${st.pairs.length} пар поєднано ідеально!`
              : `🏆 Все ${okCount}/${st.pairs.length} пар соединены идеально!`;
            mount.querySelectorAll(".match-item").forEach(x => x.classList.add("correct"));
          } else {
            toast.textContent = lang === "uk"
              ? `Збіглося ${okCount} із ${st.pairs.length}. Перевір пари та спробуй ще раз!`
              : `Совпало ${okCount} из ${st.pairs.length}. Проверь пары и попробуй снова!`;
          }
        };
      };
      drawMatch();
    }

    // 4. MULTI-SELECT WITH TRAPS
    else if (st.type === "multi_trap") {
      mount.innerHTML = `
        <p style="font-weight:700;margin:0 0 10px;">${t(st.prompt)}</p>
        <div class="trap-list">
          ${st.items.map((it, i) => `<label class="trap-row" data-i="${i}"><input type="checkbox"/> <span>${t(it.text)}</span></label>`).join("")}
        </div>
        <button class="btn btn-check-cta" id="trap-check">${ui("check_btn")}</button>
      `;
      mount.querySelector("#trap-check").onclick = () => {
        let allRight = true;
        mount.querySelectorAll(".trap-row").forEach((row, i) => {
          const checked = row.querySelector("input").checked;
          const expected = st.items[i].ok;
          row.classList.remove("ok", "bad");
          if (checked === expected) {
            if (checked) row.classList.add("ok");
          } else {
            allRight = false;
            row.classList.add("bad");
          }
        });
        if (allRight) {
          markStageSolved(openTask, activeStageIdx);
          renderStageDots();
          toast.textContent = lang === "uk" ? "🎯 Ідеально! На жодну пастку не попався!" : "🎯 Идеально! Ни на одну ловушку не попался!";
        } else {
          toast.textContent = lang === "uk" ? "Поглянь на червоні рядки — десь заховалася пастка або пропущено правильний варіант!" : "Посмотри на красные строчки — где-то спряталась ловушка или пропущен верный вариант!";
        }
      };
    }

    // 5. CODE FIX IDE
    else if (st.type === "code_fix") {
      const bridgeHtml = window.ArduinoLabV8
        ? (track === "scratch"
            ? window.ArduinoLabV8.buildScratchBlocksFromCode(st.starterCode, lang)
            : window.ArduinoLabV8.buildPythonBridge(st.starterCode, lang))
        : "";
      mount.innerHTML = `
        ${bridgeHtml}
        <div class="ide-split">
          <div>
            <textarea class="code-editor" id="ide-code" spellcheck="false"></textarea>
            <div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:8px;">
              <button class="btn btn-primary" id="ide-run">${ui("check_btn")}</button>
              <button class="btn btn-outline" id="ide-copy">📋 ${lang === "uk" ? "Копіювати код" : "Копировать код"}</button>
              <button class="btn btn-outline" id="ide-reset">${ui("reset_btn")}</button>
            </div>
          </div>
          <div class="ide-panel">
            <h4 style="margin:0 0 8px;">${t(st.title)}</h4>
            <p style="margin:0 0 10px;font-size:0.9rem;">${t(st.desc)}</p>
            ${st.hints.map(h => `<details class="ide-hint"><summary>💡 ${t(h.title)}</summary><code>${h.body}</code></details>`).join("")}
          </div>
        </div>
      `;
      const ed = mount.querySelector("#ide-code");
      ed.value = st.starterCode;
      mount.querySelector("#ide-reset").onclick = () => { ed.value = st.starterCode; };
      mount.querySelector("#ide-copy").onclick = async () => {
        try { await navigator.clipboard.writeText(ed.value); } catch {}
        const b = mount.querySelector("#ide-copy");
        b.textContent = lang === "uk" ? "✅ Скопійовано!" : "✅ Скопировано!";
        setTimeout(() => { b.textContent = lang === "uk" ? "📋 Копіювати код" : "📋 Копировать код"; }, 1600);
      };
      mount.querySelector("#ide-run").onclick = () => {
        const norm = ed.value.replace(/\s+/g, " ");
        const missing = st.mustContain.filter(req => !norm.includes(req.replace(/\s+/g, " ")));
        if (missing.length === 0) {
          markStageSolved(openTask, activeStageIdx);
          renderStageDots();
          toast.textContent = lang === "uk" ? "🎉 Код прийнято! Усе написано правильно — можна копіювати у Tinkercad та Arduino IDE!" : "🎉 Код принят! Всё написано верно — можно копировать в Tinkercad и Arduino IDE!";
        } else {
          toast.textContent = lang === "uk" ? "Чогось не вистачає в коді! Зазирни в підказки праворуч 💡" : "Чего-то не хватает в коде! Загляни в подсказки справа 💡";
        }
      };
    }

    // 6. CIRCUIT (GUIDED STEP-BY-STEP TINKERCAD SVG + INTERACTIVE BUILD CHECKLIST!)
    else if (st.type === "circuit") {
      const ld = st.lessonData;
      let curStep = 1;
      if (!state.checklists) state.checklists = {};
      const clKey = openTask.id;
      if (!state.checklists[clKey]) state.checklists[clKey] = {};
      const clItems = ld.steps.map((s, idx) => ({
        id: `s${s.id || idx + 1}`,
        label: localizeCircuitText(typeof s.label === "object" ? t(s.label) : s.label)
      }));
      clItems.push({
        id: "colors",
        label: lang === "uk" ? "Перевірка кольорів: ⚫ GND, 🔴 +5V, 🟡 сигнал" : "Проверка цветов: ⚫ GND, 🔴 +5V, 🟡 сигнал"
      });

      mount.innerHTML = `
        <div class="guide-banner" id="td-guide-banner"></div>
        <div class="build-checklist" id="td-checklist"></div>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
          <div class="step-pills" id="td-steps" style="margin:0;"></div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-outline" id="td-prev-step" style="padding:6px 11px;font-size:0.84rem;">←</button>
            <button class="btn btn-primary" id="td-next-step" style="padding:6px 12px;font-size:0.84rem;">${lang === "uk" ? "Крок 2 →" : "Шаг 2 →"}</button>
          </div>
        </div>
        <div class="schematic-wrap" id="td-svg-mount"></div>
        <div class="hint-bar" id="td-hint">${lang === "uk" ? "Наведи на підсвічений дріт або деталь — покажу точний отвір!" : "Наведи на подсвеченный провод или деталь — покажу точную дырочку!"}</div>
        <details class="ide-hint" style="margin-top:12px;">
          <summary>📋 ${lang === "uk" ? "Показати список деталей і повну таблицю розпіновки" : "Показать список деталей и полную таблицу распиновки"}</summary>
          <ul class="parts-list" style="margin-top:10px;">${ld.parts.map(p => `<li>🧰 ${localizeCircuitText(typeof p === "object" ? t(p) : p)}</li>`).join("")}</ul>
          <div class="table-wrap">
            <table><thead><tr><th>${lang === "uk" ? "Звідки" : "Откуда"}</th><th>${lang === "uk" ? "Куди" : "Куда"}</th><th>${lang === "uk" ? "Дріт" : "Провод"}</th><th>${lang === "uk" ? "Нотатка" : "Заметка"}</th></tr></thead>
            <tbody>${ld.pinTable.map(r => `<tr><td><strong>${localizeCircuitText(r.from)}</strong></td><td>${localizeCircuitText(r.to)}</td><td>${localizeCircuitText(r.wire)}</td><td>${localizeCircuitText(r.note)}</td></tr>`).join("")}</tbody></table>
          </div>
        </details>
      `;
      const clMount = mount.querySelector("#td-checklist");
      function renderBuildChecklist() {
        const doneCount = clItems.filter(it => !!state.checklists[clKey][it.id]).length;
        const allDone = doneCount === clItems.length;
        clMount.innerHTML = `
          <div class="bcl-head">
            <span>✅ ${lang === "uk" ? "Інтерактивний чек-лист збірки:" : "Интерактивный чек-лист сборки:"}</span>
            <span class="bcl-progress ${allDone ? "done" : ""}">${doneCount} / ${clItems.length}</span>
          </div>
          <div class="bcl-items">
            ${clItems.map(it => {
              const chk = !!state.checklists[clKey][it.id];
              return `<label class="bcl-item ${chk ? "checked" : ""}"><input type="checkbox" data-clid="${it.id}" ${chk ? "checked" : ""}/><span>${it.label}</span></label>`;
            }).join("")}
          </div>
        `;
        clMount.querySelectorAll("input[type='checkbox']").forEach(inp => {
          inp.onchange = () => {
            state.checklists[clKey][inp.dataset.clid] = inp.checked;
            saveState();
            renderBuildChecklist();
          };
        });
      }
      renderBuildChecklist();

      const hintEl = mount.querySelector("#td-hint");
      const bannerEl = mount.querySelector("#td-guide-banner");
      const prevBtn = mount.querySelector("#td-prev-step");
      const nextStepBtn = mount.querySelector("#td-next-step");
      const ctrl = window.renderTinkercadSchematic(mount.querySelector("#td-svg-mount"), ld, txt => { hintEl.textContent = "💡 " + txt; }, lang);
      const sw = mount.querySelector("#td-steps");

      const stepBtns = [];
      ld.steps.forEach(s => {
        const b = document.createElement("button");
        b.className = "step-pill";
        b.textContent = localizeCircuitText(typeof s.label === "object" ? t(s.label) : s.label);
        b.onclick = () => applyCircuitStep(s.id);
        stepBtns.push({ id: s.id, el: b });
        sw.appendChild(b);
      });
      const allBtn = document.createElement("button");
      allBtn.className = "step-pill";
      allBtn.textContent = lang === "uk" ? "Вся схема" : "Вся схема";
      allBtn.onclick = () => applyCircuitStep(0);
      stepBtns.push({ id: 0, el: allBtn });
      sw.appendChild(allBtn);

      function applyCircuitStep(stepId) {
        curStep = stepId;
        ctrl.setStep(stepId);
        stepBtns.forEach(x => x.el.classList.toggle("active", x.id === stepId));
        if (stepId === 0) {
          bannerEl.innerHTML = `<strong>✅ ${lang === "uk" ? "Готова схема повністю!" : "Вся схема целиком!"}</strong> ${lang === "uk" ? "Звір усі дроти перед запуском." : "Сверь все провода перед запуском."}`;
          prevBtn.disabled = false;
          nextStepBtn.textContent = lang === "uk" ? "Схема зібрана ✓" : "Схема собрана ✓";
        } else {
          const sObj = ld.steps.find(x => x.id === stepId) || ld.steps[0];
          const sLbl = localizeCircuitText(typeof sObj.label === "object" ? t(sObj.label) : sObj.label);
          const guideTxt = sObj.guide ? t(sObj.guide) : sLbl;
          bannerEl.innerHTML = `<strong>${sLbl}:</strong> ${guideTxt}`;
          prevBtn.disabled = stepId <= 1;
          nextStepBtn.textContent = stepId < ld.steps.length
            ? `${lang === "uk" ? "Далі: Крок" : "Дальше: Шаг"} ${stepId + 1} →`
            : `${lang === "uk" ? "Показати всю схему ✓" : "Показать всю схему ✓"}`;
        }
      }

      prevBtn.onclick = () => {
        if (curStep === 0) applyCircuitStep(ld.steps.length);
        else if (curStep > 1) applyCircuitStep(curStep - 1);
      };
      nextStepBtn.onclick = () => {
        if (curStep === 0) {
          markStageSolved(openTask, activeStageIdx);
          renderStageDots();
          toast.textContent = lang === "uk" ? "🔌 Чудово! Схему зібрано!" : "🔌 Отлично! Схема собрана!";
        } else if (curStep < ld.steps.length) {
          applyCircuitStep(curStep + 1);
        } else {
          applyCircuitStep(0);
          markStageSolved(openTask, activeStageIdx);
          renderStageDots();
        }
      };

      applyCircuitStep(1);
    }

    // 7. CHECKLIST / SINGLE QUIZ
    else if (st.type === "checklist") {
      mount.innerHTML = `<p class="muted" style="margin-bottom:12px;">${t(st.intro)}</p>`;
      const ch = new Set();
      st.items.forEach((it, idx) => {
        const lbl = document.createElement("label");
        lbl.className = "safety-rule-card";
        lbl.innerHTML = `<input type="checkbox"/><div><strong>${t(it.title)}</strong><div class="muted" style="font-size:0.86rem;">${t(it.desc)}</div></div>`;
        lbl.querySelector("input").onchange = (e) => {
          if (e.target.checked) ch.add(idx); else ch.delete(idx);
          if (ch.size === st.items.length) {
            markStageSolved(openTask, activeStageIdx);
            renderStageDots();
            toast.textContent = lang === "uk" ? "🛡️ Чудово! Усі 5 правил безпеки пройдено!" : "🛡️ Отлично! Все 5 правил безопасности пройдены!";
          }
        };
        mount.appendChild(lbl);
      });
    } else if (st.type === "quiz_single") {
      mount.innerHTML = `<h3 style="margin:0 0 12px;">${t(st.q)}</h3><div class="quiz-opts" id="qs-opts"></div><div class="quiz-exp" id="qs-exp"></div>`;
      const ow = mount.querySelector("#qs-opts");
      t(st.options).forEach((txt, i) => {
        const b = document.createElement("button");
        b.className = "quiz-opt"; b.textContent = txt;
        b.onclick = () => {
          ow.querySelectorAll(".quiz-opt").forEach(x => x.classList.remove("correct", "wrong"));
          if (i === st.correct) {
            b.classList.add("correct");
            mount.querySelector("#qs-exp").textContent = "✅ " + t(st.explain);
            markStageSolved(openTask, activeStageIdx);
            renderStageDots();
          } else {
            b.classList.add("wrong");
            mount.querySelector("#qs-exp").textContent = lang === "uk" ? "Подумай ще раз 😉" : "Подумай ещё раз 😉";
          }
        };
        ow.appendChild(b);
      });
    }

    // 8. UNIVERSAL COMPONENT ANATOMY / WIRE FIX / PWM SIM / TINKERCAD MISSION (V5.0)
    else if (st.type === "component_anatomy") {
      window.renderComponentAnatomy(mount, st, {
        t, lang,
        onSolved: (msg) => { markStageSolved(openTask, activeStageIdx); renderStageDots(); toast.textContent = msg; }
      });
    } else if (st.type === "wire_fix") {
      window.renderWireFix(mount, st, {
        t, lang,
        onSolved: (msg) => { markStageSolved(openTask, activeStageIdx); renderStageDots(); toast.textContent = msg; }
      });
    } else if (st.type === "pwm_sim") {
      window.renderPwmSim(mount, st, {
        t, lang,
        onSolved: (msg) => { markStageSolved(openTask, activeStageIdx); renderStageDots(); toast.textContent = msg; }
      });
    } else if (st.type === "tinkercad_mission") {
      window.renderTinkercadMission(mount, st, {
        t, lang, track,
        onSolved: (msg) => { markStageSolved(openTask, activeStageIdx); renderStageDots(); toast.textContent = msg; }
      });
    } else if (st.type === "serial_sim") {
      window.renderSerialSim(mount, st, {
        t, lang,
        onSolved: (msg) => { markStageSolved(openTask, activeStageIdx); renderStageDots(); toast.textContent = msg; }
      });
    } else if (st.type === "servo_sim") {
      window.renderServoSim(mount, st, {
        t, lang,
        onSolved: (msg) => { markStageSolved(openTask, activeStageIdx); renderStageDots(); toast.textContent = msg; }
      });
    } else if (st.type === "lcd_sim") {
      window.renderLcdSim(mount, st, {
        t, lang,
        onSolved: (msg) => { markStageSolved(openTask, activeStageIdx); renderStageDots(); toast.textContent = msg; }
      });
    } else if (st.type === "seg7_sim") {
      window.renderSeg7Sim(mount, st, {
        t, lang,
        onSolved: (msg) => { markStageSolved(openTask, activeStageIdx); renderStageDots(); toast.textContent = msg; }
      });
    } else if (st.type === "keypad_sim") {
      window.renderKeypadSim(mount, st, {
        t, lang,
        onSolved: (msg) => { markStageSolved(openTask, activeStageIdx); renderStageDots(); toast.textContent = msg; }
      });
    } else if (st.type === "cert_gen") {
      window.renderCertGen(mount, st, {
        t, lang,
        onSolved: (msg) => { markStageSolved(openTask, activeStageIdx); renderStageDots(); toast.textContent = msg; }
      });
    }

    // AI Help Buttons
    const buildPrompt = (forAgy) => {
      const mod = modules[activeModuleIdx];
      const prefix = forAgy
        ? "Прочитай файл INSTRUKCIYA_DLYA_ANTIGRAVITY_BRATA.md и работай строго по нему.\n"
        : `Привет! Я учусь Arduino (${track === "python" ? "после Python" : "после Scratch/блоков"}). Язык: ${lang === "uk" ? "украинский" : "русский"}. Объясняй просто, как в Tinkercad!\n`;
      return `${prefix}Модуль: ${t(mod.title)}\nЗадание: ${t(openTask.title)}\nПомоги разобраться или проверить схему: `;
    };
    document.getElementById("task-ask-gemini").onclick = async () => {
      try { await navigator.clipboard.writeText(buildPrompt(false)); } catch {}
      toast.textContent = lang === "uk" ? "✅ Запитання скопійовано! Відкриваю Google Gemini — натисни Ctrl+V." : "✅ Вопрос скопирован! Открываю Google Gemini — нажми Ctrl+V.";
      window.open("https://gemini.google.com/app", "_blank", "noopener");
    };
    document.getElementById("task-copy-agy").onclick = async () => {
      try { await navigator.clipboard.writeText(buildPrompt(true)); } catch {}
      toast.textContent = lang === "uk" ? "✅ Запитання для Antigravity скопійовано в буфер!" : "✅ Вопрос для Antigravity скопирован в буфер!";
    };

    // V8.0: Deep link sync + Copy Link + Teacher Bar + Turn-In PNG Card
    const modNum = modules[activeModuleIdx].number;
    const stageKind = (st.type === "slides" ? "theory" : (st.type === "circuit" || st.type === "wire_fix" ? "scheme" : (st.type.endsWith("_sim") ? "sim" : "test")));
    syncHash(`module=${modNum}&task=${openTask.id}&stage=${activeStageIdx + 1}&tab=${stageKind}`);

    const copyTaskBtn = document.getElementById("btn-copy-task-link");
    if (copyTaskBtn) {
      copyTaskBtn.onclick = async () => {
        try { await navigator.clipboard.writeText(window.location.href); } catch {}
        toast.textContent = lang === "uk" ? "🔗 Пряме посилання на це завдання скопійовано!" : "🔗 Прямая ссылка на это задание скопирована!";
      };
    }

    const turnInBox = document.getElementById("turnin-modal");
    if (turnInBox) turnInBox.classList.add("hidden");
    const turnInBtn = document.getElementById("task-turnin-png");
    if (turnInBtn && window.ArduinoLabV8) {
      turnInBtn.onclick = () => window.ArduinoLabV8.toggleTurnInCard({
        taskTitle: t(openTask.title),
        modTitle: `${modNum}. ${t(modules[activeModuleIdx].title)}`,
        score: getTaskScore(openTask),
        total: openTask.stages.length,
        level: getTaskLevel(openTask),
        lang
      });
    }

    if (window.ArduinoLabV8) {
      window.ArduinoLabV8.renderTeacherBar(openTask, st, lang, t);
    }
  }

  // ==================== ЛАБОРАТОРИЯ: ДОКТОР СХЕМ (12 КЕЙСОВ + ФИЛЬТР ПО МОДУЛЯМ + ИНТЕРАКТИВНЫЙ ФИКС) ====================
  let doctorShowFixed = false;
  let activeDoctorMod = "all";

  function renderDoctor() {
    const modWrap = document.getElementById("doctor-mod-filters");
    if (modWrap) {
      const modKeys = ["all", "М1", "М2", "М3", "М4", "М5"];
      modWrap.innerHTML = "";
      modKeys.forEach(mk => {
        const b = document.createElement("button");
        b.className = "level-pill" + (activeDoctorMod === mk ? " active" : "");
        b.textContent = mk === "all" ? (lang === "uk" ? "🎯 Усі (12)" : "🎯 Все (12)") : mk;
        b.onclick = () => {
          activeDoctorMod = mk;
          const firstIdx = bugs.findIndex(x => mk === "all" || x.mod === mk);
          if (firstIdx >= 0) { activeBugIdx = firstIdx; doctorShowFixed = !!state.bugs[bugs[firstIdx].id]; }
          renderDoctor();
        };
        modWrap.appendChild(b);
      });
    }

    const pills = document.getElementById("doctor-pills");
    pills.innerHTML = "";
    bugs.forEach((b, i) => {
      if (activeDoctorMod !== "all" && b.mod !== activeDoctorMod) return;
      const btn = document.createElement("button");
      const solved = !!state.bugs[b.id];
      btn.className = "step-pill" + (i === activeBugIdx ? " active" : "");
      btn.textContent = `${solved ? "✅ " : "🩺 "}${b.mod ? b.mod + " • " : ""}#${i + 1}`;
      btn.onclick = () => { activeBugIdx = i; doctorShowFixed = !!state.bugs[bugs[i].id]; renderDoctor(); };
      pills.appendChild(btn);
    });

    const bug = bugs[activeBugIdx];
    const isSolved = !!state.bugs[bug.id];
    const useFixed = isSolved && doctorShowFixed && bug.fixedSchematic;

    document.getElementById("doctor-case-title").textContent = t(bug.title);
    const fixBar = document.getElementById("doctor-fix-bar");
    if (fixBar) {
      if (isSolved && bug.fixedSchematic) {
        fixBar.classList.remove("hidden");
        fixBar.innerHTML = `
          <span>${useFixed ? (lang === "uk" ? "✅ Схему вилікувано! Поглянь, як правильно все підключено:" : "✅ Схема вылечена! Посмотри, как правильно всё подключено:") : (lang === "uk" ? "🔴 Показано початкову поломку" : "🔴 Показана исходная поломка")}</span>
          <button class="btn btn-outline" id="doc-toggle-fix" style="padding:5px 11px;font-size:0.8rem;">
            ${useFixed ? (lang === "uk" ? "🔍 Показати поломку" : "🔍 Показать поломку") : (lang === "uk" ? "✅ Показати виправлення" : "✅ Показать исправление")}
          </button>
        `;
        fixBar.querySelector("#doc-toggle-fix").onclick = () => { doctorShowFixed = !doctorShowFixed; renderDoctor(); };
      } else {
        fixBar.classList.add("hidden");
        fixBar.innerHTML = "";
      }
    }

    const hint = document.getElementById("doctor-hover-hint");
    hint.textContent = lang === "uk" ? "Наводь на дроти й деталі, щоб знайти помилку!" : "Наводи на провода и детали, чтобы найти ошибку!";
    window.renderTinkercadSchematic(
      document.getElementById("doctor-svg-mount"),
      { title: t(bug.title), schematic: useFixed ? bug.fixedSchematic : bug.schematic },
      txt => { hint.textContent = "🔍 " + txt; },
      lang
    );

    const opts = document.getElementById("doctor-opts");
    const fb = document.getElementById("doctor-fb");
    opts.innerHTML = "";
    fb.textContent = isSolved ? "✅ " + t(bug.fix) : "";

    t(bug.options).forEach((optTxt, i) => {
      const ob = document.createElement("button");
      ob.className = "quiz-opt" + (isSolved && i === bug.correct ? " correct" : "");
      ob.textContent = optTxt;
      ob.onclick = () => {
        opts.querySelectorAll(".quiz-opt").forEach(x => x.classList.remove("correct", "wrong"));
        if (i === bug.correct) {
          ob.classList.add("correct");
          fb.textContent = "🎉 " + t(bug.fix);
          state.bugs[bug.id] = true;
          doctorShowFixed = true;
          saveState();
          updateHeader();
          renderDoctor();
        } else {
          ob.classList.add("wrong");
          fb.textContent = lang === "uk" ? "Не зовсім! Придивись до дротів та резисторів на схемі 👀" : "Не совсем! Присмотрись к проводам и резисторам на схеме 👀";
        }
      };
      opts.appendChild(ob);
    });
  }

  // ==================== ЗАЛ СЛАВЫ ====================
  function renderHall(xp) {
    let rank = lang === "uk" ? "Новачок 🌱" : "Новичок 🌱";
    if (xp >= 150) rank = lang === "uk" ? "Знавець 6W 💡" : "Знаток 6W 💡";
    if (xp >= 350) rank = "Доктор схем 🩺";
    if (xp >= 600) rank = lang === "uk" ? "Юний Інженер 🏆" : "Юный Инженер 🏆";
    document.getElementById("hall-rank").textContent = `${rank} • ${xp} XP`;

    const bugCount = Object.keys(state.bugs).length;
    const modPct = (idx) => modules[idx] ? Math.round(getModuleProgress(modules[idx]) * 100) : 0;
    const achs = [
      { lvl: 1, prog: `${modPct(0)}%`, icon: "🧠", title: lang === "uk" ? "Майстер 6W" : "Мастер 6W", desc: lang === "uk" ? "Завершити Модуль 1 (База інженера)" : "Завершить Модуль 1 (База инженера)", ok: modPct(0) >= 100 },
      { lvl: 2, prog: `${bugCount}/${bugs.length}`, icon: "🩺", title: "Доктор схем", desc: lang === "uk" ? `Вилікувати всі ${bugs.length} поломок у Лабораторії` : `Вылечить все ${bugs.length} поломок в Лаборатории`, ok: bugCount >= bugs.length },
      { lvl: 3, prog: `${modPct(1)}%`, icon: "🚦", title: lang === "uk" ? "Володар датчиків" : "Повелитель датчиков", desc: lang === "uk" ? "Завершити Модуль 2 (Кнопка, Реле, Світло)" : "Завершить Модуль 2 (Кнопка, Реле, Свет)", ok: modPct(1) >= 100 },
      { lvl: 4, prog: `${modPct(2)}%`, icon: "⚙️", title: lang === "uk" ? "Інженер автоматики" : "Инженер автоматики", desc: lang === "uk" ? "Завершити Модуль 3 (Серва, PIR, Газ)" : "Завершить Модуль 3 (Серва, PIR, Газ)", ok: modPct(2) >= 100 }
    ];
    document.getElementById("achievements-grid").innerHTML = achs.map(a => `
      <div class="ach-card ${a.ok ? "unlocked" : ""}">
        <div class="ach-card-top">
          <span class="ach-lvl-pill">${lang === "uk" ? "Рівень" : "Уровень"} ${a.lvl}</span>
          <span class="muted">${a.prog}</span>
        </div>
        <div class="ach-medallion"><div class="ach-medallion-orb">${a.icon}</div></div>
        <div class="ach-title">${a.title}</div>
        <div class="ach-desc">${a.desc}</div>
        <div class="ach-cta-pill">${a.ok ? (lang === "uk" ? "✅ Отримано!" : "✅ Получено!") : (lang === "uk" ? "🔒 У процесі" : "🔒 В процессе")}</div>
      </div>
    `).join("");
  }

  // ==================== ТРЕНАЖЁР МАКЕТКИ + РЕЗИСТОРЫ ====================
  function buildBreadboardTrainer() {
    const wrap = document.getElementById("breadboard-trainer");
    const hint = document.getElementById("trainer-hint");
    const NS = "http://www.w3.org/2000/svg";
    const cols = 34, step = 22, startX = 50, W = 820, H = 260;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("class", "tc-svg");
    wrap.appendChild(svg);
    const rect = (x, y, w, h, fill, stroke = "none", rx = 6) => {
      const r = document.createElementNS(NS, "rect");
      r.setAttribute("x", x); r.setAttribute("y", y); r.setAttribute("width", w); r.setAttribute("height", h);
      r.setAttribute("fill", fill); r.setAttribute("stroke", stroke); r.setAttribute("rx", rx); svg.appendChild(r);
    };
    rect(4, 4, W - 8, H - 8, "#eef2f6", "#94a3b8", 12);
    rect(26, 146, W - 52, 16, "#cbd5e1", "none", 4);
    const splitCol = 17, leftEnd = startX + (splitCol - 1) * step + 6, rightStart = startX + splitCol * step - 6;
    const ln = (x1, y1, x2, y2, c) => {
      const e = document.createElementNS(NS, "line");
      e.setAttribute("x1", x1); e.setAttribute("y1", y1); e.setAttribute("x2", x2); e.setAttribute("y2", y2);
      e.setAttribute("stroke", c); e.setAttribute("stroke-width", "2.2"); svg.appendChild(e);
    };
    ln(startX - 8, 18, leftEnd, 18, "#2563eb"); ln(startX - 8, 44, leftEnd, 44, "#ef4444");
    ln(rightStart, 18, startX + (cols - 1) * step + 8, 18, "#2563eb"); ln(rightStart, 44, startX + (cols - 1) * step + 8, 44, "#ef4444");
    rect(leftEnd + 2, 14, rightStart - leftEnd - 4, 34, "#fef08a", "#ca8a04", 3);

    const rowsY = { "-": 25, "+": 37, A: 68, B: 84, C: 100, D: 116, E: 132, F: 174, G: 190, H: 206, I: 222, J: 238 };
    const holes = [];
    const addHole = (cx, cy, group, descObj) => {
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", cx); c.setAttribute("cy", cy); c.setAttribute("r", "4.3");
      c.setAttribute("fill", "#334155"); c.style.cursor = "pointer"; c.dataset.group = group;
      c.onclick = () => {
        holes.forEach(h => { const same = h.dataset.group === group; h.setAttribute("fill", same ? "#10b981" : "#334155"); h.setAttribute("r", same ? "5.4" : "4.3"); });
        hint.textContent = t(descObj);
      };
      svg.appendChild(c); holes.push(c);
    };
    for (let c = 1; c <= cols; c++) {
      const x = startX + (c - 1) * step, half = c <= splitCol ? "L" : "R";
      addHole(x, rowsY["-"], `neg-${half}`, { ru: "Синяя шина (−) — соединена только до жёлтого разрыва посередине!", uk: "Синя шина (−) — з'єднана лише до жовтого розриву посередині!" });
      addHole(x, rowsY["+"], `pos-${half}`, { ru: "Красная шина (+) — соединена только до жёлтого разрыва посередине!", uk: "Червона шина (+) — з'єднана лише до жовтого розриву посередині!" });
      ["A","B","C","D","E"].forEach(r => addHole(x, rowsY[r], `t-${c}`, { ru: `Столбец ${c} (A–E): соединены эти 5 дырочек!`, uk: `Стовпчик ${c} (A–E): з'єднані ці 5 отворів!` }));
      ["F","G","H","I","J"].forEach(r => addHole(x, rowsY[r], `b-${c}`, { ru: `Столбец ${c} (F–J): соединены эти 5 дырочек!`, uk: `Стовпчик ${c} (F–J): з'єднані ці 5 отворів!` }));
    }
  }

  const RES_DATA = {
    "220": {
      title: { ru: "220 Ом — защита светодиодов и подсветки LCD", uk: "220 Ом — захист світлодіодів та підсвітки LCD" },
      bands: ["#ef4444", "#ef4444", "#7c2d12", "#ca8a04"],
      names: { ru: "Красный — Красный — Коричневый — Золотой", uk: "Червоний — Червоний — Коричневий — Золотий" }
    },
    "1000": {
      title: { ru: "1 кОм — контраст V0 экрана LCD и матрица 8×8", uk: "1 кОм — контраст V0 екрана LCD і матриця 8×8" },
      bands: ["#7c2d12", "#0f172a", "#ef4444", "#ca8a04"],
      names: { ru: "Коричневый — Чёрный — Красный — Золотой", uk: "Коричневий — Чорний — Червоний — Золотий" }
    },
    "10000": {
      title: { ru: "10 кОм — делитель для фоторезистора и датчиков", uk: "10 кОм — дільник для фоторезистора й датчиків" },
      bands: ["#7c2d12", "#0f172a", "#f97316", "#ca8a04"],
      names: { ru: "Коричневый — Чёрный — Оранжевый — Золотой", uk: "Коричневий — Чорний — Помаранчевий — Золотий" }
    }
  };
  function showResistor(val) {
    activeResVal = val;
    const info = RES_DATA[val];
    document.getElementById("res-visual").innerHTML = `
      <svg width="210" height="64" viewBox="0 0 210 64">
        <line x1="8" y1="32" x2="202" y2="32" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
        <rect x="44" y="12" width="122" height="40" rx="14" fill="#e7c697" stroke="#92400e" stroke-width="2"/>
        <rect x="64" y="13" width="12" height="38" fill="${info.bands[0]}"/><rect x="88" y="13" width="12" height="38" fill="${info.bands[1]}"/>
        <rect x="112" y="13" width="12" height="38" fill="${info.bands[2]}"/><rect x="142" y="13" width="10" height="38" fill="${info.bands[3]}"/>
      </svg>
      <div><strong>${t(info.title)}</strong><div class="muted" style="font-size:0.86rem;">${t(info.names)}</div></div>
    `;
  }
  document.querySelectorAll(".res-preset").forEach(b => b.onclick = () => showResistor(b.dataset.r));

  // ==================== V8.0 DEEP LINKS ROUTER ====================
  function openTaskById(taskId, stageNum = 1) {
    for (let mi = 0; mi < modules.length; mi++) {
      for (const les of modules[mi].lessons) {
        const found = les.tasks.find(tk => tk.id === taskId);
        if (found) {
          activeModuleIdx = mi;
          switchTopPage("course");
          renderSidebar();
          renderModuleMap();
          openTask = found;
          activeStageIdx = Math.max(0, Math.min(found.stages.length - 1, stageNum - 1));
          document.getElementById("module-map-view").classList.add("hidden");
          document.getElementById("task-detail-view").classList.remove("hidden");
          renderOpenTask();
          return true;
        }
      }
    }
    return false;
  }

  function applyHashRoute() {
    const raw = (window.location.hash || "").replace(/^#/, "");
    if (!raw) return;
    const params = new URLSearchParams(raw);

    if (params.has("lang")) {
      setLang(params.get("lang"));
    }
    if (params.has("track")) {
      setTrack(params.get("track"));
    }
    if (params.has("program")) {
      setProgram(params.get("program"));
    }

    if (params.has("hall")) {
      switchTopPage("hall");
      return;
    }
    if (params.has("lab")) {
      switchTopPage("lab");
      const tab = params.get("lab");
      if (["doctor", "errors", "breadboard"].includes(tab)) switchLabTab(tab);
      if (params.has("bug")) {
        const b = parseInt(params.get("bug"), 10);
        if (b >= 1 && b <= bugs.length) { activeBugIdx = b - 1; renderDoctor(); }
      }
      return;
    }
    if (params.has("task")) {
      const wantSlides = (params.get("tab") || "").toLowerCase() === "slides";
      activeSlidesMode = wantSlides;
      activeSlidesPart = ((params.get("part") || "A").toUpperCase() === "B") ? "B" : "A";
      openTaskById(params.get("task"), parseInt(params.get("stage") || "1", 10));
      return;
    }
    if (params.has("lesson")) {
      // Дружелюбный Deep Link для презентаций: #lesson=1&part=A&tab=slides (или theory / scheme / sim / test)
      const lesNum = parseInt(params.get("lesson") || "1", 10);
      const part = (params.get("part") || "").toUpperCase();
      const tab = (params.get("tab") || "").toLowerCase();
      let ctx = null;
      if (params.has("module")) {
        const modIdx = Math.max(0, Math.min(modules.length - 1, (parseInt(params.get("module"), 10) || 1) - 1));
        const mod = modules[modIdx];
        const lIdx = Math.max(0, Math.min(mod.lessons.length - 1, lesNum - 1));
        ctx = getFlatLessons().find(x => x.modIdx === modIdx && x.lesIdx === lIdx) || null;
      } else {
        const flat = getFlatLessons();
        ctx = flat[Math.max(0, Math.min(flat.length - 1, lesNum - 1))] || null;
      }
      if (ctx && ctx.lesson) {
        if (tab === "slides") {
          openLessonSlides(ctx, part === "B" ? "B" : "A");
          return;
        }
        activeSlidesMode = false;
        const les = ctx.lesson;
        let targetTask = les.tasks[0];
        let targetStage = 1;
        if (tab === "theory") {
          targetTask = les.tasks.find(x => x.kind === "theory") || targetTask;
        } else if (tab === "scheme" || tab === "sim" || tab === "test") {
          const wantTypes = tab === "scheme" ? ["circuit", "wire_fix", "anatomy", "component_anatomy"]
            : (tab === "sim" ? ["pwm_sim", "serial_sim", "servo_sim", "lcd_sim", "seg7_sim", "keypad_sim"]
            : ["code_fix", "quiz_single", "multi_trap", "match"]);
          outer: for (const tk of les.tasks) {
            if (part === "B" && tk.level === "base" && tk.kind === "theory") continue;
            for (let si = 0; si < tk.stages.length; si++) {
              if (wantTypes.includes(tk.stages[si].type)) { targetTask = tk; targetStage = si + 1; break outer; }
            }
          }
        }
        openTaskById(targetTask.id, targetStage);
        return;
      }
    }
    if (params.has("module")) {
      const m = parseInt(params.get("module"), 10);
      if (m >= 1 && m <= modules.length) {
        activeModuleIdx = m - 1;
        switchTopPage("course");
        closeTask(); renderSidebar(); renderModuleMap();
      }
    }
  }

  window.addEventListener("hashchange", applyHashRoute);

  const copyLabBtn = document.getElementById("btn-copy-lab-link");
  if (copyLabBtn) {
    copyLabBtn.onclick = async () => {
      syncHash(`lab=${activeLabTab}${activeLabTab === "doctor" ? "&bug=" + (activeBugIdx + 1) : ""}`);
      try { await navigator.clipboard.writeText(window.location.href); } catch {}
      copyLabBtn.textContent = lang === "uk" ? "✅ Скопійовано!" : "✅ Скопировано!";
      setTimeout(() => { copyLabBtn.textContent = lang === "uk" ? "🔗 Копіювати посилання" : "🔗 Копировать ссылку"; }, 1800);
    };
  }

  const errSearch = document.getElementById("err-search-input");
  if (errSearch && window.ArduinoLabV8) {
    errSearch.addEventListener("input", () => window.ArduinoLabV8.renderErrorTranslator(lang, errSearch.value));
  }

  // Boot
  document.querySelectorAll(".track-btn").forEach(b => b.classList.toggle("active", b.dataset.track === track));
  document.querySelectorAll(".prog-btn").forEach(b => b.classList.toggle("active", b.dataset.program === program));
  if (window.ArduinoLabV8) {
    window.ArduinoLabV8.initThemeToggle();
    window.ArduinoLabV8.initTeacherMode(() => { if (openTask) renderOpenTask(); });
    window.ArduinoLabV8.initSmartMentor(() => lang, (hashStr) => {
      window.location.hash = hashStr;
      applyHashRoute();
    });
    window.ArduinoLabV8.renderErrorTranslator(lang, "");
  }
  applyStaticI18n();
  renderSidebar();
  renderModuleMap();
  renderDoctor();
  updateHeader();
  buildBreadboardTrainer();
  showResistor("220");
  applyHashRoute();
})();
