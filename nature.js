(function () {
"use strict";
const natureLocales = {
  cs: {
    documentTitle: "Poznávej přírodu s Milanem | Milan Kureš",
    description: "Pexeso, poznávačka zvířat a míst a zajímavosti z fotografií Milana Kureše.",
    skipLink: "Přejít na obsah", brandSubtitle: "BIRD & NATURE PHOTOGRAPHER",
    mainNavLabel: "Hlavní navigace", languageLabel: "Zvolit jazyk",
    menuOpenLabel: "Otevřít menu", menuCloseLabel: "Zavřít menu",
    navHome: "Úvod", navGallery: "Galerie", navAtlas: "Ptačí atlas", navNature: "Poznávej přírodu", navAbout: "O mně",
    footerCredit: "Web vytvořil a spravuje Daniel Kureš", backHome: "Zpět na úvod",
    title: "Poznávej přírodu", titleWith: "s Milanem",
    intro: "Od ledňáčka u českých řek až po horské gorily v Ugandě. Prozkoumej přírodu na mých fotkách.",
    heroCaption: "Meandr Vltavy", activityLabel: "Co chceš vyzkoušet?",
    memoryTab: "Pexeso", quizTab: "Poznávačka", factsTab: "Zajímavosti",
    memoryTitle: "Najdi dvojice", memoryIntro: "Otáčej po dvou kartách a hledej stejné fotografie.",
    newGame: "Nová hra", cardsLabel: "Karty pexesa", pairs: "Dvojice {n}/{total}", turns: "Tahy {n}",
    card: "Karta {n}", hiddenCard: "rubem nahoru", matchedCard: "nalezená dvojice",
    firstCard: "Otoč první kartu.", secondCard: "{name}. Otoč druhou kartu.",
    pairFound: "Nalezená dvojice. {name}.", pairMissed: "{name}. Zkus další dvojici.",
    memoryComplete: "Všechny dvojice máš za {n} tahů!",
    quizTitle: "Poznávačka z fotek", quizIntro: "Vyber si zvířata nebo místa z Milanových cest.",
    quizModes: "Téma poznávačky", animals: "Zvířata", places: "Místa", who: "Kdo je na fotografii?",
    progress: "Otázka {n}/{total} · Správně {score}", result: "Výsledek", score: "Správné odpovědi {score}/{total}",
    next: "Další otázka", results: "Zobrazit výsledek", retry: "Zkusit znovu",
    correct: "Správně!", incorrect: "Správná odpověď: {name}.",
    factsTitle: "Za fotografií", factsIntro: "Drobné zajímavosti o zvířatech a místech z poznávačky.",
    source: "Zdroj: {name}", sourceLabel: "Zdroj k fotografii {name}: {source}", items: {}
  },
  de: {
    documentTitle: "Natur entdecken mit Milan | Milan Kureš",
    description: "Foto-Memory, Tier- und Ortsquiz und Wissenswertes zu den Naturfotos von Milan Kureš.",
    skipLink: "Zum Inhalt springen", brandSubtitle: "BIRD & NATURE PHOTOGRAPHER",
    mainNavLabel: "Hauptnavigation", languageLabel: "Sprache wählen",
    menuOpenLabel: "Menü öffnen", menuCloseLabel: "Menü schließen",
    navHome: "Start", navGallery: "Galerie", navAtlas: "Vogelatlas", navNature: "Natur entdecken", navAbout: "Über mich",
    footerCredit: "Website erstellt und betreut von Daniel Kureš", backHome: "Zur Startseite",
    title: "Natur entdecken", titleWith: "mit Milan",
    intro: "Vom Eisvogel an tschechischen Flüssen bis zu den Berggorillas in Uganda. Entdecke die Natur auf meinen Fotos.",
    heroCaption: "Mäander der Moldau", activityLabel: "Was möchtest du ausprobieren?",
    memoryTab: "Memory", quizTab: "Fotoquiz", factsTab: "Wissenswertes",
    memoryTitle: "Finde die Paare", memoryIntro: "Decke jeweils zwei Karten auf und finde die gleichen Fotos.",
    newGame: "Neues Spiel", cardsLabel: "Memory-Karten", pairs: "Paare {n}/{total}", turns: "Züge {n}",
    card: "Karte {n}", hiddenCard: "verdeckt", matchedCard: "gefundenes Paar",
    firstCard: "Decke die erste Karte auf.", secondCard: "{name}. Decke die zweite Karte auf.",
    pairFound: "Paar gefunden. {name}.", pairMissed: "{name}. Versuche ein anderes Paar.",
    memoryComplete: "Alle Paare in {n} Zügen gefunden!",
    quizTitle: "Das Fotoquiz", quizIntro: "Wähle Tiere oder Orte von Milans Reisen.",
    quizModes: "Thema des Fotoquiz", animals: "Tiere", places: "Orte", who: "Wer ist auf dem Foto zu sehen?",
    progress: "Frage {n}/{total} · Richtig {score}", result: "Ergebnis", score: "Richtige Antworten {score}/{total}",
    next: "Nächste Frage", results: "Ergebnis anzeigen", retry: "Noch einmal",
    correct: "Richtig!", incorrect: "Die richtige Antwort: {name}.",
    factsTitle: "Hinter dem Foto", factsIntro: "Wissenswertes über die Tiere und Orte aus dem Fotoquiz.",
    source: "Quelle: {name}", sourceLabel: "Quelle zum Foto {name}: {source}",
    items: {
      "Ledňáček říční": {name: "Eisvogel", alt: "Ein blauer Vogel mit orangefarbener Brust und langem spitzem Schnabel sitzt auf einem Ast.", fact: "Er lauert über dem Wasser auf kleine Fische. Entdeckt er einen, stürzt er sich ins Wasser.", distractors: ["Kleiber", "Wasseramsel"]},
      "Sýkora modřinka": {name: "Blaumeise", alt: "Ein kleiner gelber Vogel mit blauem Scheitel sitzt auf einem bemoosten Ast.", fact: "Achte auf den blauen Scheitel und die weißen Wangen. Ein dunkler Streifen verläuft über das Auge.", distractors: ["Kohlmeise", "Tannenmeise"]},
      "Myška drobná": {name: "Zwergmaus", alt: "Ein kleines braunes Nagetier hält sich zwischen dünnen Halmen fest.", fact: "Hoch zwischen Halmen baut sie ein kugelförmiges Grasnest. Ihr Greifschwanz hilft ihr beim Klettern.", distractors: ["Waldmaus", "Feldmaus"]},
      "Otakárek fenyklový": {name: "Schwalbenschwanz", alt: "Ein gelber Schmetterling mit schwarzer Zeichnung hat schmale Fortsätze an den Hinterflügeln.", fact: "An den Hinterflügeln trägt er zwei schmale Fortsätze. Bei geöffneten Flügeln sind sie gut zu erkennen.", distractors: ["Tagpfauenauge", "Zitronenfalter"], sourceName: "Studie in Ecology and Evolution"},
      "Kahau nosatý": {name: "Nasenaffe", alt: "Ein Affe mit auffallend langer Nase sitzt auf einem Ast im tropischen Wald.", fact: "In freier Wildbahn lebt er nur auf Borneo. Ausgewachsene Männchen haben eine deutlich größere Nase als Weibchen.", distractors: ["Borneo-Orang-Utan", "Javaneraffe"]},
      "Gorila horská": {name: "Berggorilla", alt: "Ein junger Menschenaffe mit dunklem Fell sitzt vor einem erwachsenen Tier im Wald.", fact: "Berggorillas leben in zwei getrennten Gebieten: im Virunga-Gebirge und im Gebiet des Bwindi-Waldes in Uganda.", distractors: ["Schimpanse", "Sumatra-Orang-Utan"]},
      "Meandr Vltavy": {name: "Mäander der Moldau", alt: "Ein Fluss bildet eine weite Schleife um einen bewaldeten Landvorsprung.", question: "Wie nennt man eine solche Flussschleife?", answer: "Mäander", distractors: ["Nebenfluss", "Zusammenfluss"], fact: "An der Außenseite einer Flussschleife wird das Ufer meist abgetragen. An der Innenseite lagern sich Sand und andere Sedimente ab."},
      "České Švýcarsko": {name: "Böhmische Schweiz", alt: "Blick von einem Felsen in ein bewaldetes Tal.", question: "Wo liegt diese Landschaft aus Sandsteinfelsen und Wäldern?", distractors: ["Altvatergebirge", "Pollauer Berge"], fact: "Durch Verwitterung entstanden im Sandstein Felstürme, Felswände und andere Formen.", sourceName: "Nationalparkverwaltung Böhmische Schweiz"},
      "Ostrov Runde": {name: "Insel Runde", alt: "Ein Fotograf sitzt mit einem Teleobjektiv auf einer Felsklippe über dem blauen Meer.", location: "Norwegen", question: "In welchem Land liegt die Insel Runde?", answer: "Norwegen", distractors: ["Dänemark", "Portugal"], fact: "An den grünen Hängen der Insel brüten Papageitaucher. Sie graben Höhlen im Gras und legen dort ihre Eier."}
    }
  },
  en: {
    documentTitle: "Explore nature with Milan | Milan Kureš",
    description: "Photo matching, animal and place quizzes and nature facts from Milan Kureš's photographs.",
    skipLink: "Skip to content", brandSubtitle: "BIRD & NATURE PHOTOGRAPHER",
    mainNavLabel: "Main navigation", languageLabel: "Choose a language",
    menuOpenLabel: "Open menu", menuCloseLabel: "Close menu",
    navHome: "Home", navGallery: "Gallery", navAtlas: "Bird atlas", navNature: "Explore nature", navAbout: "About me",
    footerCredit: "Website created and maintained by Daniel Kureš", backHome: "Back to home",
    title: "Explore nature", titleWith: "with Milan",
    intro: "From kingfishers by Czech rivers to mountain gorillas in Uganda. Explore nature through my photographs.",
    heroCaption: "Vltava meander", activityLabel: "What would you like to try?",
    memoryTab: "Matching game", quizTab: "Photo quiz", factsTab: "Nature facts",
    memoryTitle: "Find the pairs", memoryIntro: "Turn over two cards at a time and find the matching photographs.",
    newGame: "New game", cardsLabel: "Matching cards", pairs: "Pairs {n}/{total}", turns: "Turns {n}",
    card: "Card {n}", hiddenCard: "face down", matchedCard: "matched pair",
    firstCard: "Turn over the first card.", secondCard: "{name}. Turn over the second card.",
    pairFound: "Pair found. {name}.", pairMissed: "{name}. Try another pair.",
    memoryComplete: "All pairs found in {n} turns!",
    quizTitle: "The photo quiz", quizIntro: "Choose animals or places from Milan's travels.",
    quizModes: "Photo quiz topic", animals: "Animals", places: "Places", who: "Who is in the photograph?",
    progress: "Question {n}/{total} · Correct {score}", result: "Result", score: "Correct answers {score}/{total}",
    next: "Next question", results: "Show result", retry: "Try again",
    correct: "Correct!", incorrect: "The correct answer: {name}.",
    factsTitle: "Behind the photograph", factsIntro: "A few facts about the animals and places in the photo quiz.",
    source: "Source: {name}", sourceLabel: "Source for the photograph {name}: {source}",
    items: {
      "Ledňáček říční": {name: "Common kingfisher", alt: "A blue bird with an orange breast and a long pointed beak sits on a branch.", fact: "It watches for small fish from above the water. When it spots one, it dives in to catch it.", distractors: ["Eurasian nuthatch", "White-throated dipper"]},
      "Sýkora modřinka": {name: "Eurasian blue tit", alt: "A small yellow bird with a blue crown sits on a mossy branch.", fact: "Look for its blue crown and white cheeks. A dark stripe runs across its eye.", distractors: ["Great tit", "Coal tit"]},
      "Myška drobná": {name: "Eurasian harvest mouse", alt: "A tiny brown rodent clings to thin grass stems.", fact: "It weaves a round nest from grass high among the stems. Its prehensile tail helps it climb.", distractors: ["Wood mouse", "Common vole"]},
      "Otakárek fenyklový": {name: "Old World swallowtail", alt: "A yellow butterfly with black markings has narrow tails on its hindwings.", fact: "It has two narrow tails on its hindwings. They are easy to see when it opens its wings.", distractors: ["European peacock", "Common brimstone"], sourceName: "Study in Ecology and Evolution"},
      "Kahau nosatý": {name: "Proboscis monkey", alt: "A monkey with a notably long nose sits on a branch in a tropical forest.", fact: "In the wild, it lives only on Borneo. Adult males have much larger noses than females.", distractors: ["Bornean orangutan", "Long-tailed macaque"]},
      "Gorila horská": {name: "Mountain gorilla", alt: "A young dark-furred ape sits in front of an adult in a forest.", fact: "Mountain gorillas live in two separate areas: the Virunga Mountains and the area around Uganda's Bwindi forest.", distractors: ["Chimpanzee", "Sumatran orangutan"]},
      "Meandr Vltavy": {name: "Vltava meander", alt: "A river forms a broad loop around a wooded headland.", question: "What is this kind of river bend called?", answer: "Meander", distractors: ["Tributary", "Confluence"], fact: "On the outside of a bend, a river usually erodes its bank. On the inside, it deposits sand and other sediment."},
      "České Švýcarsko": {name: "Bohemian Switzerland", alt: "A view from a rocky lookout into a wooded valley.", question: "Where is this landscape of sandstone cliffs and forests?", distractors: ["Jeseníky Mountains", "Pálava Hills"], fact: "Weathering has shaped the sandstone into rock towers, cliffs and other formations.", sourceName: "Bohemian Switzerland National Park Administration"},
      "Ostrov Runde": {name: "Runde island", alt: "A photographer sits with a telephoto lens on a rocky cliff above the blue sea.", location: "Norway", question: "In which country is Runde island?", answer: "Norway", distractors: ["Denmark", "Portugal"], fact: "Atlantic puffins nest on the island's green slopes. They dig burrows in the grass and lay their eggs inside."}
    }
  }
};

const animals = [
  {
    name: "Ledňáček říční",
    latin: "Alcedo atthis",
    image: "lednacek.webp",
    alt: "Modrý pták s oranžovou hrudí a dlouhým špičatým zobákem sedí na větvi.",
    fact: "Na drobné ryby číhá nad hladinou. Když nějakou zahlédne, vrhne se za ní do vody.",
    source: ["Hong Kong Wetland Park", "https://www.wetlandpark.gov.hk/en/biodiversity/beauty-of-wetlands/wildlife/alcedo-atthis"],
    distractors: ["Brhlík lesní", "Skorec vodní"],
  },
  {
    name: "Sýkora modřinka",
    latin: "Cyanistes caeruleus",
    image: "modrinka.webp",
    alt: "Drobný žlutý pták s modrým temenem sedí na větvi porostlé mechem.",
    fact: "Při určování si všimni modrého temene a bílých tváří. Přes oko se jí táhne tmavý proužek.",
    source: ["British Trust for Ornithology", "https://www.bto.org/learn/about-birds/birdfacts/blue-tit"],
    distractors: ["Sýkora koňadra", "Sýkora uhelníček"],
  },
  {
    name: "Myška drobná",
    latin: "Micromys minutus",
    image: "myska.webp",
    alt: "Drobný hnědý hlodavec se drží mezi tenkými stébly.",
    fact: "Vysoko mezi stébly si splétá kulovité hnízdo z trávy. Při šplhání jí pomáhá chápavý ocas.",
    source: ["The Wildlife Trusts", "https://www.wildlifetrusts.org/wildlife-explorer/mammals/harvest-mouse"],
    distractors: ["Myšice lesní", "Hraboš polní"],
  },
  {
    name: "Otakárek fenyklový",
    latin: "Papilio machaon",
    image: "otakarek.webp",
    alt: "Žlutý motýl s černou kresbou má na zadních křídlech úzké výběžky.",
    fact: "Na zadních křídlech má dva úzké výběžky. Dobře je uvidíš, když motýl křídla rozevře.",
    source: ["Studie v Ecology and Evolution", "https://doi.org/10.1002/ece3.7374"],
    distractors: ["Babočka paví oko", "Žluťásek řešetlákový"],
  },
  {
    name: "Kahau nosatý",
    latin: "Nasalis larvatus",
    image: "kahau.webp",
    alt: "Opice s nápadně dlouhým nosem sedí na větvi v tropickém lese.",
    location: "Borneo",
    fact: "Ve volné přírodě žije jen na Borneu. Dospělí samci mají nos znatelně větší než samice.",
    source: ["Wisconsin National Primate Research Center", "https://primate.wisc.edu/primate-info-net/pin-factsheets/pin-factsheet-proboscis-monkey/"],
    distractors: ["Orangutan bornejský", "Makak jávský"],
  },
  {
    name: "Gorila horská",
    latin: "Gorilla beringei beringei",
    image: "gorila.webp",
    alt: "Mládě lidoopa s tmavou srstí před dospělým jedincem v lese.",
    location: "Uganda",
    fact: "Horské gorily žijí ve dvou oddělených oblastech. Jednou je pohoří Virunga, druhou oblast ugandského lesa Bwindi.",
    source: ["Uganda Wildlife Authority", "https://ugandawildlife.org/animals/mountain-gorilla/"],
    distractors: ["Šimpanz učenlivý", "Orangutan sumaterský"],
  },
];

const places = [
  {
    name: "Meandr Vltavy",
    image: "vltava.jpeg",
    alt: "Řeka vytváří široký oblouk kolem zalesněného výběžku.",
    question: "Jak se říká takovému oblouku řeky?",
    answer: "Meandr",
    distractors: ["Přítok", "Soutok"],
    fact: "Řeka na vnější straně oblouku obvykle vymílá břeh a na vnitřní straně ukládá písek a další usazeniny.",
    source: ["U.S. Geological Survey", "https://www.usgs.gov/educational-resources/find-feature-meander"],
  },
  {
    name: "České Švýcarsko",
    image: "ceske-svycarsko.jpeg",
    alt: "Pohled ze skalní vyhlídky do zalesněného údolí.",
    question: "Kde najdeš tuhle krajinu pískovcových skal a lesů?",
    distractors: ["Jeseníky", "Pálava"],
    fact: "Pískovec tu zvětráváním získal podobu skalních věží, stěn a dalších útvarů.",
    source: ["Správa Národního parku České Švýcarsko", "https://www.npcs.cz/geologie"],
  },
  {
    name: "Ostrov Runde",
    image: "runde.webp",
    alt: "Fotograf sedí s teleobjektivem na skalnatém útesu nad modrým mořem.",
    location: "Norsko",
    question: "Ve které zemi leží ostrov Runde?",
    answer: "Norsko",
    distractors: ["Dánsko", "Portugalsko"],
    fact: "Na zelených svazích ostrova hnízdí papuchálci severní. V trávě si vyhrabávají nory, ve kterých snášejí vejce.",
    source: ["Runde Environmental Centre", "https://www.opplevrunde.no/en/fuglearter/lundefugl"],
  },
];


let language = "cs";
const t = (key, values = {}) => (natureLocales[language][key] || natureLocales.cs[key] || key)
  .replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? ""));
