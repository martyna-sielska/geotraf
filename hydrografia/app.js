/* global window, L */

// Adres z ?typ=rzeki itd. pokazuje tylko jeden rodzaj obiektów i chowa filtry.
const TYPES = {
  rzeki: ["river", "rzeki"],
  jeziora: ["lake", "jeziora"],
  morza: ["sea", "morza"],
  zatoki: ["gulf", "zatoki"],
  ciesniny: ["strait", "cieśniny"]
};
const type = TYPES[new URLSearchParams(window.location.search).get("typ")];
const data = (window.HYDRO_DATA || [])
  .filter((item) => !type || item.kind === type[0])
  .map((item) => ({ ...item, ...window.HYDRO_RIVERS[item.id] }));
if (type) {
  document.title = `Quiz: ${type[1]} – Geotraf`;
  document.querySelector("h1").textContent = `Quiz: ${type[1]}`;
  document.querySelector(".filters").hidden = true;
}
const questionEl = document.getElementById("question");
const scoreEl = document.getElementById("score");
const feedbackEl = document.getElementById("feedback");
const revealBtn = document.getElementById("reveal");
const resetBtn = document.getElementById("reset");
const filterInputs = Array.from(document.querySelectorAll("input[name=kindFilter]"));

const map = L.map("map", {
  worldCopyJump: true,
  minZoom: 2,
  maxZoom: 8
}).setView([20, 0], 2);

// Podkłady mapy: gdy jeden się nie ładuje, włączany jest następny.
// Przy otwarciu z pliku (file://) OSM blokuje kafelki, więc jest pomijany.
const TILE_SOURCES = [
  ["https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", "&copy; OpenStreetMap contributors"],
  ["https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", "Tiles &copy; Esri"],
  ["https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", "&copy; OpenStreetMap contributors, OpenTopoMap"]
];

function addTiles(index) {
  const [url, attribution] = TILE_SOURCES[index];
  const layer = L.tileLayer(url, { attribution }).addTo(map);
  let errors = 0;
  layer.on("tileload", () => { errors = 0; });
  layer.on("tileerror", () => {
    errors += 1;
    if (errors !== 2) return;
    if (index + 1 < TILE_SOURCES.length) {
      layer.off();
      layer.remove();
      addTiles(index + 1);
    } else {
      feedbackEl.textContent = "Nie udało się pobrać mapy. Sprawdź internet albo wyłącz VPN/AdBlock.";
    }
  });
}

addTiles(window.location.protocol === "file:" ? 1 : 0);

function updateTopbarHeight() {
  const h = Math.ceil(document.querySelector(".topbar").getBoundingClientRect().height);
  document.documentElement.style.setProperty("--topbar-h", `${h}px`);
  map.invalidateSize();
}
window.addEventListener("resize", updateTopbarHeight);

let current = null;
let score = 0;
let total = 0;
let revealLayer = null;
let isLocked = false;
const allLayer = L.layerGroup().addTo(map);
const baseLayers = new Map();
let activeData = data.slice();
let lastSelectedKinds = new Set(activeData.map((item) => item.kind));

function setQuestion(item) {
  current = item;
  questionEl.textContent = item.name;
}

function updateScore() {
  scoreEl.textContent = `${score} / ${total}`;
}

