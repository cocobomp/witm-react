---
title: "Live-Reaktionen & Consensus Scoring: Der Raum wird lauter"
date: 2026-04-18
excerpt: "Emoji-Reaktionen, die in Echtzeit über den Bildschirm fliegen, und ein neues Punktesystem, das gutes Lesen der Gruppe belohnt. Version 2.6.0 dreht sich ganz um das Spielgefühl."
tags: [update, reactions, scoring, new-feature, gameplay, engagement]
author: Corentin Bompard
lang: de
---

# Live-Reaktionen & Consensus Scoring: Der Raum wird lauter

Version 2.6.0 bringt weder neue Fragen noch neue Modi. Es geht um das **Spielgefühl** — diese kleinen Momente zwischen den Runden, die aus einem guten Spiel ein großartiges machen.

Zwei große Änderungen in diesem Release: **Live-Emoji-Reaktionen** während der Ergebnisphase und eine **völlig neue Scoring-Engine**, die komplett neu definiert, was Gewinnen bedeutet.

## Live-Reaktionen: Endlich könnt ihr den Bildschirm anschreien

Während der Ergebnispräsentation kann jeder Spieler jetzt auf einen von sechs Emoji-Buttons tippen:

😂 😱 🤔 👏 💀 🔥

Tippt drauf, und das Emoji fliegt in Echtzeit über den Bildschirm aller Spieler — mit haptischem Feedback auf eurem Gerät und einem sauberen Overlay bei allen anderen. Das digitale Äquivalent dazu, wenn die Gruppe bei einem Fußballspiel den Fernseher anschreit.

Ein paar Design-Entscheidungen:

- **Sechs Emojis, kein Text** — Reaktionen müssen sofort sein. Tippen tötet den Rhythmus.
- **Standardmäßig anonym** — das Overlay zeigt das Emoji, nicht den Absender. Wir wollen Chaos, keine Anschuldigungen.
- **Rate-limitiert** — kein Spam auf dem Bildschirm. Ein Emoji nach dem anderen, kurze Abklingzeit.
- **Im Duo- oder Hochzeitsmodus?** Ihr bekommt ein eigenes Emoji-Set (❤️ 😍 🥰 🎉 🥂 💍), abgestimmt auf die Stimmung.

Auf dem Papier ist das ein kleines Feature. In der Praxis verändert es die Energie des Ergebnisbildschirms komplett.

## Consensus Scoring: Die Gruppe lesen = gewinnen

Die Philosophie hinter dem neuen System:

> Stimmen zu bekommen ist SCHLECHT. Du bist "der Meiste". Das ist ein Malus.
> Aber richtig zu erraten, wen die Gruppe wählen wird, ist GUT. Das ist ein Bonus.

Das alte System war einfach: Punkte, wenn jemand für dich stimmt. Spaßig für ein paar Runden, aber es hat das Spiel flachgedrückt — die "lauteste" Person gewann immer, weil sie die meisten Stimmen bekam.

Das neue System dreht die Logik um:

| Situation | Spieler mit Stimmen | Wähler, der ihn gewählt hat |
|---|---|---|
| Einstimmig (100%) | −10 Extra-Malus | +3 Bonus |
| Erdrutsch (≥75%) | −5 Extra-Malus | +2 Bonus |
| Einfache Mehrheit (<75%) | 0 Extra-Malus | +1 Bonus |
| Gleichstand (zwei Spieler gleichauf) | kein Extra-Malus | +1 für jede gültige Wahl |

Außerdem: **Jeder Spieler, der mindestens eine Stimme erhält, bekommt −(erhaltene Stimmen)** als Grund-Malus. Der einzige Weg nach oben führt über gutes Lesen der Gruppe.

## Der x2-Multiplikator: Die letzten zwei Runden zählen

Bei Partien mit 3 oder mehr Runden zählen die **letzten beiden Runden doppelt**. Das hält das Spiel bis zur letzten Stimme lebendig — ein spätes Comeback ist immer möglich, ein großer Vorsprung nie sicher.

Wir haben das ausgiebig getestet. Früher fühlten sich Partien nach Runde 3 "entschieden" an. Jetzt bleiben sie bis zum Schluss spannend.

## Alles zusammengeführt

Zwischen den Runden seht ihr jetzt:
- Euren kumulierten Punktestand mit Rangänderungen
- Eine saubere Bestenliste mit Rang-Pfeilen (↑ ↓)
- Einen Multiplikator-Hinweis, sobald x2 aktiv wird

Und am Ende rundet die Award-Zeremonie alles ab — wir haben [einen eigenen Artikel dazu geschrieben](/blog/2026-04-18-end-of-game-awards).

## Warum das wichtig ist

Ein Spiel besteht nicht nur aus Regeln und Inhalten. Es besteht aus **Tempo, Feedback und Einsätzen**. Reaktionen geben das Tempo und Feedback. Consensus Scoring gibt die Einsätze. Awards geben das Nachspiel.

Drei kleine Features. Ein deutlich besseres Spiel.

## Jetzt verfügbar

Alles ist live in Version 2.6.0. Aktualisiert eure App im [App Store](https://apps.apple.com/ch/app/witm-who-is-the-most/id6740246093) oder bei [Google Play](https://play.google.com/store/apps/details?id=com.qelp.ch).

Öffnet eine Room, werft ein 💀 während der Ergebnisse und schaut, ob ihr die Gruppe besser lest als sie sich selbst.
