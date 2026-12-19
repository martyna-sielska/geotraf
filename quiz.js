/* global L */
// Wspólny silnik quizów. Każdy quiz ma własny data.js, który ustawia window.QUIZ:
//   modes:    tryby gry: kind "find" (klikanie), "type" (wpisywanie), "choice" (wybór przycisku)
//   regions:  (opcjonalnie) nazwa regionu -> granice widoku
//   features: obiekty z geo (GeoJSON), lines (linie ze strzałką) albo point
(() => {
  const quiz = window.QUIZ;
  const $ = (id) => document.getElementById(id);
  const ALL = "Wszystko";

  const COLORS = {
    default: "#5f739c",
    selected: "#2563eb",
    correct: "#4caf50",
    late: "#e09b2d",
    wrong: "#f44336",
  };

  const panel = window.createPanel({
    start: restart,
    reveal: () => giveUp(""),
    submit: checkTyped,
    resize: () => map.invalidateSize({ animate: false }),
  });

  const map = L.map("map", { zoomSnap: 0.25, zoomDelta: 0.5, maxZoom: 9, attributionControl: false });
  L.control.attribution({ prefix: "Leaflet" }).addAttribution("Natural Earth").addTo(map);

  // Kółka leżą nad granicami, żeby sąsiednie państwa ich nie zasłaniały.
  map.createPane("dots").style.zIndex = 450;

  if (quiz.land) {
    L.geoJSON(quiz.land.map((c) => c.geo), {
      interactive: false,
      style: { color: "#b9b4a8", weight: 0.7, fillColor: quiz.landColor || "#f2efe9", fillOpacity: 1 },
    }).addTo(map);
  }

  let mode = quiz.modes[0];
  let region = quiz.startRegion || ALL;
  let active = [];
  let queue = [];
  let index = 0;
  let missed = false;
  let locked = false;
  let round = 0; // unieważnia opóźnione akcje po restarcie

  const items = new Map();
  for (const feature of quiz.features) items.set(feature.id, makeItem(feature));

  function makeItem(feature) {
    const group = L.featureGroup();
    const item = { feature, group, parts: [], arrows: [], state: "default" };

    if (feature.geo) {
      item.parts.push(L.geoJSON(feature.geo, { style: { weight: 1 } }).addTo(group));
    }
    if (feature.small) {
      item.dot = L.circleMarker(feature.small, { pane: "dots", radius: 7, weight: 2 }).addTo(group);
    }
    if (feature.point) {
      const radius = window.matchMedia("(pointer: coarse)").matches ? 11 : 9;
      item.dot = L.circleMarker(feature.point, { pane: "dots", radius, weight: 2 }).addTo(group);
    }
    for (const line of feature.lines || []) {
      item.parts.push(L.polyline(line, { weight: 5, lineCap: "round" }).addTo(group));
      item.arrows.push(makeArrow(line).addTo(group));
      // Szeroka niewidoczna linia, żeby łatwiej było trafić palcem.
      L.polyline(line, { weight: 24, opacity: 0 }).addTo(group);
    }

    group.on("click", () => onClick(item));
    group.addTo(map);
    return item;
  }

  function makeArrow(line) {
    const end = line[line.length - 1];
    const a = map.options.crs.project(L.latLng(line[line.length - 2]));
    const b = map.options.crs.project(L.latLng(end));
    const angle = (Math.atan2(a.y - b.y, b.x - a.x) * 180) / Math.PI;
    return L.marker(end, {
      interactive: false,
      keyboard: false,
      icon: L.divIcon({
        className: "arrow",
        iconSize: [22, 22],
        html: `<svg viewBox="-11 -11 22 22" style="transform:rotate(${angle}deg)"><path d="M-6-9 9 0-6 9z"/></svg>`,
      }),
    });
  }

  // Środek obiektu; dla państw z wyspami środek największej części.
  function centerOf({ feature, group }) {
    if (feature.point || feature.small) return L.latLng(feature.point || feature.small);
    if (!feature.geo) return L.latLng(feature.lines[0][Math.floor(feature.lines[0].length / 2)]);
    const { type, coordinates } = feature.geo;
    let best = group.getBounds();
    let size = 0;
    for (const polygon of type === "Polygon" ? [coordinates] : coordinates) {
      const bounds = L.latLngBounds(polygon[0].map(([lng, lat]) => [lat, lng]));
      const area = (bounds.getNorth() - bounds.getSouth()) * (bounds.getEast() - bounds.getWest());
      if (area > size) [size, best] = [area, bounds];
    }
    return best.getCenter();
  }

  function showOnMap(item) {
    const center = centerOf(item);
    if (!map.getBounds().contains(center)) map.panTo(center);
  }

  function paint(item, state) {
    item.state = state;
    const done = state === "correct" || state === "late";
    const off = !active.includes(item.feature);
    const color = done && item.feature.color ? item.feature.color : COLORS[state];

    for (const part of item.parts) {
      if (item.feature.lines) {
        part.setStyle({ color, opacity: state === "default" ? 0.8 : 1 });
      } else {
        part.setStyle({
          color: "#7d8899",
          weight: 1,
          fillColor: state === "default" ? (off ? "#d9d4c8" : "#f2efe9") : color,
          fillOpacity: state === "default" ? 1 : 0.85,
        });
      }
    }
    for (const arrow of item.arrows) {
      const el = arrow.getElement();
      if (el) el.style.color = color;
    }
    if (item.dot) {
      if (off) item.group.removeLayer(item.dot);
      else item.group.addLayer(item.dot);
      item.dot.setStyle({
        color: state === "default" ? "#3f4d66" : "#fff",
        fillColor: state === "default" ? "#e6eefc" : color,
        fillOpacity: item.feature.small && state === "default" ? 0.45 : 1,
      });
    }

    item.group.unbindTooltip();
    if (done) item.group.bindTooltip(item.feature.name, { sticky: true });
  }

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const isBlocked = () => locked || panel.isOver();
  const describe = (f) => (f.info ? `${f.name} (${f.info})` : f.name);

  function drawRegion() {
    active = quiz.features.filter((f) => region === ALL || f.region === region);
    for (const item of items.values()) paint(item, "default");
  }

  function restart() {
    const before = region;
    mode = quiz.modes.find((m) => m.label === $("mode").value);
    region = $("region").value || ALL;
    round += 1;
    locked = false;
    drawRegion();
    queue = shuffle(active);
    index = 0;
    ask();
    if (region !== before) fitRegion();
  }

  function fitRegion() {
    panel.layout();
    map.fitBounds((quiz.regions && quiz.regions[region]) || quiz.bounds, { animate: false });
  }

  function ask() {
    missed = false;
    const target = queue[index];
    if (!target) {
      panel.ask({ done: index, total: queue.length, label: "", name: "Koniec!" });
      panel.end({ won: true });
      return;
    }
    const flag = mode.show === "flag";
    panel.ask({
      done: index,
      total: queue.length,
      label: mode.prompt,
      name: mode.kind === "find" && !flag ? target[mode.show] : "",
      flag: flag && target.flag,
      input: mode.kind,
    });
    if (mode.highlight) {
      const item = items.get(target.id);
      paint(item, "selected");
      showOnMap(item);
    }
  }

  function succeed() {
    const target = queue[index];
    paint(items.get(target.id), missed ? "late" : "correct");
    if (!missed) panel.scoreFirstTry();
    index += 1;
    panel.say(`Dobrze! ${describe(target)}`, "good");
    ask();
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

  function flashWrong(item) {
    const current = round;
    paint(item, "wrong");
    window.setTimeout(() => {
      if (round === current && item.state === "wrong") paint(item, "default");
    }, 600);
  }

  function onClick(item) {
    if (isBlocked() || mode.kind !== "find" || !active.includes(item.feature)) return;
    const target = queue[index];
    const twins = target.twins || [];
    if (item.feature.id === target.id || twins.includes(item.feature.id)) {
      succeed();
    } else if (item.state === "default") {
      flashWrong(item);
      countMistake(`Nie, to ${item.feature.name}.`);
    }
  }

  function normalize(text) {
    return String(text)
      .toLowerCase()
      .replace(/ł/g, "l")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .replace(/\b(wojewodztwo|prad|stan)\b/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function accepted(feature) {
    if (mode.answer === "capital") return feature.capitals.map(normalize);
    const names = [feature.name, ...(feature.alt || [])];
    for (const id of feature.twins || []) names.push(items.get(id).feature.name);
    const out = [];
    for (const name of names) {
      out.push(name, name.replace(/\(.*?\)/g, ""));
      const inside = name.match(/\((.*?)\)/);
      if (inside) out.push(inside[1]);
    }
    return out.map(normalize);
  }

  function checkTyped(text) {
    if (isBlocked()) return;
    if (accepted(queue[index]).includes(normalize(text))) succeed();
    else if (!countMistake("Nie, spróbuj jeszcze raz.")) $("answerInput").select();
  }

  for (const choice of quiz.choices || []) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = choice.label;
    button.addEventListener("click", () => {
      if (isBlocked()) return;
      // Są tylko dwie możliwości, więc po błędzie od razu pokazujemy odpowiedź.
      if (queue[index].kind === choice.value) succeed();
      else giveUp("Nie.");
    });
    $("choices").append(button);
  }

  function showAnswer(prefix) {
    locked = true;
    const target = queue[index];
    const item = items.get(target.id);
    paint(item, "selected");
    showOnMap(item);
    const answer = mode.answer === "capital" ? `${target.name}: ${target.capital}` : describe(target);
    panel.say(`${prefix} Odpowiedź: ${answer}`.trim(), "bad");
  }

  // Pokazuje odpowiedź i po chwili przechodzi do następnego pytania.
  function giveUp(prefix) {
    if (isBlocked() || countMistake(prefix)) return;
    showAnswer(prefix);
    const item = items.get(queue[index].id);
    const current = round;
    window.setTimeout(() => {
      if (round !== current) return;
      locked = false;
      paint(item, "late");
      index += 1;
      ask();
    }, 2000);
  }

  function fillSelect(id, options) {
    const select = $(id);
    select.parentElement.hidden = options.length < 2;
    for (const label of options) select.add(new Option(label, label));
  }

  fillSelect("mode", quiz.modes.map((m) => m.label));
  fillSelect("region", quiz.regions ? [ALL, ...Object.keys(quiz.regions)] : []);
  if (quiz.regions) $("region").value = region;

  map.fitBounds(quiz.bounds, { animate: false });
  drawRegion();
  fitRegion();
  map.setMinZoom(Math.min(map.getBoundsZoom(quiz.bounds), map.getZoom()) - 0.5);
  map.setMaxBounds(L.latLngBounds(quiz.bounds).pad(0.4));
})();