function shuffle(array) {
  const copy = array.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

let queue = shuffle(activeData);

function nextQuestion() {
  if (queue.length === 0) {
    queue = shuffle(activeData);
  }
  const next = queue.pop();
  if (!next) {
    current = null;
    questionEl.textContent = "Brak pytań";
    return;
  }
  setQuestion(next);
  feedbackEl.textContent = "";
  clearReveal();
}

function clearReveal() {
  if (revealLayer) {
    map.removeLayer(revealLayer);
    revealLayer = null;
  }
}

function drawItem(item, style) {
  if (item.kind === "river") {
    const group = L.layerGroup();
    const line = L.polyline(item.lines, {
      color: style.color,
      weight: style.weight,
      opacity: style.opacity,
      dashArray: style.dashArray,
      interactive: style.interactive,
      smoothFactor: style.smoothFactor,
      lineJoin: "round",
      lineCap: "round"
    });
    const source = L.circleMarker(item.source, {
      radius: style.sourceRadius || 4,
      color: style.color,
      fillColor: style.color,
      fillOpacity: style.sourceOpacity ?? style.fillOpacity ?? 0.8,
      weight: 1,
      interactive: style.interactive
    });
    group.addLayer(line);
    group.addLayer(source);
    return group;
  }

  return L.circle(item.center, {
    radius: item.radiusKm * 1000,
    color: style.color,
    fillColor: style.fillColor,
    fillOpacity: style.fillOpacity,
    weight: style.weight,
    dashArray: style.dashArray,
    interactive: style.interactive
  });
}

function addAllItems(items) {
  allLayer.clearLayers();
  baseLayers.clear();
  const baseStyle = {
    color: "#5f739c",
    fillColor: "#5f739c",
    weight: 2.6,
    opacity: 0.8,
    fillOpacity: 0.08,
    dashArray: "4 6",
    interactive: false,
    smoothFactor: 1.2,
    sourceRadius: 4,
    sourceOpacity: 0.7
  };

  // Rzeki mają prawdziwy bieg, więc są ciągłą niebieską linią.
  const riverStyle = { color: "#2878bd", weight: 2.5, opacity: 0.9, dashArray: null, sourceRadius: 3, sourceOpacity: 1 };

  items.forEach((item) => {
    const style = item.kind === "river" ? { ...baseStyle, ...riverStyle } : baseStyle;
    const layer = drawItem(item, style).addTo(allLayer);
    baseLayers.set(item.id, layer);
  });
}

function haversineKm(a, b) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const lat1 = toRad(a[0]);
  const lon1 = toRad(a[1]);
  const lat2 = toRad(b[0]);
  const lon2 = toRad(b[1]);
  const dLat = lat2 - lat1;
  const dLon = lon2 - lon1;
  const sinLat = Math.sin(dLat / 2);
  const sinLon = Math.sin(dLon / 2);
  const h = sinLat * sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLon * sinLon;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

function distancePointToSegmentKm(point, a, b) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const refLat = point[0];
  const R = 6371000;

  const project = (p) => {
    const lat = toRad(p[0]);
    const lon = toRad(p[1]);
    return {
      x: R * lon * Math.cos(toRad(refLat)),
      y: R * lat
    };
  };

  const p = project(point);
  const v = project(a);
  const w = project(b);

  const vx = w.x - v.x;
  const vy = w.y - v.y;
  const wx = p.x - v.x;
  const wy = p.y - v.y;

  const c1 = vx * wx + vy * wy;
  if (c1 <= 0) return Math.hypot(p.x - v.x, p.y - v.y) / 1000;

  const c2 = vx * vx + vy * vy;
  if (c2 <= c1) return Math.hypot(p.x - w.x, p.y - w.y) / 1000;

  const t = c1 / c2;
  const projX = v.x + t * vx;
  const projY = v.y + t * vy;
  return Math.hypot(p.x - projX, p.y - projY) / 1000;
}

function isCorrect(item, latlng) {
  const point = [latlng.lat, latlng.lng];
  if (item.kind === "river") {
    let minDist = Infinity;
    for (const line of item.lines) {
      for (let i = 0; i < line.length - 1; i += 1) {
        minDist = Math.min(minDist, distancePointToSegmentKm(point, line[i], line[i + 1]));
      }
    }
    return minDist <= (item.toleranceKm || 80);
  }

  const dist = haversineKm(point, item.center);
  return dist <= item.radiusKm;
}

function handleAnswer(latlng) {
  if (!current || isLocked) return;
  const ok = isCorrect(current, latlng);
  total += 1;
  if (ok) score += 1;
  updateScore();
  feedbackEl.textContent = ok ? "Dobrze!" : "Nie, spróbuj jeszcze raz.";

  const color = ok ? "#4caf50" : "#f44336";
  clearReveal();
  revealLayer = drawItem(current, {
    color,
    fillColor: color,
    weight: 4.5,
    opacity: 0.9,
    fillOpacity: 0.2,
    dashArray: null,
    interactive: false,
    smoothFactor: 1.1,
    sourceRadius: 6,
    sourceOpacity: 0.9
  }).addTo(map);
  // Nie zmieniamy automatycznie powiekszenia mapy.

  if (ok) {
    const baseLayer = baseLayers.get(current.id);
    if (baseLayer) {
      allLayer.removeLayer(baseLayer);
      baseLayers.delete(current.id);
    }
  }

  if (ok) {
    isLocked = true;
    window.setTimeout(() => {
      isLocked = false;
      nextQuestion();
    }, 1300);
  }
}

map.on("click", (event) => handleAnswer(event.latlng));
revealBtn.addEventListener("click", () => {
  if (!current) return;
  clearReveal();
  revealLayer = drawItem(current, {
    color: "#2563eb",
    fillColor: "#2563eb",
    weight: 4.5,
    opacity: 0.9,
    fillOpacity: 0.2,
    dashArray: null,
    interactive: false,
    smoothFactor: 1.1,
    sourceRadius: 6,
    sourceOpacity: 0.9
  }).addTo(map);
  // Nie zmieniamy automatycznie powiekszenia mapy.
});
resetBtn.addEventListener("click", () => {
  score = 0;
  total = 0;
  updateScore();
  queue = shuffle(activeData);
  addAllItems(activeData);
  nextQuestion();
});

function applyFilters() {
  const selected = new Set(
    filterInputs.filter((input) => input.checked).map((input) => input.value)
  );

  if (selected.size === 0) {
    filterInputs.forEach((input) => {
      input.checked = lastSelectedKinds.has(input.value);
    });
    return;
  }

  lastSelectedKinds = selected;
  activeData = data.filter((item) => selected.has(item.kind));
  score = 0;
  total = 0;
  updateScore();
  clearReveal();
  queue = shuffle(activeData);
  addAllItems(activeData);
  nextQuestion();
}

filterInputs.forEach((input) => {
  input.addEventListener("change", applyFilters);
});

updateScore();
addAllItems(activeData);
nextQuestion();
updateTopbarHeight();
