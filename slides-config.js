// ============================================================
//  ARDUINOLAB — КОНФИГ ПРЕЗЕНТАЦИЙ С GOOGLE ДИСКА (ЛЕГКОВЕСНЫЙ EMBED)
//  Никаких тяжёлых .pptx в репозитории — только ссылки /preview с Google Диска!
//
//  Формат:
//    https://drive.google.com/file/d/FILE_ID/preview
//  (Работает сразу для любых .pptx на Google Диске с доступом anyoneWithLink reader,
//   без ручной конвертации в Google Презентации.)
//
//  Структура: глобальный номер урока LMS (1..23, без практикумов схем) → часть A / B → язык ru / uk
//  Примеры Deep Link:
//    #lesson=2&part=A&tab=slides
//    #lang=uk&lesson=10&part=A&tab=slides
// ============================================================

window.SLIDES_CONFIG = {
  // 1. М1 Урок 1 • Arduino Uno, 6W, интерфейсы и макетная плата (-> курс Урок 1А/1Б Маяк)
  1: {
    A: {
      ru: "https://drive.google.com/file/d/1Am9cQAYKeB6mezlHieSVYvHQqQuwi2GF/preview",
      uk: "https://drive.google.com/file/d/1Q9OdyjckvBk9ASwriU46SQBTVNTv_PpY/preview"
    },
    B: {
      ru: "https://drive.google.com/file/d/1O6PNrbwL-KsYjHXJFShT31KJuFDYMmI3/preview",
      uk: "https://drive.google.com/file/d/1lW1BEN9TdfDl2jdb0gfDLk6UVA9OvpM-/preview"
    }
  },
  // 2. М1 Урок 2 • Светодиод, резистор 220 Ω и Маяк городка (-> курс Урок 1А/1Б Маяк)
  2: {
    A: {
      ru: "https://drive.google.com/file/d/1Am9cQAYKeB6mezlHieSVYvHQqQuwi2GF/preview",
      uk: "https://drive.google.com/file/d/1Q9OdyjckvBk9ASwriU46SQBTVNTv_PpY/preview"
    },
    B: {
      ru: "https://drive.google.com/file/d/1O6PNrbwL-KsYjHXJFShT31KJuFDYMmI3/preview",
      uk: "https://drive.google.com/file/d/1lW1BEN9TdfDl2jdb0gfDLk6UVA9OvpM-/preview"
    }
  },
  // 3. М1 Урок 3 • Светофор городка и цикл for (ПР №2) (-> курс Урок 2А/2Б Светофор)
  3: {
    A: {
      ru: "https://drive.google.com/file/d/15dbcoJsf-WVllHkT3Md0HKs6zCy-5Xs2/preview",
      uk: "https://drive.google.com/file/d/1tJ6_rm_gYKF03whJpdNoe-rHcbE5bGUV/preview"
    },
    B: {
      ru: "https://drive.google.com/file/d/1XjmF8dQGPh5PfyQYokMikJPeJ4O5JWtg/preview",
      uk: "https://drive.google.com/file/d/1_8GdR_mO9_BRArfosIDVXKEmAu7ecFsg/preview"
    }
  },
  // 4. М1 Урок 4 • Магия ШИМ (PWM): плавное «дыхание» фонаря (-> курс Урок 5А/5Б Потенциометр/ШИМ)
  4: {
    A: {
      ru: "https://drive.google.com/file/d/1NpFUBPt4Rp4ISh0Iasaqb0ZMMMOoAQSR/preview",
      uk: "https://drive.google.com/file/d/1EcTAp2mFb0Iqaorh28Ah37ttXIu_ZAk2/preview"
    },
    B: {
      ru: "https://drive.google.com/file/d/1xAjYMW-a5CKcJBq8UTfFoOgP4WuZAtX4/preview",
      uk: "https://drive.google.com/file/d/1lJCwGxWlRVLfub0_3rGKFxT289nN7lLf/preview"
    }
  },
  // 5. М1 Урок 5 • Пассивный зуммер, ноты и «Ода к радости» (ПР №3) (-> курс Урок 4А/4Б Пьезо)
  5: {
    A: {
      ru: "https://drive.google.com/file/d/1yKDZZFxJ1EN0Z1tz88FmtyL3t52pZz3w/preview",
      uk: "https://drive.google.com/file/d/15_BMSDCyDw7mBw5fFNPudt51MDy1-yOu/preview"
    },
    B: {
      ru: "https://drive.google.com/file/d/1KTgsElm6EMUcuYMR8wkWqlmz11kebjR4/preview",
      uk: "https://drive.google.com/file/d/1Gi_DnQDdjFmBAB0mMPlbys4YOikRtFgM/preview"
    }
  },
  // 6. М2 Урок 1 • Кнопка, ввод/вывод и условие if / else (ПР №4) (-> курс Урок 3А/3Б Кнопка)
  6: {
    A: {
      ru: "https://drive.google.com/file/d/1wwYdm4ZOcNRa7USM9IeQpJ-X2c5oqZIW/preview",
      uk: "https://drive.google.com/file/d/1kXudg39jgFjUtXNhkR8OOLGmLdW2TfAT/preview"
    },
    B: {
      ru: "https://drive.google.com/file/d/1ZJJWLFWcOlf4h47D34LxqsB4MAWRRVcO/preview",
      uk: "https://drive.google.com/file/d/1ZMExjr_rTE6VHWD8vUSuyxPF5to8rHsF/preview"
    }
  },
  // 7. М2 Урок 2 • Релейный модуль — электромагнитный выключатель (ПР №5) — презентация готовится
  7: { A: { ru: "", uk: "" }, B: { ru: "", uk: "" } },
  // 8. М2 Урок 3 • Фоторезистор и Монитор порта Serial 9600 (ПР №6) (-> курс Урок 6А/6Б Фоторезистор+RGB)
  8: {
    A: {
      ru: "https://drive.google.com/file/d/1rXWjPjLvBPAoGeyTSTYECJmzUtXGE3pq/preview",
      uk: "https://drive.google.com/file/d/1eRoXkFIJmpKZOWVya7TM_O8_JKdRToVL/preview"
    },
    B: {
      ru: "https://drive.google.com/file/d/1M0G0kRTdIMhLW328_HgKJ2cJ8BsiSdLn/preview",
      uk: "https://drive.google.com/file/d/1xwJQxoM9xWt_9IQBGBC2MN_pixMmPjLt/preview"
    }
  },
  // 9. М2 Урок 4 • Потенциометр (map) и ночник-радуга HW-479 (-> курс Урок 5А/5Б Потенциометр/ШИМ)
  9: {
    A: {
      ru: "https://drive.google.com/file/d/1NpFUBPt4Rp4ISh0Iasaqb0ZMMMOoAQSR/preview",
      uk: "https://drive.google.com/file/d/1EcTAp2mFb0Iqaorh28Ah37ttXIu_ZAk2/preview"
    },
    B: {
      ru: "https://drive.google.com/file/d/1xAjYMW-a5CKcJBq8UTfFoOgP4WuZAtX4/preview",
      uk: "https://drive.google.com/file/d/1lJCwGxWlRVLfub0_3rGKFxT289nN7lLf/preview"
    }
  },
  // 10. М3 Урок 1 • Сервопривод SG90: импульсы 500–2500 мкс и ворота (ПР №7) (-> курс Урок 7А/7Б Шлагбаум SG90)
  10: {
    A: {
      ru: "https://drive.google.com/file/d/1NUupdKnoyDnkkgP5aZiIUvdVZpB4a0dR/preview",
      uk: "https://drive.google.com/file/d/1waOtyyeqRWIe__yL9yMhMoPeha88GZcQ/preview"
    },
    B: {
      ru: "https://drive.google.com/file/d/1ot-YVLJVeXT_NEdnN4y0EoRziQPzvbHE/preview",
      uk: "https://drive.google.com/file/d/1l0ENt0hnlovHSxwaKXAwcc1K8GljS_rl/preview"
    }
  },
  // 11. М3 Урок 2 • Вентилятор и реверс мотора (INA / INB • ПР №8)
  11: { A: { ru: "", uk: "" }, B: { ru: "", uk: "" } },
  // 12. М3 Урок 3 • Датчик движения PIR — авто-свет и обдув (ПР №10)
  12: { A: { ru: "", uk: "" }, B: { ru: "", uk: "" } },
  // 13. М3 Урок 4 • Датчик газа и дыма MQ-2 + сирена (ПР №11)
  13: { A: { ru: "", uk: "" }, B: { ru: "", uk: "" } },
  // 14. М4 Урок 1 • Ультразвуковой радар HC-SR04 + авто-ворота
  14: { A: { ru: "", uk: "" }, B: { ru: "", uk: "" } },
  // 15. М4 Урок 2 • Табло городка на LCD 1602 I2C (0x27 • ПР №12)
  15: { A: { ru: "", uk: "" }, B: { ru: "", uk: "" } },
  // 16. М4 Урок 3 • Умная теплица: влажность почвы + 3 зоны на LCD (ПР №13)
  16: { A: { ru: "", uk: "" }, B: { ru: "", uk: "" } },
  // 17. М4 Урок 4 • ИК-пульт ДУ и мега-финал «Умный Майнкрафт-городок»
  17: { A: { ru: "", uk: "" }, B: { ru: "", uk: "" } },
  // 18. М5 Урок 1 • 7-сегментный индикатор (цифры 0–9 из сегментов A–G)
  18: { A: { ru: "", uk: "" }, B: { ru: "", uk: "" } },
  // 19. М5 Урок 2 • Матричная клавиатура 4×4 и кодовый сейф городка
  19: { A: { ru: "", uk: "" }, B: { ru: "", uk: "" } },
  // 20. М5 Урок 3 • Сеть из двух Arduino по шине I2C (Master + Slave)
  20: { A: { ru: "", uk: "" }, B: { ru: "", uk: "" } },
  // 21. М6 Урок 1 • Архитектура выпускного проекта (бюджет пинов)
  21: { A: { ru: "", uk: "" }, B: { ru: "", uk: "" } },
  // 22. М6 Урок 2 • 3D-корпус в Tinkercad 3D: экспорт на 3D-принтер и в Roblox
  22: { A: { ru: "", uk: "" }, B: { ru: "", uk: "" } },
  // 23. М6 Урок 3 • Защита проекта и именной диплом выпускника
  23: { A: { ru: "", uk: "" }, B: { ru: "", uk: "" } }
};
