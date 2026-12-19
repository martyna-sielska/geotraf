// Wyszukiwarka na górze każdej strony. Szuka quizów i nazw, które w nich są.
// items: nazwa albo [nazwa, inne nazwy...]. Po dodaniu quizu dopisz go tutaj.
(() => {
  const QUIZZES = [
    { name: "Pasma górskie", url: "gory/index.html?typ=pasma", tags: "góry łańcuchy górskie", items: ["Kordyliery", "Andy", "Atlas (pasmo górskie)", "Góry Smocze", "Ruwenzori", "Zagros", "Kaukaz", "Karakorum", "Ałtaj", "Tienszan", "Himalaje", "Sichotealin", "Wielkie Góry Wododziałowe", "Góry Skandynawskie", "Harz", "Schwarzwald", "Wogezy", "Sudety", "Karpaty", "Alpy", "Pireneje", "Apeniny"] },
    { name: "Wulkany", url: "gory/index.html?typ=wulkany", tags: "góry", items: ["Mauna Loa", "Cotopaxi", "Pelee", "Hekla", "Meru", "Kilimandżaro", "Kluczewska Sopka", "Fudżi", "Krakatau", "Mayon", "Stromboli", "Wezuwiusz", "Etna"] },
    { name: "Góry i wulkany razem", url: "gory/index.html", tags: "", items: [] },
    { name: "Rzeki", url: "hydrografia/index.html?typ=rzeki", tags: "wody hydrografia hydrosfera", items: ["rzeka Duero", "rzeka Tag", "rzeka Ebro", "rzeka Gwadiana", "rzeka Loara", "rzeka Sekwana", "rzeka Rodan", "rzeka Tamiza", "rzeka Łaba", "rzeka Ren", "rzeka Dunaj", "rzeka Pad", "rzeka Tyber", "rzeka Dniestr", "rzeka Dniepr", "rzeka Wolga", "rzeka Niemen", "rzeka Wisła", "rzeka Odra", "rzeka Dźwina", "rzeka Onega", "rzeka Ural", "rzeka Oka", "rzeka Prypeć", "rzeka Tygrys", "rzeka Eufrat", "rzeka Indus", "rzeka Ganges", "rzeka Brahmaputra", "rzeka Mekong", "rzeka Jangcy", "rzeka Huang - ho (Żółta)", "rzeka Amur", "rzeka Lena", "rzeka Jenisej", "rzeka Ob z Irtyszem", "rzeka Nil", "rzeka Niger", "rzeka Zair", "rzeka Zambezi", "rzeka Limpopo", "rzeka Senegal", "rzeka Oranje", "rzeka Jukon", "rzeka Św. Wawrzyńca", "rzeka Missisipi", "rzeka Missouri", "rzeka Mackenzie", "rzeka Kolumbia", "rzeka Kolorado", "rzeka Rio Grande", "rzeka Orinoko", "rzeka Amazonka", "rzeka Paragwaj", "rzeka Darling"] },
    { name: "Jeziora", url: "hydrografia/index.html?typ=jeziora", tags: "wody hydrografia hydrosfera", items: ["jezioro Genewskie", "jezioro Bodeńskie", "jezioro Balaton", "jezioro Onega", "jezioro Ładoga", "jezioro Wetter", "jezioro Kaspijskie", "jezioro Bałchasz", "jezioro Aralskie", "jezioro Bajkal", "jezioro Czad", "jezioro Wiktorii", "jezioro Tanganika", "jezioro Niasa (Malawi)", "jezioro Niedźwiedzie", "jezioro Niewolnicze", "jezioro Górne", "jezioro Michigan", "jezioro Huron", "jezioro Ontario", "jezioro Titicaca", "jezioro Eyre"] },
    { name: "Morza", url: "hydrografia/index.html?typ=morza", tags: "wody hydrografia hydrosfera oceany", items: ["morze Azowskie", "morze Czarne", "morze Egejskie", "morze Jońskie", "morze Adriatyckie", "morze Śródziemne", "morze Irlandzkie", "morze Północne", "morze Bałtyckie", "morze Białe", "morze Barentsa", "morze Norweskie", "morze Tyrreńskie", "morze Wschodniosyberyjskie", "morze Czukockie", "morze Arktyczne", "morze Beringa", "morze Ochockie", "morze Japońskie", "morze Żółte", "morze Wschodnio-chińskie", "morze Południowochińskie", "morze Jawajskie", "morze Arabskie", "morze Celebes", "morze Czerwone", "morze Baffina", "morze Grenlandzkie", "morze Sargassowe", "morze Karaibskie", "morze Timor", "morze Koralowe", "morze Tasmana", "morze Arafura"] },
    { name: "Zatoki", url: "hydrografia/index.html?typ=zatoki", tags: "wody hydrografia hydrosfera", items: ["zatoka Fińska", "zatoka Biskajska", "zatoka Lwia", "zatoka Genueńska", "zatoka Ryska", "zatoka Perska", "zatoka Adeńska", "zatoka Omańska", "zatoka Bengalska", "zatoka Gwinejska", "zatoka Wielka Syrta", "zatoka Mała Syrta", "zatoka Kalifornijska", "zatoka Meksykańska", "zatoka Św. Wawrzyńca", "zatoka Hudsona", "Wielka Zatoka Australijska", "zatoka Karpentaria"] },
    { name: "Cieśniny", url: "hydrografia/index.html?typ=ciesniny", tags: "wody hydrografia hydrosfera kanały", items: ["cieśnina Bosfor", "cieśnina Dardanele", "cieśnina Gibraltarska", "cieśnina Belt", "cieśnina Sund", "cieśnina Ormuz", "cieśnina Koreańska", "cieśnina Beringa", "kanał Mozambicki", "cieśnina Hudsona", "cieśnina Magellana", "cieśnina Davisa", "cieśnina Torresa", "cieśnina Bassa", "cieśnina Cooka (Nowa Zelandia)"] },
    { name: "Rzeki, jeziora i morza razem", url: "hydrografia/index.html", tags: "wody hydrografia hydrosfera", items: [] },
    { name: "Prądy morskie", url: "prady-morskie/index.html", tags: "wody ciepłe zimne ocean", items: [["Prąd Zatokowy (Golfsztrom)", "Golfstrom", "Gulf Stream"], "Prąd Północnoatlantycki", "Prąd Norweski", "Prąd Północnorównikowy", "Prąd Południoworównikowy", "Prąd Brazylijski", "Prąd Gwinejski", ["Prąd Kuro Siwo", "Kuroshio", "Kurosiwo", "Kuro Shio"], "Prąd Północnopacyficzny", ["Prąd Alaski", "Alaskański"], "Prąd Wschodnioaustralijski", "Prąd Mozambicki", ["Prąd Agulhas (Igielny)", "Przylądka Igielnego"], "Prąd Labradorski", ["Prąd Wschodniogrenlandzki", "Grenlandzki"], "Prąd Kanaryjski", "Prąd Benguelski", "Prąd Falklandzki", ["Prąd Peruwiański (Humboldta)", "Humboldt"], "Prąd Kalifornijski", ["Prąd Oja Siwo (Kurylski)", "Oyashio", "Ojasiwo", "Oya Shio"], "Prąd Zachodnioaustralijski", ["Dryf Wiatrów Zachodnich (Prąd Antarktyczny)", "Antarktyczny Prąd Okołobiegunowy", "Wiatrów Zachodnich", "Prąd Wiatrów Zachodnich"]] },
    { name: "Flagi", url: "flagi/index.html", tags: "państwa kraje świat kontynenty", items: ["Afganistan", "Albania", "Algieria", "Andora", "Angola", ["Antigua i Barbuda", "Antigua"], "Arabia Saudyjska", "Argentyna", "Armenia", "Australia", "Austria", "Azerbejdżan", "Bahamy", "Bahrajn", "Bangladesz", "Barbados", "Belgia", "Belize", "Benin", "Bhutan", ["Białoruś", "Białoruś"], "Boliwia", "Botswana", ["Bośnia i Hercegowina", "Bośnia"], "Brazylia", "Brunei", "Burkina Faso", "Burundi", "Bułgaria", "Chile", "Chiny", "Chorwacja", "Cypr", "Czad", "Czarnogóra", ["Czechy", "Republika Czeska"], "Dania", ["Demokratyczna Republika Konga", "Kongo Demokratyczne", "DRK", "DR Konga"], "Dominika", ["Dominikana", "Republika Dominikańska"], "Dżibuti", "Egipt", "Ekwador", "Erytrea", "Estonia", ["Eswatini", "Suazi"], "Etiopia", "Fidżi", "Filipiny", "Finlandia", "Francja", "Gabon", "Gambia", "Ghana", "Grecja", "Grenada", "Gruzja", "Gujana", "Gwatemala", "Gwinea", "Gwinea Bissau", "Gwinea Równikowa", "Haiti", "Hiszpania", ["Holandia", "Niderlandy"], "Honduras", "Indie", "Indonezja", "Irak", "Iran", "Irlandia", "Islandia", "Izrael", "Jamajka", "Japonia", "Jemen", "Jordania", "Kambodża", "Kamerun", "Kanada", "Katar", "Kazachstan", "Kenia", "Kirgistan", "Kiribati", "Kolumbia", "Komory", ["Kongo", "Republika Konga"], "Korea Południowa", "Korea Północna", "Kostaryka", "Kuba", "Kuwejt", "Laos", "Lesotho", "Liban", "Liberia", "Libia", "Liechtenstein", "Litwa", "Luksemburg", ["Macedonia Północna", "Macedonia"], "Madagaskar", "Malawi", "Malediwy", "Malezja", "Mali", "Malta", "Maroko", "Mauretania", "Mauritius", "Meksyk", "Mikronezja", "Mjanma (Birma)", "Monako", "Mongolia", "Mozambik", "Mołdawia", "Namibia", "Nauru", "Nepal", "Niemcy", "Niger", "Nigeria", "Nikaragua", "Norwegia", "Nowa Zelandia", "Oman", "Pakistan", "Palau", "Palestyna", "Panama", "Papua-Nowa Gwinea", "Paragwaj", "Peru", "Polska", "Portugalia", ["Republika Południowej Afryki", "RPA", "Południowa Afryka"], ["Republika Zielonego Przylądka", "Wyspy Zielonego Przylądka", "Cabo Verde"], ["Republika Środkowoafrykańska", "RŚA"], "Rosja", "Rumunia", "Rwanda", ["Saint Kitts i Nevis", "Saint Kitts"], "Saint Lucia", ["Saint Vincent i Grenadyny", "Saint Vincent"], "Salwador", "Samoa", "San Marino", "Senegal", "Serbia", "Seszele", "Sierra Leone", "Singapur", "Somalia", "Sri Lanka", ["Stany Zjednoczone", "USA", "Stany Zjednoczone Ameryki"], "Sudan", "Sudan Południowy", "Surinam", "Syria", "Szwajcaria", "Szwecja", "Słowacja", "Słowenia", "Tadżykistan", "Tajlandia", "Tanzania", ["Timor Wschodni", "Timor"], "Togo", "Tonga", ["Trynidad i Tobago", "Trynidad"], "Tunezja", "Turcja", "Turkmenistan", "Tuvalu", "Uganda", "Ukraina", "Urugwaj", "Uzbekistan", "Vanuatu", ["Watykan", "Państwo Watykańskie"], "Wenezuela", ["Wielka Brytania", "Zjednoczone Królestwo", "Anglia"], "Wietnam", ["Wybrzeże Kości Słoniowej", "WKS"], "Wyspy Marshalla", "Wyspy Salomona", ["Wyspy Świętego Tomasza i Książęca", "Wyspy Świętego Tomasza"], "Węgry", "Włochy", "Zambia", "Zimbabwe", ["Zjednoczone Emiraty Arabskie", "ZEA", "Emiraty"], "Łotwa"] },
    { name: "Słynne miejsca", url: "slynne-miejsca/index.html", tags: "zabytki budowle cuda", items: ["Wieża Eiffla", "Mont-Saint-Michel", "Big Ben", "Stonehenge", "Koloseum", "Krzywa Wieża w Pizie", "Sagrada Família", "Akropol", "Santoryn", "Brama Brandenburska", "Zamek Neuschwanstein", "Wawel", "Sobór Wasyla Błogosławionego", "Hagia Sophia", "Petra", "Al-Kaba w Mekce", "Burdż Chalifa", "Tadż Mahal", "Pałac Potala", "Wielki Mur Chiński", "Terakotowa Armia", "Angkor Wat", "Zatoka Ha Long", "Petronas Towers", "Borobudur", "Piramidy w Gizie", "Timbuktu", "Wodospady Wiktorii", "Góra Stołowa", "Statua Wolności", "Wodospad Niagara", "Wielki Kanion", "Golden Gate", "Park Yellowstone", "Mount Rushmore", "Chichén Itzá", "Machu Picchu", "Salar de Uyuni", "Pomnik Chrystusa Zbawiciela", "Wodospady Iguazú", "Wyspy Galapagos", "Posągi moai na Wyspie Wielkanocnej", "Uluru", "Opera w Sydney", "Wielka Rafa Koralowa"] },
    { name: "Województwa", url: "wojewodztwa/index.html", tags: "polska stolice miasta", items: [["dolnośląskie", "Wrocław"], ["kujawsko-pomorskie", "Bydgoszcz", "Toruń"], ["lubelskie", "Lublin"], ["lubuskie", "Gorzów Wielkopolski", "Zielona Góra", "Gorzów"], ["mazowieckie", "Warszawa"], ["małopolskie", "Kraków"], ["opolskie", "Opole"], ["podkarpackie", "Rzeszów"], ["podlaskie", "Białystok"], ["pomorskie", "Gdańsk"], ["warmińsko-mazurskie", "Olsztyn"], ["wielkopolskie", "Poznań"], ["zachodniopomorskie", "Szczecin"], ["łódzkie", "Łódź"], ["śląskie", "Katowice"], ["świętokrzyskie", "Kielce"]] },
    { name: "Stany USA", url: "stany-usa/index.html", tags: "ameryka stany zjednoczone", items: ["Alabama", "Alaska", "Arizona", "Arkansas", "Connecticut", ["Dakota Południowa", "South Dakota", "Południowa Dakota"], ["Dakota Północna", "North Dakota", "Północna Dakota"], "Delaware", ["Floryda", "Florida"], "Georgia", ["Hawaje", "Hawaii"], "Idaho", "Illinois", "Indiana", "Iowa", ["Kalifornia", "California"], "Kansas", ["Karolina Południowa", "South Carolina", "Południowa Karolina"], ["Karolina Północna", "North Carolina", "Północna Karolina"], "Kentucky", ["Kolorado", "Colorado"], ["Luizjana", "Louisiana"], "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", ["Missisipi", "Mississippi"], "Missouri", "Montana", "Nebraska", "Nevada", ["New Hampshire", "Nowe Hampshire"], ["New Jersey", "Nowe Jersey"], ["Nowy Jork", "New York"], ["Nowy Meksyk", "New Mexico"], "Ohio", "Oklahoma", "Oregon", ["Pensylwania", "Pennsylvania", "Pensylvania"], "Rhode Island", ["Teksas", "Texas"], "Tennessee", "Utah", "Vermont", ["Waszyngton", "Washington"], ["Wirginia", "Virginia"], ["Wirginia Zachodnia", "West Virginia", "Zachodnia Wirginia"], "Wisconsin", "Wyoming"] },
  ];

  const MAX_RESULTS = 8;
  const root = new URL(".", document.currentScript.src);
  const box = document.getElementById("search");

  box.innerHTML = `
    <input class="search__input" type="search" placeholder="Szukaj quizu lub nazwy" aria-label="Szukaj quizu lub nazwy"
      role="combobox" aria-expanded="false" aria-controls="search-results" aria-autocomplete="list" autocomplete="off" />
    <div class="search__results" id="search-results" role="listbox" aria-label="Wyniki" hidden></div>`;
  const input = box.querySelector("input");
  const list = box.querySelector(".search__results");
  let selected = -1;

  const normalize = (text) =>
    text
      .toLowerCase()
      .replace(/ł/g, "l")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  // 0 = początek nazwy, 1 = początek słowa, 2 = środek słowa, -1 = brak
  function rank(text, query) {
    const at = ` ${normalize(text)}`.indexOf(` ${query}`);
    if (at === 0) return 0;
    if (at > 0) return 1;
    return query.length > 2 && normalize(text).includes(query) ? 2 : -1;
  }

  function find(query) {
    if (!query) return QUIZZES.map((quiz) => ({ quiz, title: quiz.name, note: "" }));
    const found = [];
    for (const quiz of QUIZZES) {
      const own = rank(quiz.name, query);
      if (own >= 0) found.push({ quiz, title: quiz.name, note: "quiz", score: own });
      else if (rank(quiz.tags, query) >= 0) found.push({ quiz, title: quiz.name, note: "quiz", score: 2.5 });

      for (const item of quiz.items) {
        // Pokazujemy znalezioną nazwę, a nie główną, żeby nie zdradzać odpowiedzi (np. Toruń).
        const [best] = []
          .concat(item)
          .map((name) => ({ name, score: rank(name, query) }))
          .filter((match) => match.score >= 0)
          .sort((x, y) => x.score - y.score);
        if (best) found.push({ quiz, title: best.name, note: `w quizie: ${quiz.name}`, score: best.score + 0.5 });
      }
    }
    return found.sort((a, b) => a.score - b.score).slice(0, MAX_RESULTS);
  }

  function select(index) {
    const options = [...list.querySelectorAll("a")];
    selected = options.length ? (index + options.length) % options.length : -1;
    options.forEach((option, i) => option.setAttribute("aria-selected", String(i === selected)));
    if (selected >= 0) {
      input.setAttribute("aria-activedescendant", options[selected].id);
      options[selected].scrollIntoView({ block: "nearest" });
    } else {
      input.removeAttribute("aria-activedescendant");
    }
  }

  function open() {
    const query = normalize(input.value);
    const results = find(query);
    list.replaceChildren(
      ...results.map(({ quiz, title, note }, i) => {
        const link = document.createElement("a");
        link.id = `search-result-${i}`;
        link.href = new URL(quiz.url, root);
        link.tabIndex = -1;
        link.setAttribute("role", "option");
        const strong = document.createElement("strong");
        strong.textContent = title;
        const small = document.createElement("span");
        small.textContent = note;
        link.append(strong, small);
        return link;
      })
    );
    if (!results.length) list.textContent = "Nic nie znaleziono.";
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    select(query && results.length ? 0 : -1);
    if (!query) selected = -1;
  }

  function close() {
    list.hidden = true;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
  }

  input.addEventListener("focus", open);
  input.addEventListener("input", open);
  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (list.hidden) open();
      else select(event.key === "ArrowDown" ? selected + 1 : Math.max(selected, 0) - 1);
    } else if (event.key === "Enter") {
      const option = list.querySelectorAll("a")[selected];
      if (!list.hidden && option) option.click();
    } else if (event.key === "Escape") {
      close();
    }
  });
  document.addEventListener("pointerdown", (event) => {
    if (!box.contains(event.target)) close();
  });
  box.addEventListener("focusout", (event) => {
    // Kliknięcie wyniku nie może zamknąć listy, zanim link zadziała.
    if (event.relatedTarget && !box.contains(event.relatedTarget)) close();
  });
})();