const localized = item => ({...item, ...natureLocales[language].items[item.name]});
const imagePaths = {
  "lednacek.webp": "assets/locations/domovina-ceska/originals/dsc-3878.webp",
  "modrinka.webp": "assets/locations/domovina-ceska/originals/dsc-4297.webp",
  "myska.webp": "assets/locations/domovina-ceska/originals/dsc-2141.webp",
  "otakarek.webp": "assets/locations/domovina-ceska/originals/dsc-9944.webp",
  "kahau.webp": "assets/locations/borneo/originals/dsc-7565.webp",
  "gorila.webp": "assets/locations/uganda/originals/dsc-7637.webp",
  "vltava.jpeg": "assets/vltava-meandr.jpeg",
  "ceske-svycarsko.jpeg": "assets/ceske-svycarsko.jpeg",
  "runde.webp": "assets/locations/norsko/originals/img-4882.webp"
};
const $ = id => document.getElementById(id);
function shuffled(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const pick = Math.floor(Math.random() * (index + 1));
    [result[index], result[pick]] = [result[pick], result[index]];
  }
  return result;
}

// Each activity retains its progress when the interface language changes.
const tabs = [...document.querySelectorAll(".activity-tabs [role=tab]")];
function selectTab(activeTab) {
  for (const tab of tabs) {
    const selected = tab === activeTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    $(tab.getAttribute("aria-controls")).hidden = !selected;
  }
}
for (const [index, tab] of tabs.entries()) {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", event => {
    const destination = {ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1}[event.key];
    if (destination === undefined) return;
    event.preventDefault();
    selectTab(tabs[destination]);
    tabs[destination].focus();
  });
}

