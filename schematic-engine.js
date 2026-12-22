// ============================================================
//  ДВИЖОК РЕАЛИСТИЧНЫХ TINKERCAD-СХЕМ НА SVG
//  Рисует синюю Arduino Uno R3 сверху + белую макетку снизу
//  с точными дырочками A–J, шинами +/− и разрывом посередине!
// ============================================================

(function () {
  const SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function resistorBands(ohms) {
    if (ohms.includes("10 k") || ohms.includes("10 к")) {
      return ["#7c2d12", "#0f172a", "#f97316", "#ca8a04"]; // brown-black-orange-gold
    }
    if (ohms.includes("1 k") || ohms.includes("1 к")) {
      return ["#7c2d12", "#0f172a", "#ef4444", "#ca8a04"]; // brown-black-red-gold
    }
    return ["#ef4444", "#ef4444", "#7c2d12", "#ca8a04"]; // 220: red-red-brown-gold
  }

  window.renderTinkercadSchematic = function (container, lesson, onHint, langArg) {
    container.innerHTML = "";
    const sc = lesson.schematic;
    const cols = sc.cols || 28;
    const lang = langArg || window.ARD_LANG || document.documentElement.lang || "ru";
    const isUk = lang === "uk";
    const loc = (v) => {
      if (!v) return "";
      if (typeof v === "object") return v[lang] || v.ru || "";
      if (!isUk) return v;
      return String(v)
        .replace(/Красный LED/g, "Червоний LED")
        .replace(/Зелёный LED/g, "Зелений LED")
        .replace(/Жёлтый LED/g, "Жовтий LED")
        .replace(/Синий LED/g, "Синій LED")
        .replace(/Белый LED/g, "Білий LED")
        .replace(/Фонарь/g, "Ліхтар")
        .replace(/Зуммер/g, "Зумер")
        .replace(/Фоторез\./g, "Фоторез.")
        .replace(/Светодиод/g, "Світлодіод")
        .replace(/светодиод/g, "світлодіод")
        .replace(/Чёрный провод/g, "Чорний дріт")
        .replace(/Красный провод/g, "Червоний дріт")
        .replace(/Жёлтый провод/g, "Жовтий дріт")
        .replace(/Зелёный провод/g, "Зелений дріт")
        .replace(/Синий провод/g, "Синій дріт")
        .replace(/Оранжевый провод/g, "Помаранчевий дріт")
        .replace(/Провод/g, "Дріт")
        .replace(/провод/g, "дріт")
        .replace(/синяя шина/g, "синя шина")
        .replace(/красная шина/g, "червона шина")
        .replace(/ОШИБКА:/g, "ПОМИЛКА:")
        .replace(/верно/g, "правильно");
    };

    // Layout geometry
    const W = 880;
    const H = 480;
    const svg = el("svg", {
      viewBox: `0 0 ${W} ${H}`,
      class: "tc-svg",
      role: "img",
      "aria-label": `Схема Tinkercad: ${lesson.title}`
    }, container);

    // Background grid
    el("rect", { x: 0, y: 0, width: W, height: H, rx: 14, fill: "#f8fafc", stroke: "#cbd5e1", "stroke-width": 1.5 }, svg);

    // ==================== 1. ARDUINO UNO R3 (TOP) ====================
    const unoX = 215, unoY = 18, unoW = 340, unoH = 178;
    const unoG = el("g", { class: "tc-uno" }, svg);

    // USB cable & metal port on left
    el("rect", { x: unoX - 88, y: unoY + 26, width: 58, height: 30, rx: 5, fill: "#1e293b" }, unoG);
    el("rect", { x: unoX - 32, y: unoY + 29, width: 22, height: 24, rx: 2, fill: "#94a3b8" }, unoG);
    el("rect", { x: unoX - 12, y: unoY + 23, width: 32, height: 36, rx: 3, fill: "#cbd5e1", stroke: "#64748b", "stroke-width": 1.4 }, unoG);

    // Barrel jack
    el("rect", { x: unoX - 10, y: unoY + 126, width: 32, height: 28, rx: 3, fill: "#1e293b" }, unoG);

    // Blue PCB body
    el("rect", { x: unoX, y: unoY, width: unoW, height: unoH, rx: 10, fill: "#02779e", stroke: "#015a78", "stroke-width": 2 }, unoG);

    // Reset button
    el("rect", { x: unoX + 12, y: unoY + 8, width: 18, height: 18, rx: 3, fill: "#e2e8f0" }, unoG);
    el("circle", { cx: unoX + 21, cy: unoY + 17, r: 5.5, fill: "#dc2626" }, unoG);

    // Capacitors
    el("circle", { cx: unoX + 46, cy: unoY + 144, r: 9, fill: "#cbd5e1", stroke: "#475569", "stroke-width": 1.2 }, unoG);
    el("circle", { cx: unoX + 68, cy: unoY + 144, r: 9, fill: "#cbd5e1", stroke: "#475569", "stroke-width": 1.2 }, unoG);

    // Main ATmega328P chip
    el("rect", { x: unoX + 132, y: unoY + 104, width: 158, height: 34, rx: 3, fill: "#1e293b", stroke: "#475569", "stroke-width": 1.2 }, unoG);
    el("text", { x: unoX + 211, y: unoY + 125, "text-anchor": "middle", "font-size": 11, fill: "#94a3b8", "font-family": "monospace" }, unoG).textContent = "ATMEGA328P";

    // Arduino UNO branding
    el("text", { x: unoX + 175, y: unoY + 68, "text-anchor": "middle", "font-size": 20, "font-weight": 800, fill: "#ffffff", "letter-spacing": 1.5 }, unoG).textContent = "ARDUINO UNO";
    el("circle", { cx: unoX + 278, cy: unoY + 62, r: 4, fill: "#22c55e" }, unoG);
    el("text", { x: unoX + 292, y: unoY + 66, "font-size": 10, "font-weight": 700, fill: "#dcfce7" }, unoG).textContent = "ON";

    // Pin maps
    const unoPins = {};

    // Top Digital Header (left to right: GND, 13..8 | gap | 7..0)
    const digLeft = ["GND2", "D13", "D12", "D11", "D10", "D9", "D8"];
    const digRight = ["D7", "D6", "D5", "D4", "D3", "D2", "D1", "D0"];

    el("rect", { x: unoX + 74, y: unoY + 6, width: 112, height: 14, rx: 2, fill: "#0f172a" }, unoG);
    digLeft.forEach((name, i) => {
      const px = unoX + 82 + i * 16;
      const py = unoY + 13;
      unoPins[name] = { x: px, y: py };
      el("rect", { x: px - 3.5, y: py - 3.5, width: 7, height: 7, fill: "#334155", stroke: "#64748b", "stroke-width": 0.7 }, unoG);
      const short = name === "GND2" ? "GND" : name.slice(1);
      el("text", { x: px, y: unoY + 32, "text-anchor": "middle", "font-size": 9.5, "font-weight": 700, fill: "#e0f2fe" }, unoG).textContent = short;
    });

    el("rect", { x: unoX + 198, y: unoY + 6, width: 128, height: 14, rx: 2, fill: "#0f172a" }, unoG);
    digRight.forEach((name, i) => {
      const px = unoX + 206 + i * 16;
      const py = unoY + 13;
      unoPins[name] = { x: px, y: py };
      el("rect", { x: px - 3.5, y: py - 3.5, width: 7, height: 7, fill: "#334155", stroke: "#64748b", "stroke-width": 0.7 }, unoG);
      el("text", { x: px, y: unoY + 32, "text-anchor": "middle", "font-size": 9.5, "font-weight": 700, fill: "#e0f2fe" }, unoG).textContent = name.slice(1);
    });

    // Bottom Power + Analog Header
    const pwrNames = ["3.3V", "5V", "GND", "GND3", "Vin"];
    el("rect", { x: unoX + 114, y: unoY + 158, width: 82, height: 14, rx: 2, fill: "#0f172a" }, unoG);
    pwrNames.forEach((name, i) => {
      const px = unoX + 123 + i * 16;
      const py = unoY + 165;
      unoPins[name] = { x: px, y: py };
      el("rect", { x: px - 3.5, y: py - 3.5, width: 7, height: 7, fill: "#334155", stroke: "#64748b", "stroke-width": 0.7 }, unoG);
      const lbl = name === "GND3" ? "GND" : name;
      el("text", { x: px, y: unoY + 152, "text-anchor": "middle", "font-size": 9, "font-weight": 700, fill: name === "5V" ? "#fca5a5" : "#e0f2fe" }, unoG).textContent = lbl;
    });

    const analogNames = ["A0", "A1", "A2", "A3", "A4", "A5"];
    el("rect", { x: unoX + 224, y: unoY + 158, width: 100, height: 14, rx: 2, fill: "#0f172a" }, unoG);
    analogNames.forEach((name, i) => {
      const px = unoX + 234 + i * 16;
      const py = unoY + 165;
      unoPins[name] = { x: px, y: py };
      el("rect", { x: px - 3.5, y: py - 3.5, width: 7, height: 7, fill: "#334155", stroke: "#64748b", "stroke-width": 0.7 }, unoG);
      el("text", { x: px, y: unoY + 152, "text-anchor": "middle", "font-size": 9.5, "font-weight": 700, fill: "#fde68a" }, unoG).textContent = name;
    });

    // ==================== 2. BREADBOARD (BOTTOM) ====================
    const bbX = 64, bbY = 224, bbW = 752, bbH = 236;
    const bbG = el("g", { class: "tc-bb" }, svg);
    el("rect", { x: bbX, y: bbY, width: bbW, height: bbH, rx: 10, fill: "#eef2f6", stroke: "#94a3b8", "stroke-width": 1.8 }, bbG);

    const colStart = bbX + 46;
    const colStep = 24;
    const rowY = {
      "-rail": bbY + 18,
      "+rail": bbY + 34,
      A: bbY + 62,
      B: bbY + 78,
      C: bbY + 94,
      D: bbY + 110,
      E: bbY + 126,
      F: bbY + 156,
      G: bbY + 172,
      H: bbY + 188,
      I: bbY + 204,
      J: bbY + 220
    };

    // Power rail lines (showing realistic split warning at col 25!)
    el("line", { x1: colStart - 10, y1: rowY["-rail"] - 6, x2: colStart + 24 * colStep + 6, y2: rowY["-rail"] - 6, stroke: "#2563eb", "stroke-width": 2 }, bbG);
    el("line", { x1: colStart - 10, y1: rowY["+rail"] + 7, x2: colStart + 24 * colStep + 6, y2: rowY["+rail"] + 7, stroke: "#ef4444", "stroke-width": 2 }, bbG);
    el("text", { x: bbX + 18, y: rowY["-rail"] + 4, "font-size": 15, "font-weight": 800, fill: "#2563eb" }, bbG).textContent = "−";
    el("text", { x: bbX + 17, y: rowY["+rail"] + 5, "font-size": 14, "font-weight": 800, fill: "#ef4444" }, bbG).textContent = "+";

    // Rail break callout after col 25
    const breakX = colStart + 24.5 * colStep;
    el("rect", { x: breakX - 3, y: bbY + 8, width: 6, height: 36, rx: 2, fill: "#fef08a", stroke: "#ca8a04", "stroke-width": 1 }, bbG);
    el("text", { x: breakX + 38, y: bbY + 24, "text-anchor": "middle", "font-size": 10, "font-weight": 700, fill: "#a16207" }, bbG).textContent = isUk ? "розрив" : "разрыв";
    el("text", { x: breakX + 38, y: bbY + 36, "text-anchor": "middle", "font-size": 10, "font-weight": 700, fill: "#a16207" }, bbG).textContent = isUk ? "шини!" : "шины!";

    // Center trench
    el("rect", { x: bbX + 26, y: bbY + 134, width: bbW - 52, height: 14, rx: 3, fill: "#cbd5e1" }, bbG);
    el("text", { x: bbX + bbW / 2, y: bbY + 144, "text-anchor": "middle", "font-size": 10, "font-weight": 700, fill: "#475569" }, bbG).textContent = isUk
      ? "ЦЕНТРАЛЬНА КАНАВКА (A–E і F–J не з'єднані)"
      : "ЦЕНТРАЛЬНАЯ КАНАВКА (A–E и F–J не соединены)";

    // Row letters
    ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"].forEach(r => {
      el("text", { x: bbX + 22, y: rowY[r] + 4, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#64748b" }, bbG).textContent = r;
    });

    // Holes + column labels
    for (let c = 1; c <= cols; c++) {
      const cx = colStart + (c - 1) * colStep;
      if (c === 1 || c % 5 === 0) {
        el("text", { x: cx, y: bbY + 51, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#475569" }, bbG).textContent = String(c);
      }
      // Power rail holes (skip 25->26 visual gap)
      if (c <= 25) {
        el("circle", { cx, cy: rowY["-rail"], r: 3.1, fill: "#334155" }, bbG);
        el("circle", { cx, cy: rowY["+rail"], r: 3.1, fill: "#334155" }, bbG);
      }
      ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"].forEach(r => {
        el("circle", { cx, cy: rowY[r], r: 3.1, fill: "#334155" }, bbG);
      });
    }

    function resolvePoint(ref) {
      if (ref.startsWith("uno:")) {
        return unoPins[ref.slice(4)];
      }
      if (ref.startsWith("-rail:") || ref.startsWith("+rail:")) {
        const [rail, colStr] = ref.split(":");
        const c = parseInt(colStr, 10);
        return { x: colStart + (c - 1) * colStep, y: rowY[rail] };
      }
      const r = ref[0];
      const c = parseInt(ref.slice(1), 10);
      return { x: colStart + (c - 1) * colStep, y: rowY[r] };
    }

    // ==================== 3. COMPONENTS & WIRES ====================
    const itemsLayer = el("g", {}, svg);
    const wiresLayer = el("g", {}, svg);
    const allStepNodes = [];

    function registerTip(node, text) {
      node.style.cursor = "pointer";
      const fire = () => { if (onHint) onHint(text); };
      node.addEventListener("mouseenter", fire);
      node.addEventListener("click", fire);
    }

    // Draw Components
    sc.components.forEach(comp => {
      const g = el("g", { class: "tc-step-item", "data-step": comp.step }, itemsLayer);
      allStepNodes.push(g);

      if (comp.type === "led") {
        const pCat = resolvePoint(comp.cathode);
        const pAno = resolvePoint(comp.anode);
        const midX = (pCat.x + pAno.x) / 2;
        const topY = pCat.y - 26;
        // Straight cathode leg & bent anode leg
        el("line", { x1: pCat.x, y1: pCat.y, x2: pCat.x, y2: topY + 12, stroke: "#94a3b8", "stroke-width": 2.4 }, g);
        el("path", { d: `M ${pAno.x} ${pAno.y} L ${pAno.x} ${pAno.y - 7} L ${pAno.x - 4} ${pAno.y - 11} L ${pAno.x - 4} ${topY + 12}`, fill: "none", stroke: "#94a3b8", "stroke-width": 2.4 }, g);
        // LED dome
        el("path", { d: `M ${midX - 11} ${topY + 14} L ${midX - 11} ${topY + 4} A 11 11 0 0 1 ${midX + 11} ${topY + 4} L ${midX + 11} ${topY + 14} Z`, fill: comp.color, stroke: "#0f172a", "stroke-width": 1.3 }, g);
        el("rect", { x: midX - 13, y: topY + 13, width: 26, height: 4, rx: 1.5, fill: comp.color, stroke: "#0f172a", "stroke-width": 1 }, g);
        el("text", { x: midX, y: pCat.y + 18, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#1e293b" }, g).textContent = loc(comp.label);
      } else if (comp.type === "resistor") {
        const p1 = resolvePoint(comp.from);
        const p2 = resolvePoint(comp.to);
        const midX = (p1.x + p2.x) / 2;
        const midY = (p1.y + p2.y) / 2;
        el("line", { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, stroke: "#64748b", "stroke-width": 2.2 }, g);
        el("rect", { x: midX - 6, y: midY - 12, width: 12, height: 24, rx: 4, fill: "#e7c697", stroke: "#92400e", "stroke-width": 1.1 }, g);
        const bands = resistorBands(comp.ohms);
        bands.forEach((bcol, bi) => {
          el("line", { x1: midX - 5.2, x2: midX + 5.2, y1: midY - 7 + bi * 5, y2: midY - 7 + bi * 5, stroke: bcol, "stroke-width": 2.2 }, g);
        });
      } else if (comp.type === "button") {
        const pTL = resolvePoint(`E${comp.col}`);
        const pBR = resolvePoint(`F${comp.col + 2}`);
        const cx = (pTL.x + pBR.x) / 2;
        const cy = (pTL.y + pBR.y) / 2;
        el("rect", { x: cx - 22, y: cy - 18, width: 44, height: 36, rx: 6, fill: "#334155", stroke: "#0f172a", "stroke-width": 1.5 }, g);
        el("circle", { cx, cy, r: 12, fill: "#3b82f6", stroke: "#dbeafe", "stroke-width": 1.5 }, g);
        el("text", { x: cx, y: cy + 32, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#1e293b" }, g).textContent = loc(comp.label);
      } else if (comp.type === "buzzer") {
        const p1 = resolvePoint(comp.plus);
        const p2 = resolvePoint(comp.minus);
        const cx = (p1.x + p2.x) / 2;
        const cy = p1.y - 10;
        el("circle", { cx, cy, r: 22, fill: "#0f172a", stroke: "#475569", "stroke-width": 2 }, g);
        el("circle", { cx, cy, r: 6, fill: "#475569" }, g);
        el("text", { x: p1.x, y: p1.y - 2, "text-anchor": "middle", "font-size": 11, "font-weight": 800, fill: "#fca5a5" }, g).textContent = "+";
        el("text", { x: p2.x, y: p2.y - 2, "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: "#cbd5e1" }, g).textContent = "−";
        el("text", { x: cx, y: p1.y + 22, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#1e293b" }, g).textContent = loc(comp.label);
      } else if (comp.type === "photoresistor") {
        const p1 = resolvePoint(comp.a);
        const p2 = resolvePoint(comp.b);
        const cx = (p1.x + p2.x) / 2;
        const cy = p1.y - 12;
        el("line", { x1: p1.x, y1: p1.y, x2: cx - 10, y2: cy, stroke: "#64748b", "stroke-width": 2.2 }, g);
        el("line", { x1: p2.x, y1: p2.y, x2: cx + 10, y2: cy, stroke: "#64748b", "stroke-width": 2.2 }, g);
        el("circle", { cx, cy, r: 14, fill: "#fed7aa", stroke: "#c2410c", "stroke-width": 1.6 }, g);
        el("path", { d: `M ${cx - 8} ${cy - 4} Q ${cx - 4} ${cy - 8} ${cx} ${cy - 4} T ${cx + 8} ${cy - 4} M ${cx - 8} ${cy + 4} Q ${cx - 4} ${cy} ${cx} ${cy + 4} T ${cx + 8} ${cy + 4}`, fill: "none", stroke: "#b91c1c", "stroke-width": 1.8 }, g);
        el("text", { x: cx, y: p1.y + 18, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#1e293b" }, g).textContent = loc(comp.label);
      } else if (comp.type === "rgb") {
        const p0 = resolvePoint(`C${comp.startCol}`);
        const w = 86;
        el("rect", { x: p0.x - 10, y: p0.y - 12, width: w, height: 42, rx: 6, fill: "#1e293b", stroke: "#ec4899", "stroke-width": 1.6 }, g);
        el("circle", { cx: p0.x + 33, cy: p0.y + 14, r: 9, fill: "#f472b6", stroke: "#ffffff", "stroke-width": 1.2 }, g);
        ["−", "R", "G", "B"].forEach((lbl, idx) => {
          const lx = p0.x + idx * colStep;
          const col = idx === 0 ? "#cbd5e1" : idx === 1 ? "#fca5a5" : idx === 2 ? "#86efac" : "#93c5fd";
          el("text", { x: lx, y: p0.y + 1, "text-anchor": "middle", "font-size": 11, "font-weight": 800, fill: col }, g).textContent = lbl;
        });
        el("text", { x: p0.x + 33, y: p0.y + 44, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#1e293b" }, g).textContent = loc(comp.label);
      } else if (comp.type === "potentiometer") {
        // 3 pins in row C: startCol, startCol+1 (wiper), startCol+2
        const pL = resolvePoint(`C${comp.startCol}`);
        const pM = resolvePoint(`C${comp.startCol + 1}`);
        const pR = resolvePoint(`C${comp.startCol + 2}`);
        const cx = pM.x, cy = pM.y - 26;
        [pL, pM, pR].forEach(p => {
          el("line", { x1: p.x, y1: p.y, x2: p.x, y2: cy + 16, stroke: "#64748b", "stroke-width": 2.8 }, g);
        });
        el("circle", { cx, cy, r: 22, fill: "#2563eb", stroke: "#1e3a8a", "stroke-width": 2 }, g);
        el("circle", { cx, cy, r: 16, fill: "#60a5fa", stroke: "#1e40af", "stroke-width": 1.5 }, g);
        el("line", { x1: cx, y1: cy, x2: cx - 10, y2: cy + 10, stroke: "#0f172a", "stroke-width": 3.5, "stroke-linecap": "round" }, g);
        el("text", { x: pL.x, y: pL.y + 15, "text-anchor": "middle", "font-size": 9, "font-weight": 700, fill: "#ef4444" }, g).textContent = "+";
        el("text", { x: pM.x, y: pM.y + 15, "text-anchor": "middle", "font-size": 9, "font-weight": 700, fill: "#7c3aed" }, g).textContent = "S";
        el("text", { x: pR.x, y: pR.y + 15, "text-anchor": "middle", "font-size": 9, "font-weight": 700, fill: "#1e293b" }, g).textContent = "−";
        el("text", { x: cx, y: pM.y + 28, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#1e293b" }, g).textContent = loc(comp.label);
      } else if (comp.type === "servo") {
        // SG90 Servo positioned cleanly in columns startCol..startCol+2 (pins in row F: GND, 5V, SIG)
        const p0 = resolvePoint(`F${comp.startCol}`);
        const cx = p0.x + colStep;
        const cy = p0.y + 34;
        [0, 1, 2].forEach(i => {
          const px = p0.x + i * colStep;
          const col = i === 0 ? "#78350f" : i === 1 ? "#ef4444" : "#f59e0b";
          el("line", { x1: px, y1: p0.y, x2: px, y2: cy - 14, stroke: col, "stroke-width": 3 }, g);
        });
        el("rect", { x: cx - 34, y: cy - 16, width: 68, height: 38, rx: 6, fill: "#0284c7", stroke: "#0369a1", "stroke-width": 1.8 }, g);
        el("circle", { cx: cx + 14, cy: cy + 3, r: 10, fill: "#ffffff", stroke: "#64748b", "stroke-width": 1.4 }, g);
        el("rect", { x: cx + 10, y: cy - 22, width: 8, height: 26, rx: 4, fill: "#f8fafc", stroke: "#475569", "stroke-width": 1.3 }, g);
        el("circle", { cx: cx + 14, cy: cy + 3, r: 3, fill: "#334155" }, g);
        ["GND", "5V", "SIG"].forEach((lbl, i) => {
          el("text", { x: p0.x + i * colStep, y: p0.y - 6, "text-anchor": "middle", "font-size": 8.5, "font-weight": 800, fill: "#334155" }, g).textContent = lbl;
        });
        el("text", { x: cx, y: cy + 34, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#1e293b" }, g).textContent = loc(comp.label);
      } else if (comp.type === "ultrasonic") {
        // HC-SR04 4 pins in row C: startCol (VCC), +1 (TRIG), +2 (ECHO), +3 (GND)
        const p0 = resolvePoint(`C${comp.startCol}`);
        const w = 96;
        const bx = p0.x - 12;
        const by = p0.y - 44;
        [0, 1, 2, 3].forEach(i => {
          const px = p0.x + i * colStep;
          el("line", { x1: px, y1: p0.y, x2: px, y2: by + 38, stroke: "#64748b", "stroke-width": 2.4 }, g);
        });
        el("rect", { x: bx, y: by, width: w, height: 40, rx: 5, fill: "#1d4ed8", stroke: "#1e3a8a", "stroke-width": 1.6 }, g);
        el("circle", { cx: bx + 24, cy: by + 20, r: 14, fill: "#e2e8f0", stroke: "#475569", "stroke-width": 1.6 }, g);
        el("circle", { cx: bx + 24, cy: by + 20, r: 9, fill: "#64748b" }, g);
        el("circle", { cx: bx + 72, cy: by + 20, r: 14, fill: "#e2e8f0", stroke: "#475569", "stroke-width": 1.6 }, g);
        el("circle", { cx: bx + 72, cy: by + 20, r: 9, fill: "#64748b" }, g);
        ["VCC", "TRG", "ECH", "GND"].forEach((lbl, i) => {
          el("text", { x: p0.x + i * colStep, y: p0.y + 14, "text-anchor": "middle", "font-size": 8, "font-weight": 800, fill: "#1e293b" }, g).textContent = lbl;
        });
        el("text", { x: bx + w / 2, y: by - 6, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#1e3a8a" }, g).textContent = loc(comp.label);
      } else if (comp.type === "lcd_i2c") {
        // LCD 1602 I2C: 4 pins in row F: startCol (GND), +1 (VCC), +2 (SDA), +3 (SCL)
        const p0 = resolvePoint(`F${comp.startCol}`);
        const bx = p0.x - 16;
        const by = p0.y + 12;
        [0, 1, 2, 3].forEach(i => {
          const px = p0.x + i * colStep;
          el("line", { x1: px, y1: p0.y, x2: px, y2: by + 4, stroke: "#64748b", "stroke-width": 2.4 }, g);
        });
        el("rect", { x: bx, y: by, width: 176, height: 64, rx: 6, fill: "#15803d", stroke: "#14532d", "stroke-width": 1.8 }, g);
        el("rect", { x: bx + 12, y: by + 10, width: 152, height: 44, rx: 3, fill: "#1d4ed8", stroke: "#0f172a", "stroke-width": 1.5 }, g);
        el("text", { x: bx + 88, y: by + 28, "text-anchor": "middle", "font-size": 10, "font-weight": 800, fill: "#e0f2fe", "font-family": "monospace" }, g).textContent = comp.line1 || "MINECRAFT TOWN";
        el("text", { x: bx + 88, y: by + 44, "text-anchor": "middle", "font-size": 10, "font-weight": 700, fill: "#bae6fd", "font-family": "monospace" }, g).textContent = comp.line2 || "STATUS: ONLINE";
        ["GND", "VCC", "SDA", "SCL"].forEach((lbl, i) => {
          el("text", { x: p0.x + i * colStep, y: p0.y - 6, "text-anchor": "middle", "font-size": 8, "font-weight": 800, fill: "#1e293b" }, g).textContent = lbl;
        });
      } else if (comp.type === "ir_receiver") {
        // 3 pins in row C: startCol (OUT), +1 (GND), +2 (VCC)
        const p0 = resolvePoint(`C${comp.startCol}`);
        const cx = p0.x + colStep;
        const cy = p0.y - 16;
        [0, 1, 2].forEach(i => {
          el("line", { x1: p0.x + i * colStep, y1: p0.y, x2: p0.x + i * colStep, y2: cy + 10, stroke: "#64748b", "stroke-width": 2.2 }, g);
        });
        el("rect", { x: cx - 18, y: cy - 12, width: 36, height: 24, rx: 4, fill: "#0f172a", stroke: "#475569", "stroke-width": 1.4 }, g);
        el("circle", { cx, cy, r: 8, fill: "#334155", stroke: "#94a3b8", "stroke-width": 1 }, g);
        ["OUT", "GND", "5V"].forEach((lbl, i) => {
          el("text", { x: p0.x + i * colStep, y: p0.y + 14, "text-anchor": "middle", "font-size": 8, "font-weight": 800, fill: "#1e293b" }, g).textContent = lbl;
        });
        el("text", { x: cx, y: cy - 16, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#1e293b" }, g).textContent = loc(comp.label);
      } else if (comp.type === "relay") {
        // 1-ch Relay Module: pins in row F: startCol (GND), +1 (VCC), +2 (SIG)
        const p0 = resolvePoint(`F${comp.startCol}`);
        const bx = p0.x - 10, by = p0.y + 10;
        [0, 1, 2].forEach(i => {
          el("line", { x1: p0.x + i * colStep, y1: p0.y, x2: p0.x + i * colStep, y2: by + 4, stroke: "#64748b", "stroke-width": 2.4 }, g);
        });
        el("rect", { x: bx, y: by, width: 92, height: 56, rx: 6, fill: "#1e293b", stroke: "#0ea5e9", "stroke-width": 1.6 }, g);
        el("rect", { x: bx + 10, y: by + 10, width: 46, height: 34, rx: 4, fill: "#0284c7", stroke: "#bae6fd", "stroke-width": 1.2 }, g);
        el("text", { x: bx + 33, y: by + 30, "text-anchor": "middle", "font-size": 9, "font-weight": 800, fill: "#ffffff" }, g).textContent = "RELAY";
        el("rect", { x: bx + 62, y: by + 10, width: 22, height: 36, rx: 3, fill: "#16a34a", stroke: "#dcfce7", "stroke-width": 1 }, g);
        el("text", { x: bx + 73, y: by + 22, "text-anchor": "middle", "font-size": 7, "font-weight": 800, fill: "#fff" }, g).textContent = "NO";
        el("text", { x: bx + 73, y: by + 32, "text-anchor": "middle", "font-size": 7, "font-weight": 800, fill: "#fff" }, g).textContent = "COM";
        el("text", { x: bx + 73, y: by + 42, "text-anchor": "middle", "font-size": 7, "font-weight": 800, fill: "#fff" }, g).textContent = "NC";
        ["GND", "5V", "SIG"].forEach((lbl, i) => {
          el("text", { x: p0.x + i * colStep, y: p0.y - 6, "text-anchor": "middle", "font-size": 8, "font-weight": 800, fill: "#1e293b" }, g).textContent = lbl;
        });
        el("text", { x: bx + 46, y: by + 68, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#1e293b" }, g).textContent = loc(comp.label);
      } else if (comp.type === "motor_fan") {
        // Fan / DC Motor Module: 4 pins in row F: startCol (GND), +1 (5V), +2 (INA), +3 (INB)
        const p0 = resolvePoint(`F${comp.startCol}`);
        const cx = p0.x + colStep * 1.5, cy = p0.y + 42;
        [0, 1, 2, 3].forEach(i => {
          el("line", { x1: p0.x + i * colStep, y1: p0.y, x2: p0.x + i * colStep, y2: p0.y + 18, stroke: "#64748b", "stroke-width": 2.4 }, g);
        });
        el("rect", { x: p0.x - 10, y: p0.y + 16, width: 92, height: 48, rx: 6, fill: "#1e293b", stroke: "#ef4444", "stroke-width": 1.6 }, g);
        el("circle", { cx: cx + 8, cy, r: 22, fill: "#fee2e2", stroke: "#dc2626", "stroke-width": 1.5 }, g);
        el("line", { x1: cx - 10, y1: cy, x2: cx + 26, y2: cy, stroke: "#dc2626", "stroke-width": 5, "stroke-linecap": "round" }, g);
        el("line", { x1: cx + 8, y1: cy - 18, x2: cx + 8, y2: cy + 18, stroke: "#dc2626", "stroke-width": 5, "stroke-linecap": "round" }, g);
        el("circle", { cx: cx + 8, cy, r: 5, fill: "#7f1d1d" }, g);
        ["GND", "5V", "INA", "INB"].forEach((lbl, i) => {
          el("text", { x: p0.x + i * colStep, y: p0.y - 6, "text-anchor": "middle", "font-size": 7.8, "font-weight": 800, fill: "#1e293b" }, g).textContent = lbl;
        });
        el("text", { x: p0.x + 36, y: p0.y + 76, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#1e293b" }, g).textContent = loc(comp.label);
      } else if (comp.type === "pir") {
        // PIR Motion Sensor: 3 pins in row C: startCol (GND), +1 (OUT), +2 (5V)
        const p0 = resolvePoint(`C${comp.startCol}`);
        const cx = p0.x + colStep, cy = p0.y - 24;
        [0, 1, 2].forEach(i => {
          el("line", { x1: p0.x + i * colStep, y1: p0.y, x2: p0.x + i * colStep, y2: cy + 16, stroke: "#64748b", "stroke-width": 2.4 }, g);
        });
        el("rect", { x: cx - 28, y: cy - 22, width: 56, height: 42, rx: 6, fill: "#15803d", stroke: "#14532d", "stroke-width": 1.5 }, g);
        el("circle", { cx, cy: cy - 1, r: 16, fill: "#f8fafc", stroke: "#94a3b8", "stroke-width": 1.6 }, g);
        el("circle", { cx, cy: cy - 1, r: 9, fill: "#e2e8f0", stroke: "#cbd5e1", "stroke-width": 1 }, g);
        ["GND", "OUT", "5V"].forEach((lbl, i) => {
          el("text", { x: p0.x + i * colStep, y: p0.y + 14, "text-anchor": "middle", "font-size": 8, "font-weight": 800, fill: "#1e293b" }, g).textContent = lbl;
        });
        el("text", { x: cx, y: cy - 27, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#14532d" }, g).textContent = loc(comp.label);
      } else if (comp.type === "gas_mq2") {
        // Gas Sensor MQ-2: 3 pins in row C: startCol (5V), +1 (GND), +2 (A0)
        const p0 = resolvePoint(`C${comp.startCol}`);
        const cx = p0.x + colStep, cy = p0.y - 24;
        [0, 1, 2].forEach(i => {
          el("line", { x1: p0.x + i * colStep, y1: p0.y, x2: p0.x + i * colStep, y2: cy + 16, stroke: "#64748b", "stroke-width": 2.4 }, g);
        });
        el("rect", { x: cx - 28, y: cy - 22, width: 56, height: 42, rx: 6, fill: "#1e293b", stroke: "#f59e0b", "stroke-width": 1.6 }, g);
        el("circle", { cx, cy: cy - 1, r: 16, fill: "#cbd5e1", stroke: "#475569", "stroke-width": 1.8 }, g);
        el("circle", { cx, cy: cy - 1, r: 11, fill: "#94a3b8", stroke: "#64748b", "stroke-dasharray": "2 2" }, g);
        ["5V", "GND", "A0"].forEach((lbl, i) => {
          el("text", { x: p0.x + i * colStep, y: p0.y + 14, "text-anchor": "middle", "font-size": 8, "font-weight": 800, fill: "#1e293b" }, g).textContent = lbl;
        });
        el("text", { x: cx, y: cy - 27, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#b45309" }, g).textContent = loc(comp.label);
      } else if (comp.type === "soil_sensor") {
        // Soil Moisture Sensor: 3 pins in row C: startCol (5V), +1 (GND), +2 (A2)
        const p0 = resolvePoint(`C${comp.startCol}`);
        const cx = p0.x + colStep, cy = p0.y - 26;
        [0, 1, 2].forEach(i => {
          el("line", { x1: p0.x + i * colStep, y1: p0.y, x2: p0.x + i * colStep, y2: cy + 16, stroke: "#64748b", "stroke-width": 2.4 }, g);
        });
        el("rect", { x: cx - 22, y: cy - 26, width: 16, height: 44, rx: 4, fill: "#d97706", stroke: "#78350f", "stroke-width": 1.4 }, g);
        el("rect", { x: cx + 6, y: cy - 26, width: 16, height: 44, rx: 4, fill: "#d97706", stroke: "#78350f", "stroke-width": 1.4 }, g);
        el("rect", { x: cx - 24, y: cy + 8, width: 48, height: 14, rx: 3, fill: "#0f172a" }, g);
        ["5V", "GND", "SIG"].forEach((lbl, i) => {
          el("text", { x: p0.x + i * colStep, y: p0.y + 14, "text-anchor": "middle", "font-size": 8, "font-weight": 800, fill: "#1e293b" }, g).textContent = lbl;
        });
        el("text", { x: cx, y: cy - 31, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#92400e" }, g).textContent = loc(comp.label);
      }

      if (comp.tip) registerTip(g, loc(comp.tip));
    });

    // Draw Wires with smooth routed curves
    sc.wires.forEach((w, idx) => {
      const p1 = resolvePoint(w.from);
      const p2 = resolvePoint(w.to);
      if (!p1 || !p2) return;

      const wg = el("g", { class: "tc-step-item tc-wire-group", "data-step": w.step }, wiresLayer);
      allStepNodes.push(wg);

      // Route neatly above/around UNO if starting from top digital header
      let d;
      if (w.from.startsWith("uno:D")) {
        const archY = 8 + (idx % 4) * 4;
        const sideX = p2.x;
        const midY = 204 + (idx % 4) * 4;
        d = `M ${p1.x} ${p1.y} L ${p1.x} ${archY} L ${p1.x > sideX ? Math.max(p1.x, 575) : Math.max(575, sideX)} ${archY} L ${p1.x > sideX ? Math.max(p1.x, 575) : Math.max(575, sideX)} ${midY} L ${sideX} ${midY} L ${p2.x} ${p2.y}`;
        // Simpler direct clean elbow if close
        if (Math.abs(p1.x - p2.x) < 260) {
          d = `M ${p1.x} ${p1.y} C ${p1.x} ${p1.y - 22}, ${p2.x} ${p2.y - 80}, ${p2.x} ${p2.y}`;
        }
      } else {
        const midY = Math.min(p1.y, p2.y) + Math.abs(p2.y - p1.y) * 0.5;
        d = `M ${p1.x} ${p1.y} L ${p1.x} ${midY} L ${p2.x} ${midY} L ${p2.x} ${p2.y}`;
      }

      const path = el("path", {
        d,
        fill: "none",
        stroke: w.color,
        "stroke-width": 3.2,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        class: "tc-wire"
      }, wg);

      el("circle", { cx: p1.x, cy: p1.y, r: 3.6, fill: w.color, stroke: "#ffffff", "stroke-width": 1 }, wg);
      el("circle", { cx: p2.x, cy: p2.y, r: 3.6, fill: w.color, stroke: "#ffffff", "stroke-width": 1 }, wg);

      const hit = el("path", { d, fill: "none", stroke: "transparent", "stroke-width": 14 }, wg);
      registerTip(hit, loc(w.label));
      hit.addEventListener("mouseenter", () => path.setAttribute("stroke-width", "5.2"));
      hit.addEventListener("mouseleave", () => path.setAttribute("stroke-width", "3.2"));
    });

    return {
      setStep(stepNum) {
        allStepNodes.forEach(node => {
          const s = parseInt(node.getAttribute("data-step"), 10);
          if (stepNum === 0 || s <= stepNum) {
            node.style.opacity = "1";
          } else {
            node.style.opacity = "0.14";
          }
        });
      }
    };
  };
})();
