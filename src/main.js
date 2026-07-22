import "./style.css";
import "./editor.css";

const text = {
  es: {
    skip: "Saltar al planificador",
    navPlan: "Planificar",
    navUse: "Usos",
    navGuide: "Guía",
    badge: "Planificador visual de espacio",
    hero1: "Mídelo.",
    hero2: "Encájalo.",
    intro:
      "Comprueba si todo cabe antes de abrir la maleta, armar la caja o cargar el vehículo.",
    cta: "Probar mi espacio",
    privacy: "Sin registro · Sin fotos · Cálculo en tu dispositivo",
    title: "Construye tu plano de carga",
    subtitle:
      "Define el contenedor y añade objetos. El algoritmo prueba posiciones y giros para aprovechar el espacio.",
    unit: "Unidad",
    cm: "Centímetros",
    inch: "Pulgadas",
    preset: "Tipo de espacio",
    carry: "Equipaje de mano",
    box: "Caja de mudanza",
    drawer: "Cajón",
    trunk: "Área de carga",
    custom: "Personalizado",
    container: "Contenedor",
    width: "Ancho",
    length: "Largo",
    height: "Alto",
    maxWeight: "Peso máximo",
    kg: "kg",
    lb: "lb",
    items: "Objetos",
    add: "Añadir objeto",
    sample: "Cargar ejemplo",
    clear: "Limpiar",
    name: "Nombre",
    quantity: "Cantidad",
    weight: "Peso c/u",
    rotate: "Permitir giro",
    remove: "Eliminar",
    pack: "Calcular distribución",
    result: "Resultado",
    fit: "caben",
    outside: "fuera",
    area: "Superficie usada",
    volume: "Volumen estimado",
    totalWeight: "Peso total",
    weightOk: "Dentro del peso",
    weightOver: "Supera el peso",
    allFit: "Todo encaja",
    review: "Revisa el plan",
    empty: "Añade objetos para empezar",
    outsideTitle: "Objetos sin espacio",
    outsideHelp:
      "No caben por superficie, altura o límite geométrico. Prueba girarlos, reducir cantidad o aumentar el contenedor.",
    layout: "Vista superior",
    legend: "Cada bloque representa la base rectangular de un objeto",
    estimate: "Estimación rectangular",
    why: "Una respuesta que puedes ver",
    whyP: "El volumen total no basta: dos objetos pueden ocupar menos volumen que una caja y aun así no caber por sus dimensiones o forma de colocación.",
    c1: "Viajes",
    c1p: "Prueba cubos de ropa, zapatos y accesorios antes de elegir maleta.",
    c2: "Envíos y mudanzas",
    c2p: "Compara cajas y reserva espacio para acolchado o separación.",
    c3: "Hogar y vehículo",
    c3p: "Planifica cajones, estantes, baúles y áreas de carga.",
    guideTitle: "Cómo obtener un resultado útil",
    g1: "Mide el interior",
    g1p: "Usa dimensiones internas aprovechables, no las medidas exteriores.",
    g2: "Simplifica formas",
    g2p: "Mide cada objeto como el rectángulo mínimo que lo contiene.",
    g3: "Deja margen",
    g3p: "Resta espacio para tela, ruedas, cierres, cartón y protección.",
    disclaimer:
      "Encaja calcula rectángulos en una sola capa vista desde arriba y valida altura y peso por separado. No simula compresión, apilamiento 3D, fragilidad ni formas curvas. Confirma físicamente antes de viajar, enviar o cargar.",
    source: "Referencias: IATA y FedEx",
    footer: "Menos intentos. Más espacio.",
    object: "Objeto",
    placed: "Colocado",
    tooTall: "Demasiado alto",
    noRoom: "Sin espacio",
    download: "Descargar lista CSV",
    print: "Imprimir plano",
  },
  en: {
    skip: "Skip to planner",
    navPlan: "Plan",
    navUse: "Uses",
    navGuide: "Guide",
    badge: "Visual space planner",
    hero1: "Measure it.",
    hero2: "Make it fit.",
    intro:
      "Check whether everything fits before opening the suitcase, assembling the box, or loading the vehicle.",
    cta: "Test my space",
    privacy: "No signup · No photos · On-device calculation",
    title: "Build your loading plan",
    subtitle:
      "Define the container and add items. The algorithm tests positions and rotations to use the available space.",
    unit: "Unit",
    cm: "Centimeters",
    inch: "Inches",
    preset: "Space type",
    carry: "Carry-on luggage",
    box: "Moving box",
    drawer: "Drawer",
    trunk: "Cargo area",
    custom: "Custom",
    container: "Container",
    width: "Width",
    length: "Length",
    height: "Height",
    maxWeight: "Maximum weight",
    kg: "kg",
    lb: "lb",
    items: "Items",
    add: "Add item",
    sample: "Load example",
    clear: "Clear",
    name: "Name",
    quantity: "Quantity",
    weight: "Weight each",
    rotate: "Allow rotation",
    remove: "Remove",
    pack: "Calculate layout",
    result: "Result",
    fit: "fit",
    outside: "outside",
    area: "Area used",
    volume: "Estimated volume",
    totalWeight: "Total weight",
    weightOk: "Within weight",
    weightOver: "Over weight",
    allFit: "Everything fits",
    review: "Review the plan",
    empty: "Add items to begin",
    outsideTitle: "Items without space",
    outsideHelp:
      "They do not fit because of area, height, or geometric limits. Try rotation, fewer items, or a larger container.",
    layout: "Top view",
    legend: "Each block represents an item's rectangular base",
    estimate: "Rectangular estimate",
    why: "An answer you can see",
    whyP: "Total volume is not enough: two objects may use less volume than a box and still fail to fit because of their dimensions or placement.",
    c1: "Travel",
    c1p: "Test clothing cubes, shoes, and accessories before choosing luggage.",
    c2: "Shipping and moving",
    c2p: "Compare boxes and reserve room for cushioning or separation.",
    c3: "Home and vehicle",
    c3p: "Plan drawers, shelves, trunks, and cargo areas.",
    guideTitle: "How to get a useful result",
    g1: "Measure the inside",
    g1p: "Use usable internal dimensions, not external measurements.",
    g2: "Simplify shapes",
    g2p: "Measure each item as the smallest rectangle containing it.",
    g3: "Leave margin",
    g3p: "Subtract room for fabric, wheels, zippers, cardboard, and protection.",
    disclaimer:
      "Encaja packs rectangles in one layer from a top view and checks height and weight separately. It does not simulate compression, 3D stacking, fragility, or curved shapes. Check physically before traveling, shipping, or loading.",
    source: "References: IATA and FedEx",
    footer: "Fewer attempts. More room.",
    object: "Item",
    placed: "Placed",
    tooTall: "Too tall",
    noRoom: "No room",
    download: "Download CSV list",
    print: "Print plan",
  },
};