let cards = [], revealed = [], pairs = 0, turns = 0, hideTimer;
let memoryMessage = "firstCard", messageAnimal;
function setCardState(card, state) {
  card.button.dataset.state = state;
  card.button.setAttribute("aria-disabled", String(state !== "hidden"));
  const name = localized(card.animal).name;
  const detail = state === "hidden" ? t("hiddenCard") : name + (state === "matched" ? ", " + t("matchedCard") : "");
  card.button.setAttribute("aria-label", t("card", {n: card.index + 1}) + ", " + detail);
}
function renderMemory() {
  $("memory-pairs").textContent = t("pairs", {n: pairs, total: animals.length});
  $("memory-turns").textContent = t("turns", {n: turns});
  $("memory-status").textContent = t(memoryMessage, {n: turns, name: messageAnimal ? localized(messageAnimal).name : ""});
  cards.forEach(card => setCardState(card, card.button.dataset.state));
}
function openCard(card) {
  if (revealed.length === 2 || card.button.dataset.state !== "hidden") return;
  setCardState(card, "revealed");
  revealed.push(card);
  messageAnimal = card.animal;
  if (revealed.length === 1) {
    memoryMessage = "secondCard";
  } else {
    turns++;
    if (revealed[0].animal === revealed[1].animal) {
      revealed.forEach(match => setCardState(match, "matched"));
      revealed = [];
      pairs++;
      memoryMessage = pairs === animals.length ? "memoryComplete" : "pairFound";
    } else {
      memoryMessage = "pairMissed";
      hideTimer = window.setTimeout(() => {
        revealed.forEach(missed => setCardState(missed, "hidden"));
        revealed = [];
      }, 1050);
    }
  }
  renderMemory();
}
function startMemory() {
  window.clearTimeout(hideTimer);
  revealed = []; pairs = 0; turns = 0;
  memoryMessage = "firstCard"; messageAnimal = undefined;
  cards = shuffled([...animals, ...animals]).map((animal, index) => {
    const button = document.createElement("button");
    button.type = "button"; button.className = "memory-card";
    const image = document.createElement("img");
    image.src = imagePaths[animal.image]; image.alt = ""; image.decoding = "async";
    button.append(image);
    const card = {button, animal, index};
    setCardState(card, "hidden");
    button.addEventListener("click", () => openCard(card));
    return card;
  });
  $("memory-grid").replaceChildren(...cards.map(card => card.button));
  renderMemory();
}
$("memory-reset").addEventListener("click", startMemory);

