# ⚡ Ардуино-Лаборатория Стаса (GitHub Pages + Безопасное расширение)

Бесплатный интерактивный учебник по Arduino для Стаса (11 лет) с реалистичными схемами в стиле **Tinkercad**, тренажёром макетной платы, определителем резисторов, переводом **блоков в код** и безопасным расширением для Chrome/Edge.

---

## 🚀 Как опубликовать сайт на GitHub Pages (2 минуты)

1. Зайди на [GitHub](https://github.com) и нажми **New repository**.
2. Назови репозиторий, например: **`stas-arduino`** (выбери **Public** — для бесплатного GitHub Pages).
3. Загрузи все файлы из этой папки в репозиторий (через кнопку **Add file → Upload files** на сайте GitHub, либо через `git push`):
   ```powershell
   cd C:\Users\pdo18\OneDrive\Desktop\aRD\stas-arduino
   git init
   git add .
   git commit -m "Start Stas Arduino Lab"
   git branch -M main
   git remote add origin https://github.com/<ТВОЙ_НИК>/stas-arduino.git
   git push -u origin main
   ```
4. В репозитории открой **Settings → Pages**:
   * **Source:** `Deploy from a branch`
   * **Branch:** `main`, папка `/ (root)` → **Save**.
5. Через 1 минуту сайт Стаса заработает навсегда по адресу:
   `https://<ТВОЙ_НИК>.github.io/stas-arduino/`

---

## 🧩 Как установить расширение «Помощник Стаса» в Chrome / Edge (10 секунд)

1. Открой в браузере адрес **`chrome://extensions`** *(или `edge://extensions` в Edge)*.
2. Включи справа сверху переключатель **«Режим разработчика» (Developer mode)**.
3. Нажми **«Загрузить распакованное» (Load unpacked)** и выбери папку:
   `C:\Users\pdo18\OneDrive\Desktop\aRD\stas-arduino\extension`
4. Закрепи иконку 🚦 на панели браузера!

### Почему расширение на 100% безопасно:
* **0 API-ключей, 0 паролей, 0 сторонних серверов.**
* В `manifest.json` всего 2 минимальных права: `activeTab` *(работает ТОЛЬКО в момент клика Стаса по иконке)* и `clipboardWrite` *(копирует вопрос в буфер)*.
* Открывает только официальный бесплатный **Google Gemini** (`https://gemini.google.com/app`) или копирует промпт для **Antigravity**.

---

## ➕ Как добавлять новые уроки
Открой файл **`lessons.js`**, скопируй любой блок урока внутри `window.STAS_LESSONS = [ ... ]`, поменяй название, компоненты, провода и код — и сохрани! Сайт сам нарисует новую интерактивную Tinkercad-схему, табличку, чек-лист безопасности и квиз.
