// Wspólny panel quizów: ekran startowy z opcjami, pasek z pytaniem, licznik pomyłek i wynik.
// Strona podaje w <header class="topbar"> tytuł <h1>, opis <p> i (opcjonalnie) <div id="options">.
//   const panel = createPanel({ start, reveal, submit, resize });
//   start()      nowa gra (opcje są już wybrane)
//   reveal()     kliknięto "Pokaż odpowiedź"
//   submit(text) wpisano odpowiedź
//   resize()     zmienił się rozmiar mapy
window.createPanel = (hooks) => {
  const LIMITS = [
    { value: "0", label: "Zero", hint: "Pierwsza pomyłka kończy grę." },
    { value: "3", label: "3 pomyłki", hint: "Możesz pomylić się 3 razy, czwarta pomyłka kończy grę." },
    { value: "5", label: "5 pomyłek", hint: "Możesz pomylić się 5 razy, szósta pomyłka kończy grę." },
    { value: "brak", label: "Bez liczenia", hint: "Grasz do końca, pomyłki nie są liczone." },
  ];
  const STORAGE_KEY = "geotraf-pomylki";

  const topbar = document.querySelector(".topbar");
  const main = document.querySelector("main");
  const title = topbar.querySelector("h1");
  const intro = topbar.querySelector("p");
  const options = document.getElementById("options");

  topbar.insertAdjacentHTML("beforeend", `
    <div class="topbar__controls">
      <button id="reveal" type="button" aria-label="Pokaż odpowiedź"><span class="long">Pokaż odpowiedź</span><span class="short">Odpowiedź</span></button>
      <button id="restart" type="button">Restart</button>
      <button id="settings" type="button">Opcje</button>
      <button id="fullscreen" type="button">Powiększ</button>
    </div>
    <div class="topbar__question">
      <div class="prompt">
        <span id="promptLabel" class="prompt__label"></span>
        <strong id="currentName"></strong>
        <img id="flag" class="flag" alt="Flaga do odgadnięcia" hidden />
      </div>
      <form id="answerForm" class="answer" autocomplete="off" hidden>
        <input id="answerInput" class="answer__input" type="text" aria-label="Odpowiedź" placeholder="Wpisz odpowiedź" autocapitalize="off" autocorrect="off" spellcheck="false" />
        <button type="submit">Sprawdź</button>
      </form>
      <div id="choices" class="choices" hidden></div>
    </div>
    <div class="stats">
      <span>Pytania <strong id="progress"></strong></span>
      <span id="mistakes">Pomyłki <strong></strong></span>
    </div>
    <p id="feedback" class="feedback" aria-live="polite"></p>
    <div class="bar" aria-hidden="true"><div id="bar"></div></div>`);

  document.body.insertAdjacentHTML("beforeend", `
    <div id="overlay" class="overlay">
      <form id="startCard" class="card">
        <h2></h2>
        <div id="startOptions"></div>
        <fieldset class="limits">
          <legend>Ile pomyłek możesz zrobić?</legend>
          <div class="limits__list">
            ${LIMITS.map((l) => `<label><input type="radio" name="limit" value="${l.value}" /><span>${l.label}</span></label>`).join("")}
          </div>
          <p id="limitHint" aria-live="polite"></p>
        </fieldset>
        <div class="card__buttons">
          <button type="submit" class="primary">Zacznij grę</button>
          <button id="back" type="button" hidden>Wróć do gry</button>
        </div>
      </form>
      <section id="endCard" class="card" aria-labelledby="endTitle" hidden>
        <h2 id="endTitle"></h2>
        <p id="endText"></p>
        <div id="endReview"><h3>Do powtórki</h3><p></p></div>
        <div class="card__buttons">
          <button id="again" type="button" class="primary">Zagraj jeszcze raz</button>
          <button id="change" type="button">Zmień opcje</button>
          <button id="showMap" type="button">Zobacz mapę</button>
        </div>
      </section>
    </div>`);

  const $ = (id) => document.getElementById(id);
  const startCard = $("startCard");
  startCard.querySelector("h2").textContent = title.textContent;
  $("startOptions").append(intro);
  if (options) $("startOptions").append(options);

  let limit = 3; // null = bez liczenia
  let mistakes = 0;
  let firstTry = 0;
  let done = 0;
  let total = 0;
  let started = false;
  let over = true;
  let endTimer = 0;
  let saved = [];
  const review = new Set();

  // --- Opcje ---

  function readLimit() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null; // przeglądarka blokuje zapisywanie
    }
  }

  function writeLimit(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // bez zapisu wybór działa tylko na tej stronie
    }
  }

  const controls = () => [...startCard.querySelectorAll("input, select")];
  const chosenLimit = () => LIMITS.find((l) => l.value === startCard.elements.limit.value);

  function showHint() {
    const extra = chosenLimit().value === "brak" ? "" : " Pokazanie odpowiedzi też jest pomyłką.";
    $("limitHint").textContent = chosenLimit().hint + extra;
  }

  const stored = readLimit();
  startCard.elements.limit.value = LIMITS.some((l) => l.value === stored) ? stored : "3";
  startCard.addEventListener("change", showHint);
  showHint();

  // --- Okna nad mapą ---

  function openCard(card) {
    startCard.hidden = card !== startCard;
    $("endCard").hidden = card === startCard;
    $("overlay").hidden = false;
    $("overlay").scrollTop = 0;
    topbar.inert = true;
    main.inert = true;
    window.scrollTo(0, 0);
    document.body.classList.add("has-overlay");
    card.querySelector(".primary").focus({ preventScroll: true });
  }

  function closeCard() {
    $("overlay").hidden = true;
    topbar.inert = false;
    main.inert = false;
    document.body.classList.remove("has-overlay");
  }

  function openSettings() {
    saved = controls().map((el) => [el, el.value, el.checked]);
    $("back").hidden = over;
    openCard(startCard);
  }

  // Wyjście bez zaczynania nowej gry przywraca opcje, z którymi trwa obecna.
  function backToGame() {
    for (const [el, value, checked] of saved) {
      if (el.type === "radio" || el.type === "checkbox") el.checked = checked;
      else el.value = value;
    }
    showHint();
    closeCard();
  }

  function start() {
    window.clearTimeout(endTimer);
    const { value } = chosenLimit();
    limit = value === "brak" ? null : Number(value);
    writeLimit(value);
    mistakes = 0;
    firstTry = 0;
    review.clear();
    over = false;
    $("reveal").disabled = false;
    if (started) say(""); // przy pierwszej grze zostaje ewentualny komunikat o mapie
    started = true;
    closeCard();
    hooks.start();
    layout();
  }

  // --- Przebieg gry ---

  function updateStats() {
    $("progress").textContent = `${done}/${total}`;
    $("bar").style.width = `${total ? (done / total) * 100 : 0}%`;
    $("mistakes").hidden = limit === null;
    $("mistakes").lastElementChild.textContent = `${mistakes}/${limit}`;
    $("mistakes").classList.toggle("is-last", limit !== null && mistakes >= limit);
  }

  // Pokazuje kolejne pytanie. input: "type" (pole tekstowe), "choice" (przyciski) albo nic.
  function ask(question) {
    done = question.done;
    total = question.total;
    $("promptLabel").textContent = question.label;
    $("currentName").textContent = question.name || "";
    $("flag").hidden = !question.flag;
    if (question.flag) $("flag").src = question.flag;
    $("answerForm").hidden = question.input !== "type";
    $("choices").hidden = question.input !== "choice";
    if (question.input === "type") {
      $("answerInput").value = "";
      $("answerInput").focus({ preventScroll: true });
    }
    updateStats();
  }

  // tone: "good", "bad" albo nic
  function say(text, tone = "") {
    $("feedback").textContent = text;
    $("feedback").dataset.tone = tone;
  }

  // Zapisuje pomyłkę. Zwraca true, gdy limit jest przekroczony i gra się kończy.
  function mistake(name) {
    review.add(name);
    if (limit !== null && mistakes >= limit) {
      over = true;
      $("reveal").disabled = true;
      return true;
    }
    mistakes += 1;
    updateStats();
    return false;
  }

  // Kończy grę; wynik pojawia się po chwili, żeby było widać ostatnią odpowiedź.
  function end({ won, delay = 1000 }) {
    over = true;
    $("reveal").disabled = true;
    window.clearTimeout(endTimer);
    endTimer = window.setTimeout(() => {
      $("answerForm").hidden = true;
      $("choices").hidden = true;
      $("flag").hidden = true;
      $("promptLabel").textContent = "";
      $("currentName").textContent = "Koniec gry";

      if (limit === null) {
        $("endTitle").textContent = "Koniec quizu!";
        $("endText").textContent = `Wszystkie pytania za Tobą (${total}).`;
      } else {
        const reason = won ? "" : limit ? "Limit pomyłek przekroczony. " : "To była pomyłka. ";
        $("endTitle").textContent = !won ? "Koniec gry" : review.size ? "Koniec quizu!" : "Brawo, bez pomyłki!";
        $("endText").textContent = `${reason}Za pierwszym razem: ${firstTry} z ${total}.`;
      }
      $("endReview").hidden = limit === null || !review.size;
      $("endReview").lastElementChild.textContent = [...review].join(", ");
      // Gdy ktoś zdążył otworzyć opcje, nie zabieramy mu ich.
      if ($("overlay").hidden) openCard($("endCard"));
      else $("back").hidden = true;
    }, delay);
  }

  // --- Rozmiar ---

  function layout() {
    const height = Math.ceil(topbar.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--topbar-h", `${height}px`);
    if (started) hooks.resize();
  }

  function toggleFullscreen() {
    const on = document.body.classList.toggle("fullscreen");
    $("fullscreen").textContent = on ? "Pomniejsz" : "Powiększ";
    layout();
  }

  startCard.addEventListener("submit", (event) => {
    event.preventDefault();
    start();
  });
  $("answerForm").addEventListener("submit", (event) => {
    event.preventDefault();
    if (over) return;
    if ($("answerInput").value.trim()) hooks.submit($("answerInput").value);
    else say("Wpisz odpowiedź.");
  });
  $("back").addEventListener("click", backToGame);
  $("again").addEventListener("click", start);
  $("change").addEventListener("click", openSettings);
  $("showMap").addEventListener("click", closeCard);
  $("restart").addEventListener("click", start);
  $("settings").addEventListener("click", openSettings);
  $("reveal").addEventListener("click", () => hooks.reveal());
  $("fullscreen").addEventListener("click", toggleFullscreen);
  window.addEventListener("resize", layout);
  new ResizeObserver(layout).observe(topbar);

  layout();
  openSettings();

  return {
    ask,
    say,
    mistake,
    end,
    layout,
    scoreFirstTry: () => { firstTry += 1; },
    isOver: () => over,
  };
};
