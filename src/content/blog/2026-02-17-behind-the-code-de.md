---
title: "Hinter dem Code: Wie WITM gebaut ist"
date: 2026-02-17
excerpt: "Ein Blick unter die Haube der Architektur hinter WITM. Von Echtzeit-Multiplayer-Sync bis Clean Architecture — so haben wir ein Partyspiel gebaut, das einfach funktioniert."
tags: [tech, architecture, flutter, firebase]
author: Corentin Bompard
lang: de
---

# Hinter dem Code: Wie WITM gebaut ist

Ein Echtzeit-Multiplayer-Partyspiel zu entwickeln ist keine leichte Aufgabe. Als wir mit der Arbeit an WITM begannen, wussten wir, dass wir eine Architektur brauchen, die Live-Abstimmungen, sofortige Synchronisation zwischen Spielern und ein flüssiges Erlebnis selbst bei instabiler Verbindung bewältigen kann. Hier ist ein Blick hinter die Kulissen.

## Das große Bild: Clean Architecture

WITM folgt einem **Clean Architecture**-Ansatz mit vier klar getrennten Schichten:

- **Domain** — Das Herz der App. Geschäftsmodelle (Benutzer, Räume, Fragen), abstrakte Schnittstellen für Repositories und Services. Diese Schicht hat keine Abhängigkeit von Flutter oder Firebase.
- **Data** — Die Implementierungsschicht. Firestore-Repositories, lokaler Speicher und alles, was mit der Außenwelt kommuniziert.
- **Core** — Der Infrastruktur-Klebstoff. Dependency Injection, Routing, Authentifizierung, Werbung, Audio, Lokalisierung — alle Dienste, die die App braucht.
- **Features** — Die Benutzeroberfläche. Jeder Bildschirm lebt in seinem eigenen Ordner mit eigener Logik. Authentifizierung, Lobby, Spielablauf, Rangliste, Einstellungen, Profil.

Diese Trennung bedeutet, dass wir Firebase durch ein anderes Backend ersetzen, das UI-Framework wechseln oder ein Feature umbauen können — ohne alles andere kaputt zu machen. Es macht auch das Testen und Debuggen viel einfacher.

## Echtzeit-Multiplayer mit Firestore

Das Herzstück von WITMs Multiplayer-Erlebnis basiert auf **Cloud Firestore Streams**. Wenn ein Host einen Raum erstellt, erhält jeder verbundene Spieler Live-Updates über Firestores Echtzeit-Listener.

So läuft ein typisches Spiel ab:

1. **Raum erstellen** — Der Host wählt die Einstellungen (Kategorie, Rundenanzahl, Timer-Dauer) und erstellt einen Raum mit einem einzigartigen PIN-Code.
2. **Lobby** — Spieler treten mit dem PIN bei. Jeder sieht in Echtzeit, wer im Raum ist.
3. **Spielablauf** — Fragen erscheinen gleichzeitig für alle Spieler. Ein Countdown-Timer läuft. Spieler stimmen ab. Wenn alle abgestimmt haben (oder der Timer abläuft), werden die Ergebnisse sofort angezeigt.
4. **Rangliste** — Nach allen Runden wird das finale Ranking angezeigt.

All dies wird von Firestore-Dokument-Listenern angetrieben. Wenn der Host eine Runde weiterschaltet, aktualisiert sich der Bildschirm jedes Spielers innerhalb von Millisekunden. Wir haben auch **Offline-Persistenz** aktiviert, damit die App auch bei einem kurzen Verbindungsabbruch funktionsfähig bleibt.

## State Management: Pragmatisch, nicht dogmatisch

Wir verwenden einen hybriden Ansatz:

- **ValueNotifier** für den globalen App-Zustand (aktueller Benutzer, Sprache) — einfach, leichtgewichtig, kein Boilerplate.
- **Provider (ChangeNotifier)** für Widget-Tree-State, der Rebuilds überstehen muss.
- **Firestore Streams** für alle Echtzeit-Spieldaten — die einzige Quelle der Wahrheit während des Spiels.

Keine überladene State-Management-Bibliothek. Jedes Tool wird dort eingesetzt, wo es am meisten Sinn macht.

## Dependency Injection mit GetIt

Alle unsere Services und Repositories sind als **Lazy Singletons** über GetIt registriert. Das bedeutet:

- Services werden erst erstellt, wenn sie zum ersten Mal benötigt werden.
- Jeder Teil der App kann darauf zugreifen, ohne sie durch Konstruktoren durchzureichen.
- Implementierungen austauschen (z.B. Mock-Services für Tests) ist trivial.

Das DI-Setup ist in Module aufgeteilt: eines für Firebase-Instanzen, eines für Business-Services (Auth, Audio, Konnektivität, Benachrichtigungen).

## Drei Sprachen von Anfang an

WITM unterstützt **Englisch, Französisch und Deutsch** über Flutters eingebautes Lokalisierungssystem. Jede Sprache hat ihre eigene ARB-Datei, und Übersetzungen werden zur Kompilierzeit generiert. Benutzer können die Sprache jederzeit wechseln, und ihre Präferenz wird sowohl lokal als auch in ihrem Firestore-Profil gespeichert.

Fragen unterstützen ebenfalls Übersetzungen — jedes Fragen-Dokument in Firestore enthält eine `translations`-Map, und die App wählt automatisch die richtige Version basierend auf der Sprache des Benutzers.

## Intelligente Raum-Architektur

Das Raum-Repository verwendet ein **Facade Pattern**, das an spezialisierte Sub-Services delegiert:

- **Base Repository** — CRUD für Räume und Statusverwaltung
- **Player Service** — Beitritts-/Verlassensoperationen und Spieler-Streams
- **Voting Service** — Abstimmungserfassung und Echtzeit-Aggregation
- **Round Service** — Rundenfortschrittslogik
- **Question Service** — Fragenabruf und Lokalisierung
- **Streams Service** — Kombinierte Echtzeit-Datenströme

Jedes Teil bleibt fokussiert und testbar, während die Facade eine saubere API für die UI-Schicht bietet.

## Sound, Werbung und die Details

- **Audio**: 8 Spielsounds (Countdown-Pieptone, Abstimmungsbestätigung, Ergebnis-Fanfare...) verwaltet durch einen eigenen Service. Benutzer können den Sound in den Einstellungen ein-/ausschalten, und die Präferenz synchronisiert sich mit ihrem Profil.
- **Werbung**: Interstitial-Anzeigen zwischen Spielen, betrieben von Google Mobile Ads.
- **Authentifizierung**: Google Sign-In und Apple Sign-In über Firebase Auth.
- **Navigation**: GoRouter mit typsicheren Routen und Authentifizierungs-basierter Umleitung.

## Was kommt als Nächstes

Wir iterieren ständig. Unsere Architektur ermöglicht es uns, schnell neue Features hinzuzufügen und dabei den Code sauber zu halten. Demnächst: verbesserte Animationen, neue Spielmodi und tiefere soziale Features.

Willst du es in Aktion sehen? Lade WITM herunter und starte ein Spiel mit deinen Freunden!
