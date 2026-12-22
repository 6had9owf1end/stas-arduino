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
    },

    button: {
      title: { ru: "Анатомия тактовой кнопки (ПР №4)", uk: "Анатомія тактової кнопки (ПР №4)" },
      svg: `
        <svg viewBox="0 0 640 290" class="tc-svg">
          <rect width="640" height="290" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <line x1="210" y1="88" x2="210" y2="232" stroke="#22c55e" stroke-width="6" stroke-dasharray="6 4"/>
          <line x1="430" y1="88" x2="430" y2="232" stroke="#22c55e" stroke-width="6" stroke-dasharray="6 4"/>
          <rect x="235" y="78" width="170" height="150" rx="18" fill="#334155" stroke="#0f172a" stroke-width="3"/>
          <circle cx="320" cy="153" r="46" fill="#2563eb" stroke="#dbeafe" stroke-width="4"/>
          <rect x="195" y="96" width="40" height="16" rx="4" fill="#94a3b8"/>
          <rect x="195" y="194" width="40" height="16" rx="4" fill="#94a3b8"/>
          <rect x="405" y="96" width="40" height="16" rx="4" fill="#94a3b8"/>
          <rect x="405" y="194" width="40" height="16" rx="4" fill="#94a3b8"/>
          <text x="320" y="38" text-anchor="middle" font-size="15" font-weight="800" fill="#334155">ТАКТОВАЯ КНОПКА • Замыкает левую и правую пары при нажатии!</text>
        </svg>`,
      hotspots: [
        { id: "cap", x: 50, y: 52, label: { ru: "Клавиша (NO-контакт)", uk: "Клавіша (NO-контакт)" }, info: { ru: "Нормально разомкнутый контакт: пока не нажата — ток между левой и правой стороной НЕ течёт. Нажал — замкнулось!", uk: "Нормально розімкнутий контакт: поки не натиснута — струм між лівою і правою стороною НЕ тече. Натиснув — замкнулося!" } },
        { id: "left", x: 32, y: 36, label: { ru: "Левая пара ножек", uk: "Ліва пара ніжок" }, info: { ru: "Верхняя и нижняя левые ножки соединены внутри ВСЕГДА! Поэтому для надёжности подключаем провода к разным сторонам (по диагонали!).", uk: "Верхня і нижня ліві ніжки з'єднані всередині ЗАВЖДИ! Тому для надійності підключаємо дроти до різних сторін (по діагоналі!)." } },
        { id: "right", x: 68, y: 69, label: { ru: "Правая пара ножек", uk: "Права пара ніжок" }, info: { ru: "Подключаем одну сторону к GND, другую к пину D2/D4 с режимом INPUT_PULLUP — тогда при нажатии digitalRead() вернёт LOW!", uk: "Підключаємо одну сторону до GND, іншу до піна D2/D4 у режимі INPUT_PULLUP — тоді при натисканні digitalRead() поверне LOW!" } }
      ]
    },

    relay: {
      title: { ru: "Анатомия релейного модуля (ПР №5)", uk: "Анатомія релейного модуля (ПР №5)" },
      svg: `
        <svg viewBox="0 0 640 290" class="tc-svg">
          <rect width="640" height="290" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <rect x="90" y="65" width="460" height="175" rx="14" fill="#1e293b" stroke="#0284c7" stroke-width="2.5"/>
          <!-- Control pins left -->
          <rect x="115" y="105" width="75" height="95" rx="8" fill="#0f172a" stroke="#64748b"/>
          <text x="152" y="132" text-anchor="middle" font-size="13" font-weight="800" fill="#fde047">S (D12)</text>
          <text x="152" y="158" text-anchor="middle" font-size="13" font-weight="800" fill="#fca5a5">V (+5V)</text>
          <text x="152" y="184" text-anchor="middle" font-size="13" font-weight="800" fill="#cbd5e1">G (GND)</text>
          <!-- Blue electromagnet box -->
          <rect x="215" y="92" width="185" height="122" rx="10" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/>
          <text x="307" y="146" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">ЭЛЕКТРОМАГНИТ</text>
          <text x="307" y="172" text-anchor="middle" font-size="12" fill="#e0f2fe">5V катушка • щелчок 10 мс!</text>
          <!-- Output terminal green -->
          <rect x="425" y="92" width="100" height="122" rx="8" fill="#16a34a" stroke="#bbf7d0" stroke-width="2"/>
          <text x="475" y="124" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">NO</text>
          <text x="475" y="158" text-anchor="middle" font-size="15" font-weight="800" fill="#fef08a">COM</text>
          <text x="475" y="192" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">NC</text>
          <text x="320" y="38" text-anchor="middle" font-size="15" font-weight="800" fill="#334155">РЕЛЕ — «АВТОМАТИЧЕСКИЙ ВЫКЛЮЧАТЕЛЬ» ДЛЯ МОЩНЫХ ПРИБОРОВ!</text>
        </svg>`,
      hotspots: [
        { id: "ctrl", x: 24, y: 52, label: { ru: "Вход S / V / G", uk: "Вхід S / V / G" }, info: { ru: "Сюда подключаем Arduino: 5V, GND и сигнальный пин (например D12). Слабый сигнал 5В управляет мощной нагрузкой (лентой, насосом, мотором)!", uk: "Сюди підключаємо Arduino: 5V, GND і сигнальний пін (наприклад D12). Слабкий сигнал 5В керує потужним навантаженням (стрічкою, насосом, мотором)!" } },
        { id: "coil", x: 48, y: 52, label: { ru: "Катушка + якорь", uk: "Котушка + якір" }, info: { ru: "Когда на катушку идёт ток, она превращается в магнит и за 10 мс притягивает металлический язычок со звонким «ЩЁЛК!».", uk: "Коли на котушку йде струм, вона стає магнітом і за 10 мс притягує металевий язичок із дзвінким «КЛАЦ!»." } },
        { id: "no", x: 74, y: 40, label: { ru: "NO (Разомкнут)", uk: "NO (Розімкнутий)" }, info: { ru: "Normally Open — нормально разомкнутый контакт. Пока реле выключено, прибор выключен. Включили реле — COM соединился с NO, прибор заработал!", uk: "Normally Open — нормально розімкнутий контакт. Поки реле вимкнене, прилад вимкнений. Увімкнули реле — COM з'єднався з NO, прилад запрацював!" } },
        { id: "nc", x: 74, y: 66, label: { ru: "NC (Замкнут)", uk: "NC (Замкнутий)" }, info: { ru: "Normally Closed — нормально замкнутый. Прибор работает по умолчанию и ВЫКЛЮЧАЕТСЯ, когда срабатывает реле!", uk: "Normally Closed — нормально замкнутий. Прилад працює за замовчуванням і ВИМИКАЄТЬСЯ, коли спрацьовує реле!" } }
      ]
    },

    servo: {
      title: { ru: "Анатомия серводвигателя SG90 (ПР №7)", uk: "Анатомія серводвигуна SG90 (ПР №7)" },
      svg: `
        <svg viewBox="0 0 640 290" class="tc-svg">
          <rect width="640" height="290" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <rect x="210" y="98" width="220" height="122" rx="12" fill="#0284c7" stroke="#0369a1" stroke-width="3"/>
          <circle cx="365" cy="158" r="34" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>
          <rect x="353" y="62" width="24" height="106" rx="12" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/>
          <circle cx="365" cy="158" r="10" fill="#334155"/>
          <!-- 3 wires -->
          <line x1="95" y1="130" x2="210" y2="130" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>
          <line x1="95" y1="158" x2="210" y2="158" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>
          <line x1="95" y1="186" x2="210" y2="186" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
          <text x="320" y="38" text-anchor="middle" font-size="15" font-weight="800" fill="#334155">СЕРВОПРИВОД SG90 • Точный поворот от 0° до 180°!</text>
        </svg>`,
      hotspots: [
        { id: "horn", x: 57, y: 32, label: { ru: "Рычаг (0°..180°)", uk: "Важіль (0°..180°)" }, info: { ru: "В отличие от обычного мотора, серва не крутится бесконечно — она поворачивается ТОЧНО на заданный угол: 0° = закрыто, 90° = ворота открыты!", uk: "На відміну від звичайного мотора, серва не крутиться нескінченно — вона повертається ТОЧНО на заданий кут: 0° = закрито, 90° = ворота відкрито!" } },
        { id: "gear", x: 42, y: 58, label: { ru: "Редуктор + датчик угла", uk: "Редуктор + датчик кута" }, info: { ru: "Внутри спрятан моторчик, шестерёнки и мини-потенциометр, который следит за текущим углом вала!", uk: "Всередині захований моторчик, шестерні та міні-потенціометр, який стежить за поточним кутом вала!" } },
        { id: "wires", x: 22, y: 55, label: { ru: "3 провода (GND/5V/SIG)", uk: "3 дроти (GND/5V/SIG)" }, info: { ru: "Запомни цвета: Коричневый = GND, Красный = +5V, Оранжевый = сигнал (например, D9). Управляется шириной импульса 500–2500 мкс!", uk: "Запам'ятай кольори: Коричневий = GND, Червоний = +5V, Помаранчевий = сигнал (наприклад, D9). Керується шириною імпульсу 500–2500 мкс!" } }
      ]
    },

    pir: {
      title: { ru: "Анатомия датчика движения PIR (ПР №10)", uk: "Анатомія датчика руху PIR (ПР №10)" },
      svg: `
        <svg viewBox="0 0 640 290" class="tc-svg">
          <rect width="640" height="290" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <rect x="200" y="68" width="240" height="156" rx="14" fill="#15803d" stroke="#14532d" stroke-width="2.5"/>
          <circle cx="320" cy="146" r="62" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
          <circle cx="320" cy="146" r="38" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="8 6"/>
          <line x1="275" y1="224" x2="275" y2="270" stroke="#1e293b" stroke-width="7"/>
          <line x1="320" y1="224" x2="320" y2="270" stroke="#eab308" stroke-width="7"/>
          <line x1="365" y1="224" x2="365" y2="270" stroke="#ef4444" stroke-width="7"/>
          <text x="320" y="38" text-anchor="middle" font-size="15" font-weight="800" fill="#334155">ПИРОЭЛЕКТРИЧЕСКИЙ ДАТЧИК ДВИЖЕНИЯ PIR • Угол 100°, 3–4 м!</text>
        </svg>`,
      hotspots: [
        { id: "lens", x: 50, y: 50, label: { ru: "Белая линза Френеля", uk: "Біла лінза Френеля" }, info: { ru: "Собирает инфракрасное тепло от движущегося человека или животного с угла обзора ~100° на расстоянии 3–4 метра!", uk: "Збирає інфрачервоне тепло від людини або тварини, що рухається, з кута огляду ~100° на відстані 3–4 метри!" } },
        { id: "out", x: 50, y: 84, label: { ru: "Сигнал OUT (1 или 0)", uk: "Сигнал OUT (1 або 0)" }, info: { ru: "Если кто-то прошёл — выдаёт HIGH (1) на 2.3–3 секунды! Если тихо — LOW (0). После включения ждём 5–10 сек для калибровки!", uk: "Якщо хтось пройшов — видає HIGH (1) на 2.3–3 секунди! Якщо тихо — LOW (0). Після увімкнення чекаємо 5–10 сек для калібрування!" } },
        { id: "pwr", x: 60, y: 84, label: { ru: "Питание 5V и GND", uk: "Живлення 5V та GND" }, info: { ru: "Работает от 3.3–5В и потребляет крошечный ток (всего 15 мкА в режиме ожидания)!", uk: "Працює від 3.3–5В і споживає крихітний струм (лише 15 мкА у режимі очікування)!" } }
      ]
    },

    gas_mq2: {
      title: { ru: "Анатомия датчика газа и дыма MQ-2 (ПР №11)", uk: "Анатомія датчика газу і диму MQ-2 (ПР №11)" },
      svg: `
        <svg viewBox="0 0 640 290" class="tc-svg">
          <rect width="640" height="290" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <rect x="195" y="74" width="250" height="148" rx="14" fill="#1e293b" stroke="#f59e0b" stroke-width="2.5"/>
          <circle cx="320" cy="148" r="56" fill="#cbd5e1" stroke="#475569" stroke-width="4"/>
          <circle cx="320" cy="148" r="40" fill="#94a3b8" stroke="#334155" stroke-width="2" stroke-dasharray="4 4"/>
          <line x1="270" y1="222" x2="270" y2="268" stroke="#ef4444" stroke-width="7"/>
          <line x1="320" y1="222" x2="320" y2="268" stroke="#1e293b" stroke-width="7"/>
          <line x1="370" y1="222" x2="370" y2="268" stroke="#8b5cf6" stroke-width="7"/>
          <text x="320" y="38" text-anchor="middle" font-size="15" font-weight="800" fill="#334155">ДАТЧИК ГАЗА И ДЫМА MQ-2 • Пожарная безопасность городка!</text>
        </svg>`,
      hotspots: [
        { id: "mesh", x: 50, y: 50, label: { ru: "Металлическая сетка + нагреватель", uk: "Металева сітка + нагрівач" }, info: { ru: "Внутри есть мини-нагреватель и слой диоксида олова: при появлении дыма или газа (300–10000 ppm) сопротивление падает, а сигнал на A0 растёт!", uk: "Всередині є міні-нагрівач і шар діоксиду олова: при появі диму чи газу (300–10000 ppm) опір падає, а сигнал на A0 росте!" } },
        { id: "a0", x: 58, y: 84, label: { ru: "Аналоговый выход A0", uk: "Аналоговий вихід A0" }, info: { ru: "Подключаем в A0 Arduino и читаем analogRead(A0): если значение > 450 — включаем сирену tone() и вытяжку!", uk: "Підключаємо в A0 Arduino і читаємо analogRead(A0): якщо значення > 450 — вмикаємо сирену tone() та витяжку!" } },
        { id: "pwr", x: 42, y: 84, label: { ru: "Питание 5V и GND", uk: "Живлення 5V та GND" }, info: { ru: "В реальном наборе MQ-2 чуть тёплый — ему нужно прогреться ~20 секунд для точных показаний!", uk: "У реальному наборі MQ-2 трохи теплий — йому потрібно прогрітися ~20 секунд для точних показів!" } }
      ]
    },

    lcd_i2c: {
      title: { ru: "Анатомия экрана LCD 1602 I2C (ПР №12)", uk: "Анатомія екрана LCD 1602 I2C (ПР №12)" },
      svg: `
        <svg viewBox="0 0 640 290" class="tc-svg">
          <rect width="640" height="290" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <rect x="110" y="64" width="420" height="162" rx="12" fill="#15803d" stroke="#14532d" stroke-width="3"/>
          <rect x="142" y="92" width="356" height="106" rx="6" fill="#1d4ed8" stroke="#0f172a" stroke-width="3"/>
          <text x="320" y="136" text-anchor="middle" font-size="22" font-weight="800" fill="#e0f2fe" font-family="monospace">Hello, world!</text>
          <text x="320" y="174" text-anchor="middle" font-size="22" font-weight="800" fill="#bae6fd" font-family="monospace">MINECRAFT TOWN</text>
          <rect x="70" y="110" width="42" height="72" rx="5" fill="#0f172a"/>
          <text x="91" y="130" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">GND</text>
          <text x="91" y="144" text-anchor="middle" font-size="9" font-weight="800" fill="#fca5a5">VCC</text>
          <text x="91" y="158" text-anchor="middle" font-size="9" font-weight="800" fill="#86efac">SDA</text>
          <text x="91" y="172" text-anchor="middle" font-size="9" font-weight="800" fill="#fde047">SCL</text>
          <text x="320" y="38" text-anchor="middle" font-size="15" font-weight="800" fill="#334155">LCD 1602 С ПЛАТОЙ I2C (АДРЕС 0x27) • 2 СТРОКИ × 16 СИМВОЛОВ!</text>
        </svg>`,
      hotspots: [
        { id: "grid", x: 50, y: 50, label: { ru: "Сетка 16 × 2", uk: "Сітка 16 × 2" }, info: { ru: "Нумерация начинается с нуля! Верхняя строка = 0, нижняя = 1; колонки = 0..15. Команда lcd.setCursor(3, 0) ставит курсор в 4-ю клетку верхней строки!", uk: "Нумерація починається з нуля! Верхній рядок = 0, нижній = 1; колонки = 0..15. Команда lcd.setCursor(3, 0) ставить курсор у 4-ту клітинку верхнього рядка!" } },
        { id: "i2c", x: 14, y: 52, label: { ru: "4 пина I2C (A4/A5)", uk: "4 піни I2C (A4/A5)" }, info: { ru: "Обычный LCD занимает 6–7 цифровых пинов, а платка I2C (адрес 0x27) экономит порты: нужны только GND, 5V, SDA → A4 и SCL → A5!", uk: "Звичайний LCD займає 6–7 цифрових пінів, а платка I2C (адреса 0x27) економить порти: потрібні лише GND, 5V, SDA → A4 і SCL → A5!" } },
        { id: "pot", x: 82, y: 74, label: { ru: "Синий винт сзади", uk: "Синій гвинт ззаду" }, info: { ru: "На задней стороне I2C есть синий потенциометр — если экран светится, но букв не видно, чуть покрути его отвёрткой!", uk: "На задній стороні I2C є синій потенціометр — якщо екран світиться, але букв не видно, трохи покрути його викруткою!" } }
      ]
    }
  };

  // 1. UNIVERSAL COMPONENT ANATOMY
  function localizeAnatomySvg(svg, lang) {
    if (lang !== "uk") return svg;
    const MAP = [
      ["СВЕТОДИОД (LED) • Кликни по каждой точке!", "СВІТЛОДІОД (LED) • Клікни по кожній точці!"],
      ["РЕЗИСТОР 220 Ω (Красный • Красный • Коричневый • Золотой)", "РЕЗИСТОР 220 Ω (Червоний • Червоний • Коричневий • Золотий)"],
      ["ЦЕНТРАЛЬНАЯ КАНАВКА (РАЗРЫВ МЕЖДУ A–E И F–J)", "ЦЕНТРАЛЬНА КАНАВКА (РОЗРИВ МІЖ A–E І F–J)"],
      ["ПАССИВНЫЙ ЗУММЕР (BUZZER) • Играет любые ноты через tone()!", "ПАСИВНИЙ ЗУМЕР (BUZZER) • Грає будь-які ноти через tone()!"],
      ["ТАКТОВАЯ КНОПКА • Замыкает левую и правую пары при нажатии!", "ТАКТОВА КНОПКА • Замикає ліву та праву пари при натисканні!"],
      ["ЭЛЕКТРОМАГНИТ", "ЕЛЕКТРОМАГНІТ"],
      ["5V катушка • щелчок 10 мс!", "5V котушка • клацання 10 мс!"],
      ["РЕЛЕ — «АВТОМАТИЧЕСКИЙ ВЫКЛЮЧАТЕЛЬ» ДЛЯ МОЩНЫХ ПРИБОРОВ!", "РЕЛЕ — «АВТОМАТИЧНИЙ ВИМИКАЧ» ДЛЯ ПОТУЖНИХ ПРИЛАДІВ!"],
      ["СЕРВОПРИВОД SG90 • Точный поворот от 0° до 180°!", "СЕРВОПРИВІД SG90 • Точний поворот від 0° до 180°!"],
      ["ПИРОЭЛЕКТРИЧЕСКИЙ ДАТЧИК ДВИЖЕНИЯ PIR • Угол 100°, 3–4 м!", "ПІРОЕЛЕКТРИЧНИЙ ДАТЧИК РУХУ PIR • Кут 100°, 3–4 м!"],
      ["ДАТЧИК ГАЗА И ДЫМА MQ-2 • Пожарная безопасность городка!", "ДАТЧИК ГАЗУ І ДИМУ MQ-2 • Пожежна безпека містечка!"],
      ["LCD 1602 С ПЛАТОЙ I2C (АДРЕС 0x27) • 2 СТРОКИ × 16 СИМВОЛОВ!", "LCD 1602 З ПЛАТОЮ I2C (АДРЕСА 0x27) • 2 РЯДКИ × 16 СИМВОЛІВ!"]
    ];
    let out = svg;
    for (const [ru, uk] of MAP) out = out.split(ru).join(uk);
    return out;
  }

  window.renderComponentAnatomy = function (mount, st, ctx) {
    const t = ctx.t;
    const item = ANATOMY_CATALOG[st.component];
    if (!item) { mount.innerHTML = `<p>${ctx.lang === "uk" ? "Компонент не знайдено" : "Компонент не найден"}</p>`; return; }

    const clicked = new Set();
    mount.innerHTML = `
      <div class="guide-banner">
        <strong>🔍 ${t(item.title)}:</strong> ${t(st.prompt || { ru: "Кликни на все пульсирующие точки, чтобы изучить строение детали!", uk: "Клікни на всі пульсуючі точки, щоб вивчити будову деталі!" })}
        <span style="float:right;font-weight:800;" id="ca-count">0/${item.hotspots.length}</span>
      </div>
      <div class="anatomy-stage" id="ca-stage" style="position:relative;max-width:680px;margin:0 auto;">
        ${localizeAnatomySvg(item.svg, ctx.lang)}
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
            <span>0 (0% — ${ctx.lang === "uk" ? "вимк" : "выкл"})</span><span>64 (25%)</span><span>127 (50%)</span><span>191 (75%)</span><span>255 (100% — макс)</span>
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
    const codeHtml = st.code
      ? (window.ArduinoLabV8
          ? window.ArduinoLabV8.renderTrackCodeSection(st.code, ctx.track || "scratch", ctx.lang)
          : `<details class="ide-hint" style="margin:12px 0;"><summary>💻 ${ctx.lang === "uk" ? "Показати готовий код для перевірки" : "Показать готовый код для проверки"}</summary><pre class="tc-code-pre">${st.code.replace(/</g, "&lt;")}</pre></details>`)
      : "";
    mount.innerHTML = `
      <div class="tc-mission-card">
        <div class="tc-mission-badge">🚀 ${ctx.lang === "uk" ? "ПЕРЕХІД У TINKERCAD CIRCUITS" : "ПЕРЕХОД В TINKERCAD CIRCUITS"}</div>
        <h3 style="margin:8px 0 8px;">${t(st.title)}</h3>
        <p style="margin:0 0 14px;color:#334155;">${t(st.desc)}</p>
        <ol class="tc-mission-steps">
          ${t(st.steps).map(s => `<li>${s}</li>`).join("")}
        </ol>
        ${codeHtml}
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;">
          <a class="btn btn-primary" href="https://www.tinkercad.com/circuits" target="_blank" rel="noopener">🔌 ${ctx.lang === "uk" ? "Відкрити Tinkercad і зібрати ↗" : "Открыть Tinkercad и собрать ↗"}</a>
          <button class="btn btn-outline" id="tcm-done">✅ ${ctx.lang === "uk" ? "Я зібрав(ла) і перевірив(ла) в Tinkercad!" : "Я собрал(а) и проверил(а) в Tinkercad!"}</button>
        </div>
      </div>
    `;
    if (window.ArduinoLabV8) window.ArduinoLabV8.attachCopyHandlers(mount, ctx.lang);
    mount.querySelector("#tcm-done").onclick = () => {
      ctx.onSolved("🏆 " + (ctx.lang === "uk" ? "Місію в Tinkercad виконано! Зроби скриншот для портфоліо!" : "Миссия в Tinkercad выполнена! Сделай скриншот для портфолио!"));
    };
  };

  // 5. LIVE SERIAL MONITOR SIMULATOR (FROM LABS 6, 10, 11, 13!)
  window.renderSerialSim = function (mount, st, ctx) {
    const t = ctx.t;
    let val = st.initial ?? 250;
    const minV = st.min ?? 0;
    const maxV = st.max ?? 1023;
    const logLines = [];

    mount.innerHTML = `
      <div class="guide-banner">
        <strong>🖥️ ${t(st.title)}</strong>
        <div style="margin-top:4px;">${t(st.mission)}</div>
      </div>
      <div class="sim-split">
        <div class="pwm-box" style="flex:1;">
          <div style="font-weight:800;margin-bottom:8px;">${t(st.sensorLabel)}: <span id="ser-val" style="color:#0f766e;">${val}</span></div>
          <input type="range" id="ser-slider" min="${minV}" max="${maxV}" value="${val}" style="width:100%;accent-color:#0f766e;cursor:pointer;"/>
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:#64748b;margin-top:4px;">
            <span>${t(st.minLabel)}</span><span>${t(st.maxLabel)}</span>
          </div>
          <div class="serial-status-card" id="ser-status"></div>
          <div style="margin-top:12px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary" id="ser-check">${ctx.lang === "uk" ? "Перевірити поріг!" : "Проверить порог!"}</button>
            <span id="ser-msg" style="font-weight:700;font-size:0.9rem;"></span>
          </div>
        </div>
        <div class="serial-console">
          <div class="serial-console-head">COM3 • Serial Monitor (9600 baud)</div>
          <pre id="ser-log" class="serial-log"></pre>
        </div>
      </div>
    `;

    const slider = mount.querySelector("#ser-slider");
    const valEl = mount.querySelector("#ser-val");
    const statusEl = mount.querySelector("#ser-status");
    const logEl = mount.querySelector("#ser-log");
    const msgEl = mount.querySelector("#ser-msg");

    function evalZone(v) {
      for (const z of st.zones) {
        if (v >= z.min && v <= z.max) return z;
      }
      return st.zones[0];
    }

    function update(v) {
      val = v;
      valEl.textContent = v;
      const z = evalZone(v);
      statusEl.innerHTML = `<span class="ser-dot" style="background:${z.color};"></span><div><strong>${t(z.title)}</strong><div style="font-size:0.84rem;color:#475569;">${t(z.action)}</div></div>`;
      logLines.push(`${st.prefix || "val = "}${v}  →  ${z.serialTag}`);
      if (logLines.length > 8) logLines.shift();
      logEl.textContent = logLines.join("\n");
    }

    slider.oninput = () => update(parseInt(slider.value, 10));
    update(val);

    mount.querySelector("#ser-check").onclick = () => {
      if (val >= st.targetMin && val <= st.targetMax) {
        msgEl.style.color = "#15803d";
        msgEl.textContent = "✅ " + t(st.successText);
        ctx.onSolved("🖥️ " + (ctx.lang === "uk" ? "Калібрування через Serial Monitor виконано!" : "Калибровка через Serial Monitor выполнена!"));
      } else {
        msgEl.style.color = "#b91c1c";
        msgEl.textContent = ctx.lang === "uk"
          ? `Зараз ${val}. Рухай повзунок до потрібної зони (${st.targetMin}..${st.targetMax})!`
          : `Сейчас ${val}. Подвинь ползунок в нужную зону (${st.targetMin}..${st.targetMax})!`;
      }
    };
  };

  // 6. LIVE SERVO SG90 PULSE & ANGLE SIMULATOR (FROM LAB 7 FIG 7.1!)
  window.renderServoSim = function (mount, st, ctx) {
    const t = ctx.t;
    let deg = st.initial ?? 0;

    mount.innerHTML = `
      <div class="guide-banner">
        <strong>⚙️ ${t(st.title)}</strong>
        <div style="margin-top:4px;">${t(st.mission)}</div>
      </div>
      <div class="pwm-box">
        <div class="pwm-readout">
          <span><code>gate.write(<strong id="srv-deg">${deg}</strong>);</code></span>
          <span>${ctx.lang === "uk" ? "Імпульс" : "Импульс"}: <strong id="srv-us">500 мкс</strong> (50 Гц / 20 мс)</span>
        </div>
        <input type="range" id="srv-slider" min="0" max="180" value="${deg}" style="width:100%;accent-color:#0284c7;cursor:pointer;"/>
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:#64748b;margin-top:4px;">
          <span>0° (500 мкс)</span><span>45° (1000 мкс)</span><span>90° (1500 мкс)</span><span>180° (2500 мкс)</span>
        </div>
        <div id="srv-svg" style="margin-top:12px;"></div>
        <div style="margin-top:12px;display:flex;align-items:center;gap:12px;">
          <button class="btn btn-primary" id="srv-check">${ctx.lang === "uk" ? "Зафіксувати кут" : "Зафиксировать угол"}</button>
          <span id="srv-msg" style="font-weight:700;font-size:0.9rem;"></span>
        </div>
      </div>
    `;

    const slider = mount.querySelector("#srv-slider");
    const degEl = mount.querySelector("#srv-deg");
    const usEl = mount.querySelector("#srv-us");
    const svgBox = mount.querySelector("#srv-svg");
    const msgEl = mount.querySelector("#srv-msg");

    function render(d) {
      deg = d;
      const us = Math.round(500 + (d / 180) * 2000);
      degEl.textContent = d;
      usEl.textContent = us + " мкс";
      const pulsePx = Math.round(28 + (d / 180) * 115);
      const rot = d - 90;
      svgBox.innerHTML = `
        <svg viewBox="0 0 560 155" class="tc-svg">
          <rect width="560" height="155" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
          <!-- Left: Rotating SG90 -->
          <rect x="38" y="54" width="136" height="72" rx="10" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
          <circle cx="132" cy="90" r="22" fill="#ffffff" stroke="#475569" stroke-width="2"/>
          <g transform="rotate(${rot} 132 90)">
            <rect x="125" y="28" width="14" height="68" rx="7" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
            <circle cx="132" cy="37" r="3" fill="#ef4444"/>
          </g>
          <circle cx="132" cy="90" r="6" fill="#334155"/>
          <text x="106" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">${d}°</text>
          <!-- Right: Pulse diagram -->
          <rect x="215" y="18" width="325" height="118" rx="10" fill="#11131a"/>
          <text x="230" y="38" font-size="11" font-weight="700" fill="#38bdf8">${ctx.lang === "uk" ? "Період" : "Период"} 20 мс (50 Гц) • HIGH = ${us} мкс</text>
          <path d="M 235 110 L 265 110 L 265 55 L ${265 + pulsePx} 55 L ${265 + pulsePx} 110 L 515 110" fill="none" stroke="#10b981" stroke-width="3.5" stroke-linejoin="round"/>
          <text x="265" y="128" font-size="10" fill="#94a3b8">500мкс</text>
          <text x="415" y="128" font-size="10" fill="#94a3b8">2500мкс</text>
        </svg>
      `;
    }

    slider.oninput = () => render(parseInt(slider.value, 10));
    render(deg);

    mount.querySelector("#srv-check").onclick = () => {
      if (deg >= st.targetMin && deg <= st.targetMax) {
        msgEl.style.color = "#15803d";
        msgEl.textContent = "✅ " + t(st.successText);
        ctx.onSolved("⚙️ " + (ctx.lang === "uk" ? "Кут серводвигуна налаштовано точно!" : "Угол серводвигателя настроен точно!"));
      } else {
        msgEl.style.color = "#b91c1c";
        msgEl.textContent = ctx.lang === "uk" ? `Зараз ${deg}°. Потрібно ${st.targetMin}°..${st.targetMax}°!` : `Сейчас ${deg}°. Нужно ${st.targetMin}°..${st.targetMax}°!`;
      }
    };
  };

  // 7. LIVE LCD 1602 (16x2) CURSOR & PRINT SIMULATOR (FROM LAB 12!)
  window.renderLcdSim = function (mount, st, ctx) {
    const t = ctx.t;
    const grid = [Array(16).fill(" "), Array(16).fill(" ")];
    if (st.prefillRow0) {
      st.prefillRow0.split("").forEach((ch, i) => { if (i < 16) grid[0][i] = ch; });
    }

    mount.innerHTML = `
      <div class="guide-banner">
        <strong>📟 ${t(st.title)}</strong>
        <div style="margin-top:4px;">${t(st.mission)}</div>
      </div>
      <div class="pwm-box">
        <div class="lcd-sim-screen" id="lcd-grid"></div>
        <div class="lcd-sim-controls">
          <label><code>col (0..15):</code> <input type="number" id="lcd-col" min="0" max="15" value="2" style="width:62px;padding:6px;border-radius:8px;border:1px solid #cbd5e1;"/></label>
          <label><code>row (0..1):</code> <input type="number" id="lcd-row" min="0" max="1" value="1" style="width:54px;padding:6px;border-radius:8px;border:1px solid #cbd5e1;"/></label>
          <label style="flex:1;min-width:160px;"><code>lcd.print("...");</code> <input type="text" id="lcd-txt" maxlength="16" value="" placeholder="${st.placeholder || "STATUS: OK"}" style="width:100%;padding:6px 10px;border-radius:8px;border:1px solid #cbd5e1;"/></label>
          <button class="btn btn-primary" id="lcd-run">▶ lcd.print()</button>
          <button class="btn btn-outline" id="lcd-clr">lcd.clear()</button>
        </div>
        <div id="lcd-msg" style="margin-top:10px;font-weight:700;font-size:0.9rem;"></div>
      </div>
    `;

    const gridEl = mount.querySelector("#lcd-grid");
    const colIn = mount.querySelector("#lcd-col");
    const rowIn = mount.querySelector("#lcd-row");
    const txtIn = mount.querySelector("#lcd-txt");
    const msgEl = mount.querySelector("#lcd-msg");

    function drawGrid() {
      gridEl.innerHTML = grid.map((row, r) =>
        `<div class="lcd-sim-row">${row.map((ch, c) => `<span class="lcd-cell" title="col=${c}, row=${r}">${ch === " " ? "&nbsp;" : ch}</span>`).join("")}</div>`
      ).join("");
    }
    drawGrid();

    mount.querySelector("#lcd-clr").onclick = () => {
      grid[0].fill(" "); grid[1].fill(" ");
      if (st.prefillRow0) st.prefillRow0.split("").forEach((ch, i) => { if (i < 16) grid[0][i] = ch; });
      drawGrid();
    };

    mount.querySelector("#lcd-run").onclick = () => {
      const c = Math.max(0, Math.min(15, parseInt(colIn.value, 10) || 0));
      const r = Math.max(0, Math.min(1, parseInt(rowIn.value, 10) || 0));
      const txt = txtIn.value || "";
      for (let i = 0; i < txt.length && c + i < 16; i++) {
        grid[r][c + i] = txt[i];
      }
      drawGrid();
      const rowStr = grid[st.expectedRow ?? 1].join("");
      const okText = rowStr.toUpperCase().includes((st.expectedText || "OK").toUpperCase());
      const okCol = st.expectedCol === undefined || c === st.expectedCol;
      if (okText && okCol && r === (st.expectedRow ?? 1)) {
        msgEl.style.color = "#15803d";
        msgEl.textContent = "✅ " + t(st.successText);
        ctx.onSolved("📟 " + (ctx.lang === "uk" ? "Табло LCD 1602 запрограмовано!" : "Табло LCD 1602 запрограммировано!"));
      } else {
        msgEl.style.color = "#b45309";
        msgEl.textContent = ctx.lang === "uk"
          ? `Виведено у (${c}, ${r})! Перевір номер рядка (row=${st.expectedRow ?? 1}) і текст «${st.expectedText}».`
          : `Выведено в (${c}, ${r})! Проверь номер строки (row=${st.expectedRow ?? 1}) и текст «${st.expectedText}».`;
      }
    };
  };

  // 8. INTERACTIVE 7-SEGMENT DISPLAY SIMULATOR (V7.0)
  window.renderSeg7Sim = function (mount, st, ctx) {
    const t = ctx.t;
    const names = ["a", "b", "c", "d", "e", "f", "g"];
    const on = { a: false, b: false, c: false, d: false, e: false, f: false, g: false };
    const target = st.targetMask || { a: true, b: false, c: true, d: true, e: false, f: true, g: true }; // "5"

    mount.innerHTML = `
      <div class="guide-banner">
        <strong>🔢 ${t(st.title)}</strong>
        <div style="margin-top:4px;">${t(st.mission)}</div>
      </div>
      <div class="sim-split">
        <div class="pwm-box" style="display:flex;flex-direction:column;align-items:center;min-width:240px;">
          <svg viewBox="0 0 180 260" style="width:170px;background:#0f172a;border-radius:14px;padding:10px;">
            <polygon id="seg-a" class="seg-bar" data-s="a" points="38,24 142,24 130,38 50,38"/>
            <polygon id="seg-b" class="seg-bar" data-s="b" points="146,28 146,124 132,112 132,40"/>
            <polygon id="seg-c" class="seg-bar" data-s="c" points="146,134 146,230 132,218 132,146"/>
            <polygon id="seg-d" class="seg-bar" data-s="d" points="38,234 142,234 130,220 50,220"/>
            <polygon id="seg-e" class="seg-bar" data-s="e" points="34,134 34,230 48,218 48,146"/>
            <polygon id="seg-f" class="seg-bar" data-s="f" points="34,28 34,124 48,112 48,40"/>
            <polygon id="seg-g" class="seg-bar" data-s="g" points="40,129 52,118 128,118 140,129 128,140 52,140"/>
            <text x="90" y="18" text-anchor="middle" font-size="11" fill="#94a3b8" font-weight="800">a</text>
            <text x="160" y="80" text-anchor="middle" font-size="11" fill="#94a3b8" font-weight="800">b</text>
            <text x="160" y="186" text-anchor="middle" font-size="11" fill="#94a3b8" font-weight="800">c</text>
            <text x="90" y="252" text-anchor="middle" font-size="11" fill="#94a3b8" font-weight="800">d</text>
            <text x="20" y="186" text-anchor="middle" font-size="11" fill="#94a3b8" font-weight="800">e</text>
            <text x="20" y="80" text-anchor="middle" font-size="11" fill="#94a3b8" font-weight="800">f</text>
            <text x="90" y="133" text-anchor="middle" font-size="11" fill="#0f172a" font-weight="900">g</text>
          </svg>
        </div>
        <div class="pwm-box" style="flex:1;">
          <div style="font-weight:800;margin-bottom:8px;">${ctx.lang === "uk" ? "Масив сегментів (a..g):" : "Массив сегментов (a..g):"}</div>
          <div class="code-block-wrap">
            <button type="button" class="btn-copy-code" id="seg7-copy">📋 ${ctx.lang === "uk" ? "Копіювати" : "Копировать"}</button>
            <pre class="slide-code" id="seg7-code"></pre>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button class="btn btn-primary" id="seg7-check">${ctx.lang === "uk" ? "Перевірити цифру" : "Проверить цифру"}</button>
            <button class="btn btn-outline" id="seg7-clr">${ctx.lang === "uk" ? "Скинути" : "Сбросить"}</button>
          </div>
          <div id="seg7-msg" style="margin-top:10px;font-weight:700;"></div>
        </div>
      </div>
    `;

    const codeEl = mount.querySelector("#seg7-code");
    const msgEl = mount.querySelector("#seg7-msg");
    const copyBtn = mount.querySelector("#seg7-copy");
    if (copyBtn) {
      copyBtn.onclick = async () => {
        try { await navigator.clipboard.writeText(codeEl.textContent); } catch {}
        copyBtn.classList.add("copied");
        copyBtn.textContent = ctx.lang === "uk" ? "✅ Скопійовано!" : "✅ Скопировано!";
        setTimeout(() => { copyBtn.classList.remove("copied"); copyBtn.textContent = ctx.lang === "uk" ? "📋 Копіювати" : "📋 Копировать"; }, 1600);
      };
    }

    function sync() {
      names.forEach(s => {
        const el = mount.querySelector(`#seg-${s}`);
        el.setAttribute("fill", on[s] ? "#ef4444" : "#334155");
      });
      const vals = names.map(s => on[s] ? "1" : "0").join(", ");
      codeEl.textContent = `// ${ctx.lang === "uk" ? "Сегменти" : "Сегменты"}:     a, b, c, d, e, f, g\nbyte digit[7] = {${vals}};`;
    }
    sync();

    mount.querySelectorAll(".seg-bar").forEach(bar => {
      bar.style.cursor = "pointer";
      bar.onclick = () => { const s = bar.dataset.s; on[s] = !on[s]; sync(); };
    });
    mount.querySelector("#seg7-clr").onclick = () => { names.forEach(s => on[s] = false); sync(); msgEl.textContent = ""; };
    mount.querySelector("#seg7-check").onclick = () => {
      const ok = names.every(s => !!on[s] === !!target[s]);
      if (ok) {
        msgEl.style.color = "#15803d";
        msgEl.textContent = "✅ " + t(st.successText);
        ctx.onSolved("🔢 " + (ctx.lang === "uk" ? "Цифру на 7-сегментнику зібрано ідеально!" : "Цифра на 7-сегментнике собрана идеально!"));
      } else {
        msgEl.style.color = "#b91c1c";
        msgEl.textContent = ctx.lang === "uk" ? "Ще не схоже! Клікай по паличках a..g, щоб увімкнути/вимкнути їх." : "Пока не похоже! Кликай по палочкам a..g, чтобы включить или погасить нужные сегменты.";
      }
    };
  };

  // 9. INTERACTIVE KEYPAD 4x4 CODE SAFE SIMULATOR (V7.0)
  window.renderKeypadSim = function (mount, st, ctx) {
    const t = ctx.t;
    const pin = st.secretPin || "2026";
    const keys = [
      ["1", "2", "3", "A"],
      ["4", "5", "6", "B"],
      ["7", "8", "9", "C"],
      ["*", "0", "#", "D"]
    ];
    let entered = "";

    mount.innerHTML = `
      <div class="guide-banner">
        <strong>🔐 ${t(st.title)}</strong>
        <div style="margin-top:4px;">${t(st.mission)}</div>
      </div>
      <div class="sim-split">
        <div class="keypad-wrap">
          <div class="keypad-screen" id="kp-scr">PIN: ____</div>
          <div class="keypad-grid" id="kp-grid"></div>
        </div>
        <div class="pwm-box" style="flex:1;">
          <div style="font-weight:800;margin-bottom:8px;">📡 ${ctx.lang === "uk" ? "Сканер матриці (4 рядки × 4 стовпці):" : "Сканер матрицы (4 строки × 4 столбца):"}</div>
          <div id="kp-trace" class="hint-bar">${ctx.lang === "uk" ? "Натисни будь-яку кнопку на клавіатурі ліворуч!" : "Нажми любую кнопку на клавиатуре слева!"}</div>
          <div id="kp-lock" class="lock-state-box">🔒 ${ctx.lang === "uk" ? "СЕЙФ ЗАКРИТО (серва = 0°)" : "СЕЙФ ЗАКРЫТ (серва = 0°)"}</div>
        </div>
      </div>
    `;

    const scr = mount.querySelector("#kp-scr");
    const grid = mount.querySelector("#kp-grid");
    const trace = mount.querySelector("#kp-trace");
    const lock = mount.querySelector("#kp-lock");

    keys.forEach((row, r) => {
      row.forEach((k, c) => {
        const b = document.createElement("button");
        b.className = "kp-btn" + (isNaN(k) ? " kp-fn" : "");
        b.textContent = k;
        b.onclick = () => {
          trace.textContent = `⚡ ROW ${r + 1} (D${9 - r}) × COL ${c + 1} (D${5 - c}) → ${ctx.lang === "uk" ? "клавіша" : "клавиша"} '${k}'`;
          if (k === "*") {
            entered = "";
            scr.textContent = "PIN: ____";
            return;
          }
          if (k === "#") {
            if (entered === pin) {
              lock.classList.add("unlocked");
              lock.innerHTML = `🔓 <strong>${ctx.lang === "uk" ? "ДОСТУП ДОЗВОЛЕНО! (gate.write(90))" : "ДОСТУП РАЗРЕШЁН! (gate.write(90))"}</strong>`;
              scr.textContent = "ACCESS OK ✓";
              ctx.onSolved("🔐 " + (ctx.lang === "uk" ? "Кодовий замок відкрито!" : "Кодовый замок открыт!"));
            } else {
              scr.textContent = "WRONG PIN ❌";
              entered = "";
            }
            return;
          }
          if (entered.length < 6) {
            entered += k;
            scr.textContent = "PIN: " + "*".repeat(entered.length) + ` (${entered})`;
          }
        };
        grid.appendChild(b);
      });
    });
  };

  // 10. GRADUATION CERTIFICATE GENERATOR (PNG DOWNLOAD — V7.0)
  window.renderCertGen = function (mount, st, ctx) {
    const t = ctx.t;
    mount.innerHTML = `
      <div class="guide-banner">
        <strong>🎓 ${t(st.title)}</strong>
        <div style="margin-top:4px;">${t(st.mission)}</div>
      </div>
      <div class="pwm-box">
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
          <input type="text" id="cert-name" placeholder="${ctx.lang === "uk" ? "Введи своє ім'я та прізвище..." : "Введи своё имя и фамилию..."}" style="flex:1;min-width:220px;padding:10px 14px;border-radius:10px;border:1.5px solid #cbd5e1;font-size:1rem;font-weight:700;"/>
          <button class="btn btn-primary" id="cert-make">🏆 ${ctx.lang === "uk" ? "Створити диплом" : "Создать диплом"}</button>
          <a class="btn btn-outline hidden" id="cert-dl" download="ArduinoLab_Certificate.png">⬇ ${ctx.lang === "uk" ? "Завантажити PNG" : "Скачать PNG"}</a>
        </div>
        <canvas id="cert-canvas" width="900" height="540" style="width:100%;max-width:760px;border-radius:14px;border:2px solid #0f766e;display:block;margin:0 auto;"></canvas>
      </div>
    `;
    const canvas = mount.querySelector("#cert-canvas");
    const c2 = canvas.getContext("2d");
    const nameIn = mount.querySelector("#cert-name");
    const dl = mount.querySelector("#cert-dl");

    function drawCert(studentName) {
      const grad = c2.createLinearGradient(0, 0, 900, 540);
      grad.addColorStop(0, "#0f172a"); grad.addColorStop(1, "#134e4a");
      c2.fillStyle = grad; c2.fillRect(0, 0, 900, 540);
      c2.strokeStyle = "#14b8a6"; c2.lineWidth = 8; c2.strokeRect(24, 24, 852, 492);
      c2.strokeStyle = "#f59e0b"; c2.lineWidth = 2; c2.strokeRect(38, 38, 824, 464);

      c2.fillStyle = "#5eead4"; c2.font = "bold 20px Segoe UI"; c2.textAlign = "center";
      c2.fillText("⚡ ARDUINOLAB • TINKERCAD & ELECTRONICS ACADEMY", 450, 98);

      c2.fillStyle = "#ffffff"; c2.font = "bold 46px Segoe UI";
      c2.fillText(ctx.lang === "uk" ? "СЕРТИФІКАТ ВИПУСКНИКА" : "СЕРТИФИКАТ ВЫПУСКНИКА", 450, 168);

      c2.fillStyle = "#cbd5e1"; c2.font = "22px Segoe UI";
      c2.fillText(ctx.lang === "uk" ? "Нагороджується юний інженер:" : "Награждается юный инженер:", 450, 224);

      c2.fillStyle = "#fbbf24"; c2.font = "bold 44px Segoe UI";
      c2.fillText(studentName || (ctx.lang === "uk" ? "Твоє Ім'я" : "Твоё Имя"), 450, 294);

      c2.fillStyle = "#e2e8f0"; c2.font = "20px Segoe UI";
      c2.fillText(ctx.lang === "uk"
        ? "за успішне проходження 6 модулів курсу «Arduino + Tinkercad: Розумне містечко»"
        : "за успешное прохождение 6 модулей курса «Arduino + Tinkercad: Умный городок»", 450, 358);

      const xpTxt = document.getElementById("header-xp") ? document.getElementById("header-xp").textContent : "1000 XP";
      c2.fillStyle = "#34d399"; c2.font = "bold 24px Segoe UI";
      c2.fillText(`🏆 ${xpTxt}  •  ${new Date().toLocaleDateString()}`, 450, 424);

      c2.fillStyle = "#94a3b8"; c2.font = "16px Segoe UI";
      c2.fillText("Arduino Uno • PWM • Sensors • Servo • LCD I2C • Keypad • Tinkercad 3D", 450, 474);
    }
    drawCert("");

    mount.querySelector("#cert-make").onclick = () => {
      const nm = nameIn.value.trim();
      if (!nm) { nameIn.focus(); return; }
      drawCert(nm);
      dl.href = canvas.toDataURL("image/png");
      dl.classList.remove("hidden");
      ctx.onSolved("🎓 " + (ctx.lang === "uk" ? "Диплом готовий! Завантажуй і покажи друзям!" : "Диплом готов! Скачивай и сохрани на память!"));
    };
  };
})();
