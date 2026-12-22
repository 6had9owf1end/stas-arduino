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
    bar.innerHTML = `
      <span>👨‍🏫 ${lang === "uk" ? "Режим викладача" : "Режим преподавателя"}</span>
      <button class="btn btn-outline" id="tb-blur" style="padding:5px 10px;font-size:0.8rem;">
        ${hideHints ? (lang === "uk" ? "👁 Показати підказки" : "👁 Показать подсказки") : (lang === "uk" ? "🙈 Сховати підказки (для екрана)" : "🙈 Скрыть подсказки (для экрана)")}
      </button>
      ${hasSolution ? `<button class="btn btn-outline" id="tb-ans" style="padding:5px 10px;font-size:0.8rem;">💻 ${lang === "uk" ? "Еталонна відповідь" : "Эталонный ответ"}</button>` : ""}
      <div id="tb-sol-box" class="hidden" style="width:100%;margin-top:6px;"></div>
    `;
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

  return {
    initThemeToggle,
    initTeacherMode,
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
