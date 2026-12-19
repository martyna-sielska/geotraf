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
  document.querySelector(".topbar p").textContent = TYPE.hint;
}

const panel = window.createPanel({
  start: resetQuiz,
  reveal: revealAnswer,
  submit: submitTypedAnswer,
  resize: () => map.invalidateSize({ animate: false }),
});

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
      panel.say(`Mapa nie ładuje kafelków (${src.id}). Jeśli masz VPN/AdBlock — wyłącz dla tej strony albo użyj innego podkładu (włączę automatycznie).`);
      return;
    }

    if (tileSourceIndex >= TILE_SOURCES.length - 1) {
      panel.say("Nie udało się pobrać kafelków mapy (blokada/VPN/AdBlock). Wyłącz VPN/AdBlock dla tej strony i odśwież (Ctrl+F5). ");
      return;
    }

    tileSourceIndex += 1;
    tileErrorCount = 0;
    tileLoadCount = 0;

    const next = TILE_SOURCES[tileSourceIndex];
    panel.say("Podkład mapy przełączony (problemy z dostępem do kafelków). Kontynuuj quiz.");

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
  panel.say(`Mapa jest pusta, bo kafelki się nie ładują (${src.id}). Najczęściej to VPN/AdBlock/filtr prywatności. Spróbuj wyłączyć je dla tej strony i odświeżyć Ctrl+F5.`);
}, 1800);

const DEFAULT_LINE_STYLE = { color: "#5f739c", weight: 5, opacity: 0.78, lineCap: "round" };
const CORRECT_LINE_STYLE = { color: "#4caf50", weight: 6, opacity: 0.9, lineCap: "round" };
const WRONG_LINE_STYLE = { color: "#f44336", weight: 6, opacity: 0.9, lineCap: "round" };
const SELECTED_LINE_STYLE = { color: "#2563eb", weight: 8, opacity: 1, lineCap: "round" };

const LINE_STYLES = {
  default: DEFAULT_LINE_STYLE,
  selected: SELECTED_LINE_STYLE,
  correct: CORRECT_LINE_STYLE,
  wrong: WRONG_LINE_STYLE,
};

const layersById = new Map();
const flashing = new Set(); // obiekty migające na czerwono
const solvedIds = new Set();

let typing = false; // tryb wpisywania nazwy zamiast klikania
let queue = [];
let index = 0;
let missed = false;
let locked = false;
let round = 0; // unieważnia opóźnione akcje po restarcie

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

function paint(id, variant) {
  const layer = layersById.get(id);
  if (layer instanceof L.Marker) layer.setIcon(icons[variant]);
  else layer.setStyle(LINE_STYLES[variant]);
}

function resetQuiz() {
  typing = document.getElementById("mode").value === "type";
  round += 1;
  queue = shuffle(FEATURES);
  index = 0;
  locked = false;
  solvedIds.clear();
  flashing.clear();
  for (const id of layersById.keys()) paint(id, "default");
  ask();
}

function ask() {
  missed = false;
  const target = queue[index];
  if (!target) {
    panel.ask({ done: index, total: queue.length, label: "", name: "Koniec!" });
    panel.end({ won: true });
    return;
  }
  panel.ask({
    done: index,
    total: queue.length,
    label: typing ? "Jak nazywa się podświetlony obiekt?" : "Kliknij na mapie:",
    name: typing ? "" : target.name,
    input: typing ? "type" : "",
  });
  if (typing) highlight(target);
}

function highlight(target) {
  paint(target.id, "selected");
  const center = target.kind === "volcano"
    ? L.latLng(target.lat, target.lng)
    : L.latLngBounds(target.latlngs).getCenter();
  if (!map.getBounds().contains(center)) map.panTo(center);
}

function next() {
  const target = queue[index];
  solvedIds.add(target.id);
  paint(target.id, "correct");
  index += 1;
  ask();
}

function succeed() {
  if (!missed) panel.scoreFirstTry();
  panel.say(`Dobrze! ${queue[index].name}`, "good");
  next();
}

function showAnswer(prefix) {
  locked = true;
  highlight(queue[index]);
  panel.say(`${prefix} Odpowiedź: ${queue[index].name}`.trim(), "bad");
}

// Zapisuje pomyłkę; gdy limit jest przekroczony, pokazuje odpowiedź i kończy grę.
function countMistake(text) {
  missed = true;
  if (panel.mistake(queue[index].name)) {
    showAnswer(text);
    panel.end({ won: false, delay: 2500 });
    return true;
  }
  panel.say(text, "bad");
  return false;
}

function onLayerClick(id) {
  if (locked || panel.isOver() || solvedIds.has(id)) return;
  if (typing) {
    panel.say("W tym trybie wpisz nazwę podświetlonego obiektu.");
    return;
  }
  if (id === queue[index].id) {
    succeed();
    return;
  }
  if (flashing.has(id)) return; // drugie kliknięcie w to samo to nie nowa pomyłka

  const current = round;
  flashing.add(id);
  paint(id, "wrong");
  window.setTimeout(() => {
    if (round !== current) return;
    flashing.delete(id);
    // W międzyczasie obiekt mógł zostać odgadnięty albo pokazany jako odpowiedź.
    const shown = locked && queue[index].id === id;
    if (!solvedIds.has(id) && !shown) paint(id, "default");
  }, 600);
  countMistake(`Nie, to ${FEATURES.find((f) => f.id === id).name}.`);
}

function submitTypedAnswer(text) {
  if (locked || panel.isOver()) return;
  if (acceptedAnswersFor(queue[index]).has(normalizeText(text))) {
    succeed();
  } else if (!countMistake("Nie, spróbuj jeszcze raz (sprawdź pisownię).")) {
    document.getElementById("answerInput").select();
  }
}

function revealAnswer() {
  if (locked || panel.isOver() || countMistake("")) return;
  showAnswer("");
  const current = round;
  window.setTimeout(() => {
    if (round !== current) return;
    locked = false;
    next();
  }, 2000);
}
