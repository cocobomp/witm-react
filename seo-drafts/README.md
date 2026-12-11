# Pages de situation : brouillons

Les 18 pages de situation (6 situations en français, allemand et anglais) et leur feuille de style attendent ici la validation du propriétaire, prévue en janvier 2027. Ce dossier n'est pas servi : seul `public/` part sur le site.

- Générer : `node scripts/seo/build-pages.js` écrit ici les pages et `sitemap-situations.xml` (`npm test` le lance aussi).
- Avant la relecture : l'étape 3 de « Comment jouer » contient encore la formule bannie, dans les trois langues (`scripts/seo/content-*.js`). Les votes secrets sont Premium : écrire que chacun vote sur son téléphone.
- Publier, après validation : annuler le commit « chore(seo): keep the situation pages out of the next release » avec `git revert`. Il remet les pages dans `public/`, leurs entrées dans `public/sitemap.xml` et le lien « Idées de soirée » du pied de page. Relancer ensuite le générateur et `npm test`.