const palettes = [
  "#ff6b45",
  "#c4ef5b",
  "#76c7c0",
  "#f4c65d",
  "#b8a0ff",
  "#ff9cbb",
  "#65a7ff",
  "#98d082",
];
const presets = {
  cm: {
    carry: { w: 45, l: 56, h: 25, max: 10 },
    box: { w: 40, l: 60, h: 40, max: 25 },
    drawer: { w: 45, l: 60, h: 12, max: 20 },
    trunk: { w: 80, l: 110, h: 45, max: 80 },
  },
  in: {
    carry: { w: 18, l: 22, h: 10, max: 22 },
    box: { w: 16, l: 24, h: 16, max: 55 },
    drawer: { w: 18, l: 24, h: 5, max: 44 },
    trunk: { w: 32, l: 44, h: 18, max: 176 },
  },
};
const mk = (name, w, l, h, qty, weight, rotate = true) => ({
  id: crypto.randomUUID(),
  name,
  w,
  l,
  h,
  qty,
  weight,
  rotate,
});
const examples = {
  cm: [
    mk("Cubo de ropa", 30, 22, 10, 2, 1.4),
    mk("Zapatos", 28, 18, 12, 1, 1.1),
    mk("Neceser", 22, 14, 10, 1, 0.7),
    mk("Chaqueta", 35, 25, 8, 1, 0.9),
  ],
  in: [
    mk("Clothing cube", 12, 9, 4, 2, 3.1),
    mk("Shoes", 11, 7, 5, 1, 2.4),
    mk("Toiletry bag", 9, 6, 4, 1, 1.5),
    mk("Jacket", 14, 10, 3, 1, 2),
  ],
};
const saved = JSON.parse(localStorage.getItem("encaja-state") || "null");
const state = saved || {
  lang: "es",
  unit: "cm",
  preset: "carry",
  container: { ...presets.cm.carry },
  items: examples.cm,
  packed: false,
  manualLayouts: {},
};
state.manualLayouts ||= {};
const t = () => text[state.lang],
  esc = (s) =>
    String(s).replace(
      /[&<>'"]/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          "'": "&#39;",
          '"': "&quot;",
        })[c],
    ),
  clamp = (n, min, max) => Math.max(min, Math.min(max, Number(n) || min));
