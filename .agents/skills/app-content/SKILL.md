---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Der Übersetzungsweg: Texte erschließen und übersetzen“ (lernapps/apps#537). Einheiten-App Latein
(`subject: latein`, kein Strang), Latein als 2. Fremdsprache. Erste Version: Kapitel 1–3, Stufe 5-6 (1. und 2.
Lernjahr), Lernende Klasse 6/7. Inkrement 1: Kapitel 4, Stufe 7-8 (`grades` [6, 7, 8, 9]). Kap. 5 (9-10) folgt als
Inkrement.

## Curriculum

- Grundlage ist die Lernlandkarte `lernapps/apps`, `map/latein.yaml` (Strang `texte`, Kap. 5 auch `wortschatz`). Die
  Fundstellen der Länder (HE G9, BY LehrplanPLUS, NW KLP G9) stehen als Kommentare an jedem Baustein der Karte; die
  App folgt der Karte, keinem einzelnen Lehrplan.
- Kein Material des Creators; alle Texte sind eigene Lehrtexte.
- Grammatik erklärt die App nicht: Sie verlinkt die Schwester-Apps (Live-Seiten):
  #528 https://rdmueller.github.io/latein-wortbaum/ · #529 https://rdmueller.github.io/latein-deklination/ ·
  #530 https://rdmueller.github.io/latein-pronomen/ · #531 https://rdmueller.github.io/latein-konjugation/ ·
  #532 https://rdmueller.github.io/latein-saetze/ · #533 https://rdmueller.github.io/latein-faelle/ ·
  #534 https://rdmueller.github.io/latein-satz-im-satz/. Stilmittel, Erzählperspektive, Verse: #538.

## Competencies

Kapitel 1 `vor-dem-uebersetzen` „Bevor ich übersetze“ (Station 1)

- Recap `das-brauchst-du`: `latein/aussprache-und-betonung`, `latein/wortfelder-und-sachfelder` (beide #528).
- `textsorten` – `textsorten-erkennen`: „Ich kann Erzählung, Dialog, Brief und Rede an ihren Merkmalen
  unterscheiden.“
- `vorerschliessen` – `text-vorerschliessen`: „Ich kann vor dem Übersetzen aus Überschrift, Bildern, Namen und
  Sachfeldern Vermutungen über den Inhalt eines Textes aufstellen.“
- `vorlesen` – `sinnbetont-vorlesen`: „Ich kann einen lateinischen Text so vorlesen, dass man Sinnabschnitte und
  Satzgrenzen hört.“

Kapitel 2 `satz-fuer-satz` „Satz für Satz“ (Station 2)

- Recap `das-brauchst-du`: `latein/objekte`, `latein/hauptsatz-und-nebensatz` (#532), `latein/aci-gleichzeitig` (#534).
- `konstruieren` – `satz-konstruieren`; `satzbild` – `satzbild-zeichnen`; `zielsprachengerecht` –
  `zielsprachengerecht-uebersetzen`; `pruefen` – `uebersetzung-pruefen`.

Kapitel 3 `nach-dem-uebersetzen` „Nach dem Übersetzen“ (Station 3)

- `gliedern` – `text-gliedern`; `deuten` – `text-deuten`.

Kapitel 4 `linear-und-vergleichen` „Linear lesen und Übersetzungen vergleichen“ (Stufe 7-8, zwei Werkzeuge für
Station 2; kein Recap, weil die `requires` in Kapitel 2 stehen)

- `linear-lesen` – `lineares-dekodieren`: „Ich kann einen Satz Wort für Wort von links nach rechts lesen und dabei
  Erwartungen bilden und prüfen, wie der Satz weitergeht.“
- `vergleichen` – `uebersetzungen-vergleichen`: „Ich kann verschiedene Übersetzungen eines lateinischen Textes
  vergleichen und begründen, welche besser passt.“

Später: Kap. 5 `woerterbuch-benutzen`, `lektuerewortschatz`, `originaltext-mit-hilfen`.

Die Exercise-ids jeder Seite beginnen mit dem Seitennamen (`textsorten-…`), damit sie app-weit eindeutig sind.
Jede Seite hat: `<seite>-einstieg` (single-choice im Einstieg), 4–5 Übungen in `uebung`, `<seite>-werkzeug` im
Abschnitt `werkzeugkasten`. Übungen wie gebaut:

| Seite | Übungen (Typ) |
|---|---|
| `textsorten` | zuordnen (matching), thema (true-false), rede (multiple-choice), ganzer-text (single-choice), werkzeug (single-choice) |
| `vorerschliessen` | sachfeld (multiple-choice), hinweise (matching), schritte (ordering), pruefen (single-choice mit Text als material), werkzeug (matching) |
| `vorlesen` | betonung (single-choice), praeposition (true-false), pausen (Komponente `Grenzen`, 3 Aufgaben), fassung (single-choice), werkzeug (single-choice) |
| `konstruieren` | reihenfolge (ordering), subjekt (single-choice), satzglieder (matching), uebersetzen (language-task Latein → Deutsch), werkzeug (single-choice) |
| `satzbild` | bau (matching), aci-frage (single-choice), infinitiv (true-false), einruecken (single-choice), uebersetzen (language-task), werkzeug (matching) |
| `zielsprachengerecht` | umbau (matching), fassung (single-choice), sinn (true-false), spur2 (language-task mit `cue` = Latein + Spur 1), werkzeug (single-choice) |
| `pruefen` | punkt (single-choice), fehler (multiple-choice), deutsch (true-false), verbessern (language-task mit `cue` = Latein + fehlerhafte Übersetzung), werkzeug (matching) |
| `gliedern` | grenzen (Komponente `Grenzen`, Sätze untereinander), ueberschriften (matching), signal (single-choice), wiedergeben (open-task), werkzeug (single-choice) |
| `deuten` | belege (multiple-choice), zuordnen (matching), musterantwort (true-false), ikarus (open-task mit zwei Beispielantworten), werkzeug (matching) |
| `linear-lesen` | stelle (single-choice), erwartung (matching Satzanfang → Erwartung), offen (multiple-choice: welche Fälle sind bei manūs offen), schritte (ordering), uebersetzen (language-task, Satz 5), werkzeug (single-choice) |
| `vergleichen` | besser (single-choice: welche Übersetzung, mit Grund), aussagen (multiple-choice über zwei Übersetzungen), art (matching Unterschied → Geschmack/Fehler mit Art), begruenden (open-task mit Punkten und zwei Beispielen), werkzeug (matching) |

## Content structure

- Leitbild: der **Übersetzungsweg** mit drei **Stationen** – vor dem Übersetzen, beim Übersetzen, nach dem
  Übersetzen. Jede Station hat einen **Werkzeugkasten**, der Seite für Seite wächst (Komponente `Uebersetzungsweg`,
  Daten `src/data/werkzeuge.yaml`).
- Ein Lehrtext pro Kapitel, selbst geschrieben, „frei nach“ einem antiken Stoff, so gekennzeichnet:
  - Kap. 1 „Arīōn et delphīnus“ – frei nach Gellius, Noctes Atticae 16,19 (der nach Herodot 1,23–24 erzählt).
    Fakten aus der Quelle: Arion aus Methymna auf Lesbos, Sänger mit der Kithara, Freund des Königs Periander von
    Korinth; reist nach Sizilien und Italien, verdient viel Geld; fährt mit korinthischen Seeleuten heim; sie wollen
    sein Geld und befehlen ihm, ins Meer zu springen; er darf vorher im Festgewand ein Lied singen; ein Delfin trägt
    ihn nach Tainaron (Lakonien); in Korinth überführt Periander die Seeleute. Der Brief und die Rede auf der Seite
    `textsorten` sind dazu erfunden und so gekennzeichnet.
  - Kap. 2 Androclus und der Löwe – frei nach Gellius 5,14 (nach Apion). Fakten: Androclus, Sklave eines Prokonsuls
    in der Provinz Africa, flieht vor Schlägen in die Wüste, versteckt sich in einer Höhle; ein Löwe kommt mit
    verletzter Pfote; Androclus zieht einen großen Splitter heraus (kein „Dorn“); drei Jahre leben beide in der
    Höhle; Androclus wird von Soldaten gefangen, nach Rom gebracht, zu den Tieren verurteilt; im Circus Maximus
    erkennt ihn der Löwe, der langsam und sanft auf ihn zugeht; das Volk erreicht seine Freilassung und schenkt ihm
    den Löwen (suffrāgiīs populī).
  - Kap. 3 „Daedalus et Īcarus“ – frei nach Ovid, Metamorphosen 8,183–235 (geprüft in thelatinlibrary.com,
    ovid.met8). Fakten: Daedalus lebt in der Verbannung auf Kreta und will heim; Minos beherrscht Land und Meer,
    nicht die Luft; Flügel aus Federn, Faden und Wachs; Warnung, die Mitte zu halten und ihm zu folgen; Ikarus
    fliegt aus Freude höher, die Sonne macht das Wachs weich, er stürzt ins Meer; „Īcare, ubi es?“; der Vater sieht
    die Federn auf den Wellen, verflucht seine Kunst und begräbt ihn. Der Text hat 13 nummerierte Sätze und steht
    auf `gliedern` (Abschnitt `text`) mit einer möglichen Übersetzung; `deuten` zitiert ihn mit Satznummern.
  - Kap. 4 „Midās et aurum“ – frei nach Ovid, Metamorphosen 11,85–145 (geprüft in thelatinlibrary.com, ovid.met11),
    ohne die Eselsohren (spätere Episode). Fakten: phrygische Bauern finden Silen, den Begleiter des Bacchus, und
    bringen ihn zu König Midas; Midas nimmt ihn auf und gibt ihn Bacchus zurück (bei Ovid am elften Tag, im Text
    „post decem diēs“); Bacchus gewährt einen Wunsch; Midas wünscht, dass alles, was er berührt, Gold wird; Zweig,
    Stein, Erdscholle, Ähren, Apfel und das Wasser über seinen Händen werden Gold, beim Mahl Brot und Wein; er kann
    nicht essen und trinken, bittet Bacchus; der schickt ihn zur Quelle des Paktolos bei Sardes; Midas wäscht sich
    dort, das Gold geht in den Fluss über, der seitdem Gold führt. Bacchus wie in #541: „Gott des Weines und der
    Feste“. Der Text hat 14 nummerierte Sätze: 1–6 auf `linear-lesen`, 7–14 auf `vergleichen` (je Abschnitt
    `text`, alle Wörter im Wortblock, keine Übersetzung). Alle „fremden Übersetzungen“ sind selbst geschrieben und
    auf der Seite so gekennzeichnet.
- Die Lehrtexte im Wortlaut: Arion auf `vorerschliessen` (Übung `vorerschliessen-pruefen`, 10 Sätze), Androclus
  verteilt auf die Seiten von Kapitel 2 (konstruieren: Flucht, Höhle, Löwe; satzbild: Pflege, drei Jahre;
  zielsprachengerecht: Soldaten, Rom, Urteil, Circus; pruefen: Wiedererkennen, Freilassung, Spaziergang), Midas auf
  den beiden Seiten von Kapitel 4.
- Keine Rahmenfiguren aus der Gegenwart; die antiken Figuren tragen die Szenen. Jede Seite sagt am Anfang, wo die
  Geschichte steht, und endet mit dem nächsten Schritt.
- Seite (Abschnitts-ids fest): `einstieg` (Szene + Einstiegsaufgabe, nicht per Augenschein lösbar; Titel nach der
  Szene) → `erklaerung` (Erklärung mit dem wachsenden Bild; Titel ist eine Aussage) → `woerter` („Wörter für die
  Übungen“, `vocabulary`) → `uebung` (mind. 4 Übungen, leicht → schwer, wechselnde Typen) → `werkzeugkasten`
  (Komponente `Uebersetzungsweg` mit dem neuen Werkzeug, eine Übung „Wann hilft es?“, ein Satz, wie es weitergeht).
- Wiederholungsseite (`recap`): kein Setting, keine Figuren, kein Bild, keine Übung; nennt jeden Baustein mit seinem
  „Ich kann …“ und verlinkt die Schwester-App.
- Länge: höchstens 350 Wörter Lesetext pro Seite; Lehrtexte als `# reading-text`.

## Terminology

- Anrede: du. Kurze Sätze für Klasse 6/7.
- Fachbegriffe in Regeln, Meldungen und Aufgaben zuerst deutsch, der Fachbegriff in Klammern (gemeinsame Regel
  97): „Akkusativ als Subjekt (Subjektsakkusativ)“, „Infinitiv als Prädikat (Prädikatsinfinitiv)“, „Akkusativ mit
  Infinitiv (AcI)“, „Bindewort für einen Nebensatz (Subjunktion)“, „bezügliches Fürwort (Relativpronomen)“,
  „Nebensatz zu einem Wort davor (Relativsatz)“, „Beifügung (Attribut)“, „Umstandsbestimmung (adverbiale
  Bestimmung)“, „vorletzte Silbe (Paenultima)“, „„Prädikat zuerst“ (Konstruktionsmethode)“. Eine Definition davor
  reicht nicht. Ausgenommen: die Legende des Satzbilds (Rollennamen aus #532) und die Werkzeugnamen.
- Ein Beispiel darf eine Regel nicht vereinfacht aussehen lassen: Zeigt das einzige Beispiel einen Sonderfall,
  kommt ein zweites dazu, das die Regel allgemein zeigt (gemeinsame Regel 98).
- Gibt es zwei gültige Konventionen, stehen sie optisch getrennt: zuerst die der App als klare Antwort, dann die
  andere; keine Tabelle mischt beide (gemeinsame Regel 99).
- Bildwörter dieser App (immer gleich): **Übersetzungsweg**, **Station** (vor dem Übersetzen / beim Übersetzen /
  nach dem Übersetzen), **Werkzeugkasten**, **Werkzeug**, **Übersetzungswerkbank** (kurz Werkbank) mit zwei
  **Spuren**: Spur 1 „wörtlich“, Spur 2 „zielsprachengerecht“ (= gutes Deutsch); **Prüfliste** mit den Punkten
  **Sinn**, **Grammatik**, **Deutsch**; **Gliederungsband**, **Abschnitt**, **Überschrift**, **Textbeleg**.
- Aus #532 übernommen (nie umbenennen): Satzbild, Kern (Prädikat), Baustein (Satzglied), andocken, hängen an,
  Nebensatz-Baustein, Einrückmethode; Fragen „Wer oder was?“, „Wen oder was?“, „Wem?“, „Wo? Wohin? Wann? Wie?
  Warum?“, „Was ist …?“, „Was für ein …?“. Fachwörter beim ersten Vorkommen erklärt: Satzglied, Prädikat
  (Satzaussage), Subjekt (Satzgegenstand), Objekt (Ergänzung), adverbiale Bestimmung (Umstandsbestimmung),
  Attribut (Beifügung), Konjunktion, Subjunktion, Hauptsatz, Nebensatz. Abkürzungen Nom., Gen., Dat., Akk., Abl.,
  Sg., Pl.; Akk.-Objekt, Dat.-Objekt.
- Aus #528: Paenultima (vorletzte Silbe), Paenultima-Regel, Sachfeld (Wörter verschiedener Wortarten zu einem
  Thema), Wortfeld, Wortfamilie.
- Textsorten nur die vier der Karte: Erzählung, Dialog, Brief, Rede. Nicht „Fabel“ (Kap. 7-8 der Karte).
- Kapiteltitel und Stationen: Die Kapitel heißen wie im Auftrag, die Stationen des Weges anders. Kapitel 1 „Bevor
  ich übersetze“ = Station 1 „Vor dem Übersetzen“; Kapitel 2 „Satz für Satz“ = Station 2 „Beim Übersetzen“;
  Kapitel 3 „Nach dem Übersetzen“ = Station 3 „Nach dem Übersetzen“. Kap. 4 und 5 fügen Werkzeuge zu den
  bestehenden Stationen hinzu, keine neue Station: Kap. 4 die Werkzeuge 11 „Linear lesen“ und 12 „Übersetzungen
  vergleichen“ an Station 2.
- Kap. 4: **linear lesen** (Gegenstück: Konstruktionsmethode „Prädikat zuerst“; wer festhängt, konstruiert),
  **Signal**, **Erwartung** (immer als Wenn-Satz: „Wenn Midās das Subjekt ist, …“), **offen** (mehrdeutige Endung,
  gepunktet), **korrigieren**; Werkbank **Spur 3 „fremde Übersetzung“**; **Geschmack** (Wortwahl mit passender
  Bedeutung, Wortstellung, Präteritum/Perfekt im Deutschen) und **Fehler** (Fall, Zahl, Person, Bedeutung, etwas
  Wichtiges weggelassen oder dazuerfunden). AcI-Wörter aus #534: Subjektsakkusativ, Prädikatsinfinitiv.
- Vorlesen: `|` kurze Pause (Grenze einer Wortgruppe), `‖` lange Pause (Satzende); betonte Silbe in
  Großbuchstaben, Silben mit Bindestrichen getrennt (a-MĪ-cus), wie in #528 (RŌ-ma) – Legende jedes Mal dazuschreiben.
- Textsorten-Merkmale nie absolut: „meist“, „oft“ (Erzählung spricht meist niemanden an; im Brief steht die
  Grußformel in der 3. Person). Ōlim, tum, subitō heißen „Zeitangaben“, nie „Zeitwörter“ (Zeitwort = Verb).
- Brief: immer „Absender“ und „Empfänger“, nicht „Schreiber“.
- Aussprache restituiert: c = k, ae = „ai“, v = w. Makrons auf allen lateinischen Wörtern. Namen im deutschen Text
  deutsch und ohne Makron (Arion, Periander, Androclus, Daedalus, Ikarus); im lateinischen Text mit Makron
  (Arīōn, Periandrus).
- Schreibaufgaben verlangen keine Makrons: immer `form: { accents: ok }`, der Aufgabentext sagt es; `mistakes` dort
  ohne Makron.

## Exercise patterns

- Textsorte bestimmen: `matching` Mini-Text → Textsorte (die Mini-Texte der Übung sind andere als in der
  Erklärung); `multiple-choice` Merkmale; `true-false` mit `hint`. Beispiel `textsorten/textsorten-zuordnen`.
- Wann hilft das Werkzeug: am Ende jeder Seite `single-choice` (Situation → was das Werkzeug verrät) oder `matching`
  (Situation → Werkzeug), abwechselnd. Beispiel `textsorten/textsorten-werkzeug`.
- Vorerschließen: `multiple-choice` Sachfeld-Wörter; `single-choice` Vermutung; `matching` Name → Rolle;
  `ordering` Schritte.
- Grenzen setzen (Vorlesen, Gliedern): Komponente `Grenzen`.
- Konstruieren: `ordering` der Fragen; `single-choice` Prädikat; `matching` Wort → Satzglied; `language-task`
  `direction: to-source` (Latein → Deutsch), alle gleichwertigen Übersetzungen als `accepted`-Sätze, `examples`.
- Zwei Spuren: `language-task` `write` von Spur 1 nach Spur 2; `single-choice` beste Fassung; `matching` Umbau →
  Grund.
- Prüfliste: `single-choice` Prüfpunkt; `multiple-choice` Fehler; `language-task` verbessern.
- Gliedern: `Grenzen` auf Satzebene; `matching` Abschnitt → Überschrift; `open-task` Wiedergabe.
- Deuten: `multiple-choice` Textbelege; `matching` Aussage → Beleg; `open-task` mit Punkten und Musterantwort.
- Linear lesen: `single-choice` was an einer Stelle feststeht; `matching` Satzanfang → Erwartung; `multiple-choice`
  welche Fälle einer mehrdeutigen Endung offen sind; `ordering` bestimmen → Erwartung bilden → prüfen →
  korrigieren; `language-task` Übersetzung eines linear gelesenen Satzes.
- Übersetzungen vergleichen: Aufgabentext mit Latein und zwei Übersetzungen A/B; `single-choice` welche passt
  besser, mit Grund in der Option; `multiple-choice` Aussagen (Fehler oder Geschmack); `matching` Unterschied →
  „Geschmack: …“/„Fehler: …“; `open-task` begründen (Stelle im Latein + Fehler oder Geschmack). Die falsche
  Übersetzung ist am Latein eindeutig falsch, nie nur Geschmack; die schönste ist oft die falsche.
- Für alle: Position der richtigen Option über die App wechseln (Optionen werden nicht gemischt); kein Markdown in
  Übungsfeldern; Meldungen: ein Satz zur Regel + eine Frage, nie die Lösung; Auswahl mit „●“.

## Figures

- `Uebersetzungsweg` (Anzeige, jede Seite im Abschnitt `werkzeugkasten`, auf `textsorten` auch leer in der
  Erklärung): Props `werkzeuge` (`{ data: werkzeuge }`), `stationen` (`{ data: stationen }`), `bis` (Nummer des
  letzten gezeigten Werkzeugs), `neu` (Nummern, gestrichelter Rahmen und „★ neu“ mit „Wann hilft es?“), `aktiv`
  (Station: dicker Rahmen, gefüllte Nummer, „◀ Du bist hier“), `texte` (station, neu, hier, leer, kasten, wann).
  Jede Station zeigt einen beschrifteten Kasten „🧰 Werkzeugkasten“, leer mit „noch leer“. Werkzeuge 1–4 Station
  `vor`, 5–8 `beim`, 9–10 `nach`, 11–12 `beim` (Kap. 4); Seite n zeigt `bis` = Nummer ihres Werkzeugs.
- `Satzbild` (Anzeige): aus #532 übernommen (MIT, derselbe Urheber), Rollen in `src/data/rollen.yaml` (Farbe **und**
  Linie). Props `rollen`, `satz` (Gruppen mit `text`, `rolle`, optional `an`, `frage`, `verborgen`, `nebensatz`),
  `deutsch`, `texte` (kern „Kern:“, deutsch „Deutsch:“, legende, nebensatz „Nebensatz“ oder „AcI“). AcI wie in #534:
  Gruppe `rolle: akkobjekt` mit `nebensatz: [Subjektsakkusativ als subjekt, Infinitiv als praedikat]`. Nur Erklärsätze,
  nie ein Übungssatz derselben Seite; im Nebensatz keine Attribute.
- `Werkbank` (Anzeige, `zielsprachengerecht`, `pruefen`, `vergleichen`): Props `latein` (Gruppen mit `nr` ab 1), `spuren` (Name und
  Teile mit `nr` der lateinischen Gruppe; `nr: 0` = Wort, das nur das Deutsche braucht, mit „+“), `pruefliste`
  (`punkt`, `ergebnis`, `ok`: ✓ passt / ✗ hakt), `texte`. Nummern statt Linien, damit es bei 360 px lesbar bleibt.
  Auf `vergleichen` drei Spuren (wörtlich, gutes Deutsch, „fremde Übersetzung“ mit Fehler im Fall), Prüfliste zur
  fremden Übersetzung.
- `LinearLesen` (Anzeige, `linear-lesen`): deckt einen Satz Wort für Wort auf. Props `schritte` (je Wort `text` mit
  Satzzeichen, `bestimmung` – bei mehrdeutiger Endung alle Möglichkeiten, `erwartung` als Wenn-Satz, optional
  `geklaert`, `rolle` aus `rollen.yaml`, `fest` – Index des Schritts, ab dem die Rolle feststeht, vorher gepunktet
  „offen“, `nebensatz` – Wörter eines Nebensatzes bekommen einen gemeinsamen grauen Rahmen), `rollen`, `deutsch`,
  `texte` (weiter, zurueck, neu, aufloesen „Auflösen“, denk – Denkfrage vor dem Auflösen, start, wort, bestimmung,
  erwartung, geklaert, deutsch, legende, offen, nebensatz). Bestimmung und Erwartung erscheinen erst nach
  „Auflösen“, damit Lernende erst selbst denken. Logik in `LinearLesen.ts` (zeile, gruppen, schritt, probleme).
- `Gliederungsband` (Anzeige, `gliedern`): Props `abschnitte` (`titel`, `saetze`, `signal`), `texte`. Abschnitte mit
  Buchstabe A, B, … und eigener Rahmenlinie (durchgezogen, gestrichelt, gepunktet, doppelt); Sätze fortlaufend
  nummeriert. Erklärt am Arion-Text, damit die Übung am Daedalus-Text nichts verrät.
- `Grenzen` (Übung, `vorlesen`, `gliedern`): Props `aufgaben` (`teile`, `plan`: je Lücke `-` keine Grenze erlaubt,
  `1` kurze Grenze nötig, `2` lange nötig, `o` kurze erlaubt, `x` kurz oder lang nötig), `stufen` (2: | und ‖; 1:
  Abschnittsgrenze), `anleitung`, `meldungen` (getrennt, fehlt, ende, stufe: je Regel + Frage), `texte`,
  `untereinander` (Sätze untereinander). Optionale Lücken (`o`) halten mehrere vertretbare Lösungen offen; pro
  Aufgabe optional `mindestens` (so viele Grenzen nötig) und `vorschlag` (Lücken einer richtigen Gliederung, als
  Lösung gezeigt). Jede Aufgabe braucht eine nötige Grenze (`1`, `2`, `x`) oder `mindestens` > 0. Auf `gliedern`:
  Plan `-ooooooo-ooo`, mindestens 2, Vorschlag nach Satz 3, 6, 8 – keine Gliederung ist die einzig richtige.
- Bild `src/images/arion-schiff.svg` (eigene Zeichnung, CC-BY-4.0, ohne Text): Mann mit Leier hinten auf einem
  Segelschiff, zwei Seeleute, ein Delfin im Wasser.
- Jede Markierung steht in der Legende oder im Text mit Farbe **und** Linie/Form.

## Sources

- Lernlandkarte `map/latein.yaml` (lernapps/apps), Live-Seiten der Schwester-Apps.
- Antike Stoffe, nur als Stoff, Texte selbst geschrieben, geprüft in gemeinfreien Ausgaben:
  Gellius 16,19 (la.wikisource.org, Noctes Atticae, Liber XVI), Gellius 5,14 (thelatinlibrary.com, gellius5),
  Ovid met. 8 (thelatinlibrary.com, ovid.met8), Ovid met. 11 (thelatinlibrary.com, ovid.met11).
- Lemmata mit Längen: Wiktionary (Liste unten unter „Wörter“).

### Wörter

- Erlaubt ohne Glosse: Formen und Wörter aus #529 Kap. 1–3, #530 Kap. 1, #531 Kap. 1–2 (Perfekt nur v- und
  u-Perfekt), #532 (5-6), #533 Kap. 1, AcI aus #534 Kap. 1 (nur Seite `satzbild`). Bedeutungen wie dort.
- Alles andere mit Glosse in Klammern beim ersten Vorkommen und im `vocabulary`-Block.
- Glossierte Wörter (Längen in Wiktionary geprüft), mit den Bedeutungen der App: salūtem dīcere grüßen; valē leb
  wohl; audīre hören; cupere, cupiō, cupīvī wünschen, wollen; cista Kiste; sine ohne; nunc jetzt; Arīōn, Arīonis;
  Periandrus; delphīnus Delfin; Sicilia Sizilien; cantor, cantōris Sänger; clārus berühmt; comparāre erwerben;
  Corinthum nach Korinth; in mediō marī mitten auf dem Meer; dēsilīre, dēsiluī hinabspringen; ōrāre bitten;
  ultimus der letzte; carmen, carminis Lied; omnia alles; Androclus; dominus Herr; leō, leōnis Löwe; pēs, pedis
  Fuß/Pfote; aeger krank, verletzt; itaque deshalb; spēlunca Höhle; ingēns riesig; nōn iam nicht mehr; cibus
  Futter, Essen; cūrāre pflegen; dolēre Schmerzen haben; tandem endlich; mīles, mīlitis Soldat; Rōmam nach Rom;
  īrātus zornig; bēstia (wildes) Tier; ad bēstiās damnāre zum Kampf gegen die Tiere verurteilen; in circō maximō im
  Circus Maximus; Caesar der Kaiser; causa Grund; rogāre fragen; valdē sehr, laut; līberāre befreien, freilassen;
  dōnāre schenken; per urbem durch die Stadt; ambulāre gehen; Daedalus; Īcarus; Mīnōs, Mīnōis; Crēta; patria
  Heimat; tenēre beherrschen; caelum Himmel; āla Flügel; penna Feder; cēra Wachs; monēre, monuī warnen; volāre
  fliegen; sōl, sōlis Sonne; dēlēre zerstören; mox bald; mollīre, mollīvī weich machen; praecipitāre stürzen; unda
  Welle; sepelīre, sepelīvī begraben; ars, artis Kunst; post mē hinter mir.
- Italia ohne Makron (Wiktionary: Ī̆ schwankend).
- Kap. 4 (Stufe 7-8) erlaubt ohne Glosse zusätzlich: #529 Kap. 2–3, #531 Kap. 3 (alle Perfektbildungen,
  Plusquamperfekt), #533 Kap. 2, #530 Kap. 1–3 (auch Relativpronomen). Nicht live und darum glossiert oder vermieden:
  Partizipien, Syntax von #532 7-8, Passiv, Konjunktiv, Steigerung (meliōra „Besseres“ glossiert).
