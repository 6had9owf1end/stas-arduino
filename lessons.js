// ============================================================
//  БАЗА УРОКОВ ДЛЯ СТАСА (11 лет)
//  Чтобы добавить новый урок — просто скопируй любой объект
//  внутри массива LESSONS и поменяй поля!
// ============================================================

window.STAS_LESSONS = [
  {
    id: "traffic-light",
    number: 1,
    badge: "Урок 1 • Старт",
    title: "Светофор на 3 светодиодах",
    subtitle: "Учимся безопасно подключать светодиоды через резисторы 220 Ом и управлять временем",
    difficulty: "Легко",
    xp: 100,
    parts: [
      "Arduino Uno R3",
      "Макетная плата 830 точек",
      "Красный, жёлтый и зелёный светодиоды",
      "3 резистора по 220 Ом (красный-красный-коричневый)",
      "4 провода (чёрный + 3 цветных)"
    ],
    safetyChecklist: [
      "USB-кабель выдернут из Arduino перед сборкой",
      "Под Arduino лежит картонка или крышка от кейса (не плед!)",
      "У каждого светодиода стоит свой резистор 220 Ом на короткой ножке (−)",
      "Все резисторы перешагивают канавку или идут с ножки сразу на синюю шину (−)"
    ],
    steps: [
      { id: 1, label: "1. Земля GND" },
      { id: 2, label: "2. Светодиоды + 220 Ом" },
      { id: 3, label: "3. Пины D10, D9, D8" }
    ],
    schematic: {
      cols: 28,
      components: [
        { type: "led", color: "#ef4444", label: "Красный", cathode: "C8",  anode: "C9",  step: 2, tip: "Красный светодиод: короткая ножка (−) в C8, длинная (+) в C9" },
        { type: "resistor", ohms: "220 Ω", from: "-rail:8", to: "A8", step: 2, tip: "Резистор 220 Ом: соединяет синюю шину (−) с короткой ножкой красного LED (A8)" },

        { type: "led", color: "#facc15", label: "Жёлтый",  cathode: "C13", anode: "C14", step: 2, tip: "Жёлтый светодиод: короткая ножка (−) в C13, длинная (+) в C14" },
        { type: "resistor", ohms: "220 Ω", from: "-rail:13", to: "A13", step: 2, tip: "Резистор 220 Ом: соединяет синюю шину (−) с короткой ножкой жёлтого LED (A13)" },

        { type: "led", color: "#22c55e", label: "Зелёный", cathode: "C18", anode: "C19", step: 2, tip: "Зелёный светодиод: короткая ножка (−) в C18, длинная (+) в C19" },
        { type: "resistor", ohms: "220 Ω", from: "-rail:18", to: "A18", step: 2, tip: "Резистор 220 Ом: соединяет синюю шину (−) с короткой ножкой зелёного LED (A18)" }
      ],
      wires: [
        { from: "uno:GND", to: "-rail:3", color: "#1e293b", step: 1, label: "Чёрный провод: Arduino GND → верхняя синяя шина (−) макетки" },
        { from: "uno:D10", to: "A9",  color: "#ef4444", step: 3, label: "Красный сигнал: Arduino D10 → дырочка A9 (длинная ножка красного LED)" },
        { from: "uno:D9",  to: "A14", color: "#eab308", step: 3, label: "Жёлтый сигнал: Arduino D9 → дырочка A14 (длинная ножка жёлтого LED)" },
        { from: "uno:D8",  to: "A19", color: "#22c55e", step: 3, label: "Зелёный сигнал: Arduino D8 → дырочка A19 (длинная ножка зелёного LED)" }
      ]
    },
    pinTable: [
      { from: "Arduino GND", to: "Синяя шина (−) макетки", wire: "Чёрный", note: "Общий минус для всех 3 ламп" },
      { from: "Красный LED (+ / длинная)", to: "Arduino D10", wire: "Красный", note: "Столбец 9 на макетке" },
      { from: "Жёлтый LED (+ / длинная)", to: "Arduino D9", wire: "Жёлтый", note: "Столбец 14 на макетке" },
      { from: "Зелёный LED (+ / длинная)", to: "Arduino D8", wire: "Зелёный", note: "Столбец 19 на макетке" },
      { from: "Короткие ножки (−) всех LED", to: "Через 220 Ом → синяя шина (−)", wire: "3 резистора", note: "Защищают диоды от сгорания!" }
    ],
    blocksToCode: [
      {
        blockColor: "#3b82f6",
        blockText: "Назначить вывод [10] на [ВЫСОКИЙ]",
        codeLine: "digitalWrite(10, HIGH);",
        explain: "Подаём +5V на пин D10 — загорается КРАСНЫЙ свет!"
      },
      {
        blockColor: "#f59e0b",
        blockText: "Ждать [3] секунд",
        codeLine: "delay(3000);",
        explain: "Пауза 3000 миллисекунд = ровно 3 секунды."
      },
      {
        blockColor: "#3b82f6",
        blockText: "Назначить вывод [9] на [ВЫСОКИЙ]",
        codeLine: "digitalWrite(9, HIGH);",
        explain: "Вместе с красным включаем ЖЁЛТЫЙ («Приготовиться!»)."
      },
      {
        blockColor: "#f59e0b",
        blockText: "Ждать [1] секунд",
        codeLine: "delay(1000);",
        explain: "Ждём 1 секунду, затем гасим красный и жёлтый и включаем зелёный."
      }
    ],
    arduinoCode: `// Урок 1: Настоящий Светофор для Стаса!
const int RED_PIN    = 10;
const int YELLOW_PIN = 9;
const int GREEN_PIN  = 8;

void setup() {
  pinMode(RED_PIN, OUTPUT);
  pinMode(YELLOW_PIN, OUTPUT);
  pinMode(GREEN_PIN, OUTPUT);
}

void loop() {
  // 1. Красный — стой! (3 секунды)
  digitalWrite(RED_PIN, HIGH);
  digitalWrite(YELLOW_PIN, LOW);
  digitalWrite(GREEN_PIN, LOW);
  delay(3000);

  // 2. Красный + Жёлтый — приготовься! (1 секунда)
  digitalWrite(YELLOW_PIN, HIGH);
  delay(1000);

  // 3. Зелёный — иди! (3 секунды)
  digitalWrite(RED_PIN, LOW);
  digitalWrite(YELLOW_PIN, LOW);
  digitalWrite(GREEN_PIN, HIGH);
  delay(3000);

  // 4. Зелёный мигает 3 раза (предупреждает!)
  for (int i = 0; i < 3; i++) {
    digitalWrite(GREEN_PIN, LOW);
    delay(300);
    digitalWrite(GREEN_PIN, HIGH);
    delay(300);
  }

  // 5. Жёлтый — внимание! (1 секунда)
  digitalWrite(GREEN_PIN, LOW);
  digitalWrite(YELLOW_PIN, HIGH);
  delay(1000);
}`,
    quiz: {
      question: "Что случится, если убрать резистор 220 Ом и подключить светодиод напрямую к D10 и GND?",
      options: [
        "Через диод пойдёт слишком большой ток, и он может сгореть (в Tinkercad покажет «взрыв»)",
        "Светодиод просто будет светиться другим цветом",
        "Ничего не произойдёт, резистор нужен только для красоты"
      ],
      correct: 0,
      explanation: "Точно! Резистор 220 Ом работает как кран на трубе — ограничивает ток, чтобы светодиод и пин Arduino жили долго и счастливо."
    }
  },

  {
    id: "pedestrian-button",
    number: 2,
    badge: "Урок 2 • Кнопка и звук",
    title: "Светофор с кнопкой пешехода и пищалкой",
    subtitle: "Учимся подключать кнопку через центральную канавку и реагировать на нажатие",
    difficulty: "Средне",
    xp: 150,
    parts: [
      "Всё от Урока 1 (3 светодиода + 3 резистора 220 Ом)",
      "1 тактовая кнопка с колпачком",
      "1 пассивный зуммер (пищалка)",
      "Ещё 4 провода"
    ],
    safetyChecklist: [
      "USB выдернут перед добавлением кнопки и пищалки",
      "Кнопка стоит ПОПЕРЁК центральной канавки (ножки сверху в E, снизу в F)",
      "Провод на D2 и провод на GND подключены к РАЗНЫМ половинкам кнопки (через канавку!)",
      "У пищалки (+) идёт в D7, а (−) в синюю шину GND"
    ],
    steps: [
      { id: 1, label: "1. База светофора" },
      { id: 2, label: "2. Кнопка пешехода (D2)" },
      { id: 3, label: "3. Пищалка (D7)" }
    ],
    schematic: {
      cols: 28,
      components: [
        { type: "led", color: "#ef4444", label: "Красный", cathode: "C6",  anode: "C7",  step: 1, tip: "Красный LED (C6−, C7+)" },
        { type: "resistor", ohms: "220 Ω", from: "-rail:6", to: "A6", step: 1, tip: "220 Ом на красный LED" },
        { type: "led", color: "#facc15", label: "Жёлтый",  cathode: "C10", anode: "C11", step: 1, tip: "Жёлтый LED (C10−, C11+)" },
        { type: "resistor", ohms: "220 Ω", from: "-rail:10", to: "A10", step: 1, tip: "220 Ом на жёлтый LED" },
        { type: "led", color: "#22c55e", label: "Зелёный", cathode: "C14", anode: "C15", step: 1, tip: "Зелёный LED (C14−, C15+)" },
        { type: "resistor", ohms: "220 Ω", from: "-rail:14", to: "A14", step: 1, tip: "220 Ом на зелёный LED" },
        { type: "button", col: 19, label: "Кнопка", step: 2, tip: "Кнопка перешагивает канавку (столбцы 19 и 21, ряды E и F)" },
        { type: "buzzer", plus: "C24", minus: "C26", label: "Зуммер", step: 3, tip: "Пищалка: (+) в C24 → D7, (−) в C26 → GND" }
      ],
      wires: [
        { from: "uno:GND", to: "-rail:3", color: "#1e293b", step: 1, label: "Чёрный провод: Arduino GND → синяя шина (−)" },
        { from: "uno:D10", to: "A7",  color: "#ef4444", step: 1, label: "Красный LED → D10" },
        { from: "uno:D9",  to: "A11", color: "#eab308", step: 1, label: "Жёлтый LED → D9" },
        { from: "uno:D8",  to: "A15", color: "#22c55e", step: 1, label: "Зелёный LED → D8" },
        { from: "uno:D2",  to: "B19", color: "#3b82f6", step: 2, label: "Синий провод: Arduino D2 → B19 (верхняя ножка кнопки)" },
        { from: "-rail:21", to: "H21", color: "#1e293b", step: 2, label: "Чёрный провод: H21 (нижняя правая ножка кнопки) → синяя шина (−)" },
        { from: "uno:D7",  to: "A24", color: "#f97316", step: 3, label: "Оранжевый провод: Arduino D7 → A24 (плюс пищалки)" },
        { from: "-rail:26", to: "A26", color: "#1e293b", step: 3, label: "Чёрный провод: A26 (минус пищалки) → синяя шина (−)" }
      ]
    },
    pinTable: [
      { from: "Красный / Жёлтый / Зелёный", to: "D10 / D9 / D8 (и 220 Ом → GND)", wire: "Цветные", note: "Остаются как в Уроке 1" },
      { from: "Кнопка (верхняя левая нога)", to: "Arduino D2", wire: "Синий", note: "В коде INPUT_PULLUP — резистор не нужен!" },
      { from: "Кнопка (нижняя правая нога)", to: "Синяя шина (−) GND", wire: "Чёрный", note: "По диагонали через канавку" },
      { from: "Зуммер (+) / (−)", to: "Arduino D7 / GND", wire: "Оранжевый / Чёрный", note: "Пикает, когда горит зелёный!" }
    ],
    blocksToCode: [
      {
        blockColor: "#8b5cf6",
        blockText: "Если [читать цифровой вывод 2] = [НИЗКИЙ]",
        codeLine: "if (digitalRead(2) == LOW) {",
        explain: "С INPUT_PULLUP кнопка при нажатии замыкает D2 на минус (LOW)!"
      },
      {
        blockColor: "#ec4899",
        blockText: "Воспроизвести динамик на выводе [7] тон [1000] на [0.15] сек",
        codeLine: "tone(7, 1000, 150);",
        explain: "Издаёт чёткий сигнал «пик!» для пешехода."
      }
    ],
    arduinoCode: `// Урок 2: Светофор с кнопкой пешехода и пищалкой!
const int RED_PIN    = 10;
const int YELLOW_PIN = 9;
const int GREEN_PIN  = 8;
const int BUZZER_PIN = 7;
const int BTN_PIN    = 2;

void setup() {
  pinMode(RED_PIN, OUTPUT);
  pinMode(YELLOW_PIN, OUTPUT);
  pinMode(GREEN_PIN, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);
  pinMode(BTN_PIN, INPUT_PULLUP); // Встроенная подтяжка: нажата = LOW!

  // По умолчанию для машин горит зелёный, для пешехода — красный
  digitalWrite(RED_PIN, HIGH);
}

void loop() {
  // Ждём нажатия кнопки пешехода
  if (digitalRead(BTN_PIN) == LOW) {
    delay(50); // Защита от дребезга

    // Жёлтый (1 сек)
    digitalWrite(YELLOW_PIN, HIGH);
    delay(1000);

    // Зелёный для пешехода + пиканье 5 раз!
    digitalWrite(RED_PIN, LOW);
    digitalWrite(YELLOW_PIN, LOW);
    digitalWrite(GREEN_PIN, HIGH);

    for (int i = 0; i < 5; i++) {
      tone(BUZZER_PIN, 1200, 150);
      delay(600);
    }

    // Возврат на красный
    digitalWrite(GREEN_PIN, LOW);
    digitalWrite(YELLOW_PIN, HIGH);
    delay(1000);
    digitalWrite(YELLOW_PIN, LOW);
    digitalWrite(RED_PIN, HIGH);
  }
}`,
    quiz: {
      question: "Почему мы ставим кнопку именно ПОПЕРЁК центральной канавки макетки?",
      options: [
        "Чтобы верхние и нижние ножки кнопки не замкнулись друг на друга в одном столбике",
        "Потому что иначе не дотянутся провода до Arduino",
        "Просто чтобы кнопка стояла ровнее по центру"
      ],
      correct: 0,
      explanation: "Супер! В одном столбике A–E все дырочки соединены вместе, а канавка разделяет две стороны кнопки."
    }
  },

  {
    id: "rainbow-nightlight",
    number: 3,
    badge: "Урок 3 • Датчик света + RGB",
    title: "Умный ночник-радуга (HW-479 + фоторезистор)",
    subtitle: "Сам включается, когда в комнате темно, и плавно переливается цветами!",
    difficulty: "Интересно",
    xp: 200,
    parts: [
      "Arduino Uno R3 + макетка",
      "RGB-модуль HW-479 (резисторы уже встроены!)",
      "Фоторезистор (маленький «глазок» с волнистой полоской)",
      "1 резистор 10 кОм (коричневый-чёрный-оранжевый)"
    ],
    safetyChecklist: [
      "USB выдернут перед сборкой",
      "У HW-479 внешние резисторы НЕ нужны (они уже впаяны на платке!)",
      "Фоторезистор и резистор 10 кОм соединены в одном столбике — и из него идёт провод на A0",
      "Красный провод +5V и чёрный GND не перепутаны"
    ],
    steps: [
      { id: 1, label: "1. Питание 5V и GND" },
      { id: 2, label: "2. Фоторезистор + 10 кОм (A0)" },
      { id: 3, label: "3. RGB HW-479 (D9, D10, D11)" }
    ],
    schematic: {
      cols: 28,
      components: [
        { type: "photoresistor", a: "C7", b: "C10", label: "Фоторез.", step: 2, tip: "Фоторезистор: одна ножка в C7 (+5V), вторая в C10 (сигнал A0)" },
        { type: "resistor", ohms: "10 kΩ", from: "-rail:10", to: "A10", step: 2, tip: "Резистор 10 кОм: от C10/A10 на синюю шину (−) — делает делитель напряжения!" },
        { type: "rgb", startCol: 17, label: "HW-479", step: 3, tip: "Модуль HW-479: 4 контакта слева направо (−, R, G, B)" }
      ],
      wires: [
        { from: "uno:5V",  to: "+rail:2", color: "#ef4444", step: 1, label: "Красный провод: Arduino 5V → красная шина (+)" },
        { from: "uno:GND", to: "-rail:3", color: "#1e293b", step: 1, label: "Чёрный провод: Arduino GND → синяя шина (−)" },
        { from: "+rail:7", to: "A7",  color: "#ef4444", step: 2, label: "Красный провод: +5V → A7 (первая ножка фоторезистора)" },
        { from: "uno:A0",  to: "E10", color: "#a855f7", step: 2, label: "Фиолетовый провод: E10 (между фоторезистором и 10 кОм) → Arduino A0" },
        { from: "-rail:17", to: "A17", color: "#1e293b", step: 3, label: "Чёрный провод: HW-479 (−) → синяя шина (−)" },
        { from: "uno:D9",  to: "A18", color: "#ef4444", step: 3, label: "Красный: HW-479 R → Arduino D9 (PWM)" },
        { from: "uno:D10", to: "A19", color: "#22c55e", step: 3, label: "Зелёный: HW-479 G → Arduino D10 (PWM)" },
        { from: "uno:D11", to: "A20", color: "#3b82f6", step: 3, label: "Синий: HW-479 B → Arduino D11 (PWM)" }
      ]
    },
    pinTable: [
      { from: "Фоторезистор (нога 1)", to: "Красная шина (+) 5V", wire: "Красный", note: "Полярность не важна" },
      { from: "Фоторезистор (нога 2)", to: "Arduino A0 + резистор 10 кОм → GND", wire: "Фиолетовый", note: "Чем темнее — тем меньше число на A0!" },
      { from: "HW-479 (−)", to: "Синяя шина (−) GND", wire: "Чёрный", note: "Резисторы уже на платке HW-479!" },
      { from: "HW-479 R / G / B", to: "Arduino D9 / D10 / D11", wire: "Красн / Зел / Син", note: "Все 3 пина с волной (~PWM) для плавности" }
    ],
    blocksToCode: [
      {
        blockColor: "#8b5cf6",
        blockText: "Читать аналоговый вывод [A0]",
        codeLine: "int light = analogRead(A0);",
        explain: "Возвращает число от 0 (темно) до 1023 (яркий свет)."
      },
      {
        blockColor: "#3b82f6",
        blockText: "Назначить вывод [9] значение [180]",
        codeLine: "analogWrite(9, 180);",
        explain: "Пины со значком «~» умеют плавно менять яркость от 0 до 255!"
      }
    ],
    arduinoCode: `// Урок 3: Умный ночник-радуга на HW-479!
const int LIGHT_PIN = A0;
const int PIN_R = 9;
const int PIN_G = 10;
const int PIN_B = 11;

int hue = 0;

void setColor(int r, int g, int b) {
  analogWrite(PIN_R, r);
  analogWrite(PIN_G, g);
  analogWrite(PIN_B, b);
}

void setup() {
  pinMode(PIN_R, OUTPUT);
  pinMode(PIN_G, OUTPUT);
  pinMode(PIN_B, OUTPUT);
}

void loop() {
  int light = analogRead(LIGHT_PIN); // 0 = темно, 1023 = ярко

  if (light < 450) {
    // В комнате темно (или закрыл датчик пальцем!) -> плавная радуга
    int sector = (hue / 85) % 3;
    int pos = (hue % 85) * 3;
    if (sector == 0)      setColor(255 - pos, pos, 0);
    else if (sector == 1) setColor(0, 255 - pos, pos);
    else                  setColor(pos, 0, 255 - pos);
    hue = (hue + 1) % 255;
    delay(20);
  } else {
    // Светло -> ночник сам выключается
    setColor(0, 0, 0);
    delay(100);
  }
}`,
    quiz: {
      question: "Почему для плавной радуги на HW-479 мы выбрали пины D9, D10, D11?",
      options: [
        "Рядом с ними на Arduino нарисована волна «~» (PWM) — они умеют менять яркость плавно от 0 до 255",
        "Только на них есть напряжение 5 Вольт",
        "Потому что остальные пины заняты USB-кабелем"
      ],
      correct: 0,
      explanation: "Бинго! Значок волны «~» означает PWM — Arduino очень быстро включает и выключает диод, меняя его яркость!"
    }
  }
];
