/* global L */

const ALL_FEATURES = [
  // PASMA GÓRSKIE: polilinie (przebieg pasma)
  {
    id: "kordyliery",
    name: "Kordyliery",
    kind: "range",
    latlngs: [
      [64.0, -150.0],
      [53.0, -122.0],
      [39.0, -106.0],
      [27.5, -105.0],
    ],
  },
  {
    id: "andy",
    name: "Andy",
    kind: "range",
    latlngs: [
      [7.0, -73.0],
      [-13.5, -72.0],
      [-33.0, -70.5],
      [-45.0, -72.0],
    ],
  },
  {
    id: "atlas",
    name: "Atlas (pasmo górskie)",
    kind: "range",
    latlngs: [
      [35.0, -5.0],
      [32.0, -6.5],
      [30.0, -8.5],
    ],
  },
  {
    id: "gory-smocze",
    name: "Góry Smocze",
    kind: "range",
    latlngs: [
      [-28.4, 28.9],
      [-29.4, 29.2],
      [-30.5, 29.6],
    ],
  },
  {
    id: "ruwenzori",
    name: "Ruwenzori",
    kind: "range",
    latlngs: [
      [0.55, 29.6],
      [0.37, 29.9],
      [0.05, 30.1],
    ],
  },
  {
    id: "zagros",
    name: "Zagros",
    kind: "range",
    latlngs: [
      [37.0, 46.0],
      [33.0, 49.0],
      [29.0, 53.0],
      [26.0, 56.5],
    ],
  },
  {
    id: "kaukaz",
    name: "Kaukaz",
    kind: "range",
    latlngs: [
      [44.5, 40.5],
      [43.2, 44.5],
      [42.2, 47.0],
    ],
  },
  {
    id: "karakorum",
    name: "Karakorum",
    kind: "range",
    latlngs: [
      [36.8, 74.0],
      [35.4, 76.5],
      [34.8, 78.8],
    ],
  },
  {
    id: "altaj",
    name: "Ałtaj",
    kind: "range",
    latlngs: [
      [52.0, 85.0],
      [49.2, 87.0],
      [47.8, 90.0],
    ],
  },
  {
    id: "tienszan",
    name: "Tienszan",
    kind: "range",
    latlngs: [
      [43.2, 73.5],
      [42.1, 80.0],
      [41.4, 86.0],
    ],
  },
  {
    id: "himalaje",
    name: "Himalaje",
    kind: "range",
    latlngs: [
      [35.0, 75.0],
      [31.0, 80.0],
      [28.0, 86.5],
      [27.0, 92.0],
    ],
  },
  {
    id: "sichotealin",
    name: "Sichotealin",
    kind: "range",
    latlngs: [
      [49.2, 134.0],
      [47.0, 136.0],
      [44.6, 138.0],
    ],
  },
  {
    id: "wielkie-gory-wododzialowe",
    name: "Wielkie Góry Wododziałowe",
    kind: "range",
    latlngs: [
      [-16.0, 145.0],
      [-28.0, 152.0],
      [-37.0, 148.0],
    ],
  },
  {
    id: "gory-skandynawskie",
    name: "Góry Skandynawskie",
    kind: "range",
    latlngs: [
      [69.0, 20.0],
      [63.0, 12.0],
      [60.0, 7.0],
    ],
  },
  {
    id: "harz",
    name: "Harz",
    kind: "range",
    latlngs: [
      [52.0, 10.2],
      [51.8, 10.6],
      [51.6, 11.0],
    ],
  },
  {
    id: "schwarzwald",
    name: "Schwarzwald",
    kind: "range",
    latlngs: [
      [48.6, 8.2],
      [48.1, 8.0],
      [47.6, 7.8],
    ],
  },
  {
    id: "wogezy",
    name: "Wogezy",
    kind: "range",
    latlngs: [
      [49.1, 7.0],
      [48.4, 7.2],
      [47.8, 7.3],
    ],
  },
  {
    id: "sudety",
    name: "Sudety",
    kind: "range",
    latlngs: [
      [51.1, 15.0],
      [50.7, 16.3],
      [50.2, 17.6],
    ],
  },
  {
    id: "karpaty",
    name: "Karpaty",
    kind: "range",
    latlngs: [
      [49.6, 19.0],
      [48.7, 24.0],
      [47.9, 26.0],
    ],
  },
  {
    id: "alpy",
    name: "Alpy",
    kind: "range",
    latlngs: [
      [46.1, 6.9],
      [46.5, 10.5],
      [47.0, 13.0],
    ],
  },
  {
    id: "pireneje",
    name: "Pireneje",
    kind: "range",
    latlngs: [
      [43.1, -1.8],
      [42.6, 0.8],
      [42.5, 2.9],
    ],
  },
  {
    id: "apeniny",
    name: "Apeniny",
    kind: "range",
    latlngs: [
      [44.2, 10.7],
      [43.3, 12.6],
      [41.2, 14.6],
    ],
  },

  // WULKANY: punkty
  { id: "mauna-loa", name: "Mauna Loa", kind: "volcano", lat: 19.475, lng: -155.608 },
  { id: "cotopaxi", name: "Cotopaxi", kind: "volcano", lat: -0.6808, lng: -78.437 },
  { id: "pelee", name: "Pelee", kind: "volcano", lat: 14.809, lng: -61.165 },
  { id: "hekla", name: "Hekla", kind: "volcano", lat: 63.991, lng: -19.666 },
  { id: "meru", name: "Meru", kind: "volcano", lat: -3.238, lng: 36.751 },
  { id: "kilimandzaro", name: "Kilimandżaro", kind: "volcano", lat: -3.067, lng: 37.355 },
  { id: "kulczewska-sopka", name: "Kluczewska Sopka", kind: "volcano", lat: 56.057, lng: 160.642 },
  { id: "fudzi", name: "Fudżi", kind: "volcano", lat: 35.3606, lng: 138.7274 },
  { id: "krakatau", name: "Krakatau", kind: "volcano", lat: -6.102, lng: 105.423 },
  { id: "mayon", name: "Mayon", kind: "volcano", lat: 13.257, lng: 123.685 },
  { id: "stromboli", name: "Stromboli", kind: "volcano", lat: 38.789, lng: 15.213 },
  { id: "wezuwiusz", name: "Wezuwiusz", kind: "volcano", lat: 40.822, lng: 14.428 },
  { id: "etna", name: "Etna", kind: "volcano", lat: 37.751, lng: 14.993 },
];

