// ============================================================
//  МОДУЛЬНАЯ ПРОГРАММА КУРСА «ARDUINO LAB»
//  Универсальный формат для групп после Scratch, Python и ГеймДизайна.
//  Чтобы добавить новый модуль или задание — просто скопируй блок!
// ============================================================

window.COURSE_MODULES = [
  {
    id: "mod-1-intro",
    number: 1,
    title: "Знакомство с Arduino (6W)",
    subtitle: "Что такое микроконтроллер, какие бывают платы и как твои навыки из Scratch, Python и ГеймДизайна оживают в реальном мире",
    lessons: [
      {
        label: "УРОК 1 • БАЗА ПО СХЕМЕ 6W",
        tasks: [
          {
            id: "m1-theory-6w",
            kind: "theory",
            icon: "doc",
            badgeText: "6W",
            title: "Теория: Что такое Arduino? (Схема 6W)",
            total: 1,
            xp: 50,
            contentType: "six-w",
            sixW: [
              {
                q: "WHAT? (Что это?)",
                color: "#0284c7",
                title: "Мини-компьютер, который чувствует реальный мир",
                text: "Arduino — это крошечный программируемый «мозг» размером с ладонь. Он умеет получать сигналы от датчиков и кнопок (свет, звук, нажатие) и управлять реальными вещами: зажигать диоды, крутить моторы, пищать и выводить текст на экран."
              },
              {
                q: "WHO? (Кто придумал?)",
                color: "#0ea5e9",
                title: "Создали преподаватели в Италии в 2005 году",
                text: "Платформу придумали специально для студентов и школьников, чтобы собирать электронные устройства без сложной пайки и дорогих деталей. Сейчас ею пользуются миллионы школьников, инженеров и робототехников по всему миру."
              },
              {
                q: "WHY? (Зачем это ТЕБЕ?)",
                color: "#10b981",
                title: "Твой код выходит за пределы экрана монитора!",
                text: "Если раньше твои программы жили только внутри окна браузера или игры, то с Arduino ты создаёшь настоящие гаджеты: умные ночники, таймеры для игр, электронные замки, мини-пианино и музыкальные пульты!"
              },
              {
                q: "WHERE? (Где используется?)",
                color: "#f59e0b",
                title: "Умный дом, роботы, 3D-принтеры и интерактивные игрушки",
                text: "Точно такие же микроконтроллеры стоят внутри стиральных машин, светофоров, квадрокоптеров, умных ламп, 3D-принтеров и пультов управления."
              },
              {
                q: "WHEN? (Когда Arduino, а когда ПК?)",
                color: "#8b5cf6",
                title: "Для 1 чёткой задачи 24/7 от батарейки — бери Arduino",
                text: "Для игр в 3D и монтажа видео нужен мощный компьютер. А чтобы круглые сутки следить за температурой, включать ночник в темноте или мигать светофором от батарейки — микроконтроллер дешевле, надёжнее и почти не тратит электричество."
              },
              {
                q: "HOW? (Как мы работаем?)",
                color: "#ec4899",
                title: "Безопасно в Tinkercad → затем на живой плате!",
                text: "Сначала собираем схему в браузерном симуляторе Tinkercad (там ничего не сгорит по-настоящему!), пишем код в блоках или на C++, проверяем симуляцию — и переносим на настоящую плату!"
              }
            ],
            bridges: [
              {
                track: "Scratch",
                icon: "🧩",
                title: "Учил Scratch?",
                text: "В Tinkercad точно такие же цветные блоки («Если... то...», «Повторить», «Ждать»). Только вместо котика на экране ты управляешь реальными лампами и сиреной!"
              },
              {
                track: "Python",
                icon: "🐍",
                title: "Учил Python?",
                text: "Переменные, if/else, циклы for и функции работают точно так же! За пару уроков ты освоишь C++ — язык реальных роботов и игр на Unreal Engine."
              },
              {
                track: "GameDev",
                icon: "🎮",
                title: "Учил ГеймДизайн / 3D?",
                text: "Сделай собственный физический игровой контроллер, таймер-реквизит для настолок или распечатай 3D-корпус для своего умного гаджета прямо из Tinkercad!"
              }
            ]
          },
          {
            id: "m1-controllers",
            kind: "theory",
            icon: "chip",
            badgeText: "2",
            title: "Какие бывают контроллеры?",
            total: 1,
            xp: 50,
            contentType: "controllers",
            controllers: [
              {
                name: "Arduino Uno R3",
                tag: "Наш главный тренажёр",
                color: "#0284c7",
                pins: "14 цифровых + 6 аналоговых",
                bestFor: "Обучение, первые схемы на макетке, прочная и удобная плата с большими разъёмами."
              },
              {
                name: "Arduino Nano",
                tag: "Размер с флешку",
                color: "#0ea5e9",
                pins: "Как Uno, но мини-формат",
                bestFor: "Прятать внутрь игрушек, 3D-моделей и компактных корпусов — вставляется прямо в макетку!"
              },
              {
                name: "Arduino Mega 2560",
                tag: "Гигант на 54 пина",
                color: "#6366f1",
                pins: "54 цифровых + 16 аналоговых",
                bestFor: "Большие роботы, 3D-принтеры и проекты, где нужно подключить сразу 10 датчиков и экранов."
              },
              {
                name: "ESP32",
                tag: "Встроенный Wi-Fi + Bluetooth",
                color: "#10b981",
                pins: "Быстрый процессор + сеть",
                bestFor: "Умный дом, управление со смартфона, метеостанции с отправкой данных в интернет."
              }
            ],
            comparisonNote: "В этом курсе мы стартуем с Arduino Uno R3 — все знания и код с неё почти на 100% подходят для Nano, Mega и даже ESP32!"
          },
          {
            id: "m1-quiz-6w",
            kind: "quiz",
            icon: "1",
            title: "Проверка на пять: тест по 6W и платам",
            total: 4,
            xp: 120,
            questions: [
              {
                q: "Чем микроконтроллер Arduino отличается от обычного компьютера?",
                options: [
                  "Он маленький, дешёвый, создан для датчиков и одной чёткой задачи 24/7",
                  "На нём можно запускать тяжёлые 3D-игры вроде GTA",
                  "Он работает только без электричества"
                ],
                correct: 0,
                explain: "Верно! Arduino — идеальный компактный «мозг» для датчиков, света, звука и моторов."
              },
              {
                q: "Какую плату лучше выбрать, если хочешь управлять умной лампой со смартфона по Wi-Fi?",
                options: [
                  "ESP32 (в неё уже встроен Wi-Fi и Bluetooth)",
                  "Обычную макетную плату без чипа",
                  "Только резистор на 220 Ом"
                ],
                correct: 0,
                explain: "Точно! ESP32 имеет встроенный Wi-Fi и Bluetooth."
              },
              {
                q: "Ты раньше учил Scratch. Как удобнее всего начать программировать Arduino в Tinkercad?",
                options: [
                  "С цветных блоков (Blocks), а потом посмотреть их перевод в текст (Blocks + Text)",
                  "Сразу паять микросхему без симулятора",
                  "Блоков для Arduino не существует"
                ],
                correct: 0,
                explain: "Отлично! Режим Blocks + Text в Tinkercad — лучший мостик от Scratch к настоящему C++."
              },
              {
                q: "Почему перед сборкой на живой плате мы сначала тестируем схему в Tinkercad?",
                options: [
                  "Чтобы безопасно проверить схему и резисторы — в симуляторе ничего не сгорит по-настоящему",
                  "Потому что живая Arduino не работает без интернета",
                  "Чтобы потратить больше времени"
                ],
                correct: 0,
                explain: "Правильно! Tinkercad сразу покажет ошибку, если забыть резистор или перепутать полярность."
              }
            ]
          },
          {
            id: "m1-safety-bonus",
            kind: "bonus",
            icon: "star",
            title: "Навыки инженера: 5 правил «Ничего не сгорит!»",
            total: 5,
            xp: 80,
            contentType: "checklist-lesson",
            intro: "Отметь и запомни 5 золотых правил перед тем, как касаться реальной макетной платы:",
            items: [
              { title: "Правило 1: Выдерни USB перед перестановкой проводов", desc: "Всегда отключай питание (лучше выдёргивай квадратный разъём из самой Arduino, чтобы беречь порт ноутбука!)." },
              { title: "Правило 2: Не клади Arduino на плед или металл", desc: "Подкладывай под плату картонку, тетрадку или крышку от кейса — снизу открытые контакты пайки!" },
              { title: "Правило 3: Светодиоду ВСЕГДА нужен резистор (220 Ом)", desc: "Без резистора ток слишком большой — светодиод перегорит. Резистор работает как кран на трубе." },
              { title: "Правило 4: Помни про канавку и разрыв шин на макетке", desc: "Центральная канавка разделяет A–E и F–J, а красная/синяя шина питания на большой макетке разорвана посередине (между 25 и 30 столбцом)!" },
              { title: "Правило 5: Цветная дисциплина проводов", desc: "Красный = только +5V, Чёрный = только GND (−), остальные цвета = сигналы. Так ошибку видно за 1 секунду!" }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "mod-2-traffic",
    number: 2,
    title: "Первые схемы и Светофор",
    subtitle: "Собираем классический светофор на 3 светодиодах в Tinkercad и на живой макетке",
    lessons: [
      {
        label: "УРОК 1 • СВЕТОФОР НА 3 ЛАМПАХ",
        tasks: [
          {
            id: "m2-traffic-build",
            kind: "practice",
            icon: "1",
            title: "Практика: Сборка Светофора (Tinkercad)",
            total: 1,
            xp: 100,
            contentType: "circuit",
            lessonData: {
              title: "Светофор на 3 светодиодах",
              parts: [
                "Arduino Uno R3 + макетная плата",
                "Красный, жёлтый и зелёный светодиоды",
                "3 резистора 220 Ом (красный-красный-коричневый)",
                "4 провода (чёрный GND + красный, жёлтый, зелёный)"
              ],
              steps: [
                { id: 1, label: "1. Земля GND" },
                { id: 2, label: "2. 3 диода + 220 Ом" },
                { id: 3, label: "3. Пины D10, D9, D8" }
              ],
              schematic: {
                cols: 28,
                components: [
                  { type: "led", color: "#ef4444", label: "Красный", cathode: "C8",  anode: "C9",  step: 2, tip: "Красный LED: короткая нога (−) в C8, длинная (+) в C9" },
                  { type: "resistor", ohms: "220 Ω", from: "-rail:8", to: "A8", step: 2, tip: "Резистор 220 Ом: синяя шина (−) → A8 (защита красного LED)" },
                  { type: "led", color: "#facc15", label: "Жёлтый",  cathode: "C13", anode: "C14", step: 2, tip: "Жёлтый LED: короткая нога (−) в C13, длинная (+) в C14" },
                  { type: "resistor", ohms: "220 Ω", from: "-rail:13", to: "A13", step: 2, tip: "Резистор 220 Ом: синяя шина (−) → A13 (защита жёлтого LED)" },
                  { type: "led", color: "#22c55e", label: "Зелёный", cathode: "C18", anode: "C19", step: 2, tip: "Зелёный LED: короткая нога (−) в C18, длинная (+) в C19" },
                  { type: "resistor", ohms: "220 Ω", from: "-rail:18", to: "A18", step: 2, tip: "Резистор 220 Ом: синяя шина (−) → A18 (защита зелёного LED)" }
                ],
                wires: [
                  { from: "uno:GND", to: "-rail:3", color: "#1e293b", step: 1, label: "Чёрный: Arduino GND → верхняя синяя шина (−)" },
                  { from: "uno:D10", to: "A9",  color: "#ef4444", step: 3, label: "Красный: Arduino D10 → A9 (плюс красного LED)" },
                  { from: "uno:D9",  to: "A14", color: "#eab308", step: 3, label: "Жёлтый: Arduino D9 → A14 (плюс жёлтого LED)" },
                  { from: "uno:D8",  to: "A19", color: "#22c55e", step: 3, label: "Зелёный: Arduino D8 → A19 (плюс зелёного LED)" }
                ]
              },
              pinTable: [
                { from: "Arduino GND", to: "Синяя шина (−)", wire: "Чёрный", note: "Общий минус" },
                { from: "Красный LED (+)", to: "Arduino D10 (ст. 9)", wire: "Красный", note: "Короткая нога через 220 Ом → GND" },
                { from: "Жёлтый LED (+)", to: "Arduino D9 (ст. 14)", wire: "Жёлтый", note: "Короткая нога через 220 Ом → GND" },
                { from: "Зелёный LED (+)", to: "Arduino D8 (ст. 19)", wire: "Зелёный", note: "Короткая нога через 220 Ом → GND" }
              ]
            }
          },
          {
            id: "m2-traffic-code",
            kind: "code",
            icon: "2",
            title: "Код Светофора: Блоки ↔ Python → C++",
            total: 1,
            xp: 100,
            contentType: "code-bridge",
            blocks: [
              { color: "#0284c7", scratch: "Назначить вывод [10] на [ВЫСОКИЙ]", py: "red_led.on()  # в Python", cpp: "digitalWrite(10, HIGH);", explain: "Включаем красный светодиод на пине D10 (+5V)." },
              { color: "#f59e0b", scratch: "Ждать [3] секунд", py: "time.sleep(3)", cpp: "delay(3000);", explain: "В Arduino пауза всегда в миллисекундах: 1 сек = 1000 мс!" },
              { color: "#10b981", scratch: "Повторить [3] раза (мигание зелёного)", py: "for i in range(3):", cpp: "for (int i = 0; i < 3; i++) {", explain: "Одинаковый цикл — мигаем зелёным 3 раза перед жёлтым!" }
            ],
            arduinoCode: `// Модуль 2: Настоящий Светофор
const int RED_PIN    = 10;
const int YELLOW_PIN = 9;
const int GREEN_PIN  = 8;

void setup() {
  pinMode(RED_PIN, OUTPUT);
  pinMode(YELLOW_PIN, OUTPUT);
  pinMode(GREEN_PIN, OUTPUT);
}

void loop() {
  // Красный — стой! (3 сек)
  digitalWrite(RED_PIN, HIGH);
  digitalWrite(YELLOW_PIN, LOW);
  digitalWrite(GREEN_PIN, LOW);
  delay(3000);

  // Красный + Жёлтый — приготовься! (1 сек)
  digitalWrite(YELLOW_PIN, HIGH);
  delay(1000);

  // Зелёный — иди! (3 сек)
  digitalWrite(RED_PIN, LOW);
  digitalWrite(YELLOW_PIN, LOW);
  digitalWrite(GREEN_PIN, HIGH);
  delay(3000);

  // Мигающий зелёный (3 раза)
  for (int i = 0; i < 3; i++) {
    digitalWrite(GREEN_PIN, LOW);
    delay(300);
    digitalWrite(GREEN_PIN, HIGH);
    delay(300);
  }

  // Жёлтый — внимание! (1 сек)
  digitalWrite(GREEN_PIN, LOW);
  digitalWrite(YELLOW_PIN, HIGH);
  delay(1000);
}`
          },
          {
            id: "m2-traffic-quiz",
            kind: "quiz",
            icon: "star",
            title: "Проверка на пять: тест по Светофору",
            total: 3,
            xp: 120,
            questions: [
              {
                q: "Какая ножка у светодиода является плюсом (+) и идёт к пину Arduino?",
                options: [
                  "Длинная (в Tinkercad — изогнутая, Анод)",
                  "Короткая (прямая, Катод)",
                  "У светодиода обе ножки одинаковые"
                ],
                correct: 0,
                explain: "Верно! Длинная ножка — плюс (Анод), короткая — минус (Катод)."
              },
              {
                q: "Сколько миллисекунд нужно написать в delay(...), чтобы светофор ждал 2.5 секунды?",
                options: [
                  "delay(2500);",
                  "delay(2.5);",
                  "delay(250);"
                ],
                correct: 0,
                explain: "Супер! 1 секунда = 1000 мс, значит 2.5 секунды = 2500 мс."
              },
              {
                q: "Что произойдёт, если подключить светодиод БЕЗ резистора 220 Ом?",
                options: [
                  "Через него пойдёт слишком большой ток, и он может перегореть",
                  "Он просто будет мигать быстрее",
                  "Arduino сама отключит красный цвет"
                ],
                correct: 0,
                explain: "Точно! Резистор 220 Ом защищает и светодиод, и пин Arduino."
              }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "mod-3-button",
    number: 3,
    title: "Кнопки, звук и логика",
    subtitle: "Учим Arduino «слушать» нажатие кнопки пешехода и издавать звуковой сигнал",
    lessons: [
      {
        label: "УРОК 1 • КНОПКА ПЕШЕХОДА + ПИЩАЛКА",
        tasks: [
          {
            id: "m3-btn-build",
            kind: "practice",
            icon: "1",
            title: "Практика: Схема с кнопкой (D2) и зуммером (D7)",
            total: 1,
            xp: 120,
            contentType: "circuit",
            lessonData: {
              title: "Светофор + кнопка пешехода и пищалка",
              parts: [
                "Схема Светофора (D10, D9, D8 + 3×220 Ом)",
                "1 тактовая кнопка (ставится ПОПЕРЁК канавки!)",
                "1 пассивный зуммер (пищалка)"
              ],
              steps: [
                { id: 1, label: "1. База светофора" },
                { id: 2, label: "2. Кнопка через канавку (D2)" },
                { id: 3, label: "3. Пищалка (D7)" }
              ],
              schematic: {
                cols: 28,
                components: [
                  { type: "led", color: "#ef4444", label: "Красный", cathode: "C6",  anode: "C7",  step: 1, tip: "Красный LED (C6−, C7+)" },
                  { type: "resistor", ohms: "220 Ω", from: "-rail:6", to: "A6", step: 1, tip: "220 Ом" },
                  { type: "led", color: "#facc15", label: "Жёлтый",  cathode: "C10", anode: "C11", step: 1, tip: "Жёлтый LED (C10−, C11+)" },
                  { type: "resistor", ohms: "220 Ω", from: "-rail:10", to: "A10", step: 1, tip: "220 Ом" },
                  { type: "led", color: "#22c55e", label: "Зелёный", cathode: "C14", anode: "C15", step: 1, tip: "Зелёный LED (C14−, C15+)" },
                  { type: "resistor", ohms: "220 Ω", from: "-rail:14", to: "A14", step: 1, tip: "220 Ом" },
                  { type: "button", col: 19, label: "Кнопка", step: 2, tip: "Кнопка стоит ПОПЕРЁК канавки (столбцы 19 и 21, ряды E и F)" },
                  { type: "buzzer", plus: "C24", minus: "C26", label: "Зуммер", step: 3, tip: "Пищалка: (+) в C24 → D7, (−) в C26 → GND" }
                ],
                wires: [
                  { from: "uno:GND", to: "-rail:3", color: "#1e293b", step: 1, label: "Arduino GND → синяя шина (−)" },
                  { from: "uno:D10", to: "A7",  color: "#ef4444", step: 1, label: "Красный LED → D10" },
                  { from: "uno:D9",  to: "A11", color: "#eab308", step: 1, label: "Жёлтый LED → D9" },
                  { from: "uno:D8",  to: "A15", color: "#22c55e", step: 1, label: "Зелёный LED → D8" },
                  { from: "uno:D2",  to: "B19", color: "#3b82f6", step: 2, label: "Синий: Arduino D2 → B19 (верхняя левая нога кнопки)" },
                  { from: "-rail:21", to: "H21", color: "#1e293b", step: 2, label: "Чёрный: H21 (нижняя правая нога кнопки) → GND" },
                  { from: "uno:D7",  to: "A24", color: "#f97316", step: 3, label: "Оранжевый: Arduino D7 → A24 (плюс пищалки)" },
                  { from: "-rail:26", to: "A26", color: "#1e293b", step: 3, label: "Чёрный: A26 (минус пищалки) → GND" }
                ]
              },
              pinTable: [
                { from: "Кнопка (верх-лево)", to: "Arduino D2", wire: "Синий", note: "Режим INPUT_PULLUP" },
                { from: "Кнопка (низ-право)", to: "Синяя шина (−) GND", wire: "Чёрный", note: "По диагонали через канавку" },
                { from: "Зуммер (+ / −)", to: "Arduino D7 / GND", wire: "Оранж / Чёрн", note: "Звук для пешехода!" }
              ]
            }
          },
          {
            id: "m3-btn-code",
            kind: "code",
            icon: "2",
            title: "Код: Условие «Если нажата кнопка» + звук",
            total: 1,
            xp: 120,
            contentType: "code-bridge",
            blocks: [
              { color: "#8b5cf6", scratch: "Если [читать цифровой вывод 2] = [НИЗКИЙ]", py: "if button.is_pressed:", cpp: "if (digitalRead(2) == LOW) {", explain: "При INPUT_PULLUP нажатая кнопка соединяет D2 с землёй (LOW)!" },
              { color: "#ec4899", scratch: "Динамик на выводе [7], тон [1200], [0.15] сек", py: "beep(freq=1200, ms=150)", cpp: "tone(7, 1200, 150);", explain: "Пассивный зуммер играет чистую ноту частотой 1200 Гц!" }
            ],
            arduinoCode: `// Модуль 3: Пешеходный переход с кнопкой и пищалкой
const int RED_PIN = 10, YELLOW_PIN = 9, GREEN_PIN = 8;
const int BUZZER_PIN = 7, BTN_PIN = 2;

void setup() {
  pinMode(RED_PIN, OUTPUT);
  pinMode(YELLOW_PIN, OUTPUT);
  pinMode(GREEN_PIN, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);
  pinMode(BTN_PIN, INPUT_PULLUP);
  digitalWrite(RED_PIN, HIGH);
}

void loop() {
  if (digitalRead(BTN_PIN) == LOW) {
    delay(50);
    digitalWrite(YELLOW_PIN, HIGH);
    delay(1000);

    digitalWrite(RED_PIN, LOW);
    digitalWrite(YELLOW_PIN, LOW);
    digitalWrite(GREEN_PIN, HIGH);

    for (int i = 0; i < 5; i++) {
      tone(BUZZER_PIN, 1200, 150);
      delay(600);
    }

    digitalWrite(GREEN_PIN, LOW);
    digitalWrite(YELLOW_PIN, HIGH);
    delay(1000);
    digitalWrite(YELLOW_PIN, LOW);
    digitalWrite(RED_PIN, HIGH);
  }
}`
          },
          {
            id: "m3-btn-quiz",
            kind: "quiz",
            icon: "star",
            title: "Проверка на пять: кнопка и канавка",
            total: 2,
            xp: 100,
            questions: [
              {
                q: "Зачем ставить кнопку ПОПЕРЁК центральной канавки макетки?",
                options: [
                  "Чтобы верхние и нижние ножки кнопки не замкнулись в одном вертикальном столбике",
                  "Чтобы кнопка громче щёлкала",
                  "Иначе не сработает пищалка"
                ],
                correct: 0,
                explain: "Идеально! Канавка разделяет две стороны кнопки, и ток идёт только когда ты нажимаешь на неё."
              },
              {
                q: "Какое значение читает digitalRead(2) при нажатии кнопки в режиме INPUT_PULLUP?",
                options: [
                  "LOW (потому что кнопка замыкает пин D2 на минус GND)",
                  "Всегда 1023",
                  "Слово «PRESSED»"
                ],
                correct: 0,
                explain: "Верно! Без нажатия пин подтянут к +5V (HIGH), а при нажатии падает в LOW."
              }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "mod-4-rgb",
    number: 4,
    title: "Датчики и Умный свет (RGB)",
    subtitle: "Аналоговые сигналы, фоторезистор и плавная радуга на модуле HW-479",
    lessons: [
      {
        label: "УРОК 1 • НОЧНИК-РАДУГА С ДАТЧИКОМ СВЕТА",
        tasks: [
          {
            id: "m4-rgb-build",
            kind: "practice",
            icon: "1",
            title: "Практика: Фоторезистор (A0) + RGB HW-479",
            total: 1,
            xp: 140,
            contentType: "circuit",
            lessonData: {
              title: "Умный ночник-радуга (HW-479 + фоторезистор)",
              parts: [
                "RGB-модуль HW-479 (резисторы уже встроены!)",
                "Фоторезистор + 1 резистор 10 кОм",
                "8 проводов"
              ],
              steps: [
                { id: 1, label: "1. Питание 5V / GND" },
                { id: 2, label: "2. Датчик света (A0)" },
                { id: 3, label: "3. RGB HW-479 (D9–D11)" }
              ],
              schematic: {
                cols: 28,
                components: [
                  { type: "photoresistor", a: "C7", b: "C10", label: "Фоторез.", step: 2, tip: "Фоторезистор в C7 (+5V) и C10 (сигнал A0)" },
                  { type: "resistor", ohms: "10 kΩ", from: "-rail:10", to: "A10", step: 2, tip: "Резистор 10 кОм на GND — создаёт делитель напряжения" },
                  { type: "rgb", startCol: 17, label: "HW-479", step: 3, tip: "Модуль HW-479: (−, R, G, B), внешние резисторы не нужны!" }
                ],
                wires: [
                  { from: "uno:5V",  to: "+rail:2", color: "#ef4444", step: 1, label: "Красный: Arduino 5V → красная шина (+)" },
                  { from: "uno:GND", to: "-rail:3", color: "#1e293b", step: 1, label: "Чёрный: Arduino GND → синяя шина (−)" },
                  { from: "+rail:7", to: "A7",  color: "#ef4444", step: 2, label: "+5V → A7 (фоторезистор)" },
                  { from: "uno:A0",  to: "E10", color: "#a855f7", step: 2, label: "Фиолетовый: E10 → Arduino A0 (уровень света 0..1023)" },
                  { from: "-rail:17", to: "A17", color: "#1e293b", step: 3, label: "Чёрный: HW-479 (−) → GND" },
                  { from: "uno:D9",  to: "A18", color: "#ef4444", step: 3, label: "HW-479 R → D9 (~PWM)" },
                  { from: "uno:D10", to: "A19", color: "#22c55e", step: 3, label: "HW-479 G → D10 (~PWM)" },
                  { from: "uno:D11", to: "A20", color: "#3b82f6", step: 3, label: "HW-479 B → D11 (~PWM)" }
                ]
              },
              pinTable: [
                { from: "Фоторезистор", to: "Одна нога → 5V, вторая → A0 + 10 кОм → GND", wire: "Красн / Фиол", note: "Ловит темноту" },
                { from: "HW-479 (−)", to: "Синяя шина (−) GND", wire: "Чёрный", note: "Резисторы уже на платке!" },
                { from: "HW-479 R / G / B", to: "D9 / D10 / D11 (~PWM)", wire: "Красн / Зел / Син", note: "Плавное смешивание цветов" }
              ]
            }
          },
          {
            id: "m4-rgb-code",
            kind: "code",
            icon: "2",
            title: "Код: Аналоговый датчик + плавная радуга",
            total: 1,
            xp: 140,
            contentType: "code-bridge",
            blocks: [
              { color: "#8b5cf6", scratch: "Читать аналоговый вывод [A0]", py: "light = sensor.read()  # 0..1023", cpp: "int light = analogRead(A0);", explain: "В отличие от кнопки (0 или 1), аналоговый пин даёт точное число от 0 до 1023!" },
              { color: "#0284c7", scratch: "Назначить вывод [9] значение [180]", py: "led_r.brightness(180)", cpp: "analogWrite(9, 180);", explain: "Пины со значком волны (~) умеют плавно менять яркость от 0 до 255!" }
            ],
            arduinoCode: `// Модуль 4: Умный ночник-радуга (HW-479 + фоторезистор)
const int LIGHT_PIN = A0;
const int PIN_R = 9, PIN_G = 10, PIN_B = 11;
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
  if (analogRead(LIGHT_PIN) < 450) {
    int s = (hue / 85) % 3, p = (hue % 85) * 3;
    if (s == 0)      setColor(255 - p, p, 0);
    else if (s == 1) setColor(0, 255 - p, p);
    else             setColor(p, 0, 255 - p);
    hue = (hue + 1) % 255;
    delay(20);
  } else {
    setColor(0, 0, 0);
    delay(100);
  }
}`
          },
          {
            id: "m4-rgb-quiz",
            kind: "quiz",
            icon: "star",
            title: "Проверка на пять: аналоговый вход и PWM",
            total: 2,
            xp: 120,
            questions: [
              {
                q: "Какие значения возвращает analogRead(A0)?",
                options: [
                  "Числа от 0 (темно / 0V) до 1023 (светло / 5V)",
                  "Только HIGH или LOW",
                  "Название цвета словами"
                ],
                correct: 0,
                explain: "Верно! Аналоговый вход различает 1024 оттенка уровня сигнала."
              },
              {
                q: "Что означает значок волны «~» рядом с пинами 3, 5, 6, 9, 10, 11 на Arduino Uno?",
                options: [
                  "Пин поддерживает PWM — плавную регулировку яркости от 0 до 255",
                  "К этому пину нельзя подключать провода",
                  "Это пин для подключения Wi-Fi"
                ],
                correct: 0,
                explain: "Отлично! Именно через ~PWM мы делаем плавную радугу на HW-479."
              }
            ]
          }
        ]
      }
    ]
  }
];
