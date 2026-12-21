// ============================================================
//  ИНТЕРАКТИВНЫЕ ТРЕНАЖЁРЫ ЭЛЕМЕНТОВ (V5.0)
//   1. renderComponentAnatomy() — кликабельная анатомия ЛЮБОГО элемента
//   2. renderWireFix()          — «Исправь ошибку / Поставь правильно сам»
//   3. renderPwmSim()           — живой осциллограф ШИМ (0..255, из ПР №2)
//   4. renderTinkercadMission() — финальный переход в Tinkercad
// ============================================================

(function () {
  const ANATOMY_CATALOG = {
    led: {
      title: { ru: "Анатомия светодиода (LED)", uk: "Анатомія світлодіода (LED)" },
      svg: `
        <svg viewBox="0 0 640 310" class="tc-svg">
          <rect width="640" height="310" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <!-- LED Dome -->
          <path d="M 245 148 L 245 86 A 75 75 0 0 1 395 86 L 395 148 Z" fill="#ef4444" fill-opacity="0.88" stroke="#991b1b" stroke-width="2.5"/>
          <!-- Internal anvil & post -->
          <path d="M 285 148 L 285 110 L 308 110 L 308 98 L 296 98 L 296 148 Z" fill="#cbd5e1"/>
          <path d="M 355 148 L 355 102 L 328 102 L 328 114 L 343 114 L 343 148 Z" fill="#94a3b8"/>
          <line x1="308" y1="102" x2="328" y2="105" stroke="#fde047" stroke-width="2.2"/>
          <!-- Rim with flat cathode side on right -->
          <path d="M 235 148 L 400 148 L 400 166 L 235 166 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
          <!-- Legs: Left long Anode (+), Right short Cathode (-) -->
          <line x1="290" y1="166" x2="290" y2="282" stroke="#64748b" stroke-width="7" stroke-linecap="round"/>
          <line x1="350" y1="166" x2="350" y2="245" stroke="#64748b" stroke-width="7" stroke-linecap="round"/>
          <text x="260" y="274" font-size="18" font-weight="800" fill="#dc2626">+</text>
          <text x="372" y="242" font-size="20" font-weight="800" fill="#1e293b">−</text>
          <text x="320" y="34" text-anchor="middle" font-size="15" font-weight="800" fill="#334155">СВЕТОДИОД (LED) • Кликни по каждой точке!</text>
        </svg>`,
      hotspots: [
        {
          id: "anode", x: 45, y: 80, label: { ru: "Длинная ножка (+)", uk: "Довга ніжка (+)" },
          info: { ru: "Анод (+) — длинная (в Tinkercad изогнутая) ножка. Сюда подаём +5V от пина Arduino обязательно ЧЕРЕЗ резистор 220 Ом!", uk: "Анод (+) — довга (у Tinkercad вигнута) ніжка. Сюди подаємо +5V від піна Arduino обов'язково ЧЕРЕЗ резистор 220 Ом!" }
        },
        {
          id: "cathode", x: 55, y: 72, label: { ru: "Короткая ножка (−)", uk: "Коротка ніжка (−)" },
          info: { ru: "Катод (−) — короткая прямая ножка. Всегда идёт к минусу GND. Если перепутать + и −, светодиод просто не загорится (он работает как клапан в одну сторону!).", uk: "Катод (−) — коротка пряма ніжка. Завжди йде до мінуса GND. Якщо переплутати + і −, світлодіод просто не загориться (працює як клапан в один бік!)." }
        },
        {
          id: "flat", x: 63, y: 50, label: { ru: "Срез на ободке", uk: "Зріз на обідку" },
          info: { ru: "Если ножки уже обрезаны одинаково — пощупай пластиковый ободок! Плоский срез всегда показывает на Катод (−).", uk: "Якщо ніжки вже обрізані однаково — пощупай пластиковий обідок! Плоский зріз завжди показує на Катод (−)." }
        },
        {
          id: "crystal", x: 50, y: 31, label: { ru: "Кристалл внутри", uk: "Кристал усередині" },
          info: { ru: "Полупроводниковый кристалл работает от ~2 Вольт и ~20 мА. Без резистора ток 5В сжигает его за долю секунды!", uk: "Напівпровідниковий кристал працює від ~2 Вольт і ~20 мА. Без резистора струм 5В спалює його за частку секунди!" }
        }
      ]
    },

    resistor: {
      title: { ru: "Анатомия резистора (220 Ом)", uk: "Анатомія резистора (220 Ом)" },
      svg: `
        <svg viewBox="0 0 640 270" class="tc-svg">
          <rect width="640" height="270" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <line x1="65" y1="145" x2="575" y2="145" stroke="#64748b" stroke-width="8" stroke-linecap="round"/>
          <rect x="175" y="102" width="290" height="86" rx="34" fill="#e7c697" stroke="#92400e" stroke-width="2.5"/>
          <rect x="225" y="103" width="22" height="84" fill="#ef4444"/>
          <rect x="275" y="103" width="22" height="84" fill="#ef4444"/>
          <rect x="325" y="103" width="22" height="84" fill="#7c2d12"/>
          <rect x="405" y="103" width="20" height="84" fill="#ca8a04"/>
          <text x="320" y="42" text-anchor="middle" font-size="16" font-weight="800" fill="#334155">РЕЗИСТОР 220 Ω (Красный • Красный • Коричневый • Золотой)</text>
          <text x="236" y="218" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">2</text>
          <text x="286" y="218" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">2</text>
          <text x="336" y="218" text-anchor="middle" font-size="13" font-weight="800" fill="#7c2d12">×10</text>
          <text x="415" y="218" text-anchor="middle" font-size="13" font-weight="800" fill="#a16207">±5%</text>
        </svg>`,
      hotspots: [
        {
          id: "digits", x: 40, y: 52, label: { ru: "1–2 полосы (цифры)", uk: "1–2 смуги (цифри)" },
          info: { ru: "Первые две полоски — это первые две цифры сопротивления! Красный = 2, Красный = 2 → получаем число «22».", uk: "Перші дві смужки — це перші дві цифри опору! Червоний = 2, Червоний = 2 → отримуємо число «22»." }
        },
        {
          id: "mult", x: 53, y: 52, label: { ru: "3-я полоса (нули)", uk: "3-тя смуга (нулі)" },
          info: { ru: "Третья полоска говорит, сколько нулей дописать! Коричневый = ×10 (один ноль): 22 → 220 Ом! Если оранжевый (×1000) → 10 кОм.", uk: "Третя смужка каже, скільки нулів дописати! Коричневий = ×10 (один нуль): 22 → 220 Ом! Якщо помаранчевий (×1000) → 10 кОм." }
        },
        {
          id: "tol", x: 65, y: 52, label: { ru: "4-я полоса (точность)", uk: "4-та смуга (точність)" },
          info: { ru: "Золотая полоска в конце означает точность ±5%. Она помогает понять, с какого края начинать читать полоски!", uk: "Золота смужка в кінці означає точність ±5%. Вона допомагає зрозуміти, з якого краю починати читати смужки!" }
        },
        {
          id: "legs", x: 18, y: 54, label: { ru: "Полярность ножек?", uk: "Полярність ніжок?" },
          info: { ru: "У резистора НЕТ плюса и минуса! Его можно вставлять любой стороной — главное, ставить ножки в РАЗНЫЕ столбики (или через канавку).", uk: "У резистора НЕМАЄ плюса й мінуса! Його можна вставляти будь-якою стороною — головне, ставити ніжки в РІЗНІ стовпчики (або через канавку)." }
        }
      ]
    },

    breadboard: {
      title: { ru: "Анатомия макетной платы (Breadboard)", uk: "Анатомія макетної плати (Breadboard)" },
      svg: `
        <svg viewBox="0 0 640 300" class="tc-svg">
          <rect width="640" height="300" rx="14" fill="#eef2f6" stroke="#94a3b8" stroke-width="2"/>
          <!-- Power Rails -->
          <line x1="40" y1="34" x2="310" y2="34" stroke="#2563eb" stroke-width="4"/>
          <line x1="40" y1="58" x2="310" y2="58" stroke="#ef4444" stroke-width="4"/>
          <rect x="316" y="24" width="12" height="44" rx="3" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
          <line x1="336" y1="34" x2="600" y2="34" stroke="#2563eb" stroke-width="4"/>
          <line x1="336" y1="58" x2="600" y2="58" stroke="#ef4444" stroke-width="4"/>
          <!-- Highlighted vertical column A-E -->
          <rect x="148" y="84" width="28" height="84" rx="6" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
          <text x="162" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">A–E</text>
          <!-- Center Trench -->
          <rect x="35" y="176" width="570" height="24" rx="5" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2"/>
          <text x="320" y="192" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">ЦЕНТРАЛЬНАЯ КАНАВКА (РАЗРЫВ МЕЖДУ A–E И F–J)</text>
          <!-- Highlighted vertical column F-J -->
          <rect x="448" y="208" width="28" height="74" rx="6" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
          <text x="462" y="250" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">F–J</text>
        </svg>`,
      hotspots: [
        {
          id: "rails", x: 24, y: 15, label: { ru: "Шины + и −", uk: "Шини + і −" },
          info: { ru: "Верхние рельсы питания соединены ГОРИЗОНТАЛЬНО: синяя линия для GND (−), красная для +5V. Очень удобно раздавать питание всей схеме!", uk: "Верхні рейки живлення з'єднані ГОРИЗОНТАЛЬНО: синя лінія для GND (−), червона для +5V. Дуже зручно роздавати живлення всій схемі!" }
        },
        {
          id: "split", x: 50, y: 15, label: { ru: "Разрыв шины!", uk: "Розрив шини!" },
          info: { ru: "ВАЖНО для реальных плат 830 точек: посередине (после 25-го столбика) синяя и красная шины часто РАЗОРВАНЫ! Нужны 2 перемычки-мостика.", uk: "ВАЖЛИВО для реальних плат 830 точок: посередині (після 25-го стовпчика) синя і червона шини часто РОЗІРВАНІ! Потрібні 2 перемички-містки." }
        },
        {
          id: "col", x: 25, y: 42, label: { ru: "Столбик A–E", uk: "Стовпчик A–E" },
          info: { ru: "5 дырочек A, B, C, D, E в одном номере столбика соединены ВЕРТИКАЛЬНО металлической клипсой. Вставил 2 провода в один столбик = соединил их!", uk: "5 отворів A, B, C, D, E в одному номері стовпчика з'єднані ВЕРТИКАЛЬНО металевою кліпсою. Вставив 2 дроти в один стовпчик = з'єднав їх!" }
        },
        {
          id: "trench", x: 50, y: 63, label: { ru: "Канавка посередине", uk: "Канавка посередині" },
          info: { ru: "Канавка разделяет верхнюю половину (A–E) и нижнюю (F–J). Сквозь неё ток НЕ течёт — идеально перешагивать её резистором или кнопкой!", uk: "Канавка розділяє верхню половину (A–E) і нижню (F–J). Крізь неї струм НЕ тече — ідеально переступати її резистором або кнопкою!" }
        }
      ]
    },

    buzzer: {
      title: { ru: "Анатомия пассивного зуммера (Buzzer)", uk: "Анатомія пасивного зумера (Buzzer)" },
      svg: `
        <svg viewBox="0 0 640 290" class="tc-svg">
          <rect width="640" height="290" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <circle cx="320" cy="132" r="76" fill="#0f172a" stroke="#475569" stroke-width="4"/>
          <circle cx="320" cy="132" r="22" fill="#475569" stroke="#94a3b8" stroke-width="2"/>
          <text x="275" y="102" font-size="24" font-weight="900" fill="#fca5a5">+</text>
          <line x1="286" y1="206" x2="286" y2="262" stroke="#64748b" stroke-width="7" stroke-linecap="round"/>
          <line x1="354" y1="206" x2="354" y2="262" stroke="#64748b" stroke-width="7" stroke-linecap="round"/>
          <text x="264" y="256" font-size="16" font-weight="800" fill="#dc2626">+</text>
          <text x="374" y="256" font-size="18" font-weight="800" fill="#1e293b">−</text>
          <text x="320" y="34" text-anchor="middle" font-size="15" font-weight="800" fill="#334155">ПАССИВНЫЙ ЗУММЕР (BUZZER) • Играет любые ноты через tone()!</text>
        </svg>`,
      hotspots: [
        {
          id: "membrane", x: 50, y: 45, label: { ru: "Звуковое отверстие", uk: "Звуковий отвір" },
          info: { ru: "Внутри вибрирует пьезопластина: чем быстрее Arduino переключает HIGH/LOW (частота в Гц), тем выше нота! 440 Гц = нота «Ля».", uk: "Всередині вібрує п'єзопластина: чим швидше Arduino перемикає HIGH/LOW (частота в Гц), тим вища нота! 440 Гц = нота «Ля»." }
        },
        {
          id: "plus", x: 44, y: 78, label: { ru: "Контакт + (Сигнал)", uk: "Контакт + (Сигнал)" },
          info: { ru: "Подключаем к цифровому пину (например D3 или D7). Команда tone(3, 440, 200) заставит зуммер сыграть ноту, а noTone(3) — замолчать.", uk: "Підключаємо до цифрового піна (наприклад D3 або D7). Команда tone(3, 440, 200) змусить зумер зіграти ноту, а noTone(3) — замовкнути." }
        },
        {
          id: "minus", x: 56, y: 78, label: { ru: "Контакт − (GND)", uk: "Контакт − (GND)" },
          info: { ru: "Всегда подключается к GND (−). В пассивном зуммере нет встроенного генератора — зато он умеет играть целые мелодии вроде «Оды к радости»!", uk: "Завжди підключається до GND (−). У пасивному зумері немає вбудованого генератора — зате він вміє грати цілі мелодії на кшталт «Оди радості»!" }
        }
      ]
    }
  };

  // 1. UNIVERSAL COMPONENT ANATOMY
  window.renderComponentAnatomy = function (mount, st, ctx) {
    const t = ctx.t;
    const item = ANATOMY_CATALOG[st.component];
    if (!item) { mount.innerHTML = "<p>Компонент не найден</p>"; return; }

    const clicked = new Set();
    mount.innerHTML = `
      <div class="guide-banner">
        <strong>🔍 ${t(item.title)}:</strong> ${t(st.prompt || { ru: "Кликни на все пульсирующие точки, чтобы изучить строение детали!", uk: "Клікни на всі пульсуючі точки, щоб вивчити будову деталі!" })}
        <span style="float:right;font-weight:800;" id="ca-count">0/${item.hotspots.length}</span>
      </div>
      <div class="anatomy-stage" id="ca-stage" style="position:relative;max-width:680px;margin:0 auto;">
        ${item.svg}
      </div>
      <div class="anatomy-info" id="ca-info">👆 ${ctx.lang === "uk" ? "Обери будь-яку точку на елементі!" : "Выбери любую точку на элементе!"}</div>
    `;

    const stage = mount.querySelector("#ca-stage");
    const info = mount.querySelector("#ca-info");
    const cnt = mount.querySelector("#ca-count");

    item.hotspots.forEach(h => {
      const btn = document.createElement("button");
      btn.className = "hotspot-dot";
      btn.style.left = h.x + "%";
      btn.style.top = h.y + "%";
      btn.textContent = t(h.label);
      btn.onclick = () => {
        clicked.add(h.id);
        btn.classList.add("visited");
        info.innerHTML = `<strong>${t(h.label)}:</strong> ${t(h.info)}`;
        cnt.textContent = `${clicked.size}/${item.hotspots.length}`;
        if (clicked.size === item.hotspots.length) {
          ctx.onSolved("🎉 " + (ctx.lang === "uk" ? "Усі частини елемента вивчено!" : "Все части элемента изучены!"));
        }
      };
      stage.appendChild(btn);
    });
  };

  // 2. WIRE FIX — «ИСПРАВЬ ОШИБКУ / ПОСТАВЬ ПРАВИЛЬНО САМ»
  window.renderWireFix = function (mount, st, ctx) {
    const t = ctx.t;
    let fixed = false;
    mount.innerHTML = `
      <div class="wirefix-banner" id="wf-banner">
        <strong>🛠️ ${t(st.title)}</strong>
        <div style="margin-top:4px;font-weight:500;">${t(st.desc)}</div>
      </div>
      <div class="schematic-wrap" id="wf-svg"></div>
      <div class="hint-bar" id="wf-hint">👆 ${ctx.lang === "uk" ? "Наводь на дроти, щоб знайти помилку, а потім обери дію нижче!" : "Наводи на провода, чтобы найти ошибку, а затем выбери исправление ниже!"}</div>
      <div class="quiz-opts" id="wf-opts" style="margin-top:12px;"></div>
      <div class="quiz-exp" id="wf-exp" style="margin-top:10px;font-weight:700;"></div>
    `;

    const svgMount = mount.querySelector("#wf-svg");
    const hintEl = mount.querySelector("#wf-hint");
    const bannerEl = mount.querySelector("#wf-banner");
    const optsWrap = mount.querySelector("#wf-opts");
    const expEl = mount.querySelector("#wf-exp");

    const drawCircuit = (lessonData) => {
      const ctrl = window.renderTinkercadSchematic(svgMount, lessonData, txt => { hintEl.textContent = "💡 " + txt; });
      ctrl.setStep(0);
    };
    drawCircuit(st.brokenLesson);

    st.fixes.forEach((fx, idx) => {
      const b = document.createElement("button");
      b.className = "quiz-opt";
      b.innerHTML = t(fx.label);
      b.onclick = () => {
        if (fixed) return;
        optsWrap.querySelectorAll(".quiz-opt").forEach(x => x.classList.remove("correct", "wrong"));
        if (fx.correct) {
          fixed = true;
          b.classList.add("correct");
          drawCircuit(st.fixedLesson);
          bannerEl.classList.add("is-fixed");
          bannerEl.innerHTML = `<strong>✅ ${ctx.lang === "uk" ? "Схему виправлено! Поглянь, як красиво все підключено:" : "Схема исправлена! Посмотри, как правильно всё подключено:"}</strong>`;
          expEl.style.color = "#15803d";
          expEl.textContent = "✅ " + t(fx.feedback);
          ctx.onSolved("🛠️ " + (ctx.lang === "uk" ? "Помилку виправлено! Можна йти далі." : "Ошибка исправлена! Можно идти дальше."));
        } else {
          b.classList.add("wrong");
          expEl.style.color = "#b91c1c";
          expEl.textContent = "❌ " + t(fx.feedback);
        }
      };
      optsWrap.appendChild(b);
    });
  };

  // 3. INTERACTIVE PWM OSCILLOSCOPE LAB (FROM UNIVERSITY LAB #2!)
  window.renderPwmSim = function (mount, st, ctx) {
    const t = ctx.t;
    const targetMin = st.targetMin ?? 115;
    const targetMax = st.targetMax ?? 140;
    let val = st.initial ?? 64;

    mount.innerHTML = `
      <div class="guide-banner">
        <strong>📈 ${t(st.title)}</strong>
        <div style="margin-top:4px;">${t(st.mission)}</div>
      </div>
      <div class="pwm-box">
        <div class="pwm-controls">
          <div class="pwm-readout">
            <span><code>analogWrite(5, <strong id="pwm-val">${val}</strong>);</code></span>
            <span>Duty Cycle: <strong id="pwm-pct">25%</strong></span>
            <span>≈ <strong id="pwm-volt">1.25 V</strong></span>
          </div>
          <input type="range" id="pwm-slider" min="0" max="255" value="${val}" style="width:100%;accent-color:#0f766e;cursor:pointer;"/>
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:#64748b;margin-top:4px;">
            <span>0 (0% — выкл)</span><span>64 (25%)</span><span>127 (50%)</span><span>191 (75%)</span><span>255 (100% — макс)</span>
          </div>
        </div>
        <div class="pwm-visual-row">
          <div id="pwm-wave" style="flex:1;"></div>
          <div class="pwm-led-card">
            <div id="pwm-led-bulb" class="pwm-led-bulb"></div>
            <div style="font-size:0.82rem;font-weight:700;margin-top:8px;">LED (~D5)</div>
          </div>
        </div>
        <div style="margin-top:12px;display:flex;align-items:center;gap:12px;">
          <button class="btn btn-primary" id="pwm-check">${ctx.lang === "uk" ? "Перевірити значення" : "Проверить значение"}</button>
          <span id="pwm-msg" style="font-weight:700;font-size:0.9rem;"></span>
        </div>
      </div>
    `;

    const slider = mount.querySelector("#pwm-slider");
    const valEl = mount.querySelector("#pwm-val");
    const pctEl = mount.querySelector("#pwm-pct");
    const voltEl = mount.querySelector("#pwm-volt");
    const waveEl = mount.querySelector("#pwm-wave");
    const bulbEl = mount.querySelector("#pwm-led-bulb");
    const msgEl = mount.querySelector("#pwm-msg");

    function renderWave(v) {
      const pct = Math.round((v / 255) * 100);
      const volts = ((v / 255) * 5).toFixed(2);
      valEl.textContent = v;
      pctEl.textContent = pct + "%";
      voltEl.textContent = volts + " V";

      // Glow LED
      const op = 0.15 + (v / 255) * 0.85;
      const glow = Math.round((v / 255) * 28);
      bulbEl.style.background = `rgba(234, 179, 8, ${op})`;
      bulbEl.style.boxShadow = v > 5 ? `0 0 ${glow}px rgba(250, 204, 21, 0.95)` : "none";

      // 4 periods of PWM square wave
      const period = 100;
      const highW = Math.round((v / 255) * period);
      let d = "";
      for (let i = 0; i < 4; i++) {
        const x0 = 40 + i * period;
        if (v === 0) {
          d += (i === 0 ? `M ${x0} 110 ` : "") + `L ${x0 + period} 110 `;
        } else if (v === 255) {
          d += (i === 0 ? `M ${x0} 26 ` : "") + `L ${x0 + period} 26 `;
        } else {
          d += (i === 0 ? `M ${x0} 110 ` : "") + `L ${x0} 26 L ${x0 + highW} 26 L ${x0 + highW} 110 L ${x0 + period} 110 `;
        }
      }
      waveEl.innerHTML = `
        <svg viewBox="0 0 460 135" class="tc-svg">
          <rect width="460" height="135" rx="10" fill="#11131a"/>
          <line x1="36" y1="26" x2="445" y2="26" stroke="#334155" stroke-dasharray="4 4"/>
          <line x1="36" y1="110" x2="445" y2="110" stroke="#334155" stroke-dasharray="4 4"/>
          <text x="10" y="30" font-size="11" fill="#34d399" font-weight="700">5V</text>
          <text x="10" y="114" font-size="11" fill="#94a3b8" font-weight="700">0V</text>
          <path d="${d}" fill="none" stroke="#10b981" stroke-width="3.5" stroke-linejoin="round"/>
        </svg>
      `;
    }

    slider.oninput = () => { val = parseInt(slider.value, 10); renderWave(val); };
    renderWave(val);

    mount.querySelector("#pwm-check").onclick = () => {
      if (val >= targetMin && val <= targetMax) {
        msgEl.style.color = "#15803d";
        msgEl.textContent = "✅ " + t(st.successText);
        ctx.onSolved("📈 " + (ctx.lang === "uk" ? "ШИМ налаштовано ідеально!" : "ШИМ настроен идеально!"));
      } else {
        msgEl.style.color = "#b91c1c";
        msgEl.textContent = (ctx.lang === "uk" ? `Зараз ${val}. Потрібно потрапити у діапазон ${targetMin}..${targetMax}!` : `Сейчас ${val}. Нужно попасть в диапазон ${targetMin}..${targetMax}!`);
      }
    };
  };

  // 4. TINKERCAD MISSION (FINAL TRANSFER TO SIMULATOR)
  window.renderTinkercadMission = function (mount, st, ctx) {
    const t = ctx.t;
    mount.innerHTML = `
      <div class="tc-mission-card">
        <div class="tc-mission-badge">🚀 ${ctx.lang === "uk" ? "ПЕРЕХІД У TINKERCAD CIRCUITS" : "ПЕРЕХОД В TINKERCAD CIRCUITS"}</div>
        <h3 style="margin:8px 0 8px;">${t(st.title)}</h3>
        <p style="margin:0 0 14px;color:#334155;">${t(st.desc)}</p>
        <ol class="tc-mission-steps">
          ${t(st.steps).map(s => `<li>${s}</li>`).join("")}
        </ol>
        ${st.code ? `<details class="ide-hint" style="margin:12px 0;"><summary>💻 ${ctx.lang === "uk" ? "Показати готовий код для перевірки" : "Показать готовый код для проверки"}</summary><pre class="tc-code-pre">${st.code.replace(/</g, "&lt;")}</pre></details>` : ""}
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;">
          <a class="btn btn-primary" href="https://www.tinkercad.com/circuits" target="_blank" rel="noopener">🔌 ${ctx.lang === "uk" ? "Відкрити Tinkercad і зібрати ↗" : "Открыть Tinkercad и собрать ↗"}</a>
          <button class="btn btn-outline" id="tcm-done">✅ ${ctx.lang === "uk" ? "Я зібрав(ла) і перевірив(ла) в Tinkercad!" : "Я собрал(а) и проверил(а) в Tinkercad!"}</button>
        </div>
      </div>
    `;
    mount.querySelector("#tcm-done").onclick = () => {
      ctx.onSolved("🏆 " + (ctx.lang === "uk" ? "Місію в Tinkercad виконано! Зроби скріншот для портфоліо!" : "Миссия в Tinkercad выполнена! Сделай скриншот для портфолио!"));
    };
  };
})();
