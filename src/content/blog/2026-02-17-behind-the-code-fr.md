---
title: "Dans les coulisses : comment WITM est construit"
date: 2026-02-17
excerpt: "Un regard sous le capot de l'architecture qui fait tourner WITM. Du multijoueur en temps réel à l'architecture clean — voici comment on a construit un jeu de soirée qui fonctionne vraiment."
tags: [tech, architecture, flutter, firebase]
author: Corentin Bompard
lang: fr
---

# Dans les coulisses : comment WITM est construit

Construire un jeu multijoueur en temps réel, c'est un sacre défi. Quand on a commencé à travailler sur WITM, on savait qu'il fallait une architecture capable de gérer des votes en direct, une synchronisation instantanée entre les joueurs, et une expérience fluide même avec une connexion instable. Voici un aperçu de ce qui se passe sous le capot.

## La vue d'ensemble : Clean Architecture

WITM suit une approche **Clean Architecture** avec quatre couches distinctes :

- **Domain** — Le cœur de l'application. Les modèles métier (utilisateurs, salons, questions), les interfaces abstraites pour les repositories et services. Cette couche n'a aucune dépendance à Flutter ou Firebase.
- **Data** — La couche d'implémentation. Les repositories Firestore, le stockage local, et tout ce qui communique avec l'extérieur.
- **Core** — La colle d'infrastructure. Injection de dépendances, routing, authentification, publicités, audio, localisation — tous les services dont l'app a besoin.
- **Features** — L'interface utilisateur. Chaque écran vit dans son propre dossier avec sa propre logique. Authentification, lobby, partie, classement, paramètres, profil.

Cette séparation signifie qu'on peut remplacer Firebase par un autre backend, changer le framework UI, ou refactoriser une fonctionnalité — sans tout casser. Ça rend aussi le test et le débogage bien plus simples.

## Multijoueur en temps réel avec Firestore

Le cœur de l'expérience multijoueur de WITM repose sur les **streams Cloud Firestore**. Quand un hôte crée un salon, chaque joueur connecté reçoit les mises à jour en direct via les listeners temps réel de Firestore.

Voici le déroulement typique d'une partie :

1. **Création du salon** — L'hôte choisit les paramètres (catégorie, nombre de manches, durée du timer) et crée un salon avec un code PIN unique.
2. **Lobby** — Les joueurs rejoignent avec le PIN. Tout le monde voit qui est dans le salon en temps réel.
3. **Jeu** — Les questions apparaissent simultanément pour tous les joueurs. Un compte à rebours tourne. Les joueurs votent. Quand tout le monde a voté (ou que le timer expire), les résultats sont révélés instantanément.
4. **Classement** — Après toutes les manches, le classement final est affiché.

Tout cela est alimenté par les listeners de documents Firestore. Quand l'hôte avance d'une manche, l'écran de chaque joueur se met à jour en quelques millisecondes. On a aussi activé la **persistence hors ligne**, pour que l'app reste fonctionnelle même lors d'une brève coupure de connexion.

## Gestion d'état : pragmatique, pas dogmatique

On utilise une approche hybride :

- **ValueNotifier** pour l'état global de l'app (utilisateur actuel, langue) — simple, léger, zéro boilerplate.
- **Provider (ChangeNotifier)** pour l'état du widget tree qui doit survivre aux rebuilds.
- **Streams Firestore** pour toutes les données de jeu en temps réel — la source unique de vérité pendant la partie.

Pas de librairie de gestion d'état surdimensionnée. Chaque outil est utilisé là où il a le plus de sens.

## Injection de dépendances avec GetIt

Tous nos services et repositories sont enregistrés en **lazy singletons** via GetIt. Ça signifie :

- Les services sont créés uniquement quand ils sont utilisés pour la première fois.
- N'importe quelle partie de l'app peut y accéder sans les passer dans les constructeurs.
- Remplacer une implémentation (par exemple, des services mock pour les tests) est trivial.

La configuration DI est découpée en modules : un pour les instances Firebase, un pour les services métier (auth, audio, connectivité, notifications).

## Trois langues dès le premier jour

WITM supporte **l'anglais, le français et l'allemand** via le système de localisation intégré de Flutter. Chaque langue a son propre fichier ARB, et les traductions sont générées à la compilation. Les utilisateurs peuvent changer de langue à la volée, et leur préférence est sauvegardée en local et dans leur profil Firestore.

Les questions supportent aussi les traductions — chaque document question dans Firestore contient une map `translations`, et l'app choisit automatiquement la bonne version selon la langue de l'utilisateur.

## Architecture intelligente des salons

Le repository des salons utilise un **pattern façade** qui délègue à des sous-services spécialisés :

- **Base Repository** — CRUD des salons et gestion des statuts
- **Player Service** — Opérations de join/leave et streams des joueurs
- **Voting Service** — Enregistrement des votes et agrégation en temps réel
- **Round Service** — Logique de progression des manches
- **Question Service** — Récupération et localisation des questions
- **Streams Service** — Flux de données combinées en temps réel

Chaque pièce reste focalisée et testable, tandis que la façade fournit une API propre pour la couche UI.

## Son, pubs et les détails

- **Audio** : 8 sons de jeu (bips de compte à rebours, confirmation de vote, fanfare des résultats...) gérés par un service dédié. Les utilisateurs peuvent activer/désactiver le son dans les paramètres, et la préférence se synchronise avec leur profil.
- **Publicités** : Des pubs interstitielles entre les parties, via Google Mobile Ads.
- **Authentification** : Google Sign-In et Apple Sign-In via Firebase Auth.
- **Navigation** : GoRouter avec des routes type-safe et redirection basée sur l'authentification.

## La suite

On itère en permanence. Notre architecture nous permet d'ajouter des fonctionnalités rapidement tout en gardant le code propre. À venir : des animations améliorées, de nouveaux modes de jeu, et des fonctionnalités sociales plus poussées.

Envie de voir ça en action ? Téléchargez WITM et lancez une partie avec vos amis !
