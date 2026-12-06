/*
 * Lerninhalte des Feuerwehr-Trainers.
 * Bei allen Fragen steht die richtige Antwort an Position 0 – die App mischt die Antworten.
 * Quellenangaben beziehen sich auf die Feuerwehr-Dienstvorschriften (FwDV) bzw. gängige Ausbildungsunterlagen.
 * Landesspezifische Regelungen können abweichen – maßgeblich ist immer die Ausbildung vor Ort.
 */
window.DATA = {
  categories: [
    { id: "brand",  name: "Brennen & Löschen",       icon: "🔥" },
    { id: "fwdv3",  name: "Löscheinsatz (FwDV 3)",   icon: "🚒" },
    { id: "atem",   name: "Atemschutz (FwDV 7)",     icon: "😷" },
    { id: "geraet", name: "Geräte & Fahrzeuge",      icon: "🧰" },
    { id: "knoten", name: "Knoten & Leinen",         icon: "🪢" },
    { id: "th",     name: "Technische Hilfe",        icon: "🚗" },
    { id: "abc",    name: "Gefahrstoffe (ABC)",      icon: "☣️" },
    { id: "eh",     name: "Erste Hilfe",             icon: "⛑️" },
    { id: "funk",   name: "Sprechfunk",              icon: "📻" },
    { id: "recht",  name: "Sicherheit & Vorschriften", icon: "📘" }
  ],

  questions: [
    // ---------- Brennen & Löschen ----------
    { id: "b1", cat: "brand", q: "Welche Voraussetzungen müssen für eine Verbrennung erfüllt sein?",
      a: ["Brennbarer Stoff, Sauerstoff und Zündenergie im richtigen Mengenverhältnis", "Brennbarer Stoff und Wärme genügen", "Sauerstoff, Stickstoff und Zündenergie", "Brennbarer Stoff, Wasserdampf und Sauerstoff"],
      e: "Verbrennungsdreieck: Brennbarer Stoff + Sauerstoff + Zündenergie – zusätzlich muss das Mengenverhältnis stimmen. Fehlt eine Voraussetzung, erlischt das Feuer." },
    { id: "b2", cat: "brand", q: "Welche Stoffe gehören zur Brandklasse A?",
      a: ["Feste, meist glutbildende Stoffe wie Holz, Papier, Textilien", "Flüssige oder flüssig werdende Stoffe", "Gase wie Propan oder Erdgas", "Brennbare Metalle"],
      e: "Brandklasse A (DIN EN 2): feste Stoffe organischer Natur, die normalerweise unter Glutbildung verbrennen." },
    { id: "b3", cat: "brand", q: "Welche Stoffe gehören zur Brandklasse B?",
      a: ["Flüssige oder flüssig werdende Stoffe (z. B. Benzin, Wachs, Kunststoffe)", "Holz und Kohle", "Magnesium und Natrium", "Speiseöle in Fritteusen"],
      e: "Brandklasse B: flüssige oder flüssig werdende Stoffe. Speisefette in Frittiergeräten bilden die eigene Klasse F." },
    { id: "b4", cat: "brand", q: "Welche Stoffe gehören zur Brandklasse C?",
      a: ["Gase, z. B. Erdgas, Propan, Acetylen", "Flüssigkeiten", "Metalle", "Feste Kunststoffe"],
      e: "Brandklasse C: Brände von Gasen. Grundsatz: Gasbrände möglichst durch Schließen der Gaszufuhr bekämpfen." },
    { id: "b5", cat: "brand", q: "Welche Stoffe gehören zur Brandklasse D?",
      a: ["Brennbare Metalle wie Magnesium, Aluminiumspäne, Natrium", "Gase", "Speiseöle und -fette", "Elektrische Anlagen"],
      e: "Brandklasse D: Metallbrände. Gelöscht wird mit Metallbrandpulver (D-Pulver) oder trockenem Sand – niemals mit Wasser." },
    { id: "b6", cat: "brand", q: "Wofür steht die Brandklasse F?",
      a: ["Brände von Speiseölen und -fetten in Frittier- und Fettbackgeräten", "Brände in Fahrzeugen", "Brände von Feststoffen", "Brände in Forst und Feld"],
      e: "Brandklasse F gibt es seit 2005. Löschmittel: spezielle Fettbrandlöscher. Kein Wasser!" },
    { id: "b7", cat: "brand", q: "Warum darf ein Fettbrand niemals mit Wasser gelöscht werden?",
      a: ["Wasser verdampft schlagartig (ca. 1 : 1700) und reißt brennendes Fett mit – Fettexplosion", "Wasser ist elektrisch leitfähig", "Wasser reagiert chemisch zu Wasserstoff", "Wasser kühlt Fett zu langsam ab"],
      e: "Das Wasser sinkt unter das über 100 °C heiße Fett, verdampft schlagartig und schleudert eine brennende Fettwolke heraus." },
    { id: "b8", cat: "brand", q: "Was ist die Hauptlöschwirkung von Wasser?",
      a: ["Abkühlen", "Ersticken", "Inhibition (Unterbrechung der Kettenreaktion)", "Abmagern"],
      e: "Wasser hat eine sehr hohe Wärmekapazität und Verdampfungswärme – es entzieht dem Brand Wärme (Kühlwirkung)." },
    { id: "b9", cat: "brand", q: "Was ist die Hauptlöschwirkung von Kohlendioxid (CO₂)?",
      a: ["Ersticken durch Verdrängen des Sauerstoffs", "Abkühlen", "Bildung einer Schaumdecke", "Inhibition"],
      e: "CO₂ verdrängt den Luftsauerstoff. Achtung: Erstickungsgefahr in geschlossenen Räumen!" },
    { id: "b10", cat: "brand", q: "Wie wirkt ABC-Pulver hauptsächlich bei Flüssigkeits- und Gasbränden?",
      a: ["Inhibitorisch – es unterbricht die chemische Kettenreaktion", "Kühlend", "Durch Verdünnen des Brennstoffs", "Durch Bildung von Wasserdampf"],
      e: "Pulver wirkt antikatalytisch (inhibitorisch). Bei Glutbränden der Klasse A bildet es zusätzlich eine Sperrschicht." },
    { id: "b11", cat: "brand", q: "Was versteht man unter dem Flammpunkt?",
      a: ["Die niedrigste Temperatur, bei der sich über einer Flüssigkeit entzündbare Dämpfe bilden, die durch eine Zündquelle entflammbar sind", "Die Temperatur, bei der sich ein Stoff ohne Zündquelle selbst entzündet", "Die Temperatur der Flamme", "Der Siedepunkt einer Flüssigkeit"],
      e: "Am Flammpunkt reicht die Dampfmenge für eine Entzündung durch Fremdzündung. Ohne Zündquelle entzündet sich der Stoff erst bei der Zündtemperatur." },
    { id: "b12", cat: "brand", q: "Was ist die Zündtemperatur?",
      a: ["Die niedrigste Temperatur, bei der sich ein Stoff ohne Zündquelle von selbst entzündet", "Die Temperatur, ab der Dämpfe entstehen", "Die Temperatur eines Streichholzes", "Die Temperatur bei einem Flashover"],
      e: "Zündtemperatur = Selbstentzündung ohne Zündquelle, z. B. an heißen Oberflächen." },
    { id: "b13", cat: "brand", q: "Was ist ein Flashover (Durchzündung)?",
      a: ["Das schlagartige Entzünden aller brennbaren Oberflächen eines Raumes durch Wärmestrahlung der heißen Rauchgasschicht", "Eine Explosion durch Sauerstoffzufuhr in einen unterventilierten Raum", "Ein Brand, der durch eine Stichflamme ausgelöst wird", "Das Überspringen eines Feuers auf das Nachbargebäude"],
      e: "Beim Flashover geht ein Entstehungsbrand in einen Vollbrand über. Anzeichen: extreme Hitze, Rauchgase brennen an der Decke (Rollover)." },
    { id: "b14", cat: "brand", q: "Welche Anzeichen deuten auf einen möglichen Backdraft (Rauchgasexplosion) hin?",
      a: ["Pulsierender Rauch an Ritzen, verrußte Scheiben, kaum sichtbare Flammen, heiße Türen", "Helle, hohe Flammen aus offenen Fenstern", "Weißer Wasserdampf nach dem Löschangriff", "Gute Sicht im Brandraum"],
      e: "Ein Backdraft entsteht, wenn in einen sauerstoffarmen, mit brennbaren Rauchgasen gefüllten Raum plötzlich Luft eintritt (z. B. Tür öffnen)." },
    { id: "b15", cat: "brand", q: "Warum ist Kohlenmonoxid (CO) im Brandrauch so gefährlich?",
      a: ["Es ist farb- und geruchlos und bindet sich viel stärker an das Hämoglobin als Sauerstoff", "Es ist stark ätzend für die Haut", "Es ist schwerer als Luft und sammelt sich im Keller", "Es riecht nach Bittermandel und reizt die Augen"],
      e: "CO blockiert den Sauerstofftransport im Blut (ca. 200–300-fach höhere Affinität als O₂). Man bemerkt es nicht – nur umluftunabhängiger Atemschutz schützt." },

    // ---------- FwDV 3 ----------
    { id: "f1", cat: "fwdv3", q: "Wie ist die Stärke einer Gruppe nach FwDV 3 angegeben?",
      a: ["1/8/9", "1/5/6", "1/2/3", "1/3/18/22"],
      e: "Gruppe: 1 Führer / 8 Mannschaft / 9 gesamt – Gruppenführer, Maschinist, Melder, Angriffs-, Wasser- und Schlauchtrupp." },
    { id: "f2", cat: "fwdv3", q: "Wie ist die Stärke einer Staffel angegeben?",
      a: ["1/5/6", "1/8/9", "0/2/2", "1/4/5"],
      e: "Staffel: Staffelführer, Maschinist, Angriffstrupp und Wassertrupp = 1/5/6." },
    { id: "f3", cat: "fwdv3", q: "In welcher Reihenfolge wird ein Einsatzbefehl gegeben?",
      a: ["Einheit – Auftrag – Mittel – Ziel – Weg", "Auftrag – Einheit – Weg – Ziel – Mittel", "Ziel – Weg – Einheit – Mittel – Auftrag", "Einheit – Ziel – Auftrag – Weg – Mittel"],
      e: "Beispiel: „Angriffstrupp – zur Menschenrettung – mit erstem Rohr – in das 1. OG – über den Treppenraum – vor!“" },
    { id: "f4", cat: "fwdv3", q: "Wer bedient in der Gruppe Fahrzeug und Feuerlöschkreiselpumpe?",
      a: ["Der Maschinist", "Der Melder", "Der Wassertruppführer", "Der Schlauchtruppmann"],
      e: "Der Maschinist ist Fahrer des Fahrzeugs und bedient die Pumpe sowie die fest eingebauten Aggregate." },
    { id: "f5", cat: "fwdv3", q: "Welche Aufgabe hat der Melder?",
      a: ["Er steht dem Gruppenführer für Meldungen und besondere Aufgaben zur Verfügung", "Er verlegt die Zubringerleitung", "Er ist immer Sicherheitstrupp", "Er bedient die Pumpe"],
      e: "Der Melder übermittelt Befehle und Meldungen und übernimmt Sonderaufgaben, die ihm der Gruppenführer zuweist." },
    { id: "f6", cat: "fwdv3", q: "Was ist die vorrangige Aufgabe des Angriffstrupps?",
      a: ["Menschenrettung und Brandbekämpfung im Innen- oder Außenangriff", "Die Wasserentnahmestelle herstellen", "Die Einsatzstelle absichern", "Die Pumpe bedienen"],
      e: "Der Angriffstrupp rettet und bekämpft den Brand – im Innenangriff in der Regel unter Atemschutz." },
    { id: "f7", cat: "fwdv3", q: "Aus welchen Phasen besteht der Führungsvorgang (FwDV 100)?",
      a: ["Lagefeststellung – Planung – Befehlsgebung", "Alarmierung – Anfahrt – Einsatz", "Erkundung – Rettung – Löschen", "Befehl – Ausführung – Meldung"],
      e: "Der Führungsvorgang ist ein Regelkreis: Lagefeststellung (Erkundung/Kontrolle), Planung (Beurteilung, Entschluss) und Befehlsgebung." },
    { id: "f8", cat: "fwdv3", q: "Mit welchem Befehl wird ein „Einsatz mit Bereitstellung“ eingeleitet?",
      a: ["„Zum Einsatz fertig!“", "„Wasser marsch!“", "„Absitzen!“", "„Ausrüsten!“"],
      e: "Ist die Lage noch unklar, bringt die Einheit nach „Zum Einsatz fertig!“ die Geräte in Stellung, bis der genaue Einsatzauftrag folgt." },
    { id: "f9", cat: "fwdv3", q: "Zu welcher Seite verlässt die Mannschaft das Fahrzeug grundsätzlich?",
      a: ["Zur verkehrsabgewandten Seite", "Immer zur Fahrerseite", "Zur Seite, auf der das Feuer ist", "Egal – je nach Sitzplatz"],
      e: "Eigenschutz: Abgesessen wird auf Befehl und zur verkehrsabgewandten Seite, um nicht vom fließenden Verkehr erfasst zu werden." },
    { id: "f10", cat: "fwdv3", q: "Welche Einheit ist nach FwDV 3 die „taktische Grundeinheit“?",
      a: ["Die Gruppe", "Der Trupp", "Der Zug", "Der Verband"],
      e: "Die Gruppe ist die taktische Grundeinheit im Löscheinsatz." },

    // ---------- Atemschutz ----------
    { id: "a1", cat: "atem", q: "Welche Voraussetzungen muss ein Atemschutzgeräteträger erfüllen?",
      a: ["Mind. 18 Jahre, arbeitsmedizinische Eignung (G 26.3), Grundausbildung und Atemschutzlehrgang", "Mind. 16 Jahre und Atemschutzlehrgang", "Nur gültiger Führerschein C", "Sprechfunklehrgang und Maschinistenlehrgang"],
      e: "FwDV 7: körperliche Eignung (Untersuchung nach G 26.3), Mindestalter 18 Jahre, abgeschlossene Truppmannausbildung (Teil 1) und Atemschutzausbildung." },
    { id: "a2", cat: "atem", q: "Wann kontrolliert die Atemschutzüberwachung den Behälterdruck?",
      a: ["Nach 1/3 und 2/3 der voraussichtlichen Einsatzzeit", "Alle 5 Minuten", "Nur beim Rückzug", "Nur auf Anfrage des Trupps"],
      e: "Die Atemschutzüberwachung fragt den Flaschendruck bei 1/3 und 2/3 der zu erwartenden Einsatzzeit ab und dokumentiert ihn." },
    { id: "a3", cat: "atem", q: "Bei welchem Restdruck spricht die Warneinrichtung eines Pressluftatmers etwa an?",
      a: ["Bei ca. 55 bar (± 5 bar)", "Bei 100 bar", "Bei 10 bar", "Bei 150 bar"],
      e: "Spätestens beim Ansprechen des Restdruckwarners muss der Trupp den Rückzug antreten." },
    { id: "a4", cat: "atem", q: "Wie lautet der Beginn einer Atemschutz-Notfallmeldung?",
      a: ["„Mayday, Mayday, Mayday, hier …“", "„Hilfe, Hilfe, Hilfe!“", "„Notruf, Notruf!“", "„Achtung, Achtung, Sicherheitstrupp!“"],
      e: "FwDV 7: „Mayday, Mayday, Mayday, hier [Funkrufname], [Standort], [Lage], Mayday, kommen!“ – Funkverkehr hat dann absoluten Vorrang." },
    { id: "a5", cat: "atem", q: "Wie viel Atemluft ist für den Rückweg einzuplanen?",
      a: ["Die doppelte Menge der für den Hinweg verbrauchten Luft", "Die gleiche Menge wie für den Hinweg", "Die Hälfte des Hinwegs", "Es reicht der Restdruckwarner"],
      e: "Auf dem Rückweg kann es zu Verzögerungen kommen (Erschöpfung, verstellte Wege) – deshalb doppelter Luftvorrat des Hinwegs." },
    { id: "a6", cat: "atem", q: "Wann muss ein Sicherheitstrupp bereitgestellt werden?",
      a: ["Bei jedem Einsatz unter Atemschutz", "Nur bei Einsätzen über 30 Minuten", "Nur bei Gefahrstoffeinsätzen", "Nur auf Anforderung des Angriffstrupps"],
      e: "Ein Sicherheitstrupp mit mindestens gleichwertiger Ausrüstung muss für jeden Atemschutzeinsatz bereitstehen." },
    { id: "a7", cat: "atem", q: "Aus wie vielen Personen besteht ein Trupp unter Atemschutz mindestens?",
      a: ["Aus 2 Personen, die gemeinsam vor- und zurückgehen", "Aus 1 Person mit Funkgerät", "Aus 3 Personen", "Aus 4 Personen"],
      e: "Atemschutzgeräteträger gehen immer als Trupp (mind. 2) vor und kehren gemeinsam zurück." },
    { id: "a8", cat: "atem", q: "Welchen Sauerstoffgehalt muss die Umgebungsluft mindestens haben, damit Filtergeräte eingesetzt werden dürfen?",
      a: ["17 Vol.-%", "10 Vol.-%", "21 Vol.-%", "5 Vol.-%"],
      e: "Filtergeräte reinigen nur die Umgebungsluft. Bei unter 17 Vol.-% Sauerstoff oder unbekannten Stoffen ist umluftunabhängiger Atemschutz Pflicht." },
    { id: "a9", cat: "atem", q: "Wer führt vor jedem Einsatz die Einsatzkurzprüfung am Pressluftatmer durch?",
      a: ["Der Atemschutzgeräteträger selbst", "Der Atemschutzgerätewart", "Der Gruppenführer", "Der Maschinist"],
      e: "Jeder Geräteträger prüft sein Gerät unmittelbar vor dem Einsatz selbst (Hochdruckdichtheit, Warnsignal, Maske)." },
    { id: "a10", cat: "atem", q: "Welche jährlichen Pflichten hat ein Atemschutzgeräteträger?",
      a: ["Belastungsübung (z. B. Übungsstrecke), Unterweisung und Einsatz oder Übung unter Atemschutz", "Nur eine ärztliche Untersuchung", "Ein Sprechfunklehrgang", "Keine – der Lehrgang gilt dauerhaft"],
      e: "FwDV 7 fordert jährlich eine Belastungsübung, eine Unterweisung sowie eine Einsatzübung bzw. einen Einsatz unter Atemschutz." },

    // ---------- Geräte & Fahrzeuge ----------
    { id: "g1", cat: "geraet", q: "Welchen Klauenabstand hat eine C-Kupplung?",
      a: ["66 mm", "89 mm", "133 mm", "31 mm"],
      e: "Storz-Kupplungen: D = 31 mm, C = 66 mm, B = 89 mm, A = 133 mm." },
    { id: "g2", cat: "geraet", q: "Welchen Klauenabstand hat eine B-Kupplung?",
      a: ["89 mm", "66 mm", "133 mm", "52 mm"],
      e: "B-Kupplung = 89 mm Klauenabstand, passend für B-Schläuche mit 75 mm Innendurchmesser." },
    { id: "g3", cat: "geraet", q: "Welchen Innendurchmesser hat ein B-Druckschlauch?",
      a: ["75 mm", "42 mm", "110 mm", "52 mm"],
      e: "B-Schlauch: 75 mm. C-Schläuche gibt es mit 42 mm und 52 mm Innendurchmesser." },
    { id: "g4", cat: "geraet", q: "Welche Länge hat ein B-Druckschlauch standardmäßig?",
      a: ["20 m", "15 m", "30 m", "5 m"],
      e: "B-Druckschläuche sind standardmäßig 20 m lang (es gibt auch 5 m und 35 m). C-Schläuche sind meist 15 m lang." },
    { id: "g5", cat: "geraet", q: "Was bedeutet die Pumpenbezeichnung FPN 10-1000?",
      a: ["Feuerlöschkreiselpumpe Normaldruck: 1000 l/min bei 10 bar", "1000 bar bei 10 l/min", "10 Pumpen mit je 1000 Litern", "10 m Saughöhe, 1000 l Tank"],
      e: "FPN = Feuerlöschkreiselpumpe Normaldruck, Nennförderdruck 10 bar, Nennförderstrom 1000 l/min." },
    { id: "g6", cat: "geraet", q: "Was bedeutet die Bezeichnung DLK 23/12?",
      a: ["Drehleiter mit Korb: 23 m Nennrettungshöhe bei 12 m Nennausladung", "23 m Länge und 12 Personen", "12 m Höhe bei 23 m Ausladung", "Baujahr 2023, 12. Modell"],
      e: "Die DLK 23/12 erreicht 23 m Rettungshöhe bei 12 m Ausladung." },
    { id: "g7", cat: "geraet", q: "Welche Ein- und Abgänge hat ein Standard-Verteiler?",
      a: ["Einen B-Eingang, zwei C-Abgänge und einen B-Abgang", "Zwei B-Eingänge, einen A-Abgang", "Einen C-Eingang, drei D-Abgänge", "Einen A-Eingang, zwei B-Abgänge"],
      e: "Der Verteiler (B-CBC) teilt eine B-Leitung in zwei C-Leitungen und eine weitere B-Leitung auf; jeder Abgang ist absperrbar." },
    { id: "g8", cat: "geraet", q: "Was gibt die obere Zahl auf einem Hydranten-Hinweisschild an?",
      a: ["Die Nennweite der Rohrleitung in mm", "Die Hausnummer", "Den Wasserdruck in bar", "Die Hydrantennummer"],
      e: "Oben steht die Nennweite (z. B. 100 = DN 100), darunter die Lage des Hydranten in Metern, bezogen auf das Schild." },
    { id: "g9", cat: "geraet", q: "In welchem Winkel soll eine Steckleiter angestellt werden?",
      a: ["65° bis 75°", "45° bis 55°", "80° bis 90°", "Beliebig, Hauptsache stabil"],
      e: "FwDV 10: Anstellwinkel 65–75°. Zu steil kippt sie nach hinten, zu flach rutscht sie weg oder bricht durch." },
    { id: "g10", cat: "geraet", q: "Wie viele Steckleiterteile dürfen maximal zusammengesteckt werden?",
      a: ["4 Teile", "2 Teile", "6 Teile", "Beliebig viele"],
      e: "Vier Teile ergeben eine Rettungshöhe von ca. 7 m (etwa 2. Obergeschoss)." },
    { id: "g11", cat: "geraet", q: "Wofür steht die Abkürzung HLF?",
      a: ["Hilfeleistungslöschgruppenfahrzeug", "Hochleistungslöschfahrzeug", "Hubrettungs-Leiterfahrzeug", "Hilfs-Löschfahrzeug"],
      e: "Das HLF (z. B. HLF 10 / HLF 20) kombiniert Löschgruppenfahrzeug und Ausrüstung für die technische Hilfeleistung." },
    { id: "g12", cat: "geraet", q: "Welchen Vorteil hat ein Hohlstrahlrohr gegenüber einem einfachen Mehrzweckstrahlrohr?",
      a: ["Durchflussmenge und Strahlform (Voll-/Sprühstrahl) sind fein einstellbar", "Es braucht keinen Wasserdruck", "Es ist nur für Schaum geeignet", "Es hat keine Absperrung"],
      e: "Hohlstrahlrohre erlauben einstellbare Durchflussmengen, Sprühstrahl für Rauchgaskühlung und einen Mannschutz-Schirm." },

    // ---------- Knoten & Leinen ----------
    { id: "k1", cat: "knoten", q: "Wofür wird der Mastwurf verwendet?",
      a: ["Zum Befestigen einer Leine an Gegenständen (z. B. Strahlrohr, Pfosten)", "Zum Verbinden zweier Leinen", "Zum Retten von Personen", "Zum Verkürzen einer Leine"],
      e: "Der Mastwurf ist der Allround-Knoten zum Anschlagen an Gegenständen – mit Halbschlag gesichert." },
    { id: "k2", cat: "knoten", q: "Wofür wird der Schotenstich verwendet?",
      a: ["Zum Verbinden zweier Leinen unterschiedlicher Stärke", "Zum Hochziehen von Leitern", "Zum Retten aus Höhen", "Als Abschlussknoten"],
      e: "Bei nassen oder glatten Leinen wird der doppelte Schotenstich verwendet." },
    { id: "k3", cat: "knoten", q: "Wofür wird der Kreuzknoten verwendet?",
      a: ["Zum Verbinden zweier gleich starker Leinen bzw. Bandenden", "Zum Befestigen am Strahlrohr", "Zum Hochziehen von Stangen", "Zur Selbstrettung"],
      e: "Der Kreuzknoten verbindet gleich starke Enden. Bei ungleichen Stärken: Schotenstich." },
    { id: "k4", cat: "knoten", q: "Wofür wird der Zimmermannsschlag verwendet?",
      a: ["Zum Hochziehen oder Ablassen von Gegenständen wie Stangen, Rohren oder Balken", "Zum Verbinden zweier Leinen", "Zum Retten von Personen", "Zum Sichern eines Feuerwehrgurtes"],
      e: "Der Zimmermannsschlag wird in Kombination mit einem oder mehreren Halbschlägen zum Führen des Gegenstandes verwendet." },
    { id: "k5", cat: "knoten", q: "Woraus besteht der Rettungsknoten?",
      a: ["Aus einem Brustbund mit Pfahlstich", "Aus zwei Mastwürfen", "Aus Kreuzknoten und Halbschlag", "Aus einem Schotenstich"],
      e: "FwDV 1: Der Rettungsknoten (Brustbund mit Pfahlstich) dient zum Retten und Selbstretten mit der Feuerwehrleine." },
    { id: "k6", cat: "knoten", q: "Wie lang ist eine Feuerwehrleine?",
      a: ["30 m", "20 m", "15 m", "50 m"],
      e: "Feuerwehrleine: 30 m, geeignet zum Retten und Selbstretten. Die Mehrzweckleine ist 20 m lang." },
    { id: "k7", cat: "knoten", q: "Darf eine Mehrzweckleine zum Retten von Personen verwendet werden?",
      a: ["Nein, dafür ist ausschließlich die Feuerwehrleine vorgesehen", "Ja, immer", "Ja, aber nur bis 2 Personen", "Nur in der Höhe bis 10 m"],
      e: "Die Mehrzweckleine dient z. B. zum Sichern und Hochziehen von Geräten, nicht zum Retten." },
    { id: "k8", cat: "knoten", q: "Welche Eigenschaft hat der Pfahlstich?",
      a: ["Er bildet eine feste Schlinge, die sich unter Last nicht zuzieht", "Er zieht sich unter Last zu", "Er löst sich selbstständig", "Er verbindet zwei Leinen"],
      e: "Der Pfahlstich ist eine feste Schlaufe – deshalb wird er u. a. beim Rettungsknoten verwendet." },

    // ---------- Technische Hilfe ----------
    { id: "t1", cat: "th", q: "Welche Mindestabstände gelten bei nicht ausgelösten Airbags („30-60-90-Regel“)?",
      a: ["Seitenairbag 30 cm, Fahrerairbag 60 cm, Beifahrerairbag 90 cm", "Fahrer 30 cm, Beifahrer 60 cm, Seite 90 cm", "Alle Airbags 90 cm", "Seite 60 cm, Fahrer 90 cm, Beifahrer 30 cm"],
      e: "Nicht ausgelöste Airbags können noch auslösen. Abstand halten und den Entfaltungsbereich nicht mit dem Körper blockieren." },
    { id: "t2", cat: "th", q: "Was hat beim Eintreffen an einem Verkehrsunfall erste Priorität?",
      a: ["Eigenschutz – Absichern der Einsatzstelle", "Sofort die Tür mit dem Spreizer öffnen", "Fotos für die Polizei machen", "Fahrzeugpapiere suchen"],
      e: "Erst absichern (Fahrzeugaufstellung, Warnmittel, Beleuchtung), dann erkunden und retten." },
    { id: "t3", cat: "th", q: "Wann wird eine „Sofortrettung“ (Crashrettung) durchgeführt?",
      a: ["Wenn akute Lebensgefahr besteht, z. B. Brand oder nicht behandelbarer Atem-/Kreislaufstillstand", "Immer, um Zeit zu sparen", "Wenn der Patient es verlangt", "Nur nachts"],
      e: "Normalfall ist die patientengerechte Rettung in Absprache mit dem Rettungsdienst. Bei akuter Lebensgefahr hat Schnelligkeit Vorrang." },
    { id: "t4", cat: "th", q: "Warum wird ein Unfallfahrzeug vor der Rettung stabilisiert?",
      a: ["Um Bewegungen zu verhindern, die den Patienten oder die Retter gefährden", "Damit es nicht gestohlen wird", "Weil es der Abschleppdienst verlangt", "Um den Tank zu entleeren"],
      e: "Unkontrollierte Fahrzeugbewegungen können Wirbelsäulenverletzungen verschlimmern und Einsatzkräfte gefährden." },
    { id: "t5", cat: "th", q: "Wie verhält sich Einscheiben-Sicherheitsglas (ESG, z. B. Seitenscheiben) beim Zerstören?",
      a: ["Es zerfällt in viele kleine, stumpfe Krümel", "Es bleibt in der Folie hängen", "Es muss mit der Glassäge geschnitten werden", "Es splittert in lange, scharfe Scherben"],
      e: "ESG zerkrümelt (z. B. mit Federkörner). Verbundglas (Frontscheibe) wird gesägt oder geschnitten." },
    { id: "t6", cat: "th", q: "Woran erkennt man Hochvolt-Leitungen in Elektro- und Hybridfahrzeugen?",
      a: ["An der orangen Farbe der Leitungen", "An roter Farbe", "An blauer Farbe", "Sie sind nicht erkennbar"],
      e: "HV-Komponenten sind orange gekennzeichnet. Informationen liefert die Rettungskarte des Fahrzeugs." },
    { id: "t7", cat: "th", q: "Welche Informationen liefert die Rettungskarte eines Fahrzeugs?",
      a: ["Lage von Airbags, Gasgeneratoren, Verstärkungen, Batterien und Abschaltmöglichkeiten", "Fahrzeughalter und Versicherung", "Reifendruck und Ölstand", "Die Kfz-Steuer"],
      e: "Die Rettungskarte zeigt fahrzeugspezifisch, wo geschnitten werden darf und wo Gefahren liegen." },
    { id: "t8", cat: "th", q: "Welcher Brandschutz ist bei einer technischen Rettung am Pkw sicherzustellen?",
      a: ["Mindestens ein Feuerlöscher sowie ein einsatzbereites Strahlrohr (z. B. Schnellangriff)", "Kein Brandschutz nötig", "Nur ein Eimer Wasser", "Schaumteppich über die ganze Straße"],
      e: "Auslaufende Betriebsstoffe und Funkenbildung bei der Rettung können Brände auslösen – Brandschutz ist immer sicherzustellen." },

    // ---------- Gefahrstoffe ----------
    { id: "c1", cat: "abc", q: "Wofür steht die GAMS-Regel?",
      a: ["Gefahr erkennen – Absperren – Menschenrettung durchführen – Spezialkräfte alarmieren", "Gefahrgut – Abstand – Messen – Schützen", "Gase – Atemschutz – Messung – Sperren", "Gruppe – Angriff – Maschinist – Sicherheitstrupp"],
      e: "GAMS ist die Erstmaßnahme-Regel für Einsätze mit gefährlichen Stoffen." },
    { id: "c2", cat: "abc", q: "Was steht auf einer orangefarbenen Warntafel oben bzw. unten?",
      a: ["Oben die Gefahrnummer (Kemler-Zahl), unten die UN-Nummer", "Oben die UN-Nummer, unten die Gefahrnummer", "Oben das Gewicht, unten die Menge", "Oben die Firma, unten die Telefonnummer"],
      e: "Gefahrnummer oben (z. B. 33), UN-Nummer unten (z. B. 1203). Die UN-Nummer identifiziert den Stoff." },
    { id: "c3", cat: "abc", q: "Was bedeutet ein „X“ vor der Gefahrnummer?",
      a: ["Der Stoff reagiert gefährlich mit Wasser", "Der Stoff ist explosiv", "Der Stoff ist radioaktiv", "Der Stoff ist ungefährlich"],
      e: "Beispiel: X423 – reagiert mit Wasser unter Bildung entzündbarer Gase. Wasser nur nach Rücksprache mit Fachleuten!" },
    { id: "c4", cat: "abc", q: "Was bedeutet die Gefahrnummer 33?",
      a: ["Leicht entzündbarer flüssiger Stoff (Flammpunkt unter 23 °C)", "Giftiger Stoff", "Ätzender Stoff", "Entzündbares Gas"],
      e: "Die Verdopplung einer Ziffer zeigt eine Verstärkung der Gefahr an. 3 = entzündbare Flüssigkeit." },
    { id: "c5", cat: "abc", q: "Welcher Stoff hat die UN-Nummer 1203?",
      a: ["Benzin (Ottokraftstoff)", "Diesel", "Propan", "Chlor"],
      e: "UN 1203 = Benzin, meist mit Gefahrnummer 33. Diesel hat UN 1202 (Gefahrnummer 30)." },
    { id: "c6", cat: "abc", q: "Wie nähert man sich einer Gefahrstoff-Einsatzstelle?",
      a: ["Mit dem Wind im Rücken und möglichst von oben (Gefälle beachten)", "Gegen den Wind, damit man den Geruch wahrnimmt", "Von unten, um Flüssigkeiten zu sehen", "Auf dem schnellsten Weg, egal von wo"],
      e: "Wind im Rücken verhindert, dass Gase/Dämpfe zu den Einsatzkräften getrieben werden; Flüssigkeiten laufen bergab." },
    { id: "c7", cat: "abc", q: "Welche Radien gelten in der Erstphase als Orientierung für Gefahren- und Absperrbereich?",
      a: ["Gefahrenbereich ca. 50 m, Absperrbereich ca. 100 m", "Gefahrenbereich 10 m, Absperrbereich 20 m", "Gefahrenbereich 500 m, Absperrbereich 1000 m", "Es gibt keine Richtwerte"],
      e: "FwDV 500: Ohne genauere Erkenntnisse zunächst 50 m Gefahrenbereich und 100 m Absperrbereich; später nach Messung anpassen." },
    { id: "c8", cat: "abc", q: "Welches „A“ der Gefahrenmatrix (AAAA-C-EEEE) steht für radioaktive Strahlung?",
      a: ["Atomare Gefahren", "Ausbreitung", "Angstreaktion", "Atemgifte"],
      e: "4 A: Atemgifte, Angstreaktion, Ausbreitung, Atomare Gefahren – C: Chemische Gefahren – 4 E: Erkrankung/Verletzung, Explosion, Elektrizität, Einsturz." },
    { id: "c9", cat: "abc", q: "Welche Gefahr zählt NICHT zu den vier „E“ der Gefahrenmatrix?",
      a: ["Erfrieren", "Explosion", "Elektrizität", "Einsturz"],
      e: "Die vier E sind: Erkrankung/Verletzung, Explosion, Elektrizität, Einsturz." },

    // ---------- Erste Hilfe ----------
    { id: "e1", cat: "eh", q: "In welchem Verhältnis werden Herzdruckmassage und Beatmung beim Erwachsenen durchgeführt?",
      a: ["30 : 2", "15 : 2", "5 : 1", "30 : 5"],
      e: "30 Thoraxkompressionen, dann 2 Beatmungen. Ohne Beatmungsmöglichkeit: durchgehend drücken." },
    { id: "e2", cat: "eh", q: "Mit welcher Tiefe und Frequenz wird beim Erwachsenen gedrückt?",
      a: ["5–6 cm Tiefe, 100–120 pro Minute", "2–3 cm, 60 pro Minute", "8–10 cm, 150 pro Minute", "1 cm, 80 pro Minute"],
      e: "Fest und schnell drücken – mittig auf dem Brustkorb, vollständige Entlastung zwischen den Kompressionen." },
    { id: "e3", cat: "eh", q: "Wie wird eine bewusstlose Person mit normaler Atmung gelagert?",
      a: ["In der stabilen Seitenlage", "In Schocklage mit erhöhten Beinen", "Sitzend", "Flach auf dem Bauch"],
      e: "Die stabile Seitenlage hält die Atemwege frei. Atmung regelmäßig kontrollieren." },
    { id: "e4", cat: "eh", q: "Wie lange darf die Atemkontrolle höchstens dauern?",
      a: ["Maximal 10 Sekunden", "1 Minute", "30 Sekunden", "So lange, bis man sicher ist"],
      e: "Kopf überstrecken, sehen – hören – fühlen, maximal 10 Sekunden. Keine normale Atmung → Notruf und Reanimation." },
    { id: "e5", cat: "eh", q: "Welche Anzeichen sprechen für einen Schock?",
      a: ["Blasse, kaltschweißige Haut, schneller, schwacher Puls, Unruhe", "Rote, heiße Haut und langsamer Puls", "Starker Hunger", "Erhöhte Körpertemperatur und Lachen"],
      e: "Schockbekämpfung: Ursache beheben (Blutung stillen), Wärmeerhalt, Betreuung, ggf. Beine hochlagern." },
    { id: "e6", cat: "eh", q: "Wie werden kleinflächige Verbrennungen erstversorgt?",
      a: ["Mit handwarmem Wasser kurz (ca. 10 Min.) kühlen und keimfrei abdecken", "Mit Eis lange kühlen", "Mit Butter oder Mehl bestreichen", "Brandblasen öffnen"],
      e: "Nur kleine Flächen kühlen – großflächiges Kühlen führt zur Unterkühlung. Keine Hausmittel!" },
    { id: "e7", cat: "eh", q: "Wofür wird der Rautek-Rettungsgriff verwendet?",
      a: ["Um eine Person schnell aus einem Gefahrenbereich zu ziehen", "Zur Herzdruckmassage", "Zum Anlegen eines Druckverbandes", "Zum Tragen auf der Trage"],
      e: "Der Rettungsgriff ermöglicht einem einzelnen Helfer, eine Person aus einer Gefahrenzone (z. B. Fahrzeug) zu retten." },
    { id: "e8", cat: "eh", q: "Was ist die erste Maßnahme bei einer starken Blutung am Arm?",
      a: ["Verletzten Arm hochhalten und abdrücken, dann Druckverband (ggf. Tourniquet)", "Abwarten, bis der Rettungsdienst kommt", "Wunde auswaschen", "Pflaster aufkleben"],
      e: "Starke Blutungen sind lebensbedrohlich und haben Vorrang. Eigenschutz: Einmalhandschuhe." },

    // ---------- Sprechfunk ----------
    { id: "s1", cat: "funk", q: "Was bedeutet Status 3?",
      a: ["Einsatz übernommen / Anfahrt", "Ankunft am Einsatzort", "Einsatzbereit auf Wache", "Nicht einsatzbereit"],
      e: "Status 1: frei über Funk – 2: frei auf Wache – 3: Einsatz übernommen – 4: am Einsatzort – 5: Sprechwunsch – 6: nicht einsatzbereit." },
    { id: "s2", cat: "funk", q: "Was bedeutet Status 4?",
      a: ["Am Einsatzort eingetroffen", "Einsatz übernommen", "Sprechwunsch", "Einsatzbereit über Funk"],
      e: "Status 4 wird beim Eintreffen an der Einsatzstelle gedrückt." },
    { id: "s3", cat: "funk", q: "Was bedeutet Status 5?",
      a: ["Sprechwunsch", "Notruf", "Nicht einsatzbereit", "Patient aufgenommen"],
      e: "Mit Status 5 meldet sich ein Fahrzeug bei der Leitstelle zum Gespräch an." },
    { id: "s4", cat: "funk", q: "Was bedeutet Status 0?",
      a: ["Priorisierter Sprechwunsch / Notruf", "Fahrzeug außer Dienst", "Einsatzbereit über Funk", "Funkgerät aus"],
      e: "Status 0 ist der dringende (priorisierte) Sprechwunsch, z. B. bei einer Gefahr für Einsatzkräfte." },
    { id: "s5", cat: "funk", q: "Auf welchem Standard basiert der BOS-Digitalfunk in Deutschland?",
      a: ["TETRA", "GSM", "DECT", "LTE-Bluetooth"],
      e: "TETRA (Terrestrial Trunked Radio). Betriebsarten: TMO (über Netz) und DMO (Gerät zu Gerät)." },
    { id: "s6", cat: "funk", q: "Wie beginnt ein Funkanruf korrekt?",
      a: ["„[Gerufene Stelle] von [rufender Stelle], kommen.“", "„Hallo, hier ist …“", "„[Rufende Stelle] an alle, Ende.“", "„Kommen, kommen, kommen.“"],
      e: "Beispiel: „Florian Musterstadt von Florian Musterstadt 1-46-1, kommen.“ – Erst der Gerufene, dann der Rufende." },
    { id: "s7", cat: "funk", q: "Welcher Funkrufname wird bei den Feuerwehren verwendet?",
      a: ["Florian", "Heros", "Pelikan", "Christoph"],
      e: "„Florian“ ist der Rufname der Feuerwehren. „Heros“ = THW, „Christoph“ = Rettungshubschrauber." },
    { id: "s8", cat: "funk", q: "Was bedeutet das Wort „Ende“ im Sprechfunkverkehr?",
      a: ["Das Gespräch ist beendet, keine Antwort erwartet", "Bitte antworten", "Wiederholen", "Warten"],
      e: "„Kommen“ = Aufforderung zur Antwort. „Ende“ = Gespräch beendet." },

    // ---------- Sicherheit & Vorschriften ----------
    { id: "r1", cat: "recht", q: "Welche Unfallverhütungsvorschrift gilt speziell für Feuerwehren?",
      a: ["DGUV Vorschrift 49 „Feuerwehren“", "DGUV Vorschrift 1 „Bauarbeiten“", "StVO § 35", "DIN EN 469"],
      e: "Die DGUV Vorschrift 49 (früher GUV-V C 53) regelt den Unfallschutz in Feuerwehren." },
    { id: "r2", cat: "recht", q: "Wer regelt in Deutschland das Feuerwehrwesen gesetzlich?",
      a: ["Die Bundesländer (Feuerwehr-/Brandschutzgesetze)", "Der Bund", "Die EU", "Der Deutsche Feuerwehrverband"],
      e: "Brandschutz ist Ländersache – deshalb unterscheiden sich z. B. Dienstgrade und Ausbildungsbezeichnungen." },
    { id: "r3", cat: "recht", q: "Welche FwDV regelt die Grundtätigkeiten (z. B. Knoten, Leitern tragen, Schläuche kuppeln)?",
      a: ["FwDV 1", "FwDV 3", "FwDV 7", "FwDV 100"],
      e: "FwDV 1: Grundtätigkeiten – Lösch- und Hilfeleistungseinsatz." },
    { id: "r4", cat: "recht", q: "Welche FwDV regelt „Führung und Leitung im Einsatz“?",
      a: ["FwDV 100", "FwDV 2", "FwDV 500", "FwDV 10"],
      e: "FwDV 100 beschreibt Führungssystem, Führungsvorgang und Führungsstufen." },
    { id: "r5", cat: "recht", q: "Was gehört zur persönlichen Schutzausrüstung (PSA) im Brandeinsatz mindestens?",
      a: ["Feuerwehrschutzanzug, Helm mit Nackenschutz, Schutzhandschuhe, Schutzschuhwerk", "Nur Helm und Handschuhe", "Warnweste und Sportschuhe", "Dienstuniform"],
      e: "Im Innenangriff kommen Feuerschutzhaube und umluftunabhängiger Atemschutz hinzu." },
    { id: "r6", cat: "recht", q: "Welcher Grundsatz gilt für jeden Einsatz?",
      a: ["Eigenschutz hat Vorrang – nur wer selbst unverletzt ist, kann helfen", "Rettung um jeden Preis", "Schnelligkeit vor Sicherheit", "Sachwerte vor Menschen"],
      e: "Verletzte Einsatzkräfte binden zusätzliche Kräfte und können nicht mehr helfen." }
  ],

  // ---------- Zuordnungs-Spiele ----------
  matchSets: [
    { id: "m_brandkl", title: "Brandklassen", icon: "🔥", pairs: [
      ["A", "Feste, glutbildende Stoffe"], ["B", "Flüssige / flüssig werdende Stoffe"], ["C", "Gase"], ["D", "Metalle"], ["F", "Speiseöle und -fette"] ] },
    { id: "m_status", title: "Statusmeldungen", icon: "📻", pairs: [
      ["Status 1", "Einsatzbereit über Funk"], ["Status 2", "Einsatzbereit auf Wache"], ["Status 3", "Einsatz übernommen"], ["Status 4", "Am Einsatzort"], ["Status 5", "Sprechwunsch"], ["Status 6", "Nicht einsatzbereit"] ] },
    { id: "m_knoten", title: "Knoten & Verwendung", icon: "🪢", pairs: [
      ["Mastwurf", "Befestigen an Gegenständen"], ["Schotenstich", "Leinen ungleicher Stärke verbinden"], ["Kreuzknoten", "Gleich starke Enden verbinden"], ["Zimmermannsschlag", "Stangen hochziehen / ablassen"], ["Rettungsknoten", "Retten und Selbstretten"] ] },
    { id: "m_fwdv", title: "Dienstvorschriften", icon: "📘", pairs: [
      ["FwDV 1", "Grundtätigkeiten"], ["FwDV 2", "Ausbildung"], ["FwDV 3", "Einheiten im Löscheinsatz"], ["FwDV 7", "Atemschutz"], ["FwDV 10", "Tragbare Leitern"], ["FwDV 100", "Führung und Leitung"], ["FwDV 500", "Einheiten im ABC-Einsatz"] ] },
    { id: "m_kupplung", title: "Storz-Kupplungen", icon: "🧰", pairs: [
      ["D-Kupplung", "31 mm Klauenabstand"], ["C-Kupplung", "66 mm Klauenabstand"], ["B-Kupplung", "89 mm Klauenabstand"], ["A-Kupplung", "133 mm Klauenabstand"] ] },
    { id: "m_kemler", title: "Gefahrnummern", icon: "☣️", pairs: [
      ["23", "Entzündbares Gas"], ["30", "Entzündbarer flüssiger Stoff"], ["33", "Leicht entzündbarer flüssiger Stoff"], ["60", "Giftiger Stoff"], ["80", "Ätzender Stoff"] ] },
    { id: "m_gams", title: "Gefahrenmatrix (AAAA-C-EEEE)", icon: "⚠️", pairs: [
      ["A", "Atemgifte · Angstreaktion · Ausbreitung · Atomare Gefahren"], ["C", "Chemische Gefahren"], ["E", "Erkrankung/Verletzung · Explosion · Elektrizität · Einsturz"] ] }
  ],

  // ---------- Einsatzszenarien ----------
  // Jede Option: t = Text, p = Punkte (2 = optimal, 1 = vertretbar, 0 = falsch), f = Feedback
  scenarios: [
    {
      id: "sz_wohnung", title: "Zimmerbrand – Kind vermisst", icon: "🏠", role: "Angriffstruppführer", difficulty: "Mittel",
      intro: "Alarm 02:14 Uhr: Wohnungsbrand im 1. OG eines Mehrfamilienhauses. Beim Eintreffen dringt Rauch aus einem Fenster. Eine Nachbarin ruft: „Im Kinderzimmer ist noch der kleine Jonas!“ Du bist Angriffstruppführer, der Gruppenführer gibt euch den Auftrag zur Menschenrettung mit erstem Rohr über den Treppenraum.",
      steps: [
        { s: "Ihr steht unter Atemschutz vor der geschlossenen Wohnungstür. Was tust du?", o: [
          { t: "Tür auf Wärme prüfen (Handrücken/Wärmebildkamera), in Deckung gehen, Strahlrohr bereit, Tür kontrolliert öffnen", p: 2, f: "Richtig: Türöffnungsprozedur. Ihr schützt euch vor Durchzündung und kontrolliert die Luftzufuhr." },
          { t: "Tür sofort komplett aufreißen und hineinstürmen – es geht um ein Kind", p: 0, f: "Gefährlich! Unkontrollierte Sauerstoffzufuhr kann eine Durchzündung oder einen Backdraft auslösen – dann gibt es drei Opfer." },
          { t: "Warten, bis ein Überdrucklüfter gesetzt ist", p: 1, f: "Lüftung kann sinnvoll sein, aber nicht ohne Abstimmung und nicht vor Kenntnis der Lage. Menschenrettung hat Priorität." } ] },
        { s: "In der Wohnung ist null Sicht. Wie sucht ihr nach dem Kind?", o: [
          { t: "Systematisch an einer Wand entlang (Links- oder Rechtsregel), Schlauch als Rückweg, auch unter Betten und in Schränken", p: 2, f: "Genau. Kinder verstecken sich häufig. Systematisches Vorgehen sichert auch euren Rückweg." },
          { t: "Aufrecht schnell durch alle Räume laufen und rufen", p: 0, f: "Aufrecht ist es heißer, ihr verliert die Orientierung und übersieht versteckte Personen." },
          { t: "Trupp trennt sich, um schneller zu suchen", p: 0, f: "Niemals trennen! Ein Trupp geht gemeinsam vor und gemeinsam zurück (FwDV 7)." } ] },
        { s: "Ihr findet Jonas bewusstlos unter dem Bett. Was jetzt?", o: [
          { t: "Sofort auf dem kürzesten sicheren Weg ins Freie bringen und Meldung an den Gruppenführer", p: 2, f: "Richtig. Rettung aus dem Gefahrenbereich hat Vorrang – Rettungsdienst übernimmt draußen." },
          { t: "Erst das Feuer löschen, dann das Kind rausbringen", p: 0, f: "Falsch. Jede Sekunde im Rauch kann tödlich sein. Menschenrettung vor Brandbekämpfung." },
          { t: "Vor Ort mit der Reanimation beginnen", p: 0, f: "Im Brandrauch ist keine wirksame Versorgung möglich. Erst raus aus dem Gefahrenbereich." } ] },
        { s: "Wieder drinnen bei den Löscharbeiten ertönt der Restdruckwarner deines Truppmanns. Deine Reaktion?", o: [
          { t: "Der ganze Trupp tritt sofort den Rückzug an und meldet dies der Atemschutzüberwachung", p: 2, f: "Korrekt. Ein Trupp geht gemeinsam zurück, die Überwachung wird informiert." },
          { t: "Truppmann allein zurückschicken, du löschst weiter", p: 0, f: "Nie allein! Trupp bleibt zusammen." },
          { t: "Noch kurz weiterarbeiten, der Brand ist fast aus", p: 0, f: "Der Restdruckwarner ist das späteste Signal zum Rückzug – keine Diskussion." } ] }
      ]
    },
    {
      id: "sz_vu", title: "VU – Person eingeklemmt", icon: "🚗", role: "Gruppenführer HLF", difficulty: "Mittel",
      intro: "Landstraße, Dämmerung. Ein Pkw ist frontal gegen einen Baum geprallt. Der Fahrer ist ansprechbar, aber im Fußraum eingeklemmt. Der Rettungsdienst ist alarmiert. Du triffst als Gruppenführer mit dem HLF ein.",
      steps: [
        { s: "Wo stellst du das HLF auf?", o: [
          { t: "Vor der Unfallstelle, schräg als Sperre zum fließenden Verkehr, mit Warnbeleuchtung und Absicherung", p: 2, f: "Richtig: Das Fahrzeug schützt die Einsatzstelle (Eigenschutz). Zusätzlich Warndreiecke/Leitkegel." },
          { t: "Direkt neben das Unfallfahrzeug, um kurze Wege zu haben", p: 0, f: "Dann ist die Einsatzstelle ungeschützt und der Arbeitsraum zugestellt." },
          { t: "Weit hinter der Unfallstelle, damit der Rettungsdienst Platz hat", p: 1, f: "Platz für den RD ist wichtig, aber ohne Absicherung zum Verkehr gefährdest du deine Kräfte." } ] },
        { s: "Der Fahrerairbag hat nicht ausgelöst. Was ordnest du an?", o: [
          { t: "Abstand 60 cm zum Fahrerairbag einhalten, Zündung aus, Batterie nach Rettungskarte abklemmen", p: 2, f: "Genau – 30-60-90-Regel und Rettungskarte beachten." },
          { t: "Den Airbag mit Klebeband sichern und weiterarbeiten", p: 0, f: "Klebeband hält einen Airbag nicht auf. Abstand und Abschalten sind entscheidend." },
          { t: "Nichts besonderes – der Airbag ist ja kaputt", p: 0, f: "Ein nicht ausgelöster Airbag ist hochgefährlich für Patient und Retter." } ] },
        { s: "Was passiert vor dem Einsatz von Schere und Spreizer?", o: [
          { t: "Fahrzeug stabilisieren, Brandschutz sicherstellen, Glasmanagement, Patient betreuen (innere Betreuung)", p: 2, f: "Perfekt – das ist die sichere Vorbereitung jeder technischen Rettung." },
          { t: "Sofort das Dach abnehmen", p: 0, f: "Ohne Stabilisierung und Glasmanagement gefährdest du Patient und Kräfte." },
          { t: "Nur den Brandschutz aufbauen", p: 1, f: "Brandschutz ist wichtig, aber Stabilisierung und Betreuung fehlen." } ] },
        { s: "Der Notarzt meldet: Der Patient wird zunehmend instabil. Wie geht es weiter?", o: [
          { t: "Rettungstaktik mit dem Notarzt abstimmen und ggf. auf eine schnelle Rettung umstellen", p: 2, f: "Richtig. Die Rettungsart wird immer gemeinsam mit dem Rettungsdienst festgelegt." },
          { t: "Plan beibehalten – patientengerecht dauert eben", p: 0, f: "Der Zustand des Patienten bestimmt das Tempo. Absprache ist Pflicht." },
          { t: "Den Patienten mit Gewalt herausziehen", p: 0, f: "Unkoordinierte Rettung kann tödliche Folgen haben." } ] }
      ]
    },
    {
      id: "sz_gefahrgut", title: "Gefahrgut-Lkw verunglückt", icon: "☣️", role: "Gruppenführer LF", difficulty: "Schwer",
      intro: "Ein Tanklastzug ist auf der Kreisstraße umgekippt. Aus dem Tank läuft eine Flüssigkeit. Die orange Warntafel zeigt oben 33, unten 1203. Der Fahrer sitzt benommen neben dem Fahrzeug.",
      steps: [
        { s: "Wie nähert ihr euch der Einsatzstelle?", o: [
          { t: "Mit dem Wind im Rücken, möglichst von oben, mit Abstand halten und erkunden", p: 2, f: "Richtig – Dämpfe ziehen von euch weg, Flüssigkeit läuft nicht auf euch zu." },
          { t: "Gegen den Wind, um den Geruch zu prüfen", p: 0, f: "Niemals! Riechen ist keine Messmethode und kann tödlich sein." },
          { t: "Direkt bis an den Lkw heranfahren", p: 0, f: "Euer Fahrzeug kann Zündquelle sein, und ihr steht mitten im Gefahrenbereich." } ] },
        { s: "Was bedeutet die Warntafel 33 / 1203?", o: [
          { t: "Benzin – leicht entzündbare Flüssigkeit, hohe Brand- und Explosionsgefahr", p: 2, f: "Genau. Zündquellen vermeiden, Brandschutz aufbauen." },
          { t: "Diesel – kaum gefährlich", p: 0, f: "Diesel wäre UN 1202 mit Gefahrnummer 30." },
          { t: "Giftiges Gas", p: 0, f: "Gas hätte eine 2 an erster Stelle der Gefahrnummer." } ] },
        { s: "Welche Erstmaßnahmen ordnest du an?", o: [
          { t: "GAMS: Gefahr erkennen, absperren (ca. 50 m/100 m), Fahrer retten unter Eigenschutz, Spezialkräfte (Gefahrgutzug) alarmieren", p: 2, f: "Lehrbuch! Dazu Zündquellen ausschließen und Brandschutz (Schaum) vorbereiten." },
          { t: "Sofort die Lache mit Wasser wegspülen", p: 0, f: "Benzin in Kanalisation/Gewässer = Umweltschaden und Explosionsgefahr in der Kanalisation." },
          { t: "Absperren und abwarten, bis Spezialkräfte kommen", p: 1, f: "Absperren ist richtig – aber die Menschenrettung (Fahrer) darf nicht vergessen werden." } ] },
        { s: "Wie verhinderst du eine Entzündung der Benzinlache?", o: [
          { t: "Zündquellen fernhalten und die Lache vorsorglich mit Schaum abdecken", p: 2, f: "Richtig. Schaum trennt die Oberfläche von Sauerstoff und unterdrückt die Dampfbildung." },
          { t: "Mit Pulver einstäuben", p: 0, f: "Pulver hat keine Langzeitwirkung gegen Dämpfe." },
          { t: "Mit Wasser-Sprühstrahl kühlen", p: 0, f: "Wasser verteilt das Benzin nur – und es schwimmt oben." } ] }
      ]
    },
    {
      id: "sz_keller", title: "Kellerbrand – verdächtige Lage", icon: "🏚️", role: "Angriffstruppführer", difficulty: "Schwer",
      intro: "Einfamilienhaus, Brand im Keller gemeldet. Die Bewohner sind draußen. Die Kellertür ist geschlossen, durch den Türspalt drückt pulsierend gelblich-grauer Rauch, das kleine Kellerfenster ist schwarz verrußt. Flammen sind nicht zu sehen.",
      steps: [
        { s: "Wie bewertest du die Anzeichen?", o: [
          { t: "Mögliche Backdraft-Gefahr: unterventilierter Brand mit brennbaren Rauchgasen", p: 2, f: "Richtig erkannt! Pulsierender Rauch und verrußte Scheiben sind klassische Warnzeichen." },
          { t: "Der Brand ist fast aus, weil keine Flammen zu sehen sind", p: 0, f: "Trügerisch! Der Brand ist nur sauerstoffarm, nicht aus." },
          { t: "Normaler Kellerbrand, sofort angreifen", p: 0, f: "Die Warnzeichen müssen in die Taktik einfließen." } ] },
        { s: "Wie gehst du vor?", o: [
          { t: "Lage dem Gruppenführer melden, Tür kühlen, aus der Deckung minimal öffnen und Rauchgase mit Sprühstößen kühlen", p: 2, f: "Genau so: melden, Deckung, kontrollierte Öffnung, Rauchgaskühlung." },
          { t: "Kellerfenster einschlagen, damit Rauch abzieht", p: 0, f: "Unkontrollierte Luftzufuhr kann genau den Backdraft auslösen." },
          { t: "Tür eintreten", p: 0, f: "Absolut gefährlich." } ] },
        { s: "Nach dem Öffnen schlagen Flammen an der Decke entlang (Rollover). Was tust du?", o: [
          { t: "Mit kurzen Sprühstößen in die Rauchschicht kühlen, tief bleiben, Rückzugsweg sichern", p: 2, f: "Richtig – Rauchgaskühlung verhindert den Übergang zum Flashover." },
          { t: "Vollstrahl auf den Boden richten", p: 0, f: "Die Gefahr ist in der Rauchschicht oben, nicht am Boden." },
          { t: "Aufstehen und Überblick verschaffen", p: 0, f: "Oben ist es am heißesten – lebensgefährlich." } ] }
      ]
    },
    {
      id: "sz_mayday", title: "Atemschutznotfall", icon: "🆘", role: "Truppführer", difficulty: "Schwer",
      intro: "Ihr sucht im 2. OG einer verqualmten Lagerhalle nach Glutnestern. Plötzlich bricht dein Truppmann zusammen und reagiert nicht mehr. Sicht: ca. 1 m.",
      steps: [
        { s: "Was ist deine erste Handlung?", o: [
          { t: "Notfallmeldung absetzen: „Mayday, Mayday, Mayday, hier …“ mit Standort und Lage", p: 2, f: "Richtig. Die Mayday-Meldung hat absoluten Vorrang und löst den Sicherheitstrupp aus." },
          { t: "Den Kollegen sofort allein herausziehen", p: 1, f: "Selbstrettung des Trupps kann richtig sein – aber zuerst MUSS die Mayday-Meldung raus." },
          { t: "Den Kollegen liegen lassen und Hilfe holen", p: 0, f: "Niemals einen Truppkameraden allein lassen." } ] },
        { s: "Wie ist die vollständige Notfallmeldung aufgebaut?", o: [
          { t: "Mayday ×3 – hier (Funkrufname) – Standort – Lage – Mayday, kommen", p: 2, f: "Korrekt nach FwDV 7." },
          { t: "Hilfe ×3 – Name – kommen", p: 0, f: "Das Codewort ist „Mayday“, und Standort/Lage fehlen." },
          { t: "Nur den Notfall-Knopf am Funkgerät drücken", p: 1, f: "Der Notrufknopf hilft, ersetzt aber nicht die Sprachmeldung mit Standort und Lage." } ] },
        { s: "Bis der Sicherheitstrupp eintrifft – was tust du?", o: [
          { t: "Atemschutz des Kollegen prüfen (Maske, Luft), Lage stabil halten, Position kenntlich machen, Druck überwachen", p: 2, f: "Genau – Luftversorgung sichern und dem Sicherheitstrupp das Finden erleichtern." },
          { t: "Die Maske des Kollegen abnehmen, damit er besser atmet", p: 0, f: "Im Rauch tödlich!" },
          { t: "Weiter Glutnester suchen", p: 0, f: "Der Notfall hat absoluten Vorrang." } ] }
      ]
    },
    {
      id: "sz_fett", title: "Küchenbrand – Fett in Flammen", icon: "🍳", role: "Truppführer", difficulty: "Leicht",
      intro: "Eine Bewohnerin hat einen Topf mit Öl auf dem Herd vergessen. Beim Eintreffen brennt das Öl im Topf, die Küche ist leicht verraucht. Die Bewohnerin steht mit einem Glas Wasser in der Hand im Flur.",
      steps: [
        { s: "Was sagst du der Bewohnerin?", o: [
          { t: "„Stopp! Kein Wasser! Bitte sofort raus ins Freie.“", p: 2, f: "Richtig – Wasser auf brennendes Fett führt zur Fettexplosion." },
          { t: "„Schütten Sie ruhig, das hilft schon mal.“", p: 0, f: "Lebensgefährlich! 1 Liter Wasser wird zu rund 1700 Litern Dampf." },
          { t: "Nichts, Hauptsache löschen", p: 0, f: "Personen im Gefahrenbereich müssen geschützt werden." } ] },
        { s: "Womit löschst du den Topfbrand?", o: [
          { t: "Herd ausschalten und Topf mit passendem Deckel abdecken bzw. Fettbrandlöscher (Klasse F) einsetzen", p: 2, f: "Perfekt: Ersticken oder F-Löscher." },
          { t: "Mit dem C-Rohr im Vollstrahl", p: 0, f: "Fettexplosion!" },
          { t: "Topf nach draußen tragen", p: 0, f: "Du verschüttest brennendes Öl und verletzt dich." } ] },
        { s: "Das Feuer ist aus. Was folgt?", o: [
          { t: "Topf abgedeckt lassen (Rückzündung!), lüften, Dunstabzug/Umgebung auf Brandausbreitung kontrollieren", p: 2, f: "Richtig. Heißes Öl kann sich wieder entzünden; Fett im Abzug kann weiterbrennen." },
          { t: "Deckel sofort abnehmen, um zu kontrollieren", p: 0, f: "Sauerstoff + heißes Öl = Rückzündung." },
          { t: "Einsatz sofort beenden", p: 1, f: "Ohne Nachkontrolle bleibt ein Restrisiko (Abzugshaube, Hängeschränke)." } ] }
      ]
    }
  ],

  // Rang-System (angelehnt an gängige Dienstgrade – je nach Bundesland verschieden)
  ranks: [
    { xp: 0,     name: "Feuerwehrmann-Anwärter/in", short: "FMA" },
    { xp: 200,   name: "Feuerwehrmann/-frau", short: "FM" },
    { xp: 600,   name: "Oberfeuerwehrmann/-frau", short: "OFM" },
    { xp: 1200,  name: "Hauptfeuerwehrmann/-frau", short: "HFM" },
    { xp: 2000,  name: "Löschmeister/in", short: "LM" },
    { xp: 3000,  name: "Oberlöschmeister/in", short: "OLM" },
    { xp: 4500,  name: "Hauptlöschmeister/in", short: "HLM" },
    { xp: 6500,  name: "Brandmeister/in", short: "BM" },
    { xp: 9000,  name: "Oberbrandmeister/in", short: "OBM" },
    { xp: 12000, name: "Hauptbrandmeister/in", short: "HBM" }
  ],

  badges: [
    { id: "first",     icon: "🎯", name: "Erster Einsatz",     desc: "Erste Übung abgeschlossen" },
    { id: "streak10",  icon: "⚡", name: "Serie 10",           desc: "10 richtige Antworten in Folge" },
    { id: "streak25",  icon: "🔥", name: "Unaufhaltsam",       desc: "25 richtige Antworten in Folge" },
    { id: "exam",      icon: "🎓", name: "Prüfung bestanden",  desc: "Prüfungssimulation mit mind. 80 % bestanden" },
    { id: "exam100",   icon: "🏆", name: "Fehlerfrei",         desc: "Prüfungssimulation mit 100 %" },
    { id: "scen1",     icon: "🚒", name: "Einsatzbereit",      desc: "Erstes Einsatzszenario abgeschlossen" },
    { id: "scenAll",   icon: "🎖️", name: "Einsatzerfahren",    desc: "Alle Einsatzszenarien abgeschlossen" },
    { id: "scenPerf",  icon: "⭐", name: "Lehrbuch-Einsatz",   desc: "Ein Szenario mit voller Punktzahl" },
    { id: "match",     icon: "🧩", name: "Zuordnungsprofi",    desc: "Zuordnungsspiel ohne Fehler" },
    { id: "blitz15",   icon: "⏱️", name: "Blitzmerker",        desc: "15 richtige Antworten in der Blitzrunde" },
    { id: "q100",      icon: "📚", name: "Wissensdurst",       desc: "100 Fragen beantwortet" },
    { id: "days7",     icon: "📅", name: "Dranbleiber",        desc: "7 Tage in Folge geübt" },
    { id: "allcats",   icon: "🧠", name: "Allrounder",         desc: "In jeder Kategorie mind. 1 Übung" }
  ]
};