const decks = {animals, places};
const modes = [...document.querySelectorAll("[data-mode]")];
let mode = "animals", questionIndex = 0, score = 0, selectedChoice = null, choiceOrder = [];
function answersFor(item) {
  const data = localized(item);
  return [data.answer || data.name, ...data.distractors];
}
function renderQuestion() {
  const deck = decks[mode], item = deck[questionIndex];
  $("quiz-card").classList.toggle("is-complete", !item);
  $("quiz-photo").hidden = !item;
  $("quiz-options").replaceChildren();
  $("quiz-feedback").replaceChildren();
  $("quiz-next").hidden = Boolean(item) && selectedChoice === null;
  modes.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.mode === mode)));
  if (!item) {
    $("quiz-progress").textContent = t("result");
    $("quiz-question").textContent = t("score", {score, total: deck.length});
    $("quiz-next").textContent = t("retry");
    return;
  }
  const data = localized(item), answers = answersFor(item);
  $("quiz-photo").src = imagePaths[item.image];
  $("quiz-photo").alt = data.alt;
  $("quiz-progress").textContent = t("progress", {n: questionIndex + 1, total: deck.length, score});
  $("quiz-question").textContent = data.question || t("who");
  for (const choice of choiceOrder) {
    const button = document.createElement("button");
    button.type = "button"; button.className = "quiz-option";
    button.textContent = answers[choice];
    if (selectedChoice !== null) {
      button.setAttribute("aria-disabled", "true");
      if (choice === 0) {button.classList.add("is-correct"); button.textContent += " ✓";}
      if (choice === selectedChoice && choice !== 0) {button.classList.add("is-wrong"); button.textContent += " ×";}
    }
    button.addEventListener("click", () => {
      if (selectedChoice !== null) return;
      selectedChoice = choice;
      if (choice === 0) score++;
      renderQuestion();
      // Keep keyboard focus on the selected answer after replacing its button.
      $("quiz-options").children[choiceOrder.indexOf(choice)].focus({preventScroll: true});
    });
    $("quiz-options").append(button);
  }
  if (selectedChoice !== null) {
    const result = document.createElement("p"), fact = document.createElement("p");
    result.textContent = selectedChoice === 0 ? t("correct") : t("incorrect", {name: answers[0]});
    fact.textContent = data.fact;
    $("quiz-feedback").append(result, fact);
  }
  $("quiz-next").textContent = t(questionIndex === deck.length - 1 ? "results" : "next");
}
function startQuiz(nextMode) {
  mode = nextMode; questionIndex = 0; score = 0; selectedChoice = null;
  choiceOrder = shuffled([0, 1, 2]); renderQuestion();
}
modes.forEach(button => button.addEventListener("click", () => startQuiz(button.dataset.mode)));
$("quiz-next").addEventListener("click", () => {
  if (questionIndex >= decks[mode].length) startQuiz(mode);
  else if (selectedChoice !== null) {
    questionIndex++; selectedChoice = null;
    choiceOrder = shuffled([0, 1, 2]); renderQuestion();
  }
  $("quiz-question").focus();
});

