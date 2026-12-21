const lessonEl = document.getElementById("lesson");
const issueEl  = document.getElementById("issue");
const noteEl   = document.getElementById("note");
const statusEl = document.getElementById("status");
const previewBox = document.getElementById("preview-box");
const previewImg = document.getElementById("preview-img");

let lastScreenshotDataUrl = null;

function buildPrompt(forAntigravity) {
  const lesson = lessonEl.value;
  const issue  = issueEl.value;
  const note   = noteEl.value.trim();

  const base = forAntigravity
    ? "Прочитай файл INSTRUKCIYA_DLYA_ANTIGRAVITY_BRATA.md и работай строго по нему.\nПривет, я Стас!"
    : [
        "Привет! Я Стас, мне 11 лет, я учусь собирать Arduino на русском языке.",
        "Пожалуйста, объясняй коротко и просто, проверяй каждый провод как в Tinkercad (с точными дырочками макетки), напоминай про безопасность и разрыв шины питания на моей макетке между 25 и 30 столбцом.",
        "Сначала помогай разобраться в блоках Tinkercad, а потом показывай перевод в код."
      ].join("\n");

  const extra = note ? `\nДополнительно от меня: ${note}` : "";
  const shotHint = lastScreenshotDataUrl
    ? "\n(Я сейчас прикреплю сохранённый скриншот своей схемы из Tinkercad!)"
    : "";

  return `${base}\n\nТекущий урок: ${lesson}\nПроблема: ${issue}${extra}${shotHint}`;
}

document.getElementById("btn-shot").addEventListener("click", () => {
  statusEl.textContent = "Делаю снимок текущей вкладки...";
  chrome.tabs.captureVisibleTab(null, { format: "png" }, (dataUrl) => {
    if (chrome.runtime.lastError || !dataUrl) {
      statusEl.textContent = "Не удалось снять эту системную вкладку — открой Tinkercad и нажми ещё раз!";
      return;
    }
    lastScreenshotDataUrl = dataUrl;
    previewImg.src = dataUrl;
    previewBox.style.display = "block";
    statusEl.textContent = "📸 Скрин готов! Нажми «Сохранить скрин», чтобы прикрепить его в чат.";
  });
});

document.getElementById("btn-save").addEventListener("click", () => {
  if (!lastScreenshotDataUrl) return;
  const a = document.createElement("a");
  a.href = lastScreenshotDataUrl;
  a.download = "stas_tinkercad_schema.png";
  a.click();
  statusEl.textContent = "💾 Скрин сохранён в Загрузки как stas_tinkercad_schema.png!";
});

document.getElementById("btn-gemini").addEventListener("click", async () => {
  const prompt = buildPrompt(false);
  try {
    await navigator.clipboard.writeText(prompt);
  } catch {}
  statusEl.textContent = "✅ Вопрос скопирован! Открываю Google Gemini — нажми Ctrl+V.";
  chrome.tabs.create({ url: "https://gemini.google.com/app" });
});

document.getElementById("btn-agy").addEventListener("click", async () => {
  const prompt = buildPrompt(true);
  try {
    await navigator.clipboard.writeText(prompt);
    statusEl.textContent = "✅ Вопрос для Antigravity скопирован! Вставь (Ctrl+V) в чате Antigravity.";
  } catch {
    statusEl.textContent = "Не удалось скопировать — попробуй ещё раз.";
  }
});