// Adres z ?typ=pasma albo ?typ=wulkany pokazuje tylko jeden rodzaj obiektów.
const TYPES = {
  pasma: { kind: "range", title: "pasma górskie", hint: "Kliknij linię pasującą do nazwy pasma." },
  wulkany: { kind: "volcano", title: "wulkany", hint: "Kliknij punkt pasujący do nazwy wulkanu." },
};
const TYPE = TYPES[new URLSearchParams(window.location.search).get("typ")];
const FEATURES = TYPE ? ALL_FEATURES.filter((f) => f.kind === TYPE.kind) : ALL_FEATURES;
if (TYPE) {
  document.title = `Quiz: ${TYPE.title} – Geotraf`;
  document.querySelector("h1").textContent = `Quiz: ${TYPE.title}`;
  document.querySelector(".topbar__subtitle").textContent = TYPE.hint;
}

const els = {
  currentName: document.getElementById("currentName"),
  promptRow: document.getElementById("promptRow"),
  promptLabel: document.getElementById("promptLabel"),
  progress: document.getElementById("progress"),
  score: document.getElementById("score"),
  feedback: document.getElementById("feedback"),
  resetBtn: document.getElementById("resetBtn"),
  fullscreenBtn: document.getElementById("fullscreenBtn"),
  modeBtn: document.getElementById("modeBtn"),
  answerForm: document.getElementById("answerForm"),
  answerInput: document.getElementById("answerInput"),
  answerBtn: document.getElementById("answerBtn"),
};

if (window.location && window.location.protocol === "file:") {
  // Przy file:// część serwerów kafelków blokuje dostęp (brak nagłówka Referer).
  // Quiz działa, ale podkład mapy może się nie ładować.
  // Najpewniej uruchomić przez lokalny serwer HTTP.
  els.feedback.textContent = "Wskazówka: uruchom stronę przez http://localhost (np. python -m http.server), żeby uniknąć blokad kafelków mapy.";
}

