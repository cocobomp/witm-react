// French copy of the SEO situation pages. Every fact here must match the app:
// numbers are the questions actually listed, never a price.

const FREE_CATEGORIES = 'Amis, Famille, Boulot, Brise-glace, Classique et Hot';

const FAQ_PLAYERS = {
  q: 'Combien de joueurs faut-il ?',
  a: 'Dès 3 joueurs, ou 2 si vous autorisez le vote pour soi. Il n’y a pas de maximum fixé : toute la table peut jouer.',
};
const FAQ_APP = {
  q: 'Est-ce que tout le monde doit installer l’app ?',
  a: 'Oui, chacun vote sur son propre téléphone. Une personne crée la partie, les autres la rejoignent avec le code affiché à l’écran ou le lien d’invitation.',
};
const FAQ_FREE = {
  q: 'Est-ce que c’est gratuit ?',
  a: `Oui : le téléchargement est gratuit, comme les catégories ${FREE_CATEGORIES}. QELP Premium ajoute les modes Mariage et Top 1 et vos propres listes de questions, et toute la table en profite.`,
};
const FAQ_OWN = {
  q: 'Peut-on ajouter nos propres questions ?',
  a: 'Oui, avec QELP Premium : vous créez vos listes dans « Mes listes » et vous les jouez comme une catégorie.',
};
const FAQ_LANGUAGES = {
  q: 'Est-ce qu’on peut jouer en allemand ou en anglais ?',
  a: 'Oui. L’app existe en français, en allemand et en anglais, et chaque téléphone affiche les questions dans sa langue : pratique quand la table est mélangée.',
};

const HOW_TO = [
  'Une personne crée la partie dans l\u2019app.',
  'Les autres entrent le code de la partie ou ouvrent le lien d’invitation.',
  'Une question s’affiche, tout le monde vote en secret, puis la révélation montre qui la table a désigné.',
];

