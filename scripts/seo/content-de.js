// German copy of the SEO situation pages. Same facts as content-fr.js.

const FREE_CATEGORIES = 'Freunde, Familie, Arbeit, Eisbrecher und Klassisch';

const FAQ_PLAYERS = {
  q: 'Wie viele Spieler braucht man?',
  a: 'Ab 3 Spielern, oder ab 2, wenn ihr erlaubt, für euch selbst zu stimmen. Eine feste Obergrenze gibt es nicht: Der ganze Tisch kann mitspielen.',
};
const FAQ_APP = {
  q: 'Muss jeder die App installieren?',
  a: 'Ja, jeder stimmt auf dem eigenen Handy ab. Eine Person erstellt das Spiel, die anderen treten mit dem angezeigten Code oder dem Einladungslink bei.',
};
const FAQ_FREE = {
  q: 'Ist das Spiel kostenlos?',
  a: `Ja: Der Download ist kostenlos, ebenso die Kategorien ${FREE_CATEGORIES}. QELP Premium bringt die Modi Hochzeit und Top 1 sowie eigene Fragenlisten, und der ganze Tisch profitiert davon.`,
};
const FAQ_OWN = {
  q: 'Können wir eigene Fragen hinzufügen?',
  a: 'Ja, mit QELP Premium: Ihr legt eure Listen unter „Meine Listen“ an und spielt sie wie eine Kategorie.',
};
const FAQ_LANGUAGES = {
  q: 'Kann man auch auf Französisch oder Englisch spielen?',
  a: 'Ja. Die App gibt es auf Deutsch, Französisch und Englisch, und jedes Handy zeigt die Fragen in seiner Sprache: praktisch, wenn am Tisch verschiedene Sprachen gesprochen werden.',
};

