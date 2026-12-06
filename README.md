# 🚒 Feuerwehr-Trainer

Eine Lern-App, mit der du deine Feuerwehr-Kenntnisse spielerisch, aber fachlich sauber trainierst. Sie läuft im Browser auf Handy, Tablet und PC und funktioniert nach dem ersten Laden auch offline (PWA).

## Funktionen

- **Tagesübung:** 10 Fragen am Tag. Fragen, die du falsch beantwortet hast, kommen nach dem Leitner-Prinzip häufiger wieder dran.
- **Themen-Training:** 94 Fragen in 10 Themen, jeweils mit Erklärung (Brennen & Löschen, FwDV 3, Atemschutz, Geräte, Knoten, TH, ABC, Erste Hilfe, Funk, Vorschriften).
- **Einsatzszenarien:** 6 Lagen, in denen du Entscheidungen triffst, z. B. Zimmerbrand, VU, Gefahrgut, Backdraft, Mayday oder Fettbrand. Danach gibt es eine Nachbesprechung.
- **Prüfungssimulation:** 30 Fragen in 30 Minuten, bestanden ab 80 %.
- **Blitzrunde:** 60 Sekunden auf Zeit.
- **Zuordnungsspiele:** Brandklassen, Status, Knoten, FwDV, Kupplungen, Gefahrnummern, Gefahrenmatrix.
- **Motivation:** XP, Ränge nach Dienstgraden, 13 Abzeichen, Tage-Serie, Wissensstand pro Thema.
- Der Fortschritt wird lokal gespeichert und lässt sich als Datei exportieren und wieder importieren.

## Nutzen

Am einfachsten über GitHub Pages: Die App öffnen und im Browser „Zum Startbildschirm hinzufügen“ wählen.
Lokal: Ordner öffnen und `python3 -m http.server` starten, dann `http://localhost:8000` aufrufen.

## Eigene Fragen ergänzen

Alle Inhalte stehen in `js/data.js`. Bei einer Frage steht die **richtige Antwort immer an erster Stelle**, die App mischt die Antworten selbst.

```js
{ id: "x1", cat: "brand", q: "Frage?", a: ["richtig", "falsch", "falsch", "falsch"], e: "Erklärung" }
```

## Hinweis

Die Inhalte orientieren sich an den FwDV und gängigen Ausbildungsunterlagen. Feuerwehrrecht ist Ländersache. Verbindlich ist immer die Ausbildung in deiner Feuerwehr.