- Glossierte Wörter in Kap. 4 (jede Seite hat ihren vollständigen Wortblock): Midās; Sīlēnus; Bacchus; Phrygius;
  agricola Bauer; comes Begleiter; invenīre finden; dūcere führen, bringen; benignē freundlich; accipere aufnehmen;
  decem zehn; reddere zurückgeben; optāre wünschen; manus Hand; aureus golden; facere machen; aurum Gold; dōnum
  Geschenk; dolēre betrübt sein (in Kap. 2: Schmerzen haben); meliōra Besseres; ōlim einst; is, ea, id; ager Feld;
  tangere, tetigī berühren; rāmus Zweig; statim sofort; saxum Stein; glaeba Erdscholle; spīca Ähre; pōmum Apfel;
  carpere, carpsī pflücken; fundere, fūdī gießen; fluere fließen; servus Sklave, Diener; mēnsa Tisch; pōnere, posuī
  hinstellen; pānis Brot; vīnum Wein; ōs, ōris Mund; eius sein, ihr; nec … nec weder … noch; edere essen; bibere
  trinken; ī! geh!; fōns, fontis Quelle; Pactōlus; prope Sardēs bei Sardes; ibi dort; corpus Körper; lavāre, lāvī
  waschen; trānsīre, trānsiī übergehen; flūmen Fluss; ex eō tempore seitdem; portāre tragen, mit sich führen.

