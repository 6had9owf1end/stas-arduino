// ============================================================
//  СИСТЕМА 3 УРОВНЕЙ СЛОЖНОСТИ (V6.2):
//    🟢 base — Обязательная база (минимум урока)
//    🟡 mid  — Средний уровень (уверенная практика + Tinkercad)
//    🔥 pro  — Усложнение для тех, кто сделал быстрее всех!
//  Автоматически добавляет уникальный ПРОФИ-челлендж в КАЖДЫЙ из 17 уроков!
// ============================================================

(function () {
  const PRO_BY_LESSON = {
    // -------------------- МОДУЛЬ 1 (5 уроков) --------------------
    "m1-l1-th1": {
      id: "m1-l1-pro", kind: "bonus", icon: "star", level: "pro", xp: 160,
      title: { ru: "Профи: Архитектор пинов (распредели 4 устройства без конфликта!)", uk: "Профі: Архітектор пінів (розподіли 4 пристрої без конфлікту!)" },
      stages: [
        {
          type: "multi_trap", badge: "🔥",
          prompt: { ru: "У тебя проект с LCD I2C + Сервой + Кнопкой + Фонарём ШИМ. Отметь ВСЕ инженерно верные решения без конфликта пинов:", uk: "У тебе проєкт із LCD I2C + Сервою + Кнопкою + Ліхтарем ШІМ. Познач УСІ інженерно вірні рішення без конфлікту пінів:" },
          items: [
            { text: { ru: "LCD I2C ставим строго на A4 (SDA) и A5 (SCL)", uk: "LCD I2C ставимо суворо на A4 (SDA) та A5 (SCL)" }, ok: true },
            { text: { ru: "Кнопку повесим на D0 (RX), чтобы сэкономить другие пины", uk: "Кнопку повісимо на D0 (RX), щоб зекономити інші піни" }, ok: false },
            { text: { ru: "Плавный фонарь ШИМ подключаем на ~D5, а серву на ~D9", uk: "Плавний ліхтар ШІМ підключаємо на ~D5, а серву на ~D9" }, ok: true },
            { text: { ru: "Все 4 минуса (GND) можно объединить на одной общей синей шине макетки", uk: "Усі 4 мінуси (GND) можна об'єднати на одній спільній синій шині макетки" }, ok: true }
          ]
        }
      ]
    },

    "m1-l2-th1": {
      id: "m1-l2-pro", kind: "bonus", icon: "star", level: "pro", xp: 170,
      title: { ru: "Профи: Сигнал бедствия SOS (... --- ...) циклами!", uk: "Профі: Сигнал біди SOS (... --- ...) циклами!" },
      stages: [
        {
          type: "code_fix", badge: "🔥",
          title: { ru: "Запрограммируй короткую «S» (3 точки по 200 мс) и длинную «O» (3 тире по 600 мс)!", uk: "Запрограмуй коротку «S» (3 крапки по 200 мс) і довгу «O» (3 тире по 600 мс)!" },
          desc: { ru: "Допиши задержку delay(600); во втором цикле for, чтобы получились три длинных тире (буква O в азбуке Морзе)!", uk: "Допиши затримку delay(600); у другому циклі for, щоб вийшли три довгих тире (літера O в азбуці Морзе)!" },
          starterCode: `void loop() {\n  // 3 коротких точки (S):\n  for (int i = 0; i < 3; i++) { digitalWrite(13, HIGH); delay(200); digitalWrite(13, LOW); delay(200); }\n  // 3 длинных тире (O) — исправь время горения на 600 мс:\n  for (int i = 0; i < 3; i++) {\n    digitalWrite(13, HIGH);\n    \n    digitalWrite(13, LOW); delay(200);\n  }\n  delay(1500);\n}`,
          mustContain: ["delay(600);"],
          hints: [{ title: { ru: "Длительность тире", uk: "Тривалість тире" }, body: "delay(600);" }]
        }
      ]
    },

    "m1-l3-th1": {
      id: "m1-l3-pro", kind: "bonus", icon: "star", level: "pro", xp: 170,
      title: { ru: "Профи: Ночной режим светофора + «Бегущие огни» массивом!", uk: "Профі: Нічний режим світлофора + «Біжучі вогні» масивом!" },
      stages: [
        {
          type: "code_fix", badge: "🔥",
          title: { ru: "Зажги все 3 светодиода по очереди одной строчкой через массив!", uk: "Запали всі 3 світлодіоди по черзі одним рядком через масив!" },
          desc: { ru: "У нас есть массив int pins[] = {10, 9, 8};. Допиши digitalWrite(pins[i], HIGH); внутри цикла for!", uk: "У нас є масив int pins[] = {10, 9, 8};. Допиши digitalWrite(pins[i], HIGH); всередині циклу for!" },
          starterCode: `int pins[] = {10, 9, 8};\nvoid setup() {\n  for (int i = 0; i < 3; i++) pinMode(pins[i], OUTPUT);\n}\nvoid loop() {\n  for (int i = 0; i < 3; i++) {\n    // Включи пин pins[i]:\n    \n    delay(250);\n    digitalWrite(pins[i], LOW);\n  }\n}`,
          mustContain: ["digitalWrite(pins[i], HIGH);"],
          hints: [{ title: { ru: "Обращение к элементу массива", uk: "Звернення до елемента масиву" }, body: "digitalWrite(pins[i], HIGH);" }]
        }
      ]
    },

    "m1-l4-th1": {
      id: "m1-l4-pro", kind: "bonus", icon: "star", level: "pro", xp: 180,
      title: { ru: "Профи: Противофаза 2 фонарей (один разгорается — второй гаснет!)", uk: "Профі: Протифаза 2 ліхтарів (один розгорається — другий гасне!)" },
      stages: [
        {
          type: "code_fix", badge: "🔥",
          title: { ru: "Красивый перелив двух фонарей (~D5 и ~D6)!", uk: "Гарний перелив двох ліхтарів (~D5 і ~D6)!" },
          desc: { ru: "Когда на пине 5 яркость равна v, на пине 6 сделай обратную яркость: analogWrite(6, 255 - v);!", uk: "Коли на піні 5 яскравість дорівнює v, на піні 6 зроби зворотну яскравість: analogWrite(6, 255 - v);!" },
          starterCode: `void loop() {\n  for (int v = 0; v <= 255; v++) {\n    analogWrite(5, v);\n    // Задай обратную яркость (255 - v) на пине 6:\n    \n    delay(6);\n  }\n}`,
          mustContain: ["analogWrite(6, 255 - v);"],
          hints: [{ title: { ru: "Математика противофазы", uk: "Математика протифази" }, body: "analogWrite(6, 255 - v);" }]
        }
      ]
    },

    "m1-l5-th1": {
      id: "m1-l5-pro", kind: "bonus", icon: "star", level: "pro", xp: 180,
      title: { ru: "Профи: Полицейская сирена циклом for (400 Гц → 1000 Гц)!", uk: "Профі: Поліцейська сирена циклом for (400 Гц → 1000 Гц)!" },
      stages: [
        {
          type: "code_fix", badge: "🔥",
          title: { ru: "Плавно поднимай тон сирены от 400 до 1000 Гц!", uk: "Плавно піднімай тон сирени від 400 до 1000 Гц!" },
          desc: { ru: "Внутри цикла for (int f = 400; f <= 1000; f += 15) допиши команду tone(3, f);!", uk: "Всередині циклу for (int f = 400; f <= 1000; f += 15) допиши команду tone(3, f);!" },
          starterCode: `void loop() {\n  for (int f = 400; f <= 1000; f += 15) {\n    // Сыграй текущую частоту f на пине 3:\n    \n    delay(15);\n  }\n  noTone(3); delay(200);\n}`,
          mustContain: ["tone(3, f);"],
          hints: [{ title: { ru: "Динамическая частота", uk: "Динамічна частота" }, body: "tone(3, f);" }]
        }
      ]
    },

    // -------------------- МОДУЛЬ 2 (4 урока) --------------------
    "m2-l1-th1": {
      id: "m2-l1-pro", kind: "bonus", icon: "star", level: "pro", xp: 180,
      title: { ru: "Профи: Выключатель-фиксатор (Toggle: нажал → горит, ещё раз → погас!)", uk: "Профі: Вимикач-фіксатор (Toggle: натиснув → горить, ще раз → згас!)" },
      stages: [
        {
          type: "code_fix", badge: "🔥",
          title: { ru: "Сделай настоящий комнатный выключатель с антидребезгом!", uk: "Зроби справжній кімнатний вимикач з антидребезгом!" },
          desc: { ru: "Переменная bool isOn хранит состояние света. При нажатии переверни её командой isOn = !isOn; (логическое НЕ)!", uk: "Змінна bool isOn зберігає стан світла. При натисканні переверни її командою isOn = !isOn; (логічне НЕ)!" },
          starterCode: `bool isOn = false;\nvoid loop() {\n  if (digitalRead(4) == LOW) {\n    // Переверни флаг isOn на противоположный:\n    \n    digitalWrite(5, isOn);\n    delay(250); // Защита от дребезга контактов!\n  }\n}`,
          mustContain: ["isOn = !isOn;"],
          hints: [{ title: { ru: "Инверсия bool", uk: "Інверсія bool" }, body: "isOn = !isOn;" }]
        }
      ]
    },

    "m2-l2-th1": {
      id: "m2-l2-pro", kind: "bonus", icon: "star", level: "pro", xp: 180,
      title: { ru: "Профи: Аварийная блокировка реле (условие &&)", uk: "Профі: Аварійне блокування реле (умова &&)" },
      stages: [
        {
          type: "code_fix", badge: "🔥",
          title: { ru: "Включай реле ТОЛЬКО если нажата кнопка И дверь закрыта!", uk: "Вмикай реле ЛИШЕ якщо натиснута кнопка І двері зачинені!" },
          desc: { ru: "Напиши двойное условие с оператором И (&&): btn == LOW && doorClosed == true", uk: "Напиши подвійну умову з оператором І (&&): btn == LOW && doorClosed == true" },
          starterCode: `if (/* кнопка нажата И дверь закрыта */) {\n  digitalWrite(12, HIGH);\n} else {\n  digitalWrite(12, LOW);\n}`,
          mustContain: ["btn == LOW && doorClosed == true"],
          hints: [{ title: { ru: "Двойное условие &&", uk: "Подвійна умова &&" }, body: "btn == LOW && doorClosed == true" }]
        }
      ]
    },

    "m2-l3-th1": {
      id: "m2-l3-pro", kind: "bonus", icon: "star", level: "pro", xp: 190,
      title: { ru: "Профи: Инженерный гистерезис — защита фонаря от мерцания в сумерках!", uk: "Профі: Інженерний гістерезис — захист ліхтаря від мерехтіння у сутінках!" },
      stages: [
        {
          type: "code_fix", badge: "🔥",
          title: { ru: "Два разных порога: вкл при < 300, выкл только при > 450!", uk: "Два різних пороги: увімк при < 300, вимк тільки при > 450!" },
          desc: { ru: "Если порог один (350), в сумерках число прыгает 349↔351 и фонарь противно мигает! Допиши else if (val > 450) для выключения.", uk: "Якщо поріг один (350), у сутінках число стрибає 349↔351 і ліхтар мигає! Допиши else if (val > 450) для вимкнення." },
          starterCode: `int val = analogRead(A1);\nif (val < 300) {\n  digitalWrite(5, HIGH);\n} /* добавь else if для val > 450 */ {\n  digitalWrite(5, LOW);\n}`,
          mustContain: ["else if (val > 450)"],
          hints: [{ title: { ru: "Второй порог гистерезиса", uk: "Другий поріг гістерезису" }, body: "else if (val > 450)" }]
        }
      ]
    },

    "m2-l4-build": {
      id: "m2-l4-pro", kind: "bonus", icon: "star", level: "pro", xp: 180,
      title: { ru: "Профи: 3-зонная RGB-радуга с одной крутилки потенциометра!", uk: "Профі: 3-зонна RGB-веселка з однієї крутилки потенціометра!" },
      stages: [
        {
          type: "code_fix", badge: "🔥",
          title: { ru: "Крутишь ручку: 0..340 Красный, 341..680 Зелёный, 681..1023 Синий!", uk: "Крутиш ручку: 0..340 Червоний, 341..680 Зелений, 681..1023 Синій!" },
          desc: { ru: "Допиши ветку else if (v <= 680) чтобы зажечь Зелёный (D10) в средней зоне крутилки!", uk: "Допиши гілку else if (v <= 680) щоб запалити Зелений (D10) у середній зоні крутилки!" },
          starterCode: `int v = analogRead(A0);\nif (v <= 340) { analogWrite(9, 255); analogWrite(10, 0); analogWrite(11, 0); }\n/* средняя зона v <= 680 */ { analogWrite(9, 0); analogWrite(10, 255); analogWrite(11, 0); }\nelse { analogWrite(9, 0); analogWrite(10, 0); analogWrite(11, 255); }`,
          mustContain: ["else if (v <= 680)"],
          hints: [{ title: { ru: "Средний диапазон", uk: "Середній діапазон" }, body: "else if (v <= 680)" }]
        }
      ]
    },

    // -------------------- МОДУЛЬ 3 (4 урока) --------------------
    "m3-l1-th1": {
      id: "m3-l1-pro", kind: "bonus", icon: "star", level: "pro", xp: 190,
      title: { ru: "Профи: Ручной джойстик — крути серву SG90 ручкой потенциометра!", uk: "Профі: Ручний джойстик — крути серву SG90 ручкою потенціометра!" },
      stages: [
        {
          type: "code_fix", badge: "🔥",
          title: { ru: "Переведи analogRead(A0) (0..1023) прямо в угол сервы (0..180°)!", uk: "Переведи analogRead(A0) (0..1023) прямо в кут серви (0..180°)!" },
          desc: { ru: "Напиши int deg = map(val, 0, 1023, 0, 180); и передай его в gate.write(deg);!", uk: "Напиши int deg = map(val, 0, 1023, 0, 180); і передай його у gate.write(deg);!" },
          starterCode: `void loop() {\n  int val = analogRead(A0);\n  int deg = /* переведи в 0..180 */;\n  gate.write(deg);\n  delay(15);\n}`,
          mustContain: ["map(val, 0, 1023, 0, 180)"],
          hints: [{ title: { ru: "Масштабирование угла", uk: "Масштабування кута" }, body: "map(val, 0, 1023, 0, 180)" }]
        }
      ]
    },

    "m3-l2-th1": {
      id: "m3-l2-pro", kind: "bonus", icon: "star", level: "pro", xp: 180,
      title: { ru: "Профи: Тихий плавный разгон вентилятора (ШИМ 0 → 255)!", uk: "Профі: Тихий плавний розгін вентилятора (ШІМ 0 → 255)!" },
      stages: [
        {
          type: "code_fix", badge: "🔥",
          title: { ru: "Плавный старт мотора без рывка по току!", uk: "Плавний старт мотора без ривка по струму!" },
          desc: { ru: "Допиши analogWrite(6, spd); внутри цикла разгона от 80 до 255!", uk: "Допиши analogWrite(6, spd); всередині циклу розгону від 80 до 255!" },
          starterCode: `digitalWrite(7, LOW);\nfor (int spd = 80; spd <= 255; spd += 5) {\n  // Подай скорость spd на пин ~D6:\n  \n  delay(40);\n}`,
          mustContain: ["analogWrite(6, spd);"],
          hints: [{ title: { ru: "ШИМ на моторе", uk: "ШІМ на моторі" }, body: "analogWrite(6, spd);" }]
        }
      ]
    },

    "m3-l3-th1": {
      id: "m3-l3-pro", kind: "bonus", icon: "star", level: "pro", xp: 200,
      title: { ru: "Профи: Таймер света на millis() — без зависания программы!", uk: "Профі: Таймер світла на millis() — без зависання програми!" },
      stages: [
        {
          type: "code_fix", badge: "🔥",
          title: { ru: "Оставь свет гореть ещё 5 секунд (5000 мс) после последнего движения!", uk: "Залиш світло горіти ще 5 секунд (5000 мс) після останнього руху!" },
          desc: { ru: "Сохрани время последнего движения lastSeen = millis(); — и проверяй if (millis() - lastSeen > 5000)!", uk: "Збережи час останнього руху lastSeen = millis(); — і перевіряй if (millis() - lastSeen > 5000)!" },
          starterCode: `unsigned long lastSeen = 0;\nvoid loop() {\n  if (digitalRead(2) == HIGH) {\n    digitalWrite(13, HIGH);\n    lastSeen = millis();\n  }\n  if (/* прошло больше 5000 мс? */) {\n    digitalWrite(13, LOW);\n  }\n}`,
          mustContain: ["millis() - lastSeen > 5000"],
          hints: [{ title: { ru: "Проверка таймера millis()", uk: "Перевірка таймера millis()" }, body: "millis() - lastSeen > 5000" }]
        }
      ]
    },

    "m3-l4-th1": {
      id: "m3-l4-pro", kind: "bonus", icon: "star", level: "pro", xp: 190,
      title: { ru: "Профи: Комбо-защита (Дым MQ-2 → Сирена + Аварийная вытяжка)!", uk: "Профі: Комбо-захист (Дим MQ-2 → Сирена + Аварійна витяжка)!" },
      stages: [
        {
          type: "code_fix", badge: "🔥",
          title: { ru: "Включи одновременно сирену (D3) и вытяжку (D6) при дыме!", uk: "Увімкни одночасно сирену (D3) і витяжку (D6) при димі!" },
          desc: { ru: "При val > 450 допиши digitalWrite(6, HIGH); чтобы вентилятор начал вытягивать дым, а в else выключи его!", uk: "При val > 450 допиши digitalWrite(6, HIGH); щоб вентилятор почав витягувати дим, а в else вимкни його!" },
          starterCode: `if (val > 450) {\n  tone(3, 589);\n  // Включи вытяжку на D6:\n  \n} else {\n  noTone(3);\n  digitalWrite(6, LOW);\n}`,
          mustContain: ["digitalWrite(6, HIGH);"],
          hints: [{ title: { ru: "Запуск вытяжки", uk: "Запуск витяжки" }, body: "digitalWrite(6, HIGH);" }]
        }
      ]
    },

    // -------------------- МОДУЛЬ 4 (4 урока) --------------------
    "m4-l1-room1": {
      id: "m4-l1-pro", kind: "bonus", icon: "star", level: "pro", xp: 190,
      title: { ru: "Профи: Настоящий парктроник (чем ближе стена — тем чаще «пик-пик»!)", uk: "Профі: Справжній парктронік (чим ближче стіна — тим частіше «пік-пік»!)" },
      stages: [
        {
          type: "code_fix", badge: "🔥",
          title: { ru: "Привяжи паузу пищалки прямо к расстоянию cm!", uk: "Прив'яжи паузу пищалки прямо до відстані cm!" },
          desc: { ru: "Если cm < 40, сыграй короткий пик и сделай паузу delay(cm * 10); — на 30 см пауза 300 мс, а на 5 см — тревожные 50 мс!", uk: "Якщо cm < 40, зіграй короткий пік і зроби паузу delay(cm * 10); — на 30 см пауза 300 мс, а на 5 см — тривожні 50 мс!" },
          starterCode: `if (cm < 40) {\n  tone(3, 1200, 60);\n  // Пауза, зависящая от расстояния (cm * 10):\n  \n}`,
          mustContain: ["delay(cm * 10);"],
          hints: [{ title: { ru: "Динамическая пауза", uk: "Динамічна пауза" }, body: "delay(cm * 10);" }]
        }
      ]
    },

    "m4-l2-th1": {
      id: "m4-l2-pro", kind: "bonus", icon: "star", level: "pro", xp: 180,
      title: { ru: "Профи: Бегущая рекламная строка на табло LCD 1602!", uk: "Профі: Біжучий рекламний рядок на табло LCD 1602!" },
      stages: [
        {
          type: "code_fix", badge: "🔥",
          title: { ru: "Заставь надпись на табло городка плавно ехать влево!", uk: "Змусь напис на табло містечка плавно їхати ліворуч!" },
          desc: { ru: "В библиотеке LiquidCrystal_I2C есть секретная команда lcd.scrollDisplayLeft(); — вызови её внутри loop() с паузой 350 мс!", uk: "У бібліотеці LiquidCrystal_I2C є секретна команда lcd.scrollDisplayLeft(); — виклич її всередині loop() із паузою 350 мс!" },
          starterCode: `void loop() {\n  // Сдвинь весь текст экрана на 1 клетку влево:\n  \n  delay(350);\n}`,
          mustContain: ["lcd.scrollDisplayLeft();"],
          hints: [{ title: { ru: "Команда бегущей строки", uk: "Команда біжучого рядка" }, body: "lcd.scrollDisplayLeft();" }]
        }
      ]
    },

    "m4-l3-th1": {
      id: "m4-l3-pro", kind: "bonus", icon: "star", level: "pro", xp: 200,
      title: { ru: "Профи: Автополив теплицы (Почва < 300 → Реле насоса + LCD)!", uk: "Профі: Автополив теплиці (Ґрунт < 300 → Реле насоса + LCD)!" },
      stages: [
        {
          type: "code_fix", badge: "🔥",
          title: { ru: "Объедини датчик почвы (A2), Реле (D12) и экран LCD!", uk: "Об'єднай датчик ґрунту (A2), Реле (D12) та екран LCD!" },
          desc: { ru: "Если земля сухая (val < 300), включи реле насоса digitalWrite(12, HIGH); на 3 секунды, затем выключи!", uk: "Якщо земля суха (val < 300), увімкни реле насоса digitalWrite(12, HIGH); на 3 секунди, потім вимкни!" },
          starterCode: `if (val < 300) {\n  lcd.print("WATERING...");\n  // Включи реле насоса на D12:\n  \n  delay(3000);\n  digitalWrite(12, LOW);\n}`,
          mustContain: ["digitalWrite(12, HIGH);"],
          hints: [{ title: { ru: "Запуск реле полива", uk: "Запуск реле поливу" }, body: "digitalWrite(12, HIGH);" }]
        }
      ]
    },

    "m4-l4-final": {
      id: "m4-l4-pro", kind: "bonus", icon: "star", level: "pro", xp: 220,
      title: { ru: "Профи: Супер-босс многозадачности (millis + ИК-пульт без delay!)", uk: "Профі: Супер-бос багатозадачності (millis + ІЧ-пульт без delay!)" },
      stages: [
        {
          type: "quiz_single", badge: "🔥",
          q: { ru: "Почему в большом финальном проекте (ИК-пульт + мигающий маяк + экран) нельзя ставить delay(3000) внутри loop()?", uk: "Чому у великому фінальному проєкті (ІЧ-пульт + маяк + екран) не можна ставити delay(3000) всередині loop()?" },
          options: {
            ru: [
              "Во время delay(3000) Arduino «засыпает» на 3 секунды и пропускает нажатия пульта и кнопок — нужно использовать millis()!",
              "Команда delay(3000) стирает программу из памяти",
              "Экран LCD выключается при любом delay()"
            ],
            uk: [
              "Під час delay(3000) Arduino «засинає» на 3 секунди і пропускає натискання пульта та кнопок — потрібно використовувати millis()!",
              "Команда delay(3000) стирає програму з пам'яті",
              "Екран LCD вимикається при будь-якому delay()"
            ]
          },
          correct: 0,
          explain: { ru: "Бинго! Освоив неблокирующий таймер millis(), ты перешёл на уровень настоящего взрослого инженера!", uk: "Бінго! Опанувавши неблокуючий таймер millis(), ти перейшов на рівень справжнього дорослого інженера!" }
        }
      ]
    }
  };

  if (!Array.isArray(window.COURSE_MODULES)) return;

  window.COURSE_MODULES.forEach(mod => {
    mod.lessons.forEach(les => {
      let matchedKey = null;
      const practiceCount = les.tasks.filter(x => x.kind === "practice").length;
      les.tasks.forEach(tk => {
        if (!matchedKey && PRO_BY_LESSON[tk.id]) matchedKey = tk.id;
        if (!tk.level) {
          if (tk.kind === "theory") tk.level = "base";
          else if (tk.kind === "bonus" || tk.icon === "star") tk.level = "pro";
          else if (practiceCount === 1) tk.level = "mid";
          else if (tk.icon === "1") tk.level = "base";
          else tk.level = "mid";
        }
      });
      if (matchedKey && !les.tasks.some(x => x.id === PRO_BY_LESSON[matchedKey].id)) {
        les.tasks.push(PRO_BY_LESSON[matchedKey]);
      }
    });
  });
})();