export const de = {
  lang: 'de',
  prefix: '/de',
  locale: 'de_CH',
  home: { href: '/de', label: 'Startseite' },
  ideasLabel: 'Spielideen',
  howToTitle: 'So geht’s in 3 Schritten',
  howTo: [
    'Eine Person erstellt das Spiel in der App.',
    'Die anderen geben den Spielcode ein oder öffnen den Einladungslink.',
    'Eine Frage erscheint, alle stimmen geheim ab, dann zeigt die Auflösung, wen der Tisch gewählt hat.',
  ],
  questionsTitle: (count) => `Die ${count} Fragen`,
  faqTitle: 'Häufige Fragen',
  relatedTitle: 'Weitere Spielideen',
  download: 'QELP herunterladen',
  storesNote: 'Kostenlos für iPhone und Android.',
  blocks: {
    amis: 'Unter Freunden',
    famille: 'In der Familie',
    boulot: 'Bei der Arbeit',
    icebreaker: 'Zum Kennenlernen',
    classique: 'Die Klassiker',
    hot: 'Etwas pikanter',
    wedding: 'Über das Brautpaar',
    noel: 'Weihnachten',
  },
  pages: {
    pillar: {
      slug: 'wer-wuerde-eher-fragen',
      title: 'Wer würde eher? 50 Fragen für jeden Anlass | QELP',
      meta: '50 „Wer würde eher“-Fragen für Freunde, Familie und Kollegen. Alle stimmen gleichzeitig auf dem Handy ab, ganz ohne Zettel und Stift.',
      h1: '50 „Wer würde eher“-Fragen für jeden Abend',
      intro: 'Das Prinzip ist einfach: Eine Frage erscheint, alle stimmen für die Person am Tisch, die am besten passt, und dann wird das Ergebnis aufgedeckt. Hier sind 50 echte Fragen aus dem Spiel QELP, nach Thema sortiert.',
      mode: { name: 'Modus Party', text: `Diese Fragen stammen aus den Kategorien von QELP. ${FREE_CATEGORIES} sind kostenlos.` },
      faq: [FAQ_PLAYERS, FAQ_APP, FAQ_FREE, FAQ_OWN, FAQ_LANGUAGES],
      related: ['friends', 'wedding', 'coworkers'],
    },
    wedding: {
      slug: 'hochzeitsspiele-gaeste',
      title: 'Hochzeitsspiel für Gäste: 33 Fragen über das Brautpaar | QELP',
      meta: 'Wer hat den ersten Schritt gemacht? Die Gäste stimmen auf dem Handy ab: Braut oder Bräutigam? Der Hochzeitsmodus von QELP, live während der Feier.',
      h1: 'Ein Hochzeitsspiel, bei dem die Gäste über das Brautpaar abstimmen',
      intro: 'Wer hat den ersten Schritt gemacht? Wer weint bei den Reden? Jeder Gast antwortet auf seinem Handy, Braut oder Bräutigam, und der ganze Saal sieht die Ergebnisse gleichzeitig.',
      mode: { name: 'Modus Hochzeit', text: 'Ihr gebt die beiden Vornamen ein, die Gäste stimmen ab, und es geht schon ab 1 Gast. In QELP Premium enthalten: Ein Abo reicht für den ganzen Tisch.', isPremium: true },
      faq: [
        { q: 'Muss das Brautpaar mitspielen?', a: 'Nein. Wer das Spiel startet, gibt einfach die beiden Vornamen ein; abstimmen tun die Gäste.' },
        FAQ_APP,
        { q: 'Ist das Spiel kostenlos?', a: 'Der Download ist kostenlos. Der Hochzeitsmodus gehört zu QELP Premium, und ein Abo reicht für den ganzen Tisch.' },
        FAQ_LANGUAGES,
      ],
      related: ['hen-party', 'pillar', 'friends'],
    },
    christmas: {
      slug: 'weihnachtsspiele-familie',
      title: 'Weihnachtsspiel für die Familie: 46 Fragen | QELP',
      meta: 'Wer schläft vor dem Dessert auf dem Sofa ein? Ein Weihnachtsspiel für die ganze Familie, bei dem jeder auf dem Handy abstimmt, von den Grosseltern bis zu den Teenagern.',
      h1: 'Ein Spiel für den Weihnachtsabend mit der Familie',
      intro: 'Zwischen Hauptgang und Dessert erscheint eine Frage, und die ganze Familie stimmt ab, wer am besten passt. Hier sind die 46 Fragen aus dem Weihnachtspaket von QELP.',
      mode: { name: 'Weihnachtspaket', text: 'Das Weihnachtspaket erscheint ab dem 15. Dezember in der App. Es ist kostenlos, wie die Kategorie Familie.' },
      faq: [FAQ_PLAYERS, FAQ_APP, { q: 'Ist das Spiel kostenlos?', a: 'Ja: Der Download, das Weihnachtspaket und die Kategorie Familie sind kostenlos.' }, FAQ_LANGUAGES],
      related: ['pillar', 'friends', 'coworkers'],
    },
    friends: {
      slug: 'partyspiele-freunde',
      title: 'Partyspiel für Freunde: 40 „Wer würde eher“-Fragen | QELP',
      meta: 'Das Partyspiel ohne Material: eine Frage, alle stimmen ab, und ihr seht, wen die Runde wählt. Kostenlos für iPhone und Android.',
      h1: 'Ein Partyspiel für Freunde, ohne Vorbereitung',
      intro: 'Keine Karten, kein Stift: Jeder nimmt sein Handy, eine Frage erscheint und die Runde stimmt ab. Hier sind 40 Fragen aus den Kategorien Freunde und Klassisch.',
      mode: { name: 'Kategorien Freunde und Klassisch', text: 'Sie sind kostenlos. Nehmt Eisbrecher dazu, wenn sich noch nicht alle kennen.' },
      faq: [FAQ_PLAYERS, FAQ_APP, FAQ_FREE, FAQ_OWN],
      related: ['pillar', 'hen-party', 'christmas'],
    },
    'hen-party': {
      slug: 'jga-spiele',
      title: 'JGA-Spiel: 30 Fragen für Trauzeugen und Freunde | QELP',
      meta: 'Wer erzählt allen von seinem Crush, nur nicht dem Crush? Fragen zum Abstimmen unter Trauzeugen und Freunden am Junggesellenabschied.',
      h1: 'Ein Spiel für den Junggesellenabschied',
      intro: 'Vor dem grossen Tag trifft sich die Runde und jeder stimmt ab: Wer sagt zu schnell „Ich liebe dich“, wer organisiert die besten Überraschungen? Hier sind 30 Fragen aus den Kategorien Hot und Freunde, ausgewählt, damit sie vor allen lustig bleiben.',
      mode: { name: 'Kategorien Hot und Freunde', text: 'Sie sind kostenlos. Am Hochzeitstag lässt der Hochzeitsmodus (QELP Premium) die Gäste über das Brautpaar abstimmen.' },
      faq: [FAQ_PLAYERS, FAQ_APP, FAQ_FREE, FAQ_OWN],
      related: ['wedding', 'friends', 'pillar'],
    },
    coworkers: {
      slug: 'teambuilding-spiele',
      title: 'Teambuilding-Spiel: 40 Fragen zum Eisbrechen | QELP',
      meta: 'Wer bleibt ruhig, wenn im Büro alles drunter und drüber geht? Ein schnelles Spiel für den Feierabend, den Teamanlass oder das Teamessen.',
      h1: 'Ein Teambuilding-Spiel zum Eisbrechen',
      intro: 'Feierabend, Teamanlass oder Teamessen: In wenigen Minuten stimmen alle ab und lernen sich besser kennen. Hier sind 40 Fragen aus den Kategorien Arbeit und Eisbrecher.',
      mode: { name: 'Kategorien Arbeit und Eisbrecher', text: 'Sie sind kostenlos. Eisbrecher ist für Gruppen gemacht, die sich gerade kennenlernen.' },
      faq: [FAQ_PLAYERS, FAQ_APP, FAQ_FREE, FAQ_LANGUAGES],
      related: ['pillar', 'friends', 'christmas'],
    },
  },
};