function splitFree(f, p) {
  if (
    p.x >= f.x + f.w ||
    p.x + p.w <= f.x ||
    p.y >= f.y + f.h ||
    p.y + p.h <= f.y
  )
    return [f];
  const out = [];
  if (p.x > f.x) out.push({ x: f.x, y: f.y, w: p.x - f.x, h: f.h });
  if (p.x + p.w < f.x + f.w)
    out.push({ x: p.x + p.w, y: f.y, w: f.x + f.w - (p.x + p.w), h: f.h });
  if (p.y > f.y) out.push({ x: f.x, y: f.y, w: f.w, h: p.y - f.y });
  if (p.y + p.h < f.y + f.h)
    out.push({ x: f.x, y: p.y + p.h, w: f.w, h: f.y + f.h - (p.y + p.h) });
  return out.filter((r) => r.w > 0.001 && r.h > 0.001);
}
function prune(rects) {
  return rects.filter(
    (a, i) =>
      !rects.some(
        (b, j) =>
          i !== j &&
          a.x >= b.x &&
          a.y >= b.y &&
          a.x + a.w <= b.x + b.w &&
          a.y + a.h <= b.y + b.h,
      ),
  );
}
function pack() {
  const units = state.items
      .flatMap((item, index) =>
        Array.from({ length: item.qty }, (_, q) => ({
          ...item,
          key: `${item.id}-${q}`,
          index,
          color: palettes[index % palettes.length],
        })),
      )
      .sort((a, b) => b.w * b.l - a.w * a.l),
    placed = [],
    outside = [];
  let free = [{ x: 0, y: 0, w: state.container.w, h: state.container.l }];
  units.forEach((item) => {
    if (item.h > state.container.h) {
      outside.push({ ...item, reason: "tooTall" });
      return;
    }
    let best = null;
    free.forEach((r, ri) => {
      const options = [
        [item.w, item.l, false],
        ...(item.rotate && item.w !== item.l ? [[item.l, item.w, true]] : []),
      ];
      options.forEach(([w, h, rotated]) => {
        if (w <= r.w && h <= r.h) {
          const score =
            Math.min(r.w - w, r.h - h) * 10000 + Math.max(r.w - w, r.h - h);
          if (!best || score < best.score)
            best = { x: r.x, y: r.y, w, h, rotated, ri, score };
        }
      });
    });
    if (!best) {
      outside.push({ ...item, reason: "noRoom" });
      return;
    }
    const p = { ...item, z: item.h, ...best };
    delete p.ri;
    delete p.score;
    placed.push(p);
    free = prune(free.flatMap((r) => splitFree(r, p)));
  });
  const finalPlaced = placed.map((p) => ({
      ...p,
      ...state.manualLayouts[p.key],
    })),
    usedArea = finalPlaced.reduce((s, p) => s + p.w * p.h, 0),
    containerArea = state.container.w * state.container.l,
    totalWeight = units.reduce((s, i) => s + i.weight, 0),
    packedWeight = finalPlaced.reduce((s, i) => s + i.weight, 0),
    volume = finalPlaced.reduce((s, i) => s + i.w * i.h * i.z, 0);
  return {
    placed: finalPlaced,
    outside,
    usedArea,
    areaPct: containerArea ? (usedArea / containerArea) * 100 : 0,
    totalWeight,
    packedWeight,
    volume,
  };
}
function save() {
  localStorage.setItem("encaja-state", JSON.stringify(state));
}
function update() {
  state.packed = false;
  state.manualLayouts = {};
  save();
  render();
}
function itemRows() {
  const x = t();
  return state.items
    .map(
      (it, i) =>
        `<article data-id="${it.id}"><b style="--c:${palettes[i % palettes.length]}">${String(i + 1).padStart(2, "0")}</b><label>${x.name}<input data-field="name" value="${esc(it.name)}"></label><label>${x.width}<input data-field="w" type="number" min=".1" step=".1" value="${it.w}"></label><label>${x.length}<input data-field="l" type="number" min=".1" step=".1" value="${it.l}"></label><label>${x.height}<input data-field="h" type="number" min=".1" step=".1" value="${it.h}"></label><label>${x.quantity}<input data-field="qty" type="number" min="1" max="99" value="${it.qty}"></label><label>${x.weight}<input data-field="weight" type="number" min="0" step=".1" value="${it.weight}"></label><label class="check"><input data-field="rotate" type="checkbox" ${it.rotate ? "checked" : ""}><span>${x.rotate}</span></label><button data-delete="${it.id}" aria-label="${x.remove}">×</button></article>`,
    )
    .join("");
}
function render() {
  const x = t(),
    r = pack(),
    fit = r.placed.length,
    total = r.placed.length + r.outside.length,
    weightUnit = state.unit === "cm" ? x.kg : x.lb,
    good = !r.outside.length && r.totalWeight <= state.container.max;
  document.documentElement.lang = state.lang;
  document.querySelector(".skip").textContent = x.skip;
  document.title =
    state.lang === "es"
      ? "Encaja | Calculadora visual de espacio"
      : "Encaja | Visual space calculator";
  document.querySelector("#app").innerHTML =
    `<header><a class="logo" href="#top"><i>□</i>encaja</a><nav><a href="#planner">${x.navPlan}</a><a href="#uses">${x.navUse}</a><a href="#guide">${x.navGuide}</a></nav><div class="lang"><button data-lang="es" class="${state.lang === "es" ? "active" : ""}">ES</button><button data-lang="en" class="${state.lang === "en" ? "active" : ""}">EN</button></div></header><main id="top"><section class="hero"><div class="hero-copy"><span class="badge"><i></i>${x.badge}</span><h1>${x.hero1}<br><em>${x.hero2}</em></h1><p>${x.intro}</p><a class="cta" href="#planner">${x.cta}<b>↘</b></a><small>✓ ${x.privacy}</small></div><div class="hero-art" aria-hidden="true"><div class="case"><span class="block b1"></span><span class="block b2"></span><span class="block b3"></span><span class="block b4"></span><b>72%</b></div><span class="measure top">45 CM</span><span class="measure side">56 CM</span><i class="arrow">↗</i></div></section><section class="planner" id="planner"><div class="section-head"><div><span>01 — SPACE LAB</span><h2>${x.title}</h2><p>${x.subtitle}</p></div><b>${x.estimate}</b></div><div class="settings"><label>${x.unit}<select id="unit"><option value="cm" ${state.unit === "cm" ? "selected" : ""}>${x.cm}</option><option value="in" ${state.unit === "in" ? "selected" : ""}>${x.inch}</option></select></label><label>${x.preset}<select id="preset">${["carry", "box", "drawer", "trunk", "custom"].map((p) => `<option value="${p}" ${state.preset === p ? "selected" : ""}>${x[p]}</option>`).join("")}</select></label><label>${x.width}<input data-container="w" type="number" min="1" value="${state.container.w}"></label><label>${x.length}<input data-container="l" type="number" min="1" value="${state.container.l}"></label><label>${x.height}<input data-container="h" type="number" min="1" value="${state.container.h}"></label><label>${x.maxWeight} (${weightUnit})<input data-container="max" type="number" min="1" value="${state.container.max}"></label></div><div class="workspace"><div class="editor"><div class="editor-head"><h3>${x.items}</h3><div><button id="sample">↻ ${x.sample}</button><button id="clear">× ${x.clear}</button></div></div><div class="items">${itemRows()}</div><button id="add" class="add">＋ ${x.add}</button><button id="pack" class="pack">✦ ${x.pack}</button></div><aside class="summary ${good ? "good" : "warn"}"><span>${x.result}</span><div class="fit"><strong>${fit}</strong><b>/ ${total}</b><small>${x.fit}</small></div><h3>${total ? (good ? x.allFit : x.review) : x.empty}</h3><div class="stats"><div><span>${x.area}</span><b>${r.areaPct.toFixed(1)}%</b></div><div><span>${x.totalWeight}</span><b>${r.totalWeight.toFixed(1)} ${weightUnit}</b></div><div><span>${r.totalWeight <= state.container.max ? x.weightOk : x.weightOver}</span><b>${state.container.max} ${weightUnit}</b></div><div><span>${x.outside}</span><b>${r.outside.length}</b></div></div><button id="print">▣ ${x.print}</button><button id="csv">↓ ${x.download}</button></aside></div><div class="visual-head"><div><span>02 — ${x.layout.toUpperCase()}</span><h3>${x.layout}</h3></div><p><i></i>${x.legend}</p></div><div class="canvas-wrap"><div class="dimensions"><span>${state.container.w} ${state.unit}</span><b>${state.container.l} ${state.unit}</b></div><div class="canvas" style="aspect-ratio:${state.container.w}/${state.container.l}">${r.placed.map((p, i) => `<div class="packed" style="left:${(p.x / state.container.w) * 100}%;top:${(p.y / state.container.l) * 100}%;width:${(p.w / state.container.w) * 100}%;height:${(p.h / state.container.l) * 100}%;--c:${p.color};z-index:${i + 1}" title="${esc(p.name)} · ${p.w}×${p.h}"><b>${esc(p.name)}</b><span>${p.w}×${p.h} ${state.unit}${p.rotated ? " ↻" : ""}</span></div>`).join("")}</div></div>${r.outside.length ? `<div class="outside"><div><h3>${x.outsideTitle}</h3><p>${x.outsideHelp}</p></div><div>${r.outside.map((i) => `<span style="--c:${i.color}"><b>${esc(i.name)}</b><small>${x[i.reason]}</small></span>`).join("")}</div></div>` : ""}</section><section class="uses" id="uses"><div><span>03 — USE CASES</span><h2>${x.why}</h2><p>${x.whyP}</p></div><div class="cards">${[
      ["✈", x.c1, x.c1p],
      ["□", x.c2, x.c2p],
      ["⌂", x.c3, x.c3p],
    ]
      .map(
        (c) =>
          `<article><i>${c[0]}</i><h3>${c[1]}</h3><p>${c[2]}</p></article>`,
      )
      .join(
        "",
      )}</div></section><section class="guide" id="guide"><div><span>04 — BETTER INPUT</span><h2>${x.guideTitle}</h2></div><ol>${[
      [x.g1, x.g1p],
      [x.g2, x.g2p],
      [x.g3, x.g3p],
    ]
      .map(
        (g, i) =>
          `<li><b>0${i + 1}</b><div><strong>${g[0]}</strong><p>${g[1]}</p></div></li>`,
      )
      .join(
        "",
      )}</ol><p class="disclaimer">⚠ ${x.disclaimer}</p><a href="https://www.iata.org/en/programs/ops-infra/baggage/passenger-baggage-rules/" target="_blank" rel="noopener">${x.source} ↗</a></section></main><footer><a class="logo" href="#top"><i>□</i>encaja</a><p>${x.footer}</p><small>LOCAL-FIRST · NO SIGNUP</small></footer>`;
  bind(r);
}
function overlaps(a, b) {
  const gap = 0.0001;
  return (
    a.x < b.x + b.w - gap &&
    a.x + a.w > b.x + gap &&
    a.y < b.y + b.h - gap &&
    a.y + a.h > b.y + gap
  );
}
function validPosition(candidate, key, layout) {
  if (
    candidate.x < 0 ||
    candidate.y < 0 ||
    candidate.x + candidate.w > state.container.w + 0.0001 ||
    candidate.y + candidate.h > state.container.l + 0.0001
  )
    return false;
  return [...layout.entries()].every(
    ([otherKey, other]) => otherKey === key || !overlaps(candidate, other),
  );
}
function bindCanvas(result) {
  const canvas = document.querySelector(".canvas");
  if (!canvas || !result.placed.length) return;
  const hint = document.createElement("div");
  hint.className = "edit-hint";
  hint.innerHTML = `<b>↔</b><span>${
    state.lang === "es"
      ? "Arrastra para mover · Usa la esquina para redimensionar · Sin superposiciones"
      : "Drag to move · Use the corner to resize · No overlaps"
  }</span>`;
  document.querySelector(".canvas-wrap").before(hint);
  const layout = new Map(result.placed.map((p) => [p.key, { ...p }]));
  document.querySelectorAll(".packed").forEach((element, index) => {
    const item = result.placed[index];
    element.dataset.key = item.key;
    element.setAttribute("role", "group");
    element.setAttribute("tabindex", "0");
    element.setAttribute(
      "aria-label",
      `${item.name}. ${state.lang === "es" ? "Flechas para mover; Mayús más flechas para redimensionar" : "Arrow keys to move; Shift plus arrows to resize"}`,
    );
    const handle = document.createElement("button");
    handle.type = "button";
    handle.className = "resize-handle";
    handle.setAttribute(
      "aria-label",
      state.lang === "es" ? "Redimensionar objeto" : "Resize item",
    );
    handle.textContent = "◢";
    element.append(handle);
    element.onpointerdown = (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      const key = element.dataset.key;
      const current = layout.get(key);
      const start = { ...current };
      const box = canvas.getBoundingClientRect();
      const startX = event.clientX,
        startY = event.clientY;
      const resizing = event.target === handle;
      const step = state.unit === "cm" ? 0.5 : 0.25;
      element.classList.add(resizing ? "resizing" : "dragging");
      element.setPointerCapture(event.pointerId);
      element.onpointermove = (move) => {
        const dx = ((move.clientX - startX) / box.width) * state.container.w;
        const dy = ((move.clientY - startY) / box.height) * state.container.l;
        const snap = (value) => Math.round(value / step) * step;
        const candidate = resizing
          ? {
              ...current,
              w: Math.max(step, snap(start.w + dx)),
              h: Math.max(step, snap(start.h + dy)),
            }
          : { ...current, x: snap(start.x + dx), y: snap(start.y + dy) };
        if (!validPosition(candidate, key, layout)) {
          element.classList.add("blocked");
          return;
        }
        element.classList.remove("blocked");
        Object.assign(current, candidate);
        state.manualLayouts[key] = {
          x: current.x,
          y: current.y,
          w: current.w,
          h: current.h,
        };
        element.style.left = `${(current.x / state.container.w) * 100}%`;
        element.style.top = `${(current.y / state.container.l) * 100}%`;
        element.style.width = `${(current.w / state.container.w) * 100}%`;
        element.style.height = `${(current.h / state.container.l) * 100}%`;
        const label = element.querySelector("span");
        if (label)
          label.textContent = `${current.w}×${current.h} ${state.unit}`;
      };
      element.onpointerup = () => {
        element.classList.remove("dragging", "resizing", "blocked");
        element.onpointermove = null;
        element.onpointerup = null;
        save();
        const scroll = window.scrollY;
        render();
        window.scrollTo(0, scroll);
      };
    };
    element.onkeydown = (event) => {
      const directions = {
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
      };
      if (!directions[event.key]) return;
      event.preventDefault();
      const key = element.dataset.key,
        current = layout.get(key),
        step = state.unit === "cm" ? 0.5 : 0.25,
        [dx, dy] = directions[event.key];
      const candidate = event.shiftKey
        ? {
            ...current,
            w: Math.max(step, current.w + dx * step),
            h: Math.max(step, current.h + dy * step),
          }
        : { ...current, x: current.x + dx * step, y: current.y + dy * step };
      if (!validPosition(candidate, key, layout)) {
        element.classList.add("blocked");
        window.setTimeout(() => element.classList.remove("blocked"), 180);
        return;
      }
      state.manualLayouts[key] = {
        x: candidate.x,
        y: candidate.y,
        w: candidate.w,
        h: candidate.h,
      };
      save();
      const scroll = window.scrollY;
      render();
      window.scrollTo(0, scroll);
    };
  });
}
function bind(result) {
  bindCanvas(result);
  document.querySelectorAll("[data-lang]").forEach(
    (b) =>
      (b.onclick = () => {
        state.lang = b.dataset.lang;
        save();
        render();
      }),
  );
  document.querySelector("#unit").onchange = (e) => {
    state.unit = e.target.value;
    state.preset = "carry";
    state.container = { ...presets[state.unit].carry };
    state.items = examples[state.unit].map((i) => ({
      ...i,
      id: crypto.randomUUID(),
    }));
    update();
  };
  document.querySelector("#preset").onchange = (e) => {
    state.preset = e.target.value;
    if (state.preset !== "custom")
      state.container = { ...presets[state.unit][state.preset] };
    update();
  };
  document.querySelectorAll("[data-container]").forEach(
    (el) =>
      (el.onchange = () => {
        state.container[el.dataset.container] = clamp(el.value, 0.1, 10000);
        state.preset = "custom";
        update();
      }),
  );
  document.querySelectorAll(".items article").forEach((row) =>
    row.querySelectorAll("[data-field]").forEach(
      (el) =>
        (el.onchange = () => {
          const item = state.items.find((i) => i.id === row.dataset.id),
            key = el.dataset.field;
          item[key] =
            key === "name"
              ? el.value
              : key === "rotate"
                ? el.checked
                : clamp(
                    el.value,
                    key === "weight" ? 0 : 0.1,
                    key === "qty" ? 99 : 10000,
                  );
          update();
        }),
    ),
  );
  document.querySelectorAll("[data-delete]").forEach(
    (b) =>
      (b.onclick = () => {
        state.items = state.items.filter((i) => i.id !== b.dataset.delete);
        update();
      }),
  );
  document.querySelector("#add").onclick = () => {
    state.items.push(
      mk(`${t().object} ${state.items.length + 1}`, 10, 10, 5, 1, 1),
    );
    update();
  };
  document.querySelector("#sample").onclick = () => {
    state.items = examples[state.unit].map((i) => ({
      ...i,
      id: crypto.randomUUID(),
    }));
    update();
  };
  document.querySelector("#clear").onclick = () => {
    state.items = [];
    update();
  };
  document.querySelector("#pack").onclick = () => {
    state.packed = true;
    state.manualLayouts = {};
    save();
    render();
    document
      .querySelector(".canvas-wrap")
      .scrollIntoView({ behavior: "smooth", block: "center" });
  };
  document.querySelector("#print").onclick = () => window.print();
  document.querySelector("#csv").onclick = downloadCsv;
}
function downloadCsv() {
  const x = t(),
    rows = [
      [x.name, x.width, x.length, x.height, x.quantity, x.weight],
      ...state.items.map((i) => [i.name, i.w, i.l, i.h, i.qty, i.weight]),
    ],
    csv = rows
      .map((r) =>
        r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","),
      )
      .join("\n"),
    a = document.createElement("a");
  a.href = `data:text/csv;charset=utf-8,%EF%BB%BF${encodeURIComponent(csv)}`;
  a.download = "encaja-objetos.csv";
  a.click();
}
render();
