// ============================================================
//  ВИЗУАЛЬНЫЕ SVG-ДИАГРАММЫ ДЛЯ СЛАЙДОВ УЧЕБНИКА (V7.0)
//  12 наглядных инженерных схем прямо внутри кружков Теории!
// ============================================================

window.SLIDE_VISUALS = {
  io_loop: `
    <svg viewBox="0 0 640 148" class="slide-svg">
      <rect width="640" height="148" rx="12" fill="#0f172a"/>
      <rect x="20" y="32" width="165" height="84" rx="12" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="102" y="62" text-anchor="middle" font-size="13" font-weight="800" fill="#38bdf8">1. ВХОД (INPUT)</text>
      <text x="102" y="84" text-anchor="middle" font-size="11" fill="#e2e8f0">Кнопка • Свет • PIR</text>
      <text x="102" y="102" text-anchor="middle" font-size="11" fill="#94a3b8">Газ MQ-2 • Почва</text>

      <path d="M 192 74 L 228 74" stroke="#38bdf8" stroke-width="3.5" marker-end="url(#arr)"/>
      <polygon points="226,67 238,74 226,81" fill="#38bdf8"/>

      <rect x="242" y="24" width="156" height="100" rx="14" fill="#02779e" stroke="#5eead4" stroke-width="2.5"/>
      <text x="320" y="56" text-anchor="middle" font-size="14" font-weight="900" fill="#ffffff">2. МОЗГ UNO</text>
      <text x="320" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#ccfbf1">ATmega328P</text>
      <text x="320" y="98" text-anchor="middle" font-size="10.5" fill="#e0f2fe">if / else • for • map()</text>
      <text x="320" y="114" text-anchor="middle" font-size="10" fill="#bae6fd">16 млн оп./сек!</text>

      <path d="M 404 74 L 440 74" stroke="#10b981" stroke-width="3.5"/>
      <polygon points="438,67 450,74 438,81" fill="#10b981"/>

      <rect x="454" y="32" width="166" height="84" rx="12" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
      <text x="537" y="62" text-anchor="middle" font-size="13" font-weight="800" fill="#34d399">3. ВЫХОД (OUTPUT)</text>
      <text x="537" y="84" text-anchor="middle" font-size="11" fill="#e2e8f0">Фонари • Зуммер</text>
      <text x="537" y="102" text-anchor="middle" font-size="11" fill="#94a3b8">Серва • Реле • LCD</text>
    </svg>`,

  led_flow: `
    <svg viewBox="0 0 640 140" class="slide-svg">
      <rect width="640" height="140" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="20" y="45" width="90" height="50" rx="8" fill="#02779e"/>
      <text x="65" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">D13 (+5V)</text>
      <line x1="110" y1="70" x2="178" y2="70" stroke="#ef4444" stroke-width="4"/>
      <polygon points="174,64 185,70 174,76" fill="#ef4444"/>
      <rect x="188" y="48" width="110" height="44" rx="14" fill="#e7c697" stroke="#92400e" stroke-width="2"/>
      <rect x="210" y="49" width="10" height="42" fill="#ef4444"/><rect x="228" y="49" width="10" height="42" fill="#ef4444"/>
      <rect x="246" y="49" width="10" height="42" fill="#7c2d12"/><rect x="272" y="49" width="9" height="42" fill="#ca8a04"/>
      <text x="243" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">Резистор 220 Ω (щит!)</text>
      <line x1="298" y1="70" x2="368" y2="70" stroke="#f59e0b" stroke-width="4"/>
      <polygon points="364,64 375,70 364,76" fill="#f59e0b"/>
      <circle cx="418" cy="70" r="28" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>
      <text x="382" y="54" font-size="14" font-weight="900" fill="#dc2626">+</text>
      <text x="450" y="54" font-size="16" font-weight="900" fill="#1e293b">−</text>
      <text x="418" y="75" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">LED</text>
      <text x="418" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">Анод (+) → Катод (−)</text>
      <line x1="446" y1="70" x2="520" y2="70" stroke="#1e293b" stroke-width="4"/>
      <polygon points="516,64 527,70 516,76" fill="#1e293b"/>
      <rect x="530" y="45" width="90" height="50" rx="8" fill="#1e293b"/>
      <text x="575" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">GND (0V)</text>
    </svg>`,

  for_cycle: `
    <svg viewBox="0 0 640 155" class="slide-svg">
      <rect width="640" height="155" rx="12" fill="#11131a"/>
      <rect x="20" y="50" width="122" height="52" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="81" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38bdf8">① СТАРТ (1 раз)</text>
      <text x="81" y="90" text-anchor="middle" font-size="12" fill="#e2e8f0" font-family="monospace">int i = 0;</text>
      <line x1="142" y1="76" x2="174" y2="76" stroke="#94a3b8" stroke-width="2.5"/><polygon points="172,71 181,76 172,81" fill="#94a3b8"/>

      <rect x="184" y="44" width="132" height="64" rx="10" fill="#1e293b" stroke="#f59e0b" stroke-width="2.2"/>
      <text x="250" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fbbf24">② УСЛОВИЕ?</text>
      <text x="250" y="88" text-anchor="middle" font-size="13" fill="#fff" font-family="monospace">i &lt; 3</text>
      <line x1="316" y1="76" x2="352" y2="76" stroke="#10b981" stroke-width="2.5"/><polygon points="350,71 359,76 350,81" fill="#10b981"/>
      <text x="334" y="66" text-anchor="middle" font-size="10" font-weight="800" fill="#34d399">ДА</text>

      <rect x="362" y="44" width="126" height="64" rx="10" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
      <text x="425" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#34d399">③ ТЕЛО { }</text>
      <text x="425" y="88" text-anchor="middle" font-size="11" fill="#ecfdf5">Мигаем LED!</text>
      <line x1="488" y1="76" x2="514" y2="76" stroke="#c084fc" stroke-width="2.5"/><polygon points="512,71 521,76 512,81" fill="#c084fc"/>

      <rect x="524" y="50" width="98" height="52" rx="10" fill="#3b0764" stroke="#c084fc" stroke-width="2"/>
      <text x="573" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#e879f9">④ ШАГ</text>
      <text x="573" y="90" text-anchor="middle" font-size="12" fill="#fff" font-family="monospace">i++</text>

      <!-- Loop back arrow -->
      <path d="M 573 102 L 573 136 L 250 136 L 250 112" fill="none" stroke="#c084fc" stroke-width="2.2" stroke-dasharray="5 3"/>
      <polygon points="245,116 250,108 255,116" fill="#c084fc"/>
      <text x="415" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d8b4fe">Повтор раунда: ② → ③ → ④ (пока условие истинно!)</text>
    </svg>`,

  pwm_waves: `
    <svg viewBox="0 0 640 165" class="slide-svg">
      <rect width="640" height="165" rx="12" fill="#11131a"/>
      <text x="16" y="34" font-size="11" font-weight="700" fill="#94a3b8">0% (0)</text>
      <path d="M 105 34 L 590 34" stroke="#475569" stroke-width="3" fill="none"/>

      <text x="16" y="66" font-size="11" font-weight="700" fill="#38bdf8">25% (64)</text>
      <path d="M 105 68 L 105 50 L 135 50 L 135 68 L 225 68 L 225 50 L 255 50 L 255 68 L 345 68 L 345 50 L 375 50 L 375 68 L 465 68 L 465 50 L 495 50 L 495 68 L 590 68" stroke="#38bdf8" stroke-width="2.8" fill="none"/>

      <text x="16" y="102" font-size="11" font-weight="700" fill="#10b981">50% (127)</text>
      <path d="M 105 104 L 105 86 L 165 86 L 165 104 L 225 104 L 225 86 L 285 86 L 285 104 L 345 104 L 345 86 L 405 86 L 405 104 L 465 104 L 465 86 L 525 86 L 525 104 L 590 104" stroke="#10b981" stroke-width="2.8" fill="none"/>

      <text x="16" y="138" font-size="11" font-weight="700" fill="#fbbf24">75% (191)</text>
      <path d="M 105 140 L 105 122 L 195 122 L 195 140 L 225 140 L 225 122 L 315 122 L 315 140 L 345 140 L 345 122 L 435 122 L 435 140 L 465 140 L 465 122 L 555 122 L 555 140 L 590 140" stroke="#fbbf24" stroke-width="2.8" fill="none"/>
    </svg>`,

  sound_freq: `
    <svg viewBox="0 0 640 135" class="slide-svg">
      <rect width="640" height="135" rx="12" fill="#11131a"/>
      <text x="22" y="28" font-size="12" font-weight="800" fill="#38bdf8">Низкая нота (До = 262 Гц • редкие колебания)</text>
      <path d="M 22 60 Q 62 28 102 60 T 182 60 T 262 60 T 342 60 T 422 60 T 502 60 T 582 60" stroke="#38bdf8" stroke-width="3" fill="none"/>
      <text x="22" y="90" font-size="12" font-weight="800" fill="#e879f9">Высокая нота (Ля+ = 882 Гц • частые колебания!)</text>
      <path d="M 22 114 Q 37 94 52 114 T 82 114 T 112 114 T 142 114 T 172 114 T 202 114 T 232 114 T 262 114 T 292 114 T 322 114 T 352 114 T 382 114 T 412 114 T 442 114 T 472 114 T 502 114 T 532 114 T 562 114 T 592 114" stroke="#e879f9" stroke-width="2.6" fill="none"/>
    </svg>`,

  pullup_diag: `
    <svg viewBox="0 0 640 140" class="slide-svg">
      <rect width="640" height="140" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="24" y="22" width="230" height="96" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="139" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">ВНУТРИ ARDUINO (INPUT_PULLUP)</text>
      <text x="64" y="72" font-size="12" font-weight="800" fill="#dc2626">+5V</text>
      <line x1="94" y1="68" x2="122" y2="68" stroke="#dc2626" stroke-width="3"/>
      <rect x="122" y="56" width="54" height="24" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="149" y="72" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">20 кОм</text>
      <line x1="176" y1="68" x2="254" y2="68" stroke="#0284c7" stroke-width="3.5"/>
      <text x="218" y="98" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">Пин D4</text>

      <line x1="254" y1="68" x2="352" y2="68" stroke="#2563eb" stroke-width="3.5"/>
      <rect x="352" y="44" width="110" height="48" rx="10" fill="#334155"/>
      <text x="407" y="73" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">КНОПКА</text>
      <line x1="462" y1="68" x2="532" y2="68" stroke="#1e293b" stroke-width="3.5"/>
      <rect x="532" y="46" width="82" height="44" rx="8" fill="#1e293b"/>
      <text x="573" y="73" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">GND</text>
      <text x="440" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">Отпущена = HIGH (5В) • Нажата = LOW (GND!)</text>
    </svg>`,

  relay_magnet: `
    <svg viewBox="0 0 640 140" class="slide-svg">
      <rect width="640" height="140" rx="12" fill="#0f172a"/>
      <rect x="26" y="34" width="180" height="72" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="116" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="#38bdf8">Arduino D12 (5В, 20мА)</text>
      <text x="116" y="84" text-anchor="middle" font-size="11" fill="#e2e8f0">Включает катушку → 🧲</text>
      <line x1="206" y1="70" x2="262" y2="70" stroke="#38bdf8" stroke-width="3" stroke-dasharray="5 3"/>
      <rect x="266" y="28" width="136" height="84" rx="10" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/>
      <text x="334" y="62" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">ЭЛЕКТРОМАГНИТ</text>
      <text x="334" y="84" text-anchor="middle" font-size="11" fill="#e0f2fe">Щелчок 10 мс!</text>
      <line x1="402" y1="70" x2="452" y2="70" stroke="#10b981" stroke-width="3.5"/>
      <rect x="456" y="28" width="158" height="84" rx="10" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
      <text x="535" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="#34d399">COM → NO (до 10А!)</text>
      <text x="535" y="78" text-anchor="middle" font-size="11" fill="#ecfdf5">Насос • Лента • Лампа</text>
      <text x="535" y="96" text-anchor="middle" font-size="10" fill="#a7f3d0">Полная гальваническая развязка</text>
    </svg>`,

  voltage_divider: `
    <svg viewBox="0 0 640 140" class="slide-svg">
      <rect width="640" height="140" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="26" y="45" width="76" height="44" rx="8" fill="#dc2626"/>
      <text x="64" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">+5V</text>
      <line x1="102" y1="67" x2="150" y2="67" stroke="#dc2626" stroke-width="3.5"/>
      <circle cx="192" cy="67" r="30" fill="#fed7aa" stroke="#ea580c" stroke-width="2.5"/>
      <text x="192" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#9a3412">Фото-</text>
      <text x="192" y="78" text-anchor="middle" font-size="11" font-weight="800" fill="#9a3412">рез.</text>
      <line x1="222" y1="67" x2="364" y2="67" stroke="#7c3aed" stroke-width="3.5"/>
      <circle cx="310" cy="67" r="6" fill="#7c3aed"/>
      <line x1="310" y1="67" x2="310" y2="112" stroke="#7c3aed" stroke-width="3.5"/>
      <rect x="255" y="106" width="110" height="26" rx="6" fill="#7c3aed"/>
      <text x="310" y="123" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">→ Пин A1 (0..1023)</text>
      <rect x="364" y="48" width="112" height="38" rx="12" fill="#e7c697" stroke="#92400e" stroke-width="2"/>
      <text x="420" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#78350f">10 кОм</text>
      <line x1="476" y1="67" x2="532" y2="67" stroke="#1e293b" stroke-width="3.5"/>
      <rect x="532" y="45" width="82" height="44" rx="8" fill="#1e293b"/>
      <text x="573" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">GND</text>
    </svg>`,

  servo_pulses: `
    <svg viewBox="0 0 640 135" class="slide-svg">
      <rect width="640" height="135" rx="12" fill="#11131a"/>
      <rect x="20" y="18" width="186" height="98" rx="10" fill="#1e293b" stroke="#38bdf8"/>
      <text x="113" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#38bdf8">0° (Закрыто)</text>
      <path d="M 42 86 L 62 86 L 62 56 L 84 56 L 84 86 L 184 86" stroke="#38bdf8" stroke-width="3" fill="none"/>
      <text x="113" y="106" text-anchor="middle" font-size="11" fill="#cbd5e1">Импульс = 500 мкс</text>

      <rect x="227" y="18" width="186" height="98" rx="10" fill="#1e293b" stroke="#10b981"/>
      <text x="320" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#34d399">90° (Открыто!)</text>
      <path d="M 249 86 L 269 86 L 269 56 L 325 56 L 325 86 L 391 86" stroke="#10b981" stroke-width="3" fill="none"/>
      <text x="320" y="106" text-anchor="middle" font-size="11" fill="#cbd5e1">Импульс = 1500 мкс</text>

      <rect x="434" y="18" width="186" height="98" rx="10" fill="#1e293b" stroke="#fbbf24"/>
      <text x="527" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#fbbf24">180° (Максимум)</text>
      <path d="M 456 86 L 476 86 L 476 56 L 568 56 L 568 86 L 598 86" stroke="#fbbf24" stroke-width="3" fill="none"/>
      <text x="527" y="106" text-anchor="middle" font-size="11" fill="#cbd5e1">Импульс = 2500 мкс</text>
    </svg>`,

  sonar_echo: `
    <svg viewBox="0 0 640 135" class="slide-svg">
      <rect width="640" height="135" rx="12" fill="#0f172a"/>
      <rect x="24" y="32" width="108" height="72" rx="10" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2"/>
      <circle cx="54" cy="68" r="18" fill="#e2e8f0"/><circle cx="102" cy="68" r="18" fill="#e2e8f0"/>
      <text x="78" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#93c5fd">HC-SR04</text>

      <path d="M 142 52 Q 330 22 518 52" stroke="#38bdf8" stroke-width="3" stroke-dasharray="7 4" fill="none"/>
      <polygon points="514,45 526,53 513,58" fill="#38bdf8"/>
      <text x="330" y="32" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38bdf8">1. TRIG: ультразвук 40 кГц →</text>

      <path d="M 520 84 Q 330 112 146 84" stroke="#10b981" stroke-width="3" fill="none"/>
      <polygon points="150,77 138,83 149,90" fill="#10b981"/>
      <text x="330" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#34d399">← 2. ECHO: эхо вернулось → cm = время / 58!</text>

      <rect x="534" y="24" width="80" height="88" rx="8" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
      <text x="574" y="73" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">СТЕНА</text>
    </svg>`,

  i2c_bus: `
    <svg viewBox="0 0 640 135" class="slide-svg">
      <rect width="640" height="135" rx="12" fill="#0f172a"/>
      <rect x="20" y="34" width="136" height="68" rx="10" fill="#02779e" stroke="#5eead4" stroke-width="2"/>
      <text x="88" y="64" text-anchor="middle" font-size="12.5" font-weight="900" fill="#fff">Arduino UNO</text>
      <text x="88" y="84" text-anchor="middle" font-size="10.5" fill="#fde68a">A4 (SDA) • A5 (SCL)</text>

      <line x1="156" y1="54" x2="580" y2="54" stroke="#22c55e" stroke-width="3.5"/>
      <line x1="156" y1="80" x2="580" y2="80" stroke="#eab308" stroke-width="3.5"/>
      <text x="215" y="46" font-size="10.5" font-weight="800" fill="#4ade80">SDA (Данные)</text>
      <text x="215" y="98" font-size="10.5" font-weight="800" fill="#fde047">SCL (Такт)</text>

      <rect x="300" y="22" width="128" height="90" rx="10" fill="#15803d" stroke="#86efac" stroke-width="2"/>
      <text x="364" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">LCD 1602</text>
      <text x="364" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#dcfce7">Адрес: 0x27</text>

      <rect x="468" y="22" width="146" height="90" rx="10" fill="#1e293b" stroke="#c084fc" stroke-width="2"/>
      <text x="541" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="#e879f9">2-я Arduino</text>
      <text x="541" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#e2e8f0">Адрес: 0x09 (Slave)</text>
    </svg>`,

  keypad_matrix: `
    <svg viewBox="0 0 640 140" class="slide-svg">
      <rect width="640" height="140" rx="12" fill="#11131a"/>
      <text x="150" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="#38bdf8">4 строки (R1–R4) × 4 столбца (C1–C4) = 16 кнопок!</text>
      <rect x="52" y="42" width="196" height="84" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="150" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="monospace">1   2   3   A</text>
      <text x="150" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="monospace">4   5   6   B</text>
      <text x="150" y="110" text-anchor="middle" font-size="13" font-weight="800" fill="#fbbf24" font-family="monospace">7   8   9   C</text>
      <line x1="252" y1="84" x2="318" y2="84" stroke="#10b981" stroke-width="3.5"/>
      <polygon points="315,78 326,84 315,90" fill="#10b981"/>
      <rect x="330" y="34" width="286" height="86" rx="10" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
      <text x="473" y="62" text-anchor="middle" font-size="13" font-weight="800" fill="#34d399">Экономия в 2 раза!</text>
      <text x="473" y="84" text-anchor="middle" font-size="11.5" fill="#ecfdf5">Вместо 16 пинов нужно всего 8 пинов!</text>
      <text x="473" y="104" text-anchor="middle" font-size="11" fill="#a7f3d0">Пересечение Строки + Столбца = нажатая цифра!</text>
    </svg>`
};

