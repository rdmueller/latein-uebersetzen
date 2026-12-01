---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Der Übersetzungsweg: Texte erschließen und übersetzen“ (lernapps/apps#537). Einheiten-App Latein
(`subject: latein`, kein Strang), Latein als 2. Fremdsprache. Erste Version: Kapitel 1–3, Stufe 5-6 (1. und 2.
Lernjahr), Lernende Klasse 6/7. Kap. 4 (7-8) und Kap. 5 (9-10) folgen als Inkremente.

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

Später: Kap. 4 `lineares-dekodieren`, `uebersetzungen-vergleichen`; Kap. 5 `woerterbuch-benutzen`,
`lektuerewortschatz`, `originaltext-mit-hilfen`.

Die Exercise-ids jeder Seite beginnen mit dem Seitennamen (`textsorten-…`), damit sie app-weit eindeutig sind.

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
    erkennt ihn der Löwe; das Volk erreicht seine Freilassung, er bekommt den Löwen geschenkt.
  - Kap. 3 Daedalus und Ikarus – frei nach Ovid, Metamorphosen 8,183–235 (vor dem Schreiben prüfen).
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
- Für alle: Position der richtigen Option über die App wechseln (Optionen werden nicht gemischt); kein Markdown in
  Übungsfeldern; Meldungen: ein Satz zur Regel + eine Frage, nie die Lösung; Auswahl mit „●“.

## Figures

- `Uebersetzungsweg` (Anzeige): Props `werkzeuge` (`{ data: werkzeuge }`), `stationen` (`{ data: stationen }`),
  `bis` (Nummer des letzten gezeigten Werkzeugs), `neu` (Nummern, hervorgehoben mit Rahmen und „★ neu“), `aktiv`
  (Station, hervorgehoben mit dickem Rahmen und „◀ hier“), `texte`. Ein Werkzeug pro Datensatz in
  `src/data/werkzeuge.yaml` (`nr`, `station`, `name`, `wann`); Kap. 4–5 fügen nur Datensätze an. Mobil untereinander.
- `Satzbild` (Anzeige): aus #532 übernommen (MIT, derselbe Urheber), Rollen in `src/data/rollen.yaml`. AcI wie in
  #534: Gruppe `rolle: akkobjekt` mit `nebensatz`, `texte.nebensatz` = „AcI“.
- Weitere geplante Komponenten: `Werkbank`, `Gliederungsband` (Anzeige), `Grenzen` (Übung).
- Jede Markierung steht in der Legende mit Farbe **und** Linie/Form. Bilder als eigene SVG (Quelle „eigene
  Zeichnung“, Lizenz CC-BY-4.0), große Schrift; unten 50 px frei.

## Sources

- Lernlandkarte `map/latein.yaml` (lernapps/apps), Live-Seiten der Schwester-Apps.
- Antike Stoffe, nur als Stoff, Texte selbst geschrieben, geprüft in gemeinfreien Ausgaben:
  Gellius 16,19 (la.wikisource.org, Noctes Atticae, Liber XVI), Gellius 5,14 (thelatinlibrary.com, gellius5),
  Ovid met. 8 (thelatinlibrary.com, ovid.met8).
- Lemmata mit Längen: Wiktionary (Liste unten unter „Wörter“).

### Wörter

- Erlaubt ohne Glosse: Formen und Wörter aus #529 Kap. 1–3, #530 Kap. 1, #531 Kap. 1–2 (Perfekt nur v- und
  u-Perfekt), #532 (5-6), #533 Kap. 1, AcI aus #534 Kap. 1 (nur Seite `satzbild`). Bedeutungen wie dort.
- Alles andere mit Glosse in Klammern beim ersten Vorkommen und im `vocabulary`-Block.
- Lemma-Liste mit geprüften Längen: wird pro Seite ergänzt.

## Adding a chapter or round

1. Bausteine aus der Karte nehmen (id, „Ich kann …“), `requires` prüfen; fehlende Voraussetzungen als Recap
   „Das brauchst du hier“ am Kapitelanfang.
2. Neue Werkzeuge als Datensätze in `src/data/werkzeuge.yaml` anfügen (fortlaufende `nr`, `station`); Kap. 4 erweitert
   die Werkbank um Spur 3 „fremde Übersetzung“, Kap. 5 bringt „Wörterbuch“ (Station 2) und „Lektürekartei“
   (Station 1).
3. Einen neuen Lehrtext schreiben, Stoff in einer gemeinfreien Ausgabe prüfen, „frei nach …“ kennzeichnen; jeden
   Satz nach den Regeln unten prüfen.
4. Seiten nach „Content structure“, Übungen nach „Exercise patterns“; Kapitel in `src/app.yaml`, Seiten in
   `chapter.yaml` eintragen.
5. `npx vp build`, `npx --no -- lernapps check`, Commit.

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
- Kein Präsens für Zukunft (crās … nāvigō): Futur ist nicht im erlaubten Bestand.