## Adding a chapter or round

1. Bausteine aus der Karte nehmen (id, „Ich kann …“), `requires` prüfen; fehlende Voraussetzungen als Recap
   „Das brauchst du hier“ am Kapitelanfang.
2. Neue Werkzeuge als Datensätze in `src/data/werkzeuge.yaml` anfügen (fortlaufende `nr`, `station`; zuletzt 12);
   Kap. 5 bringt „Wörterbuch“ (Station 2, nr 13) und „Lektürekartei“ (Station 1, nr 14). Die Rückblicke auf
   `deuten` und `vergleichen` nennen dann das neue Kapitel.
3. Einen neuen Lehrtext schreiben, Stoff in einer gemeinfreien Ausgabe prüfen, „frei nach …“ kennzeichnen; jeden
   Satz nach den Regeln unten prüfen.
4. Seiten nach „Content structure“, Übungen nach „Exercise patterns“; Kapitel in `src/app.yaml`, Seiten in
   `chapter.yaml` eintragen.
5. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (jedes
   Kapitel hat eine; nur Übungen, die ohne ihre Seite verständlich sind).
6. `npx vp build`, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- Eine Merke-Aussage über die Beispiele („alle handeln von …“) an jedem Beispiel prüfen (Fachprüfung Musterseite: der
  Brief sprach nicht von Geld).