window.getSlideVisual = function (key, lang) {
  const raw = window.SLIDE_VISUALS && window.SLIDE_VISUALS[key];
  if (!raw || lang !== "uk") return raw || "";
  const MAP = [
    ["1. ВХОД (INPUT)", "1. ВХІД (INPUT)"],
    ["Кнопка • Свет • PIR", "Кнопка • Світло • PIR"],
    ["Газ MQ-2 • Почва", "Газ MQ-2 • Ґрунт"],
    ["2. МОЗГ UNO", "2. МОЗОК UNO"],
    ["16 млн оп./сек!", "16 млн оп./с!"],
    ["3. ВЫХОД (OUTPUT)", "3. ВИХІД (OUTPUT)"],
    ["Фонари • Зуммер", "Ліхтарі • Зумер"],
    ["② УСЛОВИЕ?", "② УМОВА?"],
    [">ДА<", ">ТАК<"],
    ["③ ТЕЛО { }", "③ ТІЛО { }"],
    ["Мигаем LED!", "Мигаємо LED!"],
    ["④ ШАГ", "④ КРОК"],
    ["Повтор раунда: ② → ③ → ④ (пока условие истинно!)", "Повтор раунду: ② → ③ → ④ (поки умова істинна!)"],
    ["Низкая нота (До = 262 Гц • редкие колебания)", "Низька нота (До = 262 Гц • рідкі коливання)"],
    ["Высокая нота (Ля+ = 882 Гц • частые колебания!)", "Висока нота (Ля+ = 882 Гц • часті коливання!)"],
    ["ВНУТРИ ARDUINO (INPUT_PULLUP)", "УСЕРЕДИНІ ARDUINO (INPUT_PULLUP)"],
    ["Пин D4", "Пін D4"],
    ["Отпущена = HIGH (5В) • Нажата = LOW (GND!)", "Відпущена = HIGH (5В) • Натиснута = LOW (GND!)"],
    ["Включает катушку → 🧲", "Вмикає котушку → 🧲"],
    ["ЭЛЕКТРОМАГНИТ", "ЕЛЕКТРОМАГНІТ"],
    ["Щелчок 10 мс!", "Клацання 10 мс!"],
    ["Насос • Лента • Лампа", "Насос • Стрічка • Лампа"],
    ["Полная гальваническая развязка", "Повна гальванічна розв'язка"],
    ["→ Пин A1 (0..1023)", "→ Пін A1 (0..1023)"],
    ["0° (Закрыто)", "0° (Закрито)"],
    ["90° (Открыто!)", "90° (Відкрито!)"],
    ["Импульс =", "Імпульс ="],
    ["← 2. ECHO: эхо вернулось → cm = время / 58!", "← 2. ECHO: відлуння повернулося → cm = час / 58!"],
    ["СТЕНА", "СТІНА"],
    ["SDA (Данные)", "SDA (Дані)"],
    ["Адрес: 0x27", "Адреса: 0x27"],
    ["2-я Arduino", "2-га Arduino"],
    ["Адрес: 0x09 (Slave)", "Адреса: 0x09 (Slave)"],
    ["4 строки (R1–R4) × 4 столбца (C1–C4) = 16 кнопок!", "4 рядки (R1–R4) × 4 стовпці (C1–C4) = 16 кнопок!"],
    ["Экономия в 2 раза!", "Економія вдвічі!"],
    ["Вместо 16 пинов нужно всего 8 пинов!", "Замість 16 пінів потрібно лише 8 пінів!"],
    ["Пересечение Строки + Столбца = нажатая цифра!", "Перетин Рядка + Стовпця = натиснута цифра!"]
  ];
  let out = raw;
  for (const [ru, uk] of MAP) out = out.split(ru).join(uk);
  return out;
};
