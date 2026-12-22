// ============================================================
//  ARDUINOLAB V8.0 FEATURES MODULE
//   1. Светлая тема ArduinoLab (default) + Dark Mode toggle (localStorage)
//   2. Карточка «Сдать урок» (PNG на Canvas без сервера)
//   3. Переводчик ошибок Tinkercad C++ (15 частых ошибок, RU/UA + поиск)
//   4. Режим преподавателя (скрыть подсказки + эталонный код)
// ============================================================

window.ArduinoLabV8 = (function () {
  const THEME_KEY = "arduinolab_theme_v8";
  const NAME_KEY = "arduinolab_student_name";
  let teacherMode = false;
  let hideHints = false;
  let timerTotalSec = 600;
  let timerLeftSec = 600;
  let timerRunning = false;
  let timerInterval = null;

  function fmtTime(sec) {
    const s = Math.max(0, sec);
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function beepDone() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(660, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.28);
    } catch {}
  }

  function syncTimerUI() {
    const disp = document.getElementById("tt-disp");
    const toggle = document.getElementById("tt-toggle");
    if (disp) {
      disp.textContent = fmtTime(timerLeftSec);
      disp.classList.toggle("urgent", timerLeftSec <= 30 && timerLeftSec > 0);
    }
    if (toggle) {
      toggle.textContent = timerRunning ? "⏸" : "▶";
      toggle.classList.toggle("active", timerRunning);
    }
  }

  function stopTimer() {
    timerRunning = false;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    syncTimerUI();
  }

  function startTimer() {
    if (timerLeftSec <= 0) timerLeftSec = timerTotalSec;
    if (timerRunning) return;
    timerRunning = true;
    timerInterval = setInterval(() => {
      timerLeftSec--;
      if (timerLeftSec <= 0) {
        timerLeftSec = 0;
        stopTimer();
        beepDone();
      } else {
        syncTimerUI();
      }
    }, 1000);
    syncTimerUI();
  }

  // ==================== 1. THEME (LIGHT DEFAULT / DARK TOGGLE) ====================
  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    const btn = document.getElementById("btn-theme-toggle");
    if (btn) {
      btn.textContent = isDark ? "☀️" : "🌙";
      btn.classList.toggle("active", isDark);
    }
    try { localStorage.setItem(THEME_KEY, isDark ? "dark" : "light"); } catch {}
  }

  function initThemeToggle() {
    let saved = "light";
    try { saved = localStorage.getItem(THEME_KEY) || "light"; } catch {}
    applyTheme(saved);
    const btn = document.getElementById("btn-theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme");
        applyTheme(cur === "dark" ? "light" : "dark");
      });
    }
  }

  // ==================== 2. TEACHER MODE ====================
  function initTeacherMode(onToggle) {
    const btn = document.getElementById("btn-teacher-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      teacherMode = !teacherMode;
      btn.textContent = teacherMode ? "👨‍🏫" : "🔒";
      btn.classList.toggle("active", teacherMode);
      if (!teacherMode) {
        hideHints = false;
        document.body.classList.remove("teacher-hide-hints");
      }
      if (onToggle) onToggle(teacherMode);
    });
  }

  function renderTeacherBar(openTask, stage, lang, t) {
    const bar = document.getElementById("teacher-bar");
    if (!bar) return;
    if (!teacherMode) {
      bar.classList.add("hidden");
      bar.innerHTML = "";
      return;
    }
    bar.classList.remove("hidden");
    const hasSolution = stage && (stage.mustContain || stage.code || stage.correct !== undefined);
    const minLbl = lang === "uk" ? "хв" : "мин";
    bar.innerHTML = `
      <span>👨‍🏫 ${lang === "uk" ? "Режим викладача" : "Режим преподавателя"}</span>
      <button class="btn btn-outline" id="tb-blur" style="padding:5px 10px;font-size:0.8rem;">
        ${hideHints ? (lang === "uk" ? "👁 Показати підказки" : "👁 Показать подсказки") : (lang === "uk" ? "🙈 Сховати підказки (для екрана)" : "🙈 Скрыть подсказки (для экрана)")}
      </button>
      ${hasSolution ? `<button class="btn btn-outline" id="tb-ans" style="padding:5px 10px;font-size:0.8rem;">💻 ${lang === "uk" ? "Еталонна відповідь" : "Эталонный ответ"}</button>` : ""}
      <div class="teacher-timer-box" aria-label="${lang === "uk" ? "Таймер етапу" : "Таймер этапа"}">
        <button type="button" class="tt-btn ${timerTotalSec === 300 ? "active" : ""}" data-min="5">5 ${minLbl}</button>
        <button type="button" class="tt-btn ${timerTotalSec === 600 ? "active" : ""}" data-min="10">10 ${minLbl}</button>
        <button type="button" class="tt-btn ${timerTotalSec === 900 ? "active" : ""}" data-min="15">15 ${minLbl}</button>
        <span class="tt-display ${timerLeftSec <= 30 && timerLeftSec > 0 ? "urgent" : ""}" id="tt-disp">${fmtTime(timerLeftSec)}</span>
        <button type="button" class="tt-btn ${timerRunning ? "active" : ""}" id="tt-toggle" title="${lang === "uk" ? "Старт / Пауза" : "Старт / Пауза"}">${timerRunning ? "⏸" : "▶"}</button>
        <button type="button" class="tt-btn" id="tt-reset" title="${lang === "uk" ? "Скинути" : "Сбросить"}">↺</button>
      </div>
      <div id="tb-sol-box" class="hidden" style="width:100%;margin-top:6px;"></div>
    `;
    bar.querySelectorAll(".tt-btn[data-min]").forEach((pBtn) => {
      pBtn.onclick = () => {
        const m = parseInt(pBtn.dataset.min, 10);
        stopTimer();
        timerTotalSec = m * 60;
        timerLeftSec = m * 60;
        bar.querySelectorAll(".tt-btn[data-min]").forEach((x) => x.classList.toggle("active", x === pBtn));
        syncTimerUI();
      };
    });
    const ttToggle = bar.querySelector("#tt-toggle");
    if (ttToggle) ttToggle.onclick = () => (timerRunning ? stopTimer() : startTimer());
    const ttReset = bar.querySelector("#tt-reset");
    if (ttReset) ttReset.onclick = () => { stopTimer(); timerLeftSec = timerTotalSec; syncTimerUI(); };

    bar.querySelector("#tb-blur").onclick = () => {
      hideHints = !hideHints;
      document.body.classList.toggle("teacher-hide-hints", hideHints);
      renderTeacherBar(openTask, stage, lang, t);
    };
    const ansBtn = bar.querySelector("#tb-ans");
    if (ansBtn) {
      ansBtn.onclick = () => {
        const box = bar.querySelector("#tb-sol-box");
        box.classList.toggle("hidden");
        if (stage.mustContain) {
          const codeTxt = `${lang === "uk" ? "// Обов'язково в коді:" : "// Обязательно в коде:"}\n${stage.mustContain.join("\n")}`;
          box.innerHTML = wrapCodeBlock(codeTxt, lang, "slide-code");
          attachCopyHandlers(box, lang);
        } else if (stage.code) {
          box.innerHTML = wrapCodeBlock(stage.code, lang, "slide-code");
          attachCopyHandlers(box, lang);
        } else if (stage.correct !== undefined && stage.options) {
          const opts = t(stage.options);
          box.innerHTML = `<div style="background:#fff;color:#14532d;padding:8px 12px;border-radius:8px;border:1px solid #86efac;">✅ ${opts[stage.correct]}</div>`;
        }
      };
    }
  }

  // ==================== 3. TURN-IN RESULT PNG CARD ====================
  function toggleTurnInCard(ctx) {
    const box = document.getElementById("turnin-modal");
    if (!box) return;
    if (!box.classList.contains("hidden")) {
      box.classList.add("hidden");
      return;
    }
    const { taskTitle, modTitle, score, total, level, lang } = ctx;
    let savedName = "";
    try { savedName = localStorage.getItem(NAME_KEY) || ""; } catch {}
    box.classList.remove("hidden");
    box.innerHTML = `
      <div class="turnin-controls">
        <input type="text" id="ti-name" class="turnin-input" value="${savedName.replace(/"/g, "&quot;")}" placeholder="${lang === "uk" ? "Твоє ім'я (наприклад, Стас)" : "Твоё имя (например, Стас)"}" />
        <button class="btn btn-primary" id="ti-render">🎨 ${lang === "uk" ? "Оновити картку" : "Обновить карточку"}</button>
        <a class="btn btn-outline" id="ti-dl" download="ArduinoLab_Result.png">⬇ ${lang === "uk" ? "Завантажити PNG" : "Скачать PNG"}</a>
      </div>
      <canvas id="ti-canvas" width="880" height="460" style="width:100%;max-width:720px;border-radius:12px;border:1.5px solid #cbd5e1;display:block;margin:0 auto;"></canvas>
    `;

    const canvas = box.querySelector("#ti-canvas");
    const c = canvas.getContext("2d");
    const nameIn = box.querySelector("#ti-name");
    const dl = box.querySelector("#ti-dl");

    function draw() {
      const nm = nameIn.value.trim() || (lang === "uk" ? "Юний Інженер" : "Юный Инженер");
      try { if (nameIn.value.trim()) localStorage.setItem(NAME_KEY, nameIn.value.trim()); } catch {}

      // Light ArduinoLab card style
      c.fillStyle = "#f8fafc"; c.fillRect(0, 0, 880, 460);
      c.fillStyle = "#ffffff"; c.fillRect(24, 24, 832, 412);
      c.strokeStyle = "#7c3aed"; c.lineWidth = 6; c.strokeRect(24, 24, 832, 412);

      // Top purple header strip
      const grad = c.createLinearGradient(24, 24, 856, 24);
      grad.addColorStop(0, "#7c3aed"); grad.addColorStop(1, "#5b21b6");
      c.fillStyle = grad; c.fillRect(24, 24, 832, 74);

      c.fillStyle = "#ffffff"; c.font = "bold 24px Segoe UI"; c.textAlign = "left";
      c.fillText("⚡ ArduinoLab • " + (lang === "uk" ? "КАРТКА РЕЗУЛЬТАТУ" : "КАРТОЧКА РЕЗУЛЬТАТА"), 52, 70);
      c.textAlign = "right"; c.font = "bold 18px Segoe UI"; c.fillStyle = "#ede9fe";
      c.fillText(new Date().toLocaleDateString(), 828, 68);

      // Student & Lesson info
      c.textAlign = "left";
      c.fillStyle = "#64748b"; c.font = "bold 16px Segoe UI";
      c.fillText(lang === "uk" ? "УЧЕНЬ / УЧЕНИЦЯ:" : "УЧЕНИК / УЧЕНИЦА:", 56, 146);
      c.fillStyle = "#0f172a"; c.font = "bold 36px Segoe UI";
      c.fillText(nm, 56, 190);

      c.fillStyle = "#64748b"; c.font = "bold 16px Segoe UI";
      c.fillText(modTitle, 56, 238);
      c.fillStyle = "#1e293b"; c.font = "bold 23px Segoe UI";
      c.fillText(taskTitle.slice(0, 56), 56, 274);

      // Score & Level badges
      const lvlMap = {
        base: { bg: "#dcfce7", fg: "#166534", txt: lang === "uk" ? "🟢 БАЗА" : "🟢 БАЗА" },
        mid:  { bg: "#fef3c7", fg: "#92400e", txt: lang === "uk" ? "🟡 СЕРЕДНІЙ" : "🟡 СРЕДНИЙ" },
        pro:  { bg: "#fae8ff", fg: "#86198f", txt: lang === "uk" ? "🔥 ПРОФІ" : "🔥 ПРОФИ" }
      };
      const lv = lvlMap[level] || lvlMap.base;
      c.fillStyle = lv.bg; c.fillRect(56, 316, 210, 54);
      c.fillStyle = lv.fg; c.font = "bold 22px Segoe UI"; c.textAlign = "center";
      c.fillText(lv.txt, 161, 351);

      const pct = total ? Math.round((score / total) * 100) : 100;
      c.fillStyle = "#ede9fe"; c.fillRect(288, 316, 280, 54);
      c.fillStyle = "#5b21b6"; c.font = "bold 22px Segoe UI";
      c.fillText(`🏆 ${score} / ${total} (${pct}%)`, 428, 351);

      c.fillStyle = "#10b981"; c.fillRect(590, 316, 236, 54);
      c.fillStyle = "#ffffff"; c.font = "bold 20px Segoe UI";
      c.fillText(score >= total ? (lang === "uk" ? "✅ УРОК ЗДАНО!" : "✅ УРОК СДАН!") : (lang === "uk" ? "⚡ У ПРОЦЕСІ" : "⚡ В ПРОЦЕССЕ"), 708, 350);

      c.textAlign = "left"; c.fillStyle = "#94a3b8"; c.font = "14px Segoe UI";
      c.fillText("https://6had9owf1end.github.io/stas-arduino/", 56, 412);

      dl.href = canvas.toDataURL("image/png");
    }

    box.querySelector("#ti-render").onclick = draw;
    nameIn.addEventListener("input", draw);
    draw();
  }

  // ==================== 4. TINKERCAD C++ ERROR TRANSLATOR (15 ERRORS) ====================
  const CPP_ERRORS = [
    {
      key: "expected ';' before",
      ru: "Забыта точка с запятой «;» в конце предыдущей строчки! В C++ почти каждая команда обязана заканчиваться «;».",
      uk: "Забуто крапку з комою «;» в кінці попереднього рядка! У C++ майже кожна команда закінчується на «;».",
      bad: "digitalWrite(13, HIGH)\ndelay(1000);",
      good: "digitalWrite(13, HIGH);\ndelay(1000);"
    },
    {
      key: "was not declared in this scope",
      ru: "Опечатка в имени команды/переменной, неправильный регистр (HIGH ≠ high, digitalWrite ≠ digitalwrite) или забыл объявить переменную.",
      uk: "Описка в назві команди/змінної, неправильний регістр (HIGH ≠ high) або забув оголосити змінну.",
      bad: "digitalwrite(13, High);\npin = 5;",
      good: "digitalWrite(13, HIGH);\nint pin = 5;"
    },
    {
      key: "expected '}' at end of input",
      ru: "Не хватает закрывающей фигурной скобки «}» в конце функции setup(), loop() или блока if / for! Посчитай пары { и }.",
      uk: "Не вистачає фігурної дужки «}», що закриває setup(), loop() чи блок if / for! Порахуй пари { і }.",
      bad: "void loop() {\n  digitalWrite(13, HIGH);\n// забыли }",
      bad_uk: "void loop() {\n  digitalWrite(13, HIGH);\n// забули }",
      good: "void loop() {\n  digitalWrite(13, HIGH);\n}"
    },
    {
      key: "redefinition of 'void loop()'",
      ru: "В коде оказались ДВЕ функции loop() (или два setup())! Часто бывает, когда вставили новый код поверх старого и не удалили старый.",
      uk: "У коді опинилися ДВІ функції loop() (або два setup())! Часто буває при вставці нового коду поверх старого.",
      bad: "void loop() { ... }\nvoid loop() { ... }",
      good: "// Только ОДИН setup() и\n// только ОДИН loop()!",
      good_uk: "// Лише ОДИН setup() і\n// лише ОДИН loop()!"
    },
    {
      key: "expected ')' before",
      ru: "Забыта закрывающая круглая скобка «)» внутри delay(...), digitalWrite(...) или if(...).",
      uk: "Забуто круглу дужку «)» усередині delay(...), digitalWrite(...) чи if(...).",
      bad: "if (digitalRead(4) == LOW {\n  delay(500;",
      good: "if (digitalRead(4) == LOW) {\n  delay(500);"
    },
    {
      key: "too few arguments to function",
      ru: "Команде передали слишком мало параметров! Например, digitalWrite ждёт 2 числа (пин и HIGH/LOW), а map() ждёт 5 чисел.",
      uk: "Команді передали замало параметрів! Наприклад, digitalWrite чекає 2 аргументи (пін і HIGH/LOW), а map() — 5.",
      bad: "digitalWrite(13);\npinMode(13);",
      good: "digitalWrite(13, HIGH);\npinMode(13, OUTPUT);"
    },
    {
      key: "too many arguments to function",
      ru: "Передали лишний параметр или перепутали точку с запятой внутри скобок.",
      uk: "Передали зайвий параметр або зайву кому всередині дужок.",
      bad: "delay(1000, 500);",
      good: "delay(1000);"
    },
    {
      key: "stray '\\320' / stray '\\321' in program",
      ru: "В коде спряталась русская/украинская буква (например, русская «с» вместо английской «c») или «кривые» кавычки из Word!",
      uk: "У коді заховалася кирилична літера (наприклад, «с» замість латинської «c») або фігурні лапки!",
      bad: "int с = 5; // русская «с»!",
      bad_uk: "int с = 5; // кирилична «с»!",
      good: "int c = 5; // латинская 'c'!",
      good_uk: "int c = 5; // латинська 'c'!"
    },
    {
      key: "expected primary-expression before",
      ru: "Внутри формулы или условия if() стоит лишний символ, пустое место или опечатка в знаке сравнения (=> вместо >=).",
      uk: "Усередині формули або умови if() є зайвий символ чи описка у знаку порівняння (=> замість >=).",
      bad: "if (val => 450) {\n  int x = ;",
      good: "if (val >= 450) {\n  int x = 10;"
    },
    {
      key: "lvalue required as left operand",
      ru: "Попытались присвоить значение числу или функции слева от знака «=», либо написали одно «=» вместо сравнения «==»!",
      uk: "Спробували присвоїти значення числу або функції ліворуч від «=», або написали одне «=» замість «==»!",
      bad: "if (digitalRead(4) = LOW)",
      good: "if (digitalRead(4) == LOW)"
    },
    {
      key: "expected unqualified-id before",
      ru: "Команда написана ВНЕ функций setup() и loop(), либо перед скобкой { случайно стоит лишняя «;».",
      uk: "Команда написана ПОЗА функціями setup() і loop(), або перед дужкою { стоїть зайва «;».",
      bad: "void loop(); {\n  delay(500);\n}",
      good: "void loop() {\n  delay(500);\n}"
    },
    {
      key: "No such file or directory (#include)",
      ru: "Неправильное имя библиотеки в #include <...> или библиотека не установлена в Arduino IDE.",
      uk: "Неправильна назва бібліотеки в #include <...> або бібліотека не встановлена в Arduino IDE.",
      bad: "#include <servo.h>",
      good: "#include <Servo.h>"
    },
    {
      key: "undefined reference to 'setup' / 'loop'",
      ru: "Удалили функцию void setup() или void loop() — без них скетч Arduino не сможет запуститься!",
      uk: "Видалили функцію void setup() або void loop() — без них скетч Arduino не зможе запуститися!",
      bad: "void setup() { pinMode(13, OUTPUT); }\n// нет loop()!",
      bad_uk: "void setup() { pinMode(13, OUTPUT); }\n// немає loop()!",
      good: "void setup() { pinMode(13, OUTPUT); }\nvoid loop() {}"
    },
    {
      key: "'else' without a previous 'if'",
      ru: "Перед словом else стоит лишняя точка с запятой после if(...) или потерялась пара фигурных скобок.",
      uk: "Перед словом else стоїть зайва крапка з комою після if(...) або загубилася фігурна дужка.",
      bad: "if (val < 300); {\n  ...\n} else { ... }",
      good: "if (val < 300) {\n  ...\n} else { ... }"
    },
    {
      key: "missing terminating \" character",
      ru: "Забыли закрыть кавычку в тексте внутри Serial.print(\"...\") или lcd.print(\"...\")!",
      uk: "Забули закрити лапку в тексті всередині Serial.print(\"...\") або lcd.print(\"...\")!",
      bad: "lcd.print(\"STATUS: OK);",
      good: "lcd.print(\"STATUS: OK\");"
    }
  ];

  function renderErrorTranslator(lang, query = "") {
    const list = document.getElementById("err-list");
    if (!list) return;
    const titleEl = document.getElementById("err-tr-title");
    const subEl = document.getElementById("err-tr-sub");
    if (titleEl) titleEl.textContent = lang === "uk" ? "🛠️ Перекладач помилок Tinkercad C++" : "🛠️ Переводчик ошибок Tinkercad C++";
    if (subEl) subEl.textContent = lang === "uk"
      ? "Встав або почни вводити червону помилку з консолі Tinkercad / Arduino IDE — поясню простими словами і покажу, як полагодити!"
      : "Вставь или начни вводить красную ошибку из консоли Tinkercad / Arduino IDE — объясню простыми словами и покажу, как починить!";

    const q = query.trim().toLowerCase();
    const filtered = CPP_ERRORS.filter(e =>
      !q || e.key.toLowerCase().includes(q) || e.ru.toLowerCase().includes(q) || e.uk.toLowerCase().includes(q)
    );
    if (!filtered.length) {
      list.innerHTML = `<div class="muted">${lang === "uk" ? "Нічого не знайдено. Спробуй ввести 1–2 слова з помилки (наприклад: expected, declared, loop)." : "Ничего не найдено. Попробуй ввести 1–2 слова из ошибки (например: expected, declared, loop)."}</div>`;
      return;
    }
    list.innerHTML = filtered.map(e => {
      const badCode = (lang === "uk" && e.bad_uk) ? e.bad_uk : e.bad;
      const goodCode = (lang === "uk" && e.good_uk) ? e.good_uk : e.good;
      return `
      <div class="err-card">
        <div class="err-code-key">❌ ${e.key.replace(/</g, "&lt;")}</div>
        <div style="font-size:0.9rem;">${lang === "uk" ? e.uk : e.ru}</div>
        <div class="err-diff">
          <pre class="err-mini bad">❌ ${badCode.replace(/</g, "&lt;")}</pre>
          <div class="code-block-wrap" style="margin:0;">
            <button type="button" class="btn-copy-code" data-copy="${encodeURIComponent(goodCode)}">📋 ${lang === "uk" ? "Копіювати" : "Копировать"}</button>
            <pre class="err-mini good">✅ ${goodCode.replace(/</g, "&lt;")}</pre>
          </div>
        </div>
      </div>
    `;
    }).join("");
    attachCopyHandlers(list, lang);
  }

  // ==================== 5. COPY CODE BUTTON + SCRATCH/PYTHON TRACK BRIDGE ====================
  function wrapCodeBlock(codeStr, lang, preClass = "slide-code") {
    const clean = String(codeStr || "");
    const esc = clean.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const btnLbl = lang === "uk" ? "📋 Копіювати" : "📋 Копировать";
    return `<div class="code-block-wrap"><button type="button" class="btn-copy-code" data-copy="${encodeURIComponent(clean)}">${btnLbl}</button><pre class="${preClass}">${esc}</pre></div>`;
  }

  function attachCopyHandlers(rootEl, lang) {
    if (!rootEl) return;
    rootEl.querySelectorAll(".btn-copy-code").forEach(btn => {
      if (btn.dataset.boundCopy) return;
      btn.dataset.boundCopy = "1";
      btn.addEventListener("click", async () => {
        const text = decodeURIComponent(btn.dataset.copy || "");
        try { await navigator.clipboard.writeText(text); } catch {}
        const prev = btn.textContent;
        btn.classList.add("copied");
        btn.textContent = lang === "uk" ? "✅ Скопійовано!" : "✅ Скопировано!";
        setTimeout(() => {
          btn.classList.remove("copied");
          btn.textContent = prev;
        }, 1600);
      });
    });
  }

  function buildScratchBlocksFromCode(codeStr, lang) {
    const uk = lang === "uk";
    const s = String(codeStr || "");
    const blocks = [];
    blocks.push({ cls: "sb-hat", txt: uk ? "🚩 Коли прапорець натиснуто  →  void setup()" : "🚩 Когда флажок нажат  →  void setup()" });
    blocks.push({ cls: "sb-loop", txt: uk ? "🔁 Завжди (по колу)  →  void loop()" : "🔁 Всегда (по кругу)  →  void loop()" });
    if (/digitalWrite\s*\([^)]*HIGH/i.test(s)) {
      blocks.push({ cls: "sb-out", txt: uk ? "🟦 Задати вивід → ВИСОКИЙ (Увімкнути)" : "🟦 Задать вывод → ВЫСОКИЙ (Включить)" });
    }
    if (/analogWrite/i.test(s)) {
      blocks.push({ cls: "sb-out", txt: uk ? "🟦 Задати яскравість ~ШИМ (0..255)" : "🟦 Задать яркость ~ШИМ (0..255)" });
    }
    if (/tone\s*\(/i.test(s)) {
      blocks.push({ cls: "sb-out", txt: uk ? "🔊 Відтворити ноту на зумері (Гц)" : "🔊 Воспроизвести ноту на зуммере (Гц)" });
    }
    if (/\.write\s*\(/i.test(s)) {
      blocks.push({ cls: "sb-out", txt: uk ? "⚙️ Повернути сервопривід на кут (0°..180°)" : "⚙️ Повернуть сервопривод на угол (0°..180°)" });
    }
    if (/lcd\.print/i.test(s)) {
      blocks.push({ cls: "sb-out", txt: uk ? "📟 Вивести текст на екран LCD 1602" : "📟 Вывести текст на экран LCD 1602" });
    }
    if (/if\s*\(/i.test(s)) {
      blocks.push({ cls: "sb-if", txt: uk ? "🟣 Якщо <умова датчика / кнопки> → виконати дію" : "🟣 Если <условие датчика / кнопки> → выполнить действие" });
    }
    if (/for\s*\(/i.test(s)) {
      blocks.push({ cls: "sb-if", txt: uk ? "🔁 Повторити N разів (цикл for)" : "🔁 Повторить N раз (цикл for)" });
    }
    if (/delay\s*\(/i.test(s)) {
      blocks.push({ cls: "sb-wait", txt: uk ? "⏱ Чекати (пауза у мілісекундах)" : "⏱ Ждать (пауза в миллисекундах)" });
    }
    if (/digitalWrite\s*\([^)]*LOW/i.test(s)) {
      blocks.push({ cls: "sb-out", txt: uk ? "🟦 Задати вивід → НИЗЬКИЙ (Вимкнути)" : "🟦 Задать вывод → НИЗКИЙ (Выключить)" });
    }
    return `
      <div class="scratch-blocks-card">
        <div class="sb-title">🧩 ${uk ? "Режим Scratch: візуальні блоки Tinkercad" : "Режим Scratch: визуальные блоки Tinkercad"}</div>
        <div class="sb-stack">${blocks.map(b => `<div class="sb-block ${b.cls}">${b.txt}</div>`).join("")}</div>
        <div class="sb-note">💡 ${uk ? "Перемкни на «🐍 Python → C++» у шапці, щоб одразу бачити код C++ на першому плані." : "Переключи на «🐍 Python → C++» в шапке, чтобы сразу видеть код C++ на первом плане."}</div>
      </div>
    `;
  }

  function buildPythonBridge(codeStr, lang) {
    const uk = lang === "uk";
    const s = String(codeStr || "");
    const chips = [
      uk ? "відступи <code>:</code>  →  дужки <code>{ ... }</code>" : "отступы <code>:</code>  →  скобки <code>{ ... }</code>",
      uk ? "кінець рядка  →  <code>;</code>" : "конец строки  →  <code>;</code>"
    ];
    if (/delay\s*\(/i.test(s)) chips.push("<code>time.sleep(1)</code>  →  <code>delay(1000);</code>");
    if (/Serial\.print/i.test(s)) chips.push("<code>print(x)</code>  →  <code>Serial.println(x);</code>");
    if (/for\s*\(/i.test(s)) chips.push("<code>for i in range(3):</code>  →  <code>for (int i=0; i&lt;3; i++)</code>");
    if (/if\s*\(/i.test(s)) chips.push("<code>if a == 1:</code>  →  <code>if (a == 1) { ... }</code>");
    if (/void\s+(setup|loop)/i.test(s)) chips.push("<code>def loop():</code>  →  <code>void loop() { }</code>");
    return `
      <div class="python-bridge-card">
        <div class="py-title">🐍 ${uk ? "Місток Python → C++ (аналогії для швидкого старту):" : "Мостик Python → C++ (аналогии для быстрого старта):"}</div>
        <div class="py-grid">${chips.map(c => `<div class="py-chip">${c}</div>`).join("")}</div>
      </div>
    `;
  }

  function renderTrackCodeSection(codeStr, track, lang) {
    const uk = lang === "uk";
    if (track === "scratch") {
      return `
        ${buildScratchBlocksFromCode(codeStr, lang)}
        <details class="code-spoiler">
          <summary>💻 ${uk ? "Показати код C++ (під капотом блоків)" : "Показать код C++ (под капотом блоков)"}</summary>
          ${wrapCodeBlock(codeStr, lang, "slide-code")}
        </details>
      `;
    }
    return `
      ${buildPythonBridge(codeStr, lang)}
      ${wrapCodeBlock(codeStr, lang, "slide-code")}
    `;
  }

  // ==================== 6. OFFLINE SMART MENTOR (2–3 CLICKS, RU/UA) ====================
  const MENTOR_TREE = [
    {
      id: "led",
      label: { ru: "💡 Светодиод (LED) не горит / взорвался 💥 / еле светится", uk: "💡 Світлодіод (LED) не горить / вибухнув 💥 / ледь світиться" },
      sub: [
        {
          id: "led_boom",
          label: { ru: "💥 Иконка взрыва в Tinkercad", uk: "💥 Іконка вибуху у Tinkercad" },
          steps: {
            ru: [
              "Поставь защитный резистор 220 Ω (без него ток 5 В сжигает светодиод).",
              "Проверь, чтобы резистор перешагивал центральную канавку (например, E11 → F11), а не стоял в одном столбике A11–E11.",
              "Убедись, что в настройках резистора Tinkercad выбраны «Ом» (Ω), а не «кОм»."
            ],
            uk: [
              "Постав захисний резистор 220 Ω (без нього струм 5 В спалює світлодіод).",
              "Перевір, щоб резистор переступав центральну канавку (наприклад, E11 → F11), а не стояв в одному стовпчику A11–E11.",
              "Переконайся, що в налаштуваннях резистора Tinkercad обрано «Ом» (Ω), а не «кОм»."
            ]
          },
          tip: { ru: "Если LED взорвался — проблема всегда в защите по току!", uk: "Якщо LED вибухнув — проблема завжди у захисті за струмом!" },
          linkHash: "lab=doctor&bug=1",
          linkLabel: { ru: "🩺 Открыть разбор в Докторе схем", uk: "🩺 Відкрити розбір у Докторі схем" }
        },
        {
          id: "led_off",
          label: { ru: "🌑 Вообще не горит", uk: "🌑 Взагалі не горить" },
          steps: {
            ru: [
              "Проверь полярность LED: длинная ножка (анод +) идёт к сигналу, короткая (катод −) — к GND.",
              "Убедись, что чёрный провод GND подключён от Arduino к синей шине (−), и проверь разрыв шины после 25-го столбца на макетке 830.",
              "Сверь номер пина на макетке (например, D13) с номером пина в коде или блоках."
            ],
            uk: [
              "Перевір полярність LED: довга ніжка (анод +) йде до сигналу, коротка (катод −) — до GND.",
              "Переконайся, що чорний дріт GND підключено від Arduino до синьої шини (−), і перевір розрив шини після 25-го стовпчика на макетці 830.",
              "Звір номер піна на макетці (наприклад, D13) із номером піна в коді або блоках."
            ]
          },
          tip: { ru: "Поменял ножки LED местами? Ничего страшного — просто разверни его!", uk: "Поміняв ніжки LED місцями? Нічого страшного — просто розверни його!" },
          linkHash: "lab=doctor&bug=4",
          linkLabel: { ru: "🩺 Проверить кейс с разрывом шины", uk: "🩺 Перевірити кейс із розривом шини" }
        },
        {
          id: "led_dim",
          label: { ru: "🕯 Светится еле-еле", uk: "🕯 Світиться ледь-ледь" },
          steps: {
            ru: [
              "Кликни по резистору в Tinkercad и переключи «кОм» на «Ом» — введи 220.",
              "Проверь цветные полоски на реальном резисторе: для 220 Ω должно быть Красный–Красный–Коричневый.",
              "Убедись, что не поставил резистор 10 кОм (для фоторезистора) вместо 220 Ω."
            ],
            uk: [
              "Клікни по резистору у Tinkercad і перемкни «кОм» на «Ом» — введи 220.",
              "Перевір кольорові смужки на реальному резисторі: для 220 Ω має бути Червоний–Червоний–Коричневий.",
              "Переконайся, що не поставив резистор 10 кОм (для фоторезистора) замість 220 Ω."
            ]
          },
          tip: { ru: "Резистор 1 кОм пропускает в 4.5 раза меньше тока, чем 220 Ω!", uk: "Резистор 1 кОм пропускає у 4.5 раза менше струму, ніж 220 Ω!" },
          linkHash: "lab=doctor&bug=3",
          linkLabel: { ru: "🩺 Открыть кейс про 1 кОм", uk: "🩺 Відкрити кейс про 1 кОм" }
        }
      ]
    },
    {
      id: "code",
      label: { ru: "💻 Красная ошибка в коде C++", uk: "💻 Червона помилка в коді C++" },
      sub: [
        {
          id: "code_semi",
          label: { ru: "expected ';' или expected '}'", uk: "expected ';' або expected '}'" },
          steps: {
            ru: [
              "Посмотри на строчку ВЫШЕ указанной: в C++ почти каждая команда заканчивается точкой с запятой «;».",
              "Посчитай пары скобок: каждой открывающей «{» нужна закрывающая «}», каждой «(» — своя «)».",
              "Проверь, нет ли лишней «;» сразу после void loop() или if (...)."
            ],
            uk: [
              "Поглянь на рядок ВИЩЕ зазначеного: у C++ майже кожна команда закінчується крапкою з комою «;».",
              "Порахуй пари дужок: кожній «{» потрібна «}», кожній «(» — своя «)».",
              "Перевір, чи немає зайвої «;» одразу після void loop() або if (...)."
            ]
          },
          tip: { ru: "9 из 10 ошибок новичков — это забытая «;» или «}»!", uk: "9 із 10 помилок новачків — це забута «;» або «}»!" },
          linkHash: "lab=errors",
          linkLabel: { ru: "🛠️ Открыть Переводчик ошибок C++", uk: "🛠️ Відкрити Перекладач помилок C++" }
        },
        {
          id: "code_decl",
          label: { ru: "was not declared или stray '\\320'", uk: "was not declared або stray '\\320'" },
          steps: {
            ru: [
              "Проверь регистр букв: в C++ важно писать digitalWrite, pinMode, HIGH, LOW (high ≠ HIGH).",
              "Проверь, нет ли в коде кириллических букв (например, русской «с» вместо латинской 'c') или фигурных кавычек.",
              "Убедись, что каждая переменная объявлена (например, int pin = 13;)."
            ],
            uk: [
              "Перевір регістр літер: у C++ важливо писати digitalWrite, pinMode, HIGH, LOW (high ≠ HIGH).",
              "Перевір, чи немає в коді кириличних літер (наприклад, «с» замість латинської 'c') або фігурних лапок.",
              "Переконайся, що кожна змінна оголошена (наприклад, int pin = 13;)."
            ]
          },
          tip: { ru: "Переключи раскладку на английский (EN) перед тем, как печатать код!", uk: "Перемкни розкладку на англійську (EN) перед тим, як друкувати код!" },
          linkHash: "lab=errors",
          linkLabel: { ru: "🛠️ Открыть Переводчик ошибок C++", uk: "🛠️ Відкрити Перекладач помилок C++" }
        },
        {
          id: "code_redef",
          label: { ru: "redefinition of loop или нет setup", uk: "redefinition of loop або немає setup" },
          steps: {
            ru: [
              "В скетче Arduino должны быть ровно ОДНА функция void setup() и ОДНА void loop().",
              "Если вставлял новый код — сначала выдели и удали весь старый код (Ctrl+A → Delete).",
              "Убедись, что не удалил случайно заголовки setup() или loop()."
            ],
            uk: [
              "У скетчі Arduino мають бути рівно ОДНА функція void setup() і ОДНА void loop().",
              "Якщо вставляв новий код — спочатку виділи й видали весь старий код (Ctrl+A → Delete).",
              "Переконайся, що не видалив випадково заголовки setup() або loop()."
            ]
          },
          tip: { ru: "Правило: один проект = один setup() + один loop()!", uk: "Правило: один проєкт = один setup() + один loop()!" },
          linkHash: "lab=errors",
          linkLabel: { ru: "🛠️ Открыть Переводчик ошибок C++", uk: "🛠️ Відкрити Перекладач помилок C++" }
        }
      ]
    },
    {
      id: "input",
      label: { ru: "🔘 Кнопка, фоторезистор или потенциометр не работают", uk: "🔘 Кнопка, фоторезистор або потенціометр не працюють" },
      sub: [
        {
          id: "in_btn",
          label: { ru: "Кнопка «нажата» всегда или скачет", uk: "Кнопка «натиснута» завжди або стрибає" },
          steps: {
            ru: [
              "Подключи провода к кнопке по ДИАГОНАЛИ (например, столбец 8 и столбец 10), а не к одной стороне.",
              "В setup() укажи pinMode(4, INPUT_PULLUP); вместо обычного INPUT.",
              "Помни: с INPUT_PULLUP нажатая кнопка выдаёт LOW, а отпущенная — HIGH."
            ],
            uk: [
              "Підключи дроти до кнопки по ДІАГОНАЛІ (наприклад, стовпчик 8 і стовпчик 10), а не до однієї сторони.",
              "У setup() вкажи pinMode(4, INPUT_PULLUP); замість звичайного INPUT.",
              "Пам'ятай: з INPUT_PULLUP натиснута кнопка видає LOW, а відпущена — HIGH."
            ]
          },
          tip: { ru: "Диагональ кнопки + INPUT_PULLUP = никаких ложных нажатий!", uk: "Діагональ кнопки + INPUT_PULLUP = жодних хибних натискань!" },
          linkHash: "lab=doctor&bug=6",
          linkLabel: { ru: "🩺 Открыть кейс про кнопку", uk: "🩺 Відкрити кейс про кнопку" }
        },
        {
          id: "in_pot",
          label: { ru: "Потенциометр / фоторезистор всегда 0 или 1023", uk: "Потенціометр / фоторезистор завжди 0 або 1023" },
          steps: {
            ru: [
              "У потенциометра сигнал на A0 снимай строго со СРЕДНЕЙ ножки (S), а крайние подключай к +5V и GND.",
              "Для фоторезистора обязательно поставь второй резистор 10 кОм на GND (делитель напряжения).",
              "Проверь в Serial.println(analogRead(A0)), что число плавно меняется от 0 до 1023."
            ],
            uk: [
              "У потенціометра сигнал на A0 знімай суворо із СЕРЕДНЬОЇ ніжки (S), а крайні підключай до +5V та GND.",
              "Для фоторезистора обов'язково постав другий резистор 10 кОм на GND (дільник напруги).",
              "Перевір у Serial.println(analogRead(A0)), що число плавно змінюється від 0 до 1023."
            ]
          },
          tip: { ru: "AnalogRead всегда работает только на пинах A0–A5!", uk: "AnalogRead завжди працює лише на пінах A0–A5!" },
          linkHash: "lab=doctor&bug=8",
          linkLabel: { ru: "🩺 Открыть кейс про потенциометр", uk: "🩺 Відкрити кейс про потенціометр" }
        },
        {
          id: "in_sonar",
          label: { ru: "Ультразвук HC-SR04 всегда 0 см", uk: "Ультразвук HC-SR04 завжди 0 см" },
          steps: {
            ru: [
              "Проверь, не перепутаны ли провода Trig (передатчик, OUTPUT) и Echo (приёмник, INPUT) — сверь номера пинов с кодом.",
              "Убедись, что VCC подключён к +5V, а GND — к синей шине (−).",
              "Не ставь препятствие ближе 2 см — датчик видит только от 2 до 400 см."
            ],
            uk: [
              "Перевір, чи не переплутані дроти Trig (передавач, OUTPUT) і Echo (приймач, INPUT) — звір номери пінів із кодом.",
              "Переконайся, що VCC підключено до +5V, а GND — до синьої шини (−).",
              "Не став перешкоду ближче 2 см — датчик бачить лише від 2 до 400 см."
            ]
          },
          tip: { ru: "Формула расстояния: cm = duration / 58;", uk: "Формула відстані: cm = duration / 58;" },
          linkHash: "lab=doctor&bug=10",
          linkLabel: { ru: "🩺 Открыть кейс про HC-SR04", uk: "🩺 Відкрити кейс про HC-SR04" }
        }
      ]
    },
    {
      id: "act",
      label: { ru: "⚙️ Серва SG90 дёргается или реле работает наоборот", uk: "⚙️ Серва SG90 сіпається або реле працює навпаки" },
      sub: [
        {
          id: "act_servo",
          label: { ru: "Серва SG90 не крутится / перезагружает плату", uk: "Серва SG90 не крутиться / перезавантажує плату" },
          steps: {
            ru: [
              "Проверь цвета SG90: Коричневый = GND, Красный (ВСЕГДА в центре!) = +5V, Оранжевый = сигнал ~D9.",
              "Убедись, что в setup() вызвана команда gate.attach(9);.",
              "Задавай угол от 0 до 180 градусов (gate.write(90);)."
            ],
            uk: [
              "Перевір кольори SG90: Коричневий = GND, Червоний (ЗАВЖДИ в центрі!) = +5V, Помаранчевий = сигнал ~D9.",
              "Переконайся, що в setup() викликано команду gate.attach(9);.",
              "Задавай кут від 0 до 180 градусів (gate.write(90);)."
            ]
          },
          tip: { ru: "Никогда не меняй местами коричневый и красный провода питания!", uk: "Ніколи не міняй місцями коричневий і червоний дроти живлення!" },
          linkHash: "lab=doctor&bug=9",
          linkLabel: { ru: "🩺 Открыть кейс про SG90", uk: "🩺 Відкрити кейс про SG90" }
        },
        {
          id: "act_relay",
          label: { ru: "Реле не щёлкает или лампа работает наоборот", uk: "Реле не клацає або лампа працює навпаки" },
          steps: {
            ru: [
              "Проверь, что модуль реле получил +5V и GND (катушке нужна энергия для щелчка).",
              "Если лампа горит при LOW и гаснет при HIGH — переставь провод нагрузки с клеммы NC на NO.",
              "Проверь совпадение сигнального пина (например, D12) с кодом."
            ],
            uk: [
              "Перевір, що модуль реле отримав +5V і GND (котушці потрібна енергія для клацання).",
              "Якщо лампа горить при LOW і гасне при HIGH — перестав дріт навантаження з клеми NC на NO.",
              "Перевір збіг сигнального піна (наприклад, D12) із кодом."
            ]
          },
          tip: { ru: "NO = Normally Open (включается по команде).", uk: "NO = Normally Open (вмикається за командою)." },
          linkHash: "lab=doctor&bug=7",
          linkLabel: { ru: "🩺 Открыть кейс про реле", uk: "🩺 Відкрити кейс про реле" }
        }
      ]
    },
    {
      id: "lcd",
      label: { ru: "📟 Экран LCD 1602 (I2C) синий без букв", uk: "📟 Екран LCD 1602 (I2C) синій без літер" },
      steps: {
        ru: [
          "Проверь шину I2C на Arduino Uno: SDA строго в A4, SCL строго в A5 (не перепутай их местами!).",
          "На реальной плате чуть покрути синий винт контраста (потенциометр) на задней стороне I2C-платки.",
          "Проверь адрес экрана в коде (обычно 0x27, иногда 0x3F) и наличие lcd.backlight();."
        ],
        uk: [
          "Перевір шину I2C на Arduino Uno: SDA суворо в A4, SCL суворо в A5 (не переплутай їх місцями!).",
          "На реальній платі трохи покрути синій гвинт контрасту (потенціометр) на задній стороні I2C-платки.",
          "Перевір адресу екрана в коді (зазвичай 0x27, іноді 0x3F) і наявність lcd.backlight();."
        ]
      },
      tip: { ru: "Правило памяти: D (Data) = A4, C (Clock) = A5!", uk: "Правило пам'яті: D (Data) = A4, C (Clock) = A5!" },
      linkHash: "lab=doctor&bug=11",
      linkLabel: { ru: "🩺 Открыть кейс про LCD I2C", uk: "🩺 Відкрити кейс про LCD I2C" }
    },
    {
      id: "hw",
      label: { ru: "🔌 Реальная плата не прошивается / не видна по USB", uk: "🔌 Реальна плата не прошивається / не видно по USB" },
      steps: {
        ru: [
          "Отключи любые провода от пинов D0 (RX) и D1 (TX) — они нужны для загрузки программы по USB!",
          "В Arduino IDE проверь меню Tools → Board (Arduino Uno) и выбери правильный COM-порт.",
          "Вытащи USB-кабель (держись за пластиковый корпус, не за провод!), проверь, нет ли замыкания 5V ↔ GND, и подключи обратно."
        ],
        uk: [
          "Відключи будь-які дроти від пінів D0 (RX) і D1 (TX) — вони потрібні для завантаження програми по USB!",
          "В Arduino IDE перевір меню Tools → Board (Arduino Uno) та обери правильний COM-порт.",
          "Витягни USB-кабель (тримайся за пластиковий корпус, не за дріт!), перевір, чи немає замикання 5V ↔ GND, і підключи знову."
        ]
      },
      tip: { ru: "Для двух Arduino всегда соединяй общую землю GND ↔ GND!", uk: "Для двох Arduino завжди з'єднуй спільну землю GND ↔ GND!" },
      linkHash: "lab=doctor&bug=12",
      linkLabel: { ru: "🩺 Открыть кейс про 2 Arduino", uk: "🩺 Відкрити кейс про 2 Arduino" }
    }
  ];

  function initSmartMentor(getLang, onNavigateHash) {
    const openBtn = document.getElementById("btn-mentor-open");
    const backdrop = document.getElementById("mentor-modal");
    const dialog = document.getElementById("mentor-dialog");
    if (!openBtn || !backdrop || !dialog) return;

    let selectedCat = null;
    let selectedLeaf = null;

    function close() {
      backdrop.classList.add("hidden");
    }

    function render() {
      const lang = getLang ? getLang() : "ru";
      const uk = lang === "uk";
      const title = uk ? "🆘 Офлайн «Розумний Ментор»" : "🆘 Оффлайн «Умный Ментор»";
      const closeBtn = `<button type="button" class="mentor-close" id="mn-close" aria-label="${uk ? "Закрити" : "Закрыть"}">✕</button>`;

      if (selectedLeaf) {
        dialog.innerHTML = `
          <div class="mentor-head">
            <h3 style="margin:0;">${title}</h3>
            ${closeBtn}
          </div>
          <div style="font-weight:800;font-size:1rem;margin-bottom:6px;">${selectedLeaf.label[lang]}</div>
          <ol class="mentor-steps">
            ${selectedLeaf.steps[lang].map((st) => `<li>${st}</li>`).join("")}
          </ol>
          <div class="mentor-tip">💡 ${selectedLeaf.tip[lang]}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <button type="button" class="btn btn-primary" id="mn-goto">${selectedLeaf.linkLabel[lang]}</button>
            <button type="button" class="btn btn-outline" id="mn-back">← ${uk ? "Назад" : "Назад"}</button>
            <button type="button" class="btn btn-outline" id="mn-home">↺ ${uk ? "Спочатку" : "Сначала"}</button>
          </div>
        `;
        dialog.querySelector("#mn-goto").onclick = () => {
          close();
          if (onNavigateHash) onNavigateHash(selectedLeaf.linkHash);
        };
        dialog.querySelector("#mn-back").onclick = () => {
          if (selectedCat && selectedCat.sub) { selectedLeaf = null; } else { selectedCat = null; selectedLeaf = null; }
          render();
        };
        dialog.querySelector("#mn-home").onclick = () => { selectedCat = null; selectedLeaf = null; render(); };
      } else if (selectedCat && selectedCat.sub) {
        dialog.innerHTML = `
          <div class="mentor-head">
            <h3 style="margin:0;">${title}</h3>
            ${closeBtn}
          </div>
          <p class="muted" style="margin:0 0 10px;">${selectedCat.label[lang]} — ${uk ? "уточни симптом:" : "уточни симптом:"}</p>
          <div class="mentor-grid">
            ${selectedCat.sub.map((s) => `<button type="button" class="mentor-choice" data-sub="${s.id}">${s.label[lang]}</button>`).join("")}
          </div>
          <div style="margin-top:12px;">
            <button type="button" class="btn btn-outline" id="mn-back">← ${uk ? "Назад до симптомів" : "Назад к симптомам"}</button>
          </div>
        `;
        dialog.querySelectorAll(".mentor-choice").forEach((b) => {
          b.onclick = () => {
            selectedLeaf = selectedCat.sub.find((x) => x.id === b.dataset.sub);
            render();
          };
        });
        dialog.querySelector("#mn-back").onclick = () => { selectedCat = null; render(); };
      } else {
        dialog.innerHTML = `
          <div class="mentor-head">
            <h3 style="margin:0;">${title}</h3>
            ${closeBtn}
          </div>
          <p class="muted" style="margin:0 0 12px;">${uk ? "Працює без інтернету й без токенів ШІ! Обери, що пішло не так:" : "Работает без интернета и без токенов ИИ! Выбери, что пошло не так:"}</p>
          <div class="mentor-grid">
            ${MENTOR_TREE.map((c) => `<button type="button" class="mentor-choice" data-cat="${c.id}">${c.label[lang]}</button>`).join("")}
          </div>
        `;
        dialog.querySelectorAll(".mentor-choice").forEach((b) => {
          b.onclick = () => {
            const cat = MENTOR_TREE.find((x) => x.id === b.dataset.cat);
            if (cat.sub) { selectedCat = cat; selectedLeaf = null; }
            else { selectedCat = null; selectedLeaf = cat; }
            render();
          };
        });
      }

      const cBtn = dialog.querySelector("#mn-close");
      if (cBtn) cBtn.onclick = close;
    }

    openBtn.addEventListener("click", () => {
      selectedCat = null;
      selectedLeaf = null;
      backdrop.classList.remove("hidden");
      render();
    });
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !backdrop.classList.contains("hidden")) close();
    });
  }

  return {
    initThemeToggle,
    initTeacherMode,
    initSmartMentor,
    renderTeacherBar,
    toggleTurnInCard,
    renderErrorTranslator,
    wrapCodeBlock,
    attachCopyHandlers,
    buildScratchBlocksFromCode,
    buildPythonBridge,
    renderTrackCodeSection,
    isTeacherMode: () => teacherMode
  };
})();