- Ein Merkmal nicht als Regel formulieren, das ein eigenes Beispiel bricht (-t/-nt als Zeichen der Erzählung, aber
  salūtem dīcit im Brief).
- Richtige Optionen einer Mehrfachauswahl nicht durch ein gemeinsames Wort oder die Tabellenformulierung verraten;
  alle Optionen mit demselben Subjekt („Der Text …“).
- subitō nicht mit einem Zustand im Imperfekt (subitō … erat).
- Jede Meldung einer falschen Option: ein Satz zur Regel + eine Frage.
- Auch Dialoge und Übungsstücke, die nicht in der Quelle stehen, als erfunden kennzeichnen.
- Lateinische Sätze der App: kein Präsens, wo das Latein ein Futur verlangte (der Fehler war „Crās ad tē nāvigō“ in
  einem lateinischen Brief; das Futur nāvigābō ist nicht im erlaubten Bestand, also den Satz umbauen). Ausnahme: der
  Realis mit sī im Präsens. Das gilt nur für das Latein. Im Deutschen ist Präsens mit Zeitangabe für die Zukunft
  richtig („Morgen segle ich zu dir“) und wird in Übersetzungen als Variante akzeptiert.
- Keine Regel „Fall, Zahl und Zeit bleiben“: Gutes Deutsch ändert oft den Fall (auf Androclus warten). Richtig:
  „Wer was wem tut, Singular oder Plural, Gegenwart oder Vergangenheit bleiben.“