function shuffle(array) {
  const copy = array.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeDotIcon(variant) {
  return L.divIcon({
    className: "",
    iconSize: [14, 14],
    iconAnchor: [7, 7],
    html: `<div class="marker-dot marker-dot--${variant}"></div>`,
  });
}

const icons = {
  default: makeDotIcon("default"),
  selected: makeDotIcon("selected"),
  correct: makeDotIcon("correct"),
  wrong: makeDotIcon("wrong"),
};

const map = L.map("map", {
  worldCopyJump: true,
  zoomControl: true,
}).setView([20, 0], 2);

const IS_FILE = window.location && window.location.protocol === "file:";

const TILE_SOURCES = [
  // Dla http/https (np. localhost) OSM zwykle działa poprawnie, bo jest Referer.
  // Dla file:// może się pojawić "Access blocked".
  {
    id: "osm",
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19,
    subdomains: "abc",
  },
  {
    id: "esri",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
    attribution: "Tiles &copy; Esri",
    maxZoom: 16,
  },
  {
    id: "opentopomap",
    url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    attribution: "&copy; OpenStreetMap contributors, OpenTopoMap",
    maxZoom: 17,
    subdomains: "abc",
  },
];

// Jeśli ktoś odpali przez file://, pomijamy OSM na starcie (bo często blokuje bez Referer).
let tileSourceIndex = IS_FILE ? 1 : 0;
let tileErrorCount = 0;
let tileLoadCount = 0;

function attachTileErrorHandling(layer) {
  layer.on("tileload", () => {
    tileLoadCount += 1;
    // Jeśli kafelki realnie się ładują, nie przełączamy podkładu.
    if (tileErrorCount > 0) tileErrorCount = 0;
  });

  layer.on("tileerror", () => {
    tileErrorCount += 1;

    // Szybka reakcja: przy blokadach zwykle sypie się od razu wiele kafelków.
    if (tileErrorCount < 2) {
      const src = TILE_SOURCES[tileSourceIndex];
      setFeedback(`Mapa nie ładuje kafelków (${src.id}). Jeśli masz VPN/AdBlock — wyłącz dla tej strony albo użyj innego podkładu (włączę automatycznie).`);
      return;
    }

    if (tileSourceIndex >= TILE_SOURCES.length - 1) {
      setFeedback("Nie udało się pobrać kafelków mapy (blokada/VPN/AdBlock). Wyłącz VPN/AdBlock dla tej strony i odśwież (Ctrl+F5). ");
      return;
    }

    tileSourceIndex += 1;
    tileErrorCount = 0;
    tileLoadCount = 0;

    const next = TILE_SOURCES[tileSourceIndex];
    setFeedback("Podkład mapy przełączony (problemy z dostępem do kafelków). Kontynuuj quiz.");

    layer.removeFrom(map);
    const nextLayer = L.tileLayer(next.url, {
      maxZoom: next.maxZoom,
      attribution: next.attribution,
      subdomains: next.subdomains || "abc",
      crossOrigin: true,
    }).addTo(map);

    attachTileErrorHandling(nextLayer);
  });
}

const initial = TILE_SOURCES[tileSourceIndex];
const tileLayer = L.tileLayer(initial.url, {
  maxZoom: initial.maxZoom,
  attribution: initial.attribution,
  subdomains: initial.subdomains || "abc",
  crossOrigin: true,
}).addTo(map);

attachTileErrorHandling(tileLayer);

// Jeśli przez chwilę nie załaduje się ani jeden kafelek, daj czytelną podpowiedź.
window.setTimeout(() => {
  if (tileLoadCount > 0) return;
  const src = TILE_SOURCES[tileSourceIndex];
  setFeedback(`Mapa jest pusta, bo kafelki się nie ładują (${src.id}). Najczęściej to VPN/AdBlock/filtr prywatności. Spróbuj wyłączyć je dla tej strony i odświeżyć Ctrl+F5.`);
}, 1800);

const DEFAULT_LINE_STYLE = { color: "#5f739c", weight: 5, opacity: 0.78, lineCap: "round" };
const CORRECT_LINE_STYLE = { color: "#4caf50", weight: 6, opacity: 0.9, lineCap: "round" };
const WRONG_LINE_STYLE = { color: "#f44336", weight: 6, opacity: 0.9, lineCap: "round" };
const SELECTED_LINE_STYLE = { ...DEFAULT_LINE_STYLE, weight: 7, opacity: 0.95 };

const layersById = new Map();
const solvedIds = new Set();

const MODES = {
  clickName: "clickName", // nazwa -> klik na mapie
  typeName: "typeName", // klik na mapie -> wpis nazwy
};

let mode = MODES.clickName;
let selectedId = null;
let typeQueue = [];
let typeIndex = 0;
let currentTypeTargetId = null;

function normalizeText(text) {
  return String(text ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[()]/g, " ")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function acceptedAnswersFor(feature) {
  const base = feature.name;
  const stripped = base.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
  const set = new Set([normalizeText(base), normalizeText(stripped)]);
  // Pomocniczo: jeśli ktoś wpisze tylko pierwszy człon (np. "atlas")
  const first = normalizeText(stripped).split(" ")[0];
  if (first) set.add(first);

  // Wariant historyczny pisowni, jeśli ktoś się tego uczył.
  if (feature.id === "kulczewska-sopka") {
    set.add(normalizeText("Kulczewska Sopka"));
    set.add(normalizeText("Kulczewska"));
  }
  return set;
}

const featureById = new Map(FEATURES.map((f) => [f.id, f]));

for (const f of FEATURES) {
  if (f.kind === "volcano") {
    const marker = L.marker([f.lat, f.lng], {
      icon: icons.default,
      keyboard: false,
    }).addTo(map);

    marker.on("click", () => onLayerClick(f.id));
    layersById.set(f.id, marker);
  } else {
    const line = L.polyline(f.latlngs, {
      ...DEFAULT_LINE_STYLE,
      interactive: true,
    }).addTo(map);

    line.on("click", () => onLayerClick(f.id));
    layersById.set(f.id, line);
  }
}

// Ustaw widok tak, żeby było widać wszystkie obiekty.
try {
  const bounds = L.latLngBounds([]);
  for (const f of FEATURES) {
    if (f.kind === "volcano") {
      bounds.extend([f.lat, f.lng]);
    } else {
      for (const ll of f.latlngs) bounds.extend(ll);
    }
  }
  if (bounds.isValid()) {
    map.fitBounds(bounds.pad(0.15), { maxZoom: 3 });
  }
} catch {
  // brak
}

let queue = [];
let currentIndex = 0;
let score = 0;

function setFeedback(text) {
  els.feedback.textContent = text;
}

function updateTopbarHeightVar() {
  const topbar = document.querySelector(".topbar");
  if (!topbar) return;
  const h = Math.max(80, Math.ceil(topbar.getBoundingClientRect().height));
  document.documentElement.style.setProperty("--topbar-h", `${h}px`);
  window.setTimeout(() => map.invalidateSize(), 0);
}

function updateUI() {
  const total = FEATURES.length;
  const solved = solvedIds.size;

  // Zawsze ustawiaj widoczność elementów zależnie od trybu.
  if (els.answerForm) els.answerForm.hidden = mode !== MODES.typeName;
  if (els.promptRow) els.promptRow.hidden = mode !== MODES.clickName;

  if (mode === MODES.clickName) {
    const done = currentIndex;
    els.progress.textContent = `${done}/${queue.length}`;
    els.score.textContent = `Punkty: ${score}`;

    els.promptLabel.textContent = "Kliknij na mapie:";
    els.currentName.textContent = currentIndex >= queue.length ? "Koniec!" : queue[currentIndex].name;
    return;
  }

  // typeName
  els.progress.textContent = `${solved}/${total}`;
  els.score.textContent = `Punkty: ${solved}`;
  els.currentName.textContent = solved >= total ? "Koniec!" : "—";
}

function clearSelection() {
  if (!selectedId) return;
  const layer = layersById.get(selectedId);
  if (layer) {
    if (layer instanceof L.Marker) {
      layer.setIcon(icons.default);
    } else {
      layer.setStyle(DEFAULT_LINE_STYLE);
    }
  }
  selectedId = null;
}

function applySelection(id) {
  clearSelection();
  selectedId = id;
  const layer = layersById.get(id);
  if (!layer) return;
  if (layer instanceof L.Marker) {
    layer.setIcon(icons.selected);
  } else {
    layer.setStyle(SELECTED_LINE_STYLE);
  }
}

function resetQuiz() {
  queue = shuffle(FEATURES);
  currentIndex = 0;
  score = 0;
  setFeedback("");
  solvedIds.clear();
  clearSelection();
  if (els.answerInput) els.answerInput.value = "";

  // kolejka dla trybu wpisywania
  typeQueue = shuffle(FEATURES);
  typeIndex = 0;
  currentTypeTargetId = null;

  for (const [id, layer] of layersById) {
    layer.off("click");
    layer.on("click", () => onLayerClick(id));

    if (layer instanceof L.Marker) {
      layer.setIcon(icons.default);
    } else {
      layer.setStyle(DEFAULT_LINE_STYLE);
    }
  }

  if (mode === MODES.typeName) {
    pickNextTypeTarget();
  }

  updateUI();
  updateTopbarHeightVar();
}

function pickNextTypeTarget() {
  if (mode !== MODES.typeName) return;
  if (solvedIds.size >= FEATURES.length) {
    currentTypeTargetId = null;
    clearSelection();
    setFeedback("Koniec! Wszystkie obiekty odgadnięte.");
    updateUI();
    return;
  }

  // znajdź następny nieodgadnięty
  while (typeIndex < typeQueue.length && solvedIds.has(typeQueue[typeIndex].id)) {
    typeIndex += 1;
  }
  if (typeIndex >= typeQueue.length) {
    typeQueue = shuffle(FEATURES);
    typeIndex = 0;
    return pickNextTypeTarget();
  }

  currentTypeTargetId = typeQueue[typeIndex].id;
  typeIndex += 1;
  applySelection(currentTypeTargetId);
  setFeedback("Wpisz nazwę podświetlonego obiektu.");
  updateUI();
  if (els.answerInput) {
    els.answerInput.focus();
    els.answerInput.select();
  }
}

function onLayerClick(id) {
  if (mode === MODES.typeName) {
    // W tym trybie obiekt jest wybierany automatycznie.
    setFeedback("W tym trybie nie trzeba klikać — wpisz nazwę podświetlonego obiektu.");
    return;
  }

  if (currentIndex >= queue.length) return;

  const target = queue[currentIndex];

  if (id === target.id) {
    solvedIds.add(id);
    const layer = layersById.get(id);
    if (layer) {
      if (layer instanceof L.Marker) {
        layer.setIcon(icons.correct);
      } else {
        layer.setStyle(CORRECT_LINE_STYLE);
      }
      layer.off("click");
    }

    score += 1;
    currentIndex += 1;
    setFeedback("Dobrze!");
    updateUI();
    return;
  }

  const layer = layersById.get(id);
  if (layer) {
    if (layer instanceof L.Marker) {
      layer.setIcon(icons.wrong);
      window.setTimeout(() => {
        if (!solvedIds.has(id)) layer.setIcon(icons.default);
      }, 450);
    } else {
      layer.setStyle(WRONG_LINE_STYLE);
      window.setTimeout(() => {
        if (!solvedIds.has(id)) layer.setStyle(DEFAULT_LINE_STYLE);
      }, 450);
    }
  }

  setFeedback("Nie, spróbuj jeszcze raz.");
}

function submitTypedAnswer() {
  if (mode !== MODES.typeName) return;
  if (!currentTypeTargetId) {
    setFeedback("Nie ma aktywnego obiektu — kliknij Restart.");
    return;
  }
  const feature = featureById.get(currentTypeTargetId);
  if (!feature) return;

  const typed = normalizeText(els.answerInput ? els.answerInput.value : "");
  if (!typed) {
    setFeedback("Wpisz nazwę w polu tekstowym.");
    return;
  }

  const accepted = acceptedAnswersFor(feature);
  if (accepted.has(typed)) {
    solvedIds.add(currentTypeTargetId);
    const layer = layersById.get(currentTypeTargetId);
    if (layer) {
      if (layer instanceof L.Marker) {
        layer.setIcon(icons.correct);
      } else {
        layer.setStyle(CORRECT_LINE_STYLE);
      }
      layer.off("click");
    }
    selectedId = null;
    currentTypeTargetId = null;
    if (els.answerInput) els.answerInput.value = "";
    setFeedback("Dobrze!");
    pickNextTypeTarget();
    return;
  }

  // Krótkie mignięcie na czerwono i powrót do podświetlenia
  const layer = layersById.get(currentTypeTargetId);
  if (layer) {
    if (layer instanceof L.Marker) {
      layer.setIcon(icons.wrong);
      window.setTimeout(() => {
        if (!solvedIds.has(currentTypeTargetId)) layer.setIcon(icons.selected);
      }, 450);
    } else {
      layer.setStyle(WRONG_LINE_STYLE);
      window.setTimeout(() => {
        if (!solvedIds.has(currentTypeTargetId)) layer.setStyle(SELECTED_LINE_STYLE);
      }, 450);
    }
  }

  setFeedback("Nie — spróbuj jeszcze raz (albo sprawdź pisownię).");
}

function toggleMode() {
  mode = mode === MODES.clickName ? MODES.typeName : MODES.clickName;
  els.modeBtn.setAttribute("aria-pressed", String(mode === MODES.typeName));
  els.modeBtn.textContent = mode === MODES.typeName ? "Tryb: Wpisuj nazwę" : "Tryb: Klikaj na mapie";
  resetQuiz();
}

function toggleFullscreen() {
  const isOn = document.body.classList.toggle("fullscreen");
  els.fullscreenBtn.setAttribute("aria-pressed", String(isOn));
  els.fullscreenBtn.textContent = isOn ? "Zamknij powiększenie" : "Powiększ mapę";
  updateTopbarHeightVar();
}

els.resetBtn.addEventListener("click", resetQuiz);
els.fullscreenBtn.addEventListener("click", toggleFullscreen);
els.modeBtn.addEventListener("click", toggleMode);
els.answerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  submitTypedAnswer();
});

resetQuiz();
updateTopbarHeightVar();
window.addEventListener("resize", updateTopbarHeightVar);