function renderFacts() {
  const template = $("fact-template");
  $("fact-grid").replaceChildren(...[...animals, ...places].map(item => {
    const data = localized(item), card = template.content.firstElementChild.cloneNode(true);
    card.querySelector("img").src = imagePaths[item.image];
    card.querySelector("img").alt = data.alt;
    card.querySelector("h3").textContent = data.name;
    card.querySelector(".latin").hidden = !item.latin;
    if (item.latin) card.querySelector("i").textContent = "(" + item.latin + ")";
    card.querySelector(".location").hidden = !data.location;
    card.querySelector(".location").textContent = data.location || "";
    card.querySelector(".fact").textContent = data.fact;
    const link = card.querySelector("a"), source = data.sourceName || item.source[0];
    link.href = item.source[1]; link.target = "_blank"; link.rel = "noopener noreferrer";
    link.textContent = t("source", {name: source});
    link.setAttribute("aria-label", t("sourceLabel", {name: data.name, source}));
    return card;
  }));
}

const header = $("site-header"), navToggle = document.querySelector(".nav-toggle");
const languageButtons = [...document.querySelectorAll(".language-button")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let languageTimer;
function updateMenuLabel() {
  navToggle.setAttribute("aria-label", t(document.body.classList.contains("nav-open") ? "menuCloseLabel" : "menuOpenLabel"));
}
function closeMenu() {
  document.body.classList.remove("nav-open");
  navToggle.setAttribute("aria-expanded", "false"); updateMenuLabel();
}
function applyLanguage(nextLanguage) {
  language = Object.hasOwn(natureLocales, nextLanguage) ? nextLanguage : "cs";
  document.documentElement.lang = language;
  document.title = t("documentTitle");
  document.querySelector('meta[name="description"]').content = t("description");
  document.querySelectorAll("[data-i18n]").forEach(element => {element.textContent = t(element.dataset.i18n);});
  document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));});
  languageButtons.forEach(button => {
    const active = button.dataset.language === language;
    button.classList.toggle("is-active", active); button.setAttribute("aria-pressed", String(active));
  });
  updateMenuLabel(); renderMemory(); renderQuestion(); renderFacts();
  try {window.localStorage.setItem("milan-kures-language", language);} catch (_) { /* Optional preference. */ }
}
function selectLanguage(nextLanguage, button) {
  window.clearTimeout(languageTimer);
  document.body.classList.remove("language-leaving", "language-entering");
  button.classList.remove("is-activating");
  void button.offsetWidth;
  button.classList.add("is-activating");
  window.setTimeout(() => button.classList.remove("is-activating"), 580);
  if (nextLanguage === language) return;
  if (reducedMotion.matches) {applyLanguage(nextLanguage); return;}
  document.body.classList.add("language-leaving");
  languageTimer = window.setTimeout(() => {
    applyLanguage(nextLanguage);
    document.body.classList.remove("language-leaving"); document.body.classList.add("language-entering");
    languageTimer = window.setTimeout(() => document.body.classList.remove("language-entering"), 380);
  }, 135);
}
navToggle.addEventListener("click", () => {
  const opening = !document.body.classList.contains("nav-open");
  document.body.classList.toggle("nav-open", opening);
  navToggle.setAttribute("aria-expanded", String(opening)); updateMenuLabel();
});
$("site-nav").addEventListener("click", event => {if (event.target.closest("a")) closeMenu();});
languageButtons.forEach(button => button.addEventListener("click", () => selectLanguage(button.dataset.language, button)));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && document.body.classList.contains("nav-open")) {closeMenu(); navToggle.focus();}
});
const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
window.addEventListener("scroll", updateHeader, {passive: true});
window.addEventListener("resize", () => {if (window.innerWidth > 1120) closeMenu();});
let savedLanguage = "cs";
try {savedLanguage = window.localStorage.getItem("milan-kures-language") || "cs";} catch (_) { /* Czech is the default. */ }
startMemory(); startQuiz("animals"); applyLanguage(savedLanguage); updateHeader();

})();