- Fakten der Quelle vor jedem Satz prüfen: Der Löwe geht bei Gellius langsam auf Androclus zu (nicht eilen); den
  Löwen schenkt das Volk.
- Der Einstiegssatz einer Seite ist nie ein Erklärbeispiel derselben Seite, Übungssätze sind keine Abwandlungen davon.
- Ein Wort, das auf einer Seite glossiert ist, wird auf jeder Seite glossiert, auf der es in einer Übung steht;
  jeder lateinische Text einer Seite hat dort eine Übersetzung oder alle Wörter im Wortblock.
- Keine Rahmenfiguren („ein Kind übersetzt …“): „Wer Wort für Wort übersetzt, schreibt vielleicht …“.
- Die Werkzeug-Übung wechselt zwischen single-choice und matching.
- Mehrere vertretbare Gliederungen in `Grenzen` mit `mindestens` statt einer Pflichtgrenze an fester Stelle.
- In `accepted` keine `(a|b)`-Varianten: Sie werden dort nicht aufgelöst; jede Variante als ganzer Satz.
- Aufgaben der Selbsteinschätzung müssen ohne Wortblock und Textübersetzung ihrer Seite lösbar sein (Copilot-Review
  PR #1: gliedern-grenzen, deuten-belege, deuten-zuordnen, konstruieren-uebersetzen ersetzt).
- quod im linearen Lesen: Relativpronomen oder Subjunktion bleibt offen, bis ein späteres Wort es klärt (oft das
  Prädikat des Nebensatzes: hat es schon ein Objekt, ist quod wohl die Subjunktion). Nie „quod → Nebensatz mit
  Prädikat am Ende“ als sichere Regel.
- AcI-Signal: Verben des Sagens, Meinens, Wissens, Wahrnehmens und auch des Wünschens (optāre, cupere). Kein
  Nebensatz im AcI nach einem Verb des Wünschens (Creator).
- Welcher Akkusativ im AcI der Subjektsakkusativ ist, klärt der Sinn, nie die Wortstellung („Optō manūs meās omnia
  aurea facere“: Hände machen Dinge zu Gold). Nie „der erste Akkusativ ist das Subjekt“ (Creator, Musterseite Kap. 4).
- Erwartungen im linearen Lesen als Wenn-Satz und mit „wohl“, „meist“; eine mehrdeutige Endung nie zu früh
  festlegen (agricolae: Gen. Sg., Dat. Sg., Nom. Pl., Vok. Pl.). Eine Übung zu offenen Fällen nur an einem Wort, bei
  dem ein Nachbarwort keinen Fall schon ausschließt (agricolae Phrygiī schließt den Dativ aus, darum manūs).
- Auch die Einstiegsaufgabe braucht die Seite (`exercise-needs-the-page`): nicht aus Alltagswissen, Titel oder
  absurden Optionen lösbar.
