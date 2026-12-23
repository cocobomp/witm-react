---
title: "Réactions en direct & Consensus Scoring : la salle devient plus bruyante"
date: 2026-04-18
excerpt: "Des réactions emoji qui traversent l'écran en temps réel, et un nouveau moteur de score qui récompense la lecture du groupe. La version 2.6.0 est entièrement dédiée au ressenti du jeu."
tags: [update, reactions, scoring, new-feature, gameplay, engagement]
author: Corentin Bompard
lang: fr
---

# Réactions en direct & Consensus Scoring : la salle devient plus bruyante

La version 2.6.0 n'est pas une histoire de nouvelles questions ou de nouveaux modes. C'est une histoire de **ressenti** — ces micro-instants entre les rounds qui transforment un bon jeu en un très bon jeu.

Deux gros changements dans cette release : les **réactions emoji en direct** pendant la phase de résultats, et un **tout nouveau moteur de score** qui repense complètement ce que gagner veut dire.

## Réactions en direct : enfin, vous pouvez hurler sur l'écran

Pendant le reveal des résultats, chaque joueur peut désormais taper sur l'un des six emojis :

😂 😱 🤔 👏 💀 🔥

Tapez dessus, et l'emoji traverse l'écran de tous les joueurs en temps réel — avec un retour haptique sur votre appareil et un overlay propre chez les autres. C'est l'équivalent numérique du groupe qui gueule devant la TV pendant un match.

Quelques choix de design :

- **Six emojis, pas de texte** — les réactions doivent être instantanées. Taper tue le rythme.
- **Anonyme par défaut** — l'overlay affiche l'emoji, pas celui qui l'a envoyé. On veut du chaos, pas des accusations.
- **Fréquence limitée** — impossible de spammer l'écran. Un emoji à la fois, petit cooldown.
- **En mode duo ou mariage ?** Vous avez un set d'emojis dédié (❤️ 😍 🥰 🎉 🥂 💍) accordé au contexte.

Sur le papier, c'est une petite feature. En pratique, ça change complètement l'énergie de l'écran de résultats.

## Consensus Scoring : lire le groupe, c'est gagner

Voici la philosophie du nouveau système :

> Recevoir des votes, c'est MAL. Tu es "le plus". C'est un malus.
> Mais deviner correctement qui le groupe va choisir, c'est BIEN. C'est un bonus.

L'ancien scoring était simple : vous gagniez des points quand on votait pour vous. Fun sur quelques rounds, mais ça aplatissait le jeu — la personne la plus "bruyante" du groupe gagnait toujours parce qu'elle recevait le plus de votes.

Le nouveau système inverse la logique :

| Situation | Joueur qui a reçu des votes | Votant qui l'a choisi |
|---|---|---|
| Unanime (100%) | −10 malus en plus | +3 bonus |
| Écrasant (≥75%) | −5 malus en plus | +2 bonus |
| Majorité simple (<75%) | 0 malus en plus | +1 bonus |
| Égalité (deux joueurs à égalité) | pas de malus en plus | +1 pour chaque choix valide |

En plus de ça, **chaque joueur qui reçoit au moins un vote écope de −(votes reçus)** comme malus de base. La seule façon de grimper au classement, c'est de bien lire le groupe.

## Le multiplicateur x2 : les deux derniers rounds pesent

Pour les parties de 3 rounds ou plus, **les deux derniers rounds valent le double**. Ça garde le jeu vivant jusqu'au dernier vote — un comeback de fin de partie est toujours possible, et une grosse avance n'est jamais safe.

On a beaucoup testé cette règle. Avant, les parties semblaient "jouées" après le round 3. Maintenant elles restent tendues jusqu'au bout.

## Mettre tout ça ensemble

Entre les rounds, vous voyez désormais :
- Votre score cumulé avec les changements de rang
- Un classement propre avec des flèches de rang (↑ ↓)
- Un indicateur de multiplicateur quand le x2 s'active

Et à la fin, la cérémonie des Awards boucle tout — on a écrit un [article dédié juste ici](/blog/2026-04-18-end-of-game-awards).

## Pourquoi ça compte

Un jeu, ce n'est pas juste des règles et du contenu. C'est **du tempo, du feedback et des enjeux**. Les réactions donnent le tempo et le feedback. Le consensus scoring donne les enjeux. Les awards donnent le débrief.

Trois petites features. Un jeu beaucoup plus réussi.

## Disponible maintenant

Tout est live dans la version 2.6.0. Mettez à jour votre app sur l'[App Store](https://apps.apple.com/ch/app/witm-who-is-the-most/id6740246093) ou [Google Play](https://play.google.com/store/apps/details?id=com.qelp.ch).

Ouvrez une room, balancez un 💀 pendant les résultats, et voyez si vous lisez le groupe mieux qu'il ne se lit lui-même.