export const fr = {
  lang: 'fr',
  prefix: '/fr',
  locale: 'fr_CH',
  home: { href: '/fr', label: 'Accueil' },
  ideasLabel: 'Idées de soirée',
  howToTitle: 'Comment jouer en 3 étapes',
  howTo: HOW_TO,
  questionsTitle: (count) => `Les ${count} questions`,
  faqTitle: 'Questions fréquentes',
  relatedTitle: 'D’autres idées de soirée',
  download: 'Télécharger QELP',
  storesNote: 'Gratuit sur iPhone et Android.',
  blocks: {
    amis: 'Entre amis',
    famille: 'En famille',
    boulot: 'Au boulot',
    icebreaker: 'Pour briser la glace',
    classique: 'Les classiques',
    hot: 'Un peu plus piquantes',
    wedding: 'Sur les mariés',
    noel: 'Spécial Noël',
  },
  pages: {
    pillar: {
      slug: 'questions-qui-est-le-plus',
      title: 'Questions « Qui est le plus ? » : 50 idées par thème | QELP',
      meta: '50 questions « qui est le plus » entre amis, en famille ou entre collègues. Votez en même temps sur vos téléphones, sans papier ni crayon.',
      h1: '50 questions « Qui est le plus ? » pour toutes vos soirées',
      intro: 'Le principe est simple : une question, tout le monde vote pour la personne de la table qui correspond le mieux, et on découvre ensemble le verdict. Voici 50 vraies questions du jeu QELP, rangées par thème.',
      mode: { name: 'Mode Soirée', text: `Ces questions viennent des catégories de QELP. ${FREE_CATEGORIES} sont gratuites.` },
      faq: [FAQ_PLAYERS, FAQ_APP, FAQ_FREE, FAQ_OWN, FAQ_LANGUAGES],
      related: ['friends', 'wedding', 'coworkers'],
    },
    wedding: {
      slug: 'jeu-mariage-invites',
      title: 'Jeu de mariage pour les invités : 33 questions sur les mariés | QELP',
      meta: 'Qui a fait le premier pas ? Les invités votent sur leur téléphone : la mariée ou le marié ? Le mode Mariage de QELP, en direct pendant la fête.',
      h1: 'Un jeu de mariage où les invités votent sur les mariés',
      intro: 'Qui a fait le premier pas ? Qui pleurera pendant les discours ? Chaque invité répond sur son téléphone, la mariée ou le marié, et toute la salle découvre les résultats en même temps.',
      mode: { name: 'Mode Mariage', text: 'On entre les deux prénoms, les invités votent, et le mode se lance dès 1 invité. Inclus dans QELP Premium : un seul abonnement suffit pour toute la table.', isPremium: true },
      faq: [
        { q: 'Les mariés doivent-ils jouer ?', a: 'Non. La personne qui lance la partie entre simplement les deux prénoms ; ce sont les invités qui votent.' },
        FAQ_APP,
        { q: 'Est-ce que c’est gratuit ?', a: 'Le téléchargement est gratuit. Le mode Mariage fait partie de QELP Premium, et un seul abonnement suffit pour toute la table.' },
        FAQ_LANGUAGES,
      ],
      related: ['hen-party', 'pillar', 'friends'],
    },
    christmas: {
      slug: 'jeu-soiree-noel-famille',
      title: 'Jeu pour la soirée de Noël en famille : 46 questions | QELP',
      meta: 'Qui s’endort sur le canapé avant la bûche ? Un jeu de Noël en famille où chacun vote sur son téléphone, des grands-parents aux ados.',
      h1: 'Un jeu pour la soirée de Noël en famille',
      intro: 'Entre le plat et la bûche, une question s’affiche et toute la famille vote pour celui ou celle qui correspond le mieux. Voici les 46 questions du pack Noël de QELP.',
      mode: { name: 'Pack Noël', text: 'Le pack Noël apparaît dans l’app à partir du 15 décembre. Il est gratuit, comme la catégorie Famille.' },
      faq: [FAQ_PLAYERS, FAQ_APP, { q: 'Est-ce que c’est gratuit ?', a: 'Oui : le téléchargement, le pack Noël et la catégorie Famille sont gratuits.' }, FAQ_LANGUAGES],
      related: ['pillar', 'friends', 'coworkers'],
    },
    friends: {
      slug: 'jeu-apero-entre-amis',
      title: 'Jeu apéro entre amis : 40 questions « qui est le plus » | QELP',
      meta: 'Le jeu d’apéro sans matériel : une question, tout le monde vote, et on découvre qui la bande désigne. Gratuit sur iPhone et Android.',
      h1: 'Un jeu d’apéro entre amis, sans rien à préparer',
      intro: 'Pas de cartes ni de crayons : chacun sort son téléphone, une question s’affiche et la bande vote. Voici 40 questions des catégories Amis et Classique.',
      mode: { name: 'Catégories Amis et Classique', text: 'Elles sont gratuites. Ajoutez Brise-glace si tout le monde ne se connaît pas encore.' },
      faq: [FAQ_PLAYERS, FAQ_APP, FAQ_FREE, FAQ_OWN],
      related: ['pillar', 'hen-party', 'christmas'],
    },
    'hen-party': {
      slug: 'jeu-evjf-evg',
      title: 'Jeu EVJF et EVG : 30 questions entre témoins et amis | QELP',
      meta: 'Qui parle de son crush à tout le monde, sauf à son crush ? Des questions à voter entre témoins et amis pendant l’EVJF ou l’EVG.',
      h1: 'Un jeu pour l’EVJF ou l’EVG',
      intro: 'Avant le grand jour, la bande se retrouve et chacun vote : qui dit « je t’aime » trop vite, qui organise les meilleures surprises ? Voici 30 questions des catégories Hot et Amis, choisies pour rester drôles devant tout le monde.',
      mode: { name: 'Catégories Hot et Amis', text: 'Elles sont gratuites. Le jour du mariage, le mode Mariage (QELP Premium) fait voter les invités sur les mariés.' },
      faq: [FAQ_PLAYERS, FAQ_APP, FAQ_FREE, FAQ_OWN],
      related: ['wedding', 'friends', 'pillar'],
    },
    coworkers: {
      slug: 'jeu-team-building',
      title: 'Jeu de team building : 40 questions pour briser la glace | QELP',
      meta: 'Qui reste calme quand tout part en vrille au bureau ? Un jeu rapide pour l’afterwork, la soirée d’intégration ou le repas d’équipe.',
      h1: 'Un jeu de team building pour briser la glace',
      intro: 'Afterwork, soirée d’intégration ou repas d’équipe : en quelques minutes, tout le monde vote et apprend à se connaître. Voici 40 questions des catégories Boulot et Brise-glace.',
      mode: { name: 'Catégories Boulot et Brise-glace', text: 'Elles sont gratuites. Brise-glace est faite pour les groupes qui se découvrent.' },
      faq: [FAQ_PLAYERS, FAQ_APP, FAQ_FREE, FAQ_LANGUAGES],
      related: ['pillar', 'friends', 'christmas'],
    },
  },
};
