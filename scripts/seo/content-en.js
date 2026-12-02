// English copy of the SEO situation pages. Same facts as content-fr.js.
// English pages live at the site root, like the English home page.

const FREE_CATEGORIES = 'Friends, Family, Work, Icebreaker, Classic and Hot';

const FAQ_PLAYERS = {
  q: 'How many players do you need?',
  a: 'At least 3 players, or 2 if you allow players to vote for themselves. There is no set maximum: everyone at the table can play.',
};
const FAQ_APP = {
  q: 'Does everyone need the app?',
  a: 'Yes, everyone votes on their own phone. One person creates the game, and the others join with the code shown on screen or via the invitation link.',
};
const FAQ_FREE = {
  q: 'Is it free?',
  a: `Yes: the download is free, and so are the ${FREE_CATEGORIES} categories. QELP Premium adds the Wedding and Top 1 modes and your own question lists, and everyone at the table gets them.`,
};
const FAQ_OWN = {
  q: 'Can we add our own questions?',
  a: 'Yes, with QELP Premium: you create your lists in “My Lists” and play them like a category.',
};
const FAQ_LANGUAGES = {
  q: 'Can we play in French or German?',
  a: 'Yes. The app is available in English, French and German, and each phone shows the questions in its own language: handy when your group speaks different languages.',
};

export const en = {
  lang: 'en',
  prefix: '',
  locale: 'en_GB',
  home: { href: '/', label: 'Home' },
  ideasLabel: 'Party ideas',
  howToTitle: 'How to play in 3 steps',
  howTo: [
    'One person creates the game in the app.',
    'The others enter the game code or open the invitation link.',
    'A question appears, everyone votes in secret, then the reveal shows who the group picked.',
  ],
  questionsTitle: (count) => `The ${count} questions`,
  faqTitle: 'Frequently asked questions',
  relatedTitle: 'More party ideas',
  download: 'Download QELP',
  storesNote: 'Free on iPhone and Android.',
  blocks: {
    amis: 'With friends',
    famille: 'With family',
    boulot: 'At work',
    icebreaker: 'To break the ice',
    classique: 'The classics',
    hot: 'A little spicier',
    wedding: 'About the couple',
    noel: 'Christmas special',
  },
  pages: {
    pillar: {
      slug: 'most-likely-to-questions',
      title: 'Most Likely To Questions: 50 Ideas by Theme | QELP',
      meta: '50 “who is most likely to” questions for friends, family or coworkers. Everyone votes at the same time on their phone, no pen and paper needed.',
      h1: '50 “most likely to” questions for any get-together',
      intro: 'The idea is simple: a question appears, everyone votes for the person at the table who fits it best, then you all see the verdict together. Here are 50 real questions from the QELP game, sorted by theme.',
      mode: { name: 'Party mode', text: `These questions come from QELP’s categories. ${FREE_CATEGORIES} are free.` },
      faq: [FAQ_PLAYERS, FAQ_APP, FAQ_FREE, FAQ_OWN, FAQ_LANGUAGES],
      related: ['friends', 'wedding', 'coworkers'],
    },
    wedding: {
      slug: 'wedding-games-for-guests',
      title: 'Wedding Games for Guests: 33 Questions About the Couple | QELP',
      meta: 'Who made the first move? Guests vote on their phones: the bride or the groom? QELP’s Wedding mode, live during the reception.',
      h1: 'Wedding games for guests: everyone votes on the couple',
      intro: 'Who made the first move? Who will cry during the speeches? Every guest picks the bride or the groom on their phone, and the whole room sees the results at the same time.',
      mode: { name: 'Wedding mode', text: 'Enter the two first names, the guests vote, and it works with just 1 guest. Included in QELP Premium: one subscription covers the whole table.', isPremium: true },
      faq: [
        { q: 'Does the couple have to play?', a: 'No. Whoever starts the game simply enters the two first names; the guests do the voting.' },
        FAQ_APP,
        { q: 'Is it free?', a: 'The download is free. Wedding mode is part of QELP Premium, and one subscription covers the whole table.' },
        FAQ_LANGUAGES,
      ],
      related: ['hen-party', 'pillar', 'friends'],
    },
    christmas: {
      slug: 'christmas-most-likely-to-questions',
      title: 'Christmas Most Likely To Questions: 46 for Family Night | QELP',
      meta: 'Who falls asleep on the sofa before dessert? A Christmas game for the whole family where everyone votes on their phone, from grandparents to teens.',
      h1: 'Christmas “most likely to” questions for the family',
      intro: 'Between the main course and dessert, a question appears and the whole family votes for whoever fits it best. Here are the 46 questions from QELP’s Christmas pack.',
      mode: { name: 'Christmas pack', text: 'The Christmas pack shows up in the app from 15 December. It is free, just like the Family category.' },
      faq: [FAQ_PLAYERS, FAQ_APP, { q: 'Is it free?', a: 'Yes: the download, the Christmas pack and the Family category are free.' }, FAQ_LANGUAGES],
      related: ['pillar', 'friends', 'coworkers'],
    },
    friends: {
      slug: 'most-likely-to-questions-for-friends',
      title: 'Most Likely To Questions for Friends: 40 Ideas | QELP',
      meta: 'The party game with zero prep: a question pops up, everyone votes, and you find out who the group picks. Free on iPhone and Android.',
      h1: 'Most likely to questions for friends, with zero prep',
      intro: 'No cards, no pens: everyone gets their phone out, a question pops up and the group votes. Here are 40 questions from the Friends and Classic categories.',
      mode: { name: 'Friends and Classic categories', text: 'They are free. Add Icebreaker if not everyone knows each other yet.' },
      faq: [FAQ_PLAYERS, FAQ_APP, FAQ_FREE, FAQ_OWN],
      related: ['pillar', 'hen-party', 'christmas'],
    },
    'hen-party': {
      slug: 'hen-party-games',
      title: 'Hen Party Games: 30 Questions for Hen and Stag Dos | QELP',
      meta: 'Who tells everyone about their crush except the crush? Questions to vote on with the bridesmaids, groomsmen and friends at the hen or stag do.',
      h1: 'Hen party games: questions to vote on at the hen or stag do',
      intro: 'Before the big day, the group gets together and everyone votes: who says “I love you” too soon, who plans the best surprises? Here are 30 questions from the Hot and Friends categories, chosen to stay funny in front of everyone.',
      mode: { name: 'Hot and Friends categories', text: 'They are free. On the wedding day, Wedding mode (QELP Premium) lets the guests vote on the couple.' },
      faq: [FAQ_PLAYERS, FAQ_APP, FAQ_FREE, FAQ_OWN],
      related: ['wedding', 'friends', 'pillar'],
    },
    coworkers: {
      slug: 'most-likely-to-questions-for-coworkers',
      title: 'Most Likely To Questions for Coworkers: 40 Icebreakers | QELP',
      meta: 'Who stays calm when everything goes wrong at the office? A quick game for after-work drinks, a welcome event or a team dinner.',
      h1: 'Most likely to questions for coworkers: a team-building icebreaker',
      intro: 'After-work drinks, a welcome event or a team dinner: in a few minutes, everyone votes and gets to know each other better. Here are 40 questions from the Work and Icebreaker categories.',
      mode: { name: 'Work and Icebreaker categories', text: 'They are free. Icebreaker is made for groups who are just getting to know each other.' },
      faq: [FAQ_PLAYERS, FAQ_APP, FAQ_FREE, FAQ_LANGUAGES],
      related: ['pillar', 'friends', 'christmas'],
    },
  },
};
