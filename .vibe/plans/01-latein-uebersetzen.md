---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Plan: latein-uebersetzen, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-01. Explore, Plan, Code, Commit.*

## Goal

Lernende bearbeiten kurze lateinische Lehrtexte auf einem Übersetzungsweg mit drei Stationen – vor dem Übersetzen (erschließen), beim Übersetzen (konstruieren, übersetzen, prüfen), nach dem Übersetzen (gliedern, deuten) – und wissen danach, welches Werkzeug sie wann nehmen.

## Key decisions

- Archetyp `explainer`: Seiten erklären eine Methode und lassen sie an einem kurzen Text üben; vom Orchestrator vor dem Start gesetzt (creator's words: Bauauftrag #537).
- Einheiten-App: `subject: latein`, kein `strand`; die Karte sagt `explainerFocus: competency`. Alle 14 Bausteine stehen im Strang `texte` außer `woerterbuch-benutzen` und `lektuerewortschatz` (Strang `wortschatz`, Kap. 5).
- Erste Version = Kapitel 1–3 (Stufe 5-6, 9 Bausteine). Kap. 4 → `increment/7-8`, Kap. 5 → `increment/9-10`, erst nach Go (creator's words).
- Kapitelschnitt wie im Auftrag; keine Neuschneidung nötig (guess): die `requires` der Karte passen zur Reihenfolge.
- Ein Text pro Kapitel, alle selbst geschrieben, „frei nach“ antikem Stoff und so gekennzeichnet (guess für die Stoffwahl): Kap. 1 Arion und der Delfin (frei nach Herodot 1,23–24 und Gellius 16,19), Kap. 2 Androclus und der Löwe (frei nach Gellius 5,14), Kap. 3 Daedalus und Ikarus (frei nach Ovid, Metamorphosen 8,183–235). Grund: Sachfeld Meer/Schiff ist in #532 (Ostia) schon gelernt; die Stoffe tragen eine Deutungsfrage.
- Keine Rahmenfiguren aus der Gegenwart (guess): Die Lehrtexte sind die Geschichte; der Übersetzungsweg mit dem Werkzeugkasten führt durch die App. Klasse 6/7 liegt zwischen „gezeichnete Kinder“ und „Dialog“; die antiken Figuren tragen die Szenen.
- Sprache: nur Deutsch, Latein als Zielsprache; keine Audios (keine Stimme für Latein, creator's words); Vorlesen über Textmarkierungen.
- Deuten über `open-task` (Antwort schreiben, mit Punkten und Musterantwort selbst vergleichen) plus Belegauswahl und Zuordnungen (creator's words). `open-task` hält den Entwurf nur in `sessionStorage` des Tabs, sendet nichts (Befund aus dem Runtime-Code).
- `scope` ja: Die App hat `open-task` (Wiedergabe, Deutung); der Tutor braucht den Rahmen jeder Seite.
- Komponenten: `Uebersetzungsweg` (Anzeige, Daten `src/data/werkzeuge.yaml`), `Satzbild` (Anzeige, nach #532), `Werkbank` (Anzeige, zwei Spuren + Prüfliste), `Gliederungsband` (Anzeige), `Grenzen` (Übung: Grenzen zwischen Wörtern oder Sätzen setzen). Gründe unter „Content method“ (guess bis zur Bestätigung).

## Notes

### Fach, Stränge, Quellen

- Einheiten-App Fach `latein` (Karte `map/latein.yaml`, `explainerFocus: competency`, Status draft). Stränge: `texte` (Kap. 1–4, Kap. 5 teilweise), `wortschatz` (Kap. 5).
- Quellen, geöffnet: Lernlandkarte `lernapps/apps` `map/latein.yaml` (Stand Klon 2026-12-01) mit den Fundstellen HE/BY/NW in den Kommentaren; Live-Seiten der Schwester-Apps #528, #529, #530, #531, #532, #533, #534 (Kapitel, Begriffe, „Wörter für die Übungen“ aller 5-6-Seiten ausgelesen, 266 Lemmata, nur lokal). Kein Lehrplan nötig (App folgt der Karte). Antike Stoffe: Herodot 1,23–24 und Gellius 16,19 (Arion), Gellius 5,14 (Androclus), Ovid met. 8,183–235 (Daedalus) – nur Stoff, eigene Texte; Textstellen vor dem Schreiben in gemeinfreien Ausgaben (The Latin Library / Perseus) prüfen – **noch nicht geprüft**.
- Noch zu prüfen: alle Lemmata mit Längen in Wiktionary (im Content-Guide gelistet); Auszug aus dem Content-Guide von #532 (Satzbild: Rollen, Farben, Linien, Datenformat) – beim Creator erfragt.

### Bausteine nach Kapiteln (Stufe 5-6, erste Version)

1. **Bevor ich übersetze** (`vor-dem-uebersetzen`)
   - `textsorten-erkennen` – „Ich kann Erzählung, Dialog, Brief und Rede an ihren Merkmalen unterscheiden.“ (requires: –)
   - `text-vorerschliessen` – „Ich kann vor dem Übersetzen aus Überschrift, Bildern, Namen und Sachfeldern Vermutungen über den Inhalt eines Textes aufstellen.“ (requires: `wortfelder-und-sachfelder`)
   - `sinnbetont-vorlesen` – „Ich kann einen lateinischen Text so vorlesen, dass man Sinnabschnitte und Satzgrenzen hört.“ (requires: `aussprache-und-betonung`)
2. **Satz für Satz** (`satz-fuer-satz`)
   - `satz-konstruieren` – „… erst das Prädikat, dann das Subjekt, dann die übrigen Satzglieder.“ (requires: `objekte`)
   - `satzbild-zeichnen` – „Ich kann einen langen Satz in Hauptsatz, Nebensätze und satzwertige Konstruktionen gliedern und als Satzbild darstellen.“ (requires: `hauptsatz-und-nebensatz`, `aci-gleichzeitig`)
   - `zielsprachengerecht-uebersetzen` – „… eine wörtliche Übersetzung in gutes Deutsch umformen, zum Beispiel durch eine andere Wortstellung oder einen Artikel.“ (requires: `satz-konstruieren`)
   - `uebersetzung-pruefen` – „… meine Übersetzung mit dem lateinischen Text vergleichen und Fehler finden und verbessern.“ (requires: `zielsprachengerecht-uebersetzen`)
3. **Nach dem Übersetzen** (`nach-dem-uebersetzen`)
   - `text-gliedern` – „… in Abschnitte gliedern und seinen Inhalt mit eigenen Worten wiedergeben.“ (requires: `text-vorerschliessen`)
   - `text-deuten` – „… zu einer Aussage eines lateinischen Textes begründet Stellung nehmen und sie mit heutigen Vorstellungen vergleichen.“ (requires: `text-gliedern`)
- Später: Kap. 4 (7-8) `lineares-dekodieren`, `uebersetzungen-vergleichen`; Kap. 5 (9-10) `woerterbuch-benutzen`, `lektuerewortschatz`, `originaltext-mit-hilfen`.

### Seiten und Voraussetzungen

| Kapitel/Seite | Baustein | Voraussetzung außerhalb der App → wo |
|---|---|---|
| `vor-dem-uebersetzen/das-brauchst-du` | recap | `wortschatz/wortfelder-und-sachfelder` (#528), `wortschatz/aussprache-und-betonung` (#528) |
| `vor-dem-uebersetzen/textsorten` | textsorten-erkennen | – |
| `vor-dem-uebersetzen/vorerschliessen` | text-vorerschliessen | Sachfelder → Recap |
| `vor-dem-uebersetzen/vorlesen` | sinnbetont-vorlesen | Aussprache, Paenultima-Regel → Recap |
| `satz-fuer-satz/das-brauchst-du` | recap | `satzlehre/objekte` (#532), `satzlehre/hauptsatz-und-nebensatz` (#532), `satzlehre/aci-gleichzeitig` (#534) |
| `satz-fuer-satz/konstruieren` | satz-konstruieren | Satzglieder → Recap; Satzbild-Lesart → Recap |
| `satz-fuer-satz/satzbild` | satzbild-zeichnen | Nebensatz, AcI → Recap |
| `satz-fuer-satz/zielsprachengerecht` | zielsprachengerecht-uebersetzen | – (Konstruieren in der App) |
| `satz-fuer-satz/pruefen` | uebersetzung-pruefen | – |
| `nach-dem-uebersetzen/gliedern` | text-gliedern | – (Vorerschließen in Kap. 1) |
| `nach-dem-uebersetzen/deuten` | text-deuten | – |

- Grammatik wird nicht erklärt, sondern verlinkt (Live-Seiten der Schwester-Apps). Stilmittel, Erzählperspektive, Verse → #538.
- Bedenken zur Karte (an den Creator, Karte bleibt unverändert): `satzbild-zeichnen` verlangt `aci-gleichzeitig` (#534), der Auftrag begrenzt die Texte aber auf #529–#533. Vorschlag: AcI nur auf der Satzbild-Seite, mit Recap am Kapitelanfang, mit Wörtern aus der Liste.

### Wie Lernende hinkommen und welcher Fehler abgefangen wird

- `textsorten-erkennen`: Vier Mini-Texte zum Arion-Stoff (Erzählung, Dialog, Brief, Rede) vergleichen; Merkmale selbst sammeln (Person der Verben, Anrede/Vokativ, Gruß, Imperativ, Sprecherwechsel). Fehler: Textsorte nach dem Inhalt statt nach der Form bestimmen („Es geht um ein Schiff, also Erzählung“).
- `text-vorerschliessen`: Erst Überschrift, Bild und Namen ansehen, Sachfeld-Wörter markieren, dann Vermutung wählen; danach am Text prüfen. Fehler: Vermutung aus einem einzigen Wort, oder Vermutung als sicheres Wissen behandeln.
- `sinnbetont-vorlesen`: Pausen an Satzgrenzen (‖) und Wortgruppengrenzen (|) selbst setzen; Betonung nach der Paenultima-Regel markieren. Fehler: Pause nach jedem Wort oder Grenze mitten in einer Wortgruppe (zwischen Präposition und Nomen, zwischen Nomen und Attribut).
- `satz-konstruieren`: Die Fragen in fester Reihenfolge stellen (Prädikat → Subjekt, auch in der Endung → Objekte → adverbiale Bestimmungen und Attribute) und daraus die Übersetzung bauen. Fehler: von links Wort für Wort übersetzen, erstes Wort für das Subjekt halten.
- `satzbild-zeichnen`: Langen Satz in Hauptsatz und Nebensatz/AcI zerlegen, Satzbild mit Kern und Bausteinen ergänzen, Einrückmethode. Fehler: Nebensatz als eigenen Hauptsatz lesen; AcI-Akkusativ für Objekt des Hauptsatzes halten.
- `zielsprachengerecht-uebersetzen`: Spur 1 (wörtlich) vorgegeben, Spur 2 selbst bauen: Wortstellung, Artikel, Tempus (Perfekt → deutsches Präteritum oder Perfekt), Satzglieder umstellen. Fehler: lateinische Wortstellung behalten („Den Löwen der Sklave sieht“), Artikel weglassen.
- `uebersetzung-pruefen`: Fremde Übersetzung mit Fehlern mit der Prüfliste (Sinn, Grammatik, Deutsch) durchgehen, den Fehler finden und einordnen, verbessern. Fehler: Fehler nur im Deutschen suchen, nicht am Latein (Kasus, Numerus, Tempus).
- `text-gliedern`: Abschnittsgrenzen im Gliederungsband setzen (Signale: Ortswechsel, Zeitangabe wie subitō/tandem, neue Person, Wechsel Erzählung/Rede), Überschriften zuordnen, Inhalt wiedergeben. Fehler: Grenze nach Satzzahl statt nach Inhalt; Wiedergabe als Übersetzung Satz für Satz.
- `text-deuten`: Deutungsfrage, Textbelege auswählen (Mehrfachauswahl), eigene Antwort mit Beleg schreiben und mit Musterantwort vergleichen; Vergleich mit heute. Fehler: Meinung ohne Textbeleg; Beleg, der die Aussage nicht stützt.

### Umfang

- Drin (erste Version): 9 Bausteine der Stufe 5-6 in 3 Kapiteln, 2 Wiederholungsseiten, 3 Lehrtexte (je ca. 6–9 Sätze) plus kurze Übungstexte zum selben Stoff.
- Draußen: Grammatik (Links auf #529–#536), Stilmittel/Erzählperspektive/Verse (#538), Wörterbuch, lineares Dekodieren, Übersetzungsvergleich (Kap. 4–5), Aufnahme/Vorlesen mit Stimme, Bewertung freier Texte.
- Wortschatz: nur Formen und Wörter aus #529 Kap. 1–3, #530 Kap. 1, #531 Kap. 1–2, #532 (5-6), #533 Kap. 1; alles andere glossiert. Textsorten: genau die vier der Karte (Erzählung, Dialog, Brief, Rede). Sachfelder: nur, wie #528 sie einführt, an den Texten der App gezeigt.
- Sprachen: Deutsch; Latein mit Makrons.

### Prüfungen und was behoben wurde

- Musterseite (Fach + Lernender): falsche Merke-Aussage, -t/-nt-Regel gegen eigenes Beispiel, „Zeitwörter“ →
  „Zeitangaben“, per Wortvergleich lösbare Mehrfachauswahl, absolute Merkmale, unsichtbarer Werkzeugkasten, fehlende
  Glossen, Wiederholungen.
- Ganze App, Fachprüfer: Löwe „eilt“ gegen Gellius → geht langsam (lentē ambulāvit); Regel „Fall, Zahl, Zeit bleiben“
  → „wer was wem tut, Singular/Plural, Gegenwart/Vergangenheit“; Gliederungsplan widersprach den eigenen
  Signalwörtern → `Grenzen` mit `mindestens`/`vorschlag`, mehrere Gliederungen richtig; Einstieg = Erklärbeispiel
  auf `satzbild`; absolute Regel zu portāre; mehrdeutiges Matching-Paar; fehlende Übersetzungsvarianten (ganze
  Sätze in `accepted`); Wortvergleich auf `vorerschliessen`; Glossen auf jeder Seite; Rahmenfiguren entfernt;
  Deutung: Matching neutral, Beispielantworten ja/nein/teils; Volk schenkt den Löwen; Recap-Regeln ohne „immer“.
- Ganze App, Lernender: Reihenfolge-Übung passte nicht zur Seite; Arion-Satznummern (Satz 5 = zwei Sätze) → Band mit
  11 Sätzen und Übersetzung; Daedalus-Text auf `deuten` mit Satznummern; Prädikatsnomen im Satzbild erklärt;
  Androclus: Grund der Flucht, Weg nach Rom, derselbe Löwe, Kaiser eingeführt; Gliederungsband am Desktop als Raster.
- Offen gelassen (guess): Kapiteltitel „Bevor ich übersetze / Satz für Satz / Nach dem Übersetzen“ (aus dem Auftrag)
  weichen von den Stationsnamen ab; Runtime-Texte im Tutor-Panel (Funde an Tooling).

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] (skipped: Archetyp vom Orchestrator vor dem Start gesetzt) Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Go für Recherche und Plan. Zuschnitt, Recaps, Stoffe mit Fundstellen, Deutungsfrage, vier Textsorten, Stolpersteine und open-task mit Selbstvergleich fachlich geprüft. Keine Rahmenfiguren erfinden ist gut. Jede Textstelle vor frei nach in einer gemeinfreien Ausgabe nachsehen. AcI einverstanden, #534 ist live, AcI mit Inf. Präsens und Perfekt gehört zum erlaubten Bestand, trotzdem nur auf der Satzbild-Seite, aci-gleichzeitig ins Recap von Kapitel 2, Darstellung aus #534 (eingerückter Kasten als Akk.-Objekt). Satzbild-Baustein aus #532 übernehmen statt nachbauen. Weiter mit der Musterseite vor-dem-uebersetzen/textsorten.

### Answers

- Goal: „Ich kann einen lateinischen Text in drei Stationen bearbeiten – erschließen, übersetzen, deuten – und weiß, welches Werkzeug ich wann nehme.“ (Bauauftrag #537, Leitidee)
- Learners: „Latein ist die 2. Fremdsprache; 5-6 = 1. und 2. Lernjahr. Reflexionssprache Deutsch.“ „Lernende: Klasse 6/7.“ Vorwissen: die Formen und Wörter aus #529 Kap. 1–3, #530 Kap. 1, #531 Kap. 1–2, #532 5-6, #533 Kap. 1. (Bauauftrag)
- Model and focus: die Schwester-Apps #528–#534 als Vorbild (gleicher Seitenaufbau, Satzbild von #532); Schwerpunkt Übungen am kurzen Text und die wachsenden Bilder Werkzeugkasten, Werkbank, Gliederungsband. (Bauauftrag, „Didaktik“)
- Hurdles: aus dem Bauauftrag abgeleitet (guess): Wort-für-Wort von links übersetzen statt das Prädikat zu suchen; erstes Wort = Subjekt; wörtliche Übersetzung als fertiges Deutsch abgeben; Grenzen von Wortgruppen nicht sehen; Deutung ohne Textbeleg. Keine weiteren Beispiele des Creators.
- Content: „kurze, selbst geschriebene oder frei nach antiken Stoffen bearbeitete Lehrtexte (als solche gekennzeichnet), keine Schulbuchtexte“; Musterübersetzungen „eigene, mit allen gleichwertigen Varianten“. Ich schreibe alles. (Bauauftrag)
- Amount: „Erste Version = Kapitel 1–3 (5-6).“ Kap. 4 als `increment/7-8`, Kap. 5 als `increment/9-10`. (Bauauftrag)
- Languages: Deutsch (Reflexionssprache), Latein als Zielsprache. (Bauauftrag)
- Look and feel: fixed by the archetype.
- Terms: Übersetzungsweg, Station (vor / beim / nach dem Übersetzen), Werkzeugkasten, Werkzeug, Übersetzungswerkbank mit zwei Spuren (wörtlich / zielsprachengerecht), Prüfliste (Sinn, Grammatik, Deutsch), Gliederungsband; Satzbild mit Kern, Baustein, andocken (#532). (Bauauftrag, gemeinsame Regeln)
- Finding the app: (guess) „Latein übersetzen lernen“, „Texterschließung Latein“, „Konstruktionsmethode“, „Satzbild Latein“, „Übersetzung prüfen“, „Latein Text deuten“, Klasse 6–8. Wird im Entwurf des Katalogeintrags bestätigt.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Creator · Checkpoint (a): Go für Recherche und Plan. Weiter mit der Musterseite vor-dem-uebersetzen/textsorten, nächster Halt Checkpoint (b).

### Content method

**Muster (pro Baustein)**

- Textsorte bestimmen (`textsorten-erkennen`): `matching` Mini-Text → Textsorte; `multiple-choice` Merkmale; `single-choice` „Woran erkennst du …“; `true-false` mit `hint`.
- Vorerschließen (`text-vorerschliessen`): `multiple-choice` Sachfeld-Wörter im Text; `single-choice` Vermutung aus Überschrift+Bild+Namen; `matching` Name → Rolle; `ordering` Schritte der Station 1.
- Grenzen setzen (`sinnbetont-vorlesen`, `text-gliedern`): Komponente `Grenzen` (Übung); dazu `single-choice` Betonung (welche Silbe), `true-false` Pausenregel.
- Konstruieren (`satz-konstruieren`): `ordering` der Fragen; `single-choice` „Welches Wort ist das Prädikat?“; `matching` Wort → Satzglied; `language-task` `direction: to-source` (Latein → Deutsch) mit allen Varianten.
- Satzbild (`satzbild-zeichnen`): `matching` Teil → Hauptsatz/Nebensatz/AcI; `language-task` `choice` im Satzbild-Text; `ordering` Einrückmethode; `single-choice` Andockfrage.
- Zwei Spuren (`zielsprachengerecht-uebersetzen`): `language-task` `write` Deutsch aus Spur 1 (wörtlich vorgegeben) → Spur 2, `accepted` mit allen Varianten als ganze Sätze, `mistakes` mit lateinischer Wortstellung; `single-choice` beste Spur-2-Fassung; `matching` Umbau → Grund.
- Prüfliste (`uebersetzung-pruefen`): `single-choice` „Welcher Prüfpunkt schlägt an?“ (Sinn/Grammatik/Deutsch); `multiple-choice` Fehler markieren; `language-task` `write` verbessern.
- Gliedern (`text-gliedern`): `Grenzen` auf Satzebene; `matching` Abschnitt → Überschrift; `single-choice` Signalwort; `open-task` Inhalt in 3–4 Sätzen wiedergeben.
- Deuten (`text-deuten`): `multiple-choice` Textbelege zur Aussage; `matching` Aussage → Beleg; `true-false`; `open-task` mit 3 Punkten (Aussage, Beleg, Vergleich mit heute) und Musterantwort.
- Am Ende jeder Seite Abschnitt „Werkzeugkasten“: `Uebersetzungsweg` zeigt das neue Werkzeug; Übung „Wann hilft es?“ (`single-choice` oder `matching` Situation → Werkzeug), abwechselnd.

**Bilder und Komponenten** (warum kein Block reicht)

- `Uebersetzungsweg` (Anzeige): Weg mit drei Stationen (vor / beim / nach dem Übersetzen), unter jeder Station ihr Werkzeugkasten. Liest `src/data/werkzeuge.yaml` (id, station, name, wannHilft, kapitel). Prop `bis` (Kapitel/Seite) zeigt nur die bisher gelernten Werkzeuge, `neu` hebt das neue hervor (Rahmen **und** Stern „neu“), `aktiv` die Station. Mobil senkrecht, Desktop waagrecht. Kap. 4–5 fügen nur Datensätze an (Spur „fremde Übersetzung“, Wörterbuch, Lektürekartei). Ein `table` kann die drei Stationen nicht als Weg mit wachsendem Inhalt zeigen. Lernhandlung: Die Lernenden sehen, wo sie auf dem Weg stehen und welches Werkzeug dazukommt; danach ordnen sie in der Übung einer Situation das Werkzeug zu.
- `Satzbild` (Anzeige): Quelltext aus #532 übernommen (MIT, derselbe Urheber; `Satzbild.ts`, `Satzbild.vue`, Daten `src/data/rollen.yaml`). AcI wie in #534: Gruppe `rolle: akkobjekt` mit `nebensatz: [...]`, Beschriftung `texte.nebensatz` = „AcI“; Subjektsakkusativ blau einfach, Infinitiv rot doppelt als eigener Kern (creator's words). Lernhandlung: Satz lesen → Kern finden → Bausteine mit ihren Fragen; die Übungen lassen dieselben Schritte ohne Bild tun.
- `Werkbank` (Anzeige): Lateinischer Satz oben, darunter Spur 1 „wörtlich“, Spur 2 „zielsprachengerecht“, Verbindungslinien Wort ↔ Wort (zeigt, welches lateinische Wort wohin wandert), rechts/unten die Prüfliste mit drei Punkten (Sinn, Grammatik, Deutsch), je ✓/✗ und Text. Vorbereitet für Spur 3 „fremde Übersetzung“ (Kap. 4). Ein `table` zeigt keine Zuordnungslinien. Lernhandlung: an zwei Beispielen sehen, was sich zwischen den Spuren ändert und warum; danach selbst Spur 2 schreiben.
- `Gliederungsband` (Anzeige): Sätze des Textes als Band, in Abschnitte geteilt, über jedem Abschnitt die Überschrift, Grenzen mit Signalwort markiert. Mobil gestapelt. Lernhandlung: sehen, woran man eine Grenze erkennt; danach mit `Grenzen` selbst setzen.
- `Grenzen` (Übung): Wörter (oder Sätze) in einer Zeile, zwischen je zwei eine Tippfläche ≥ 44 px; Tippen wechselt keine Grenze → | → ‖ (Vorlesen) bzw. keine → Grenze (Gliedern). Emittiert die Menge der Grenzen. `check`: alle Pflichtgrenzen gesetzt, keine verbotene (zwischen Wörtern einer Wortgruppe); erlaubte Zusatzgrenzen (z. B. vor einem langen Objekt) zählen nicht als Fehler. `reason`: nennt die Regel, die verletzt ist (z. B. „Präposition und Nomen gehören zusammen“), nicht die Stelle der Lösung. Tastatur: Pfeiltasten wandern zwischen Lücken, Leertaste schaltet; `aria-live` meldet die Zahl gesetzter Grenzen (nicht, ob richtig). Kein Block kann Positionen zwischen Wörtern markieren lassen. Erfährt nicht, dass „Lösung“ gezeigt wurde.

**Daten**

- `src/data/werkzeuge.yaml`: ein Datensatz pro Werkzeug (Feld `bedeutung` statt `de`, falls lateinisch). Lehrtexte stehen auf den Seiten (je Text ein `# reading-text`-Block), Glossen in Klammern bzw. im `vocabulary`-Block.

**Wörter**

- Quelle: die „Wörter für die Übungen“ der Schwester-Apps (5-6-Kapitel wie im Auftrag), dieselben Bedeutungen; neue Wörter nur als Glosse, gelistet im Content-Guide. Jede Seite hat einen `vocabulary`-Block „Wörter für die Übungen“. Kein Hören/Sprechen: Latein hat keine Stimme (creator's words).

**Pro Seite: Einstieg · Wechsel · Belohnung · Geschichte**

- `vor-dem-uebersetzen/das-brauchst-du`: Recap ohne Setting/Figuren/Bild; Sachfelder (Beispiel Meer/Schiff), Aussprache c/v/ae, Paenultima-Regel; 1 Kontrollfrage.
- `textsorten`: Einstieg: vier kurze Arion-Stücke, „Welches ist ein Brief?“ (Form, nicht Inhalt entscheidet) · Wechsel: lesen → zuordnen → Merkmale sammeln → wahr/falsch · Belohnung: erstes Werkzeug „Textsorte bestimmen“ im Kasten · Geschichte: Arion, Sänger am Hof des Periander, will zurück nach Korinth.
- `vorerschliessen`: Einstieg: nur Überschrift „Arīōn et delphīnus“ + Bild (eigene SVG) + Namen: „Was wird passieren?“ · Wechsel: Bild ansehen → Sachfeld markieren → Vermutung → am Text prüfen · Belohnung: Werkzeuge „Überschrift, Bild, Namen“, „Sachfeld sammeln“ · Geschichte: die Seeleute wollen Arions Geld.
- `vorlesen`: Einstieg: derselbe Satz zweimal gesetzt (Pausen falsch/richtig), „Welche Fassung versteht man?“ · Wechsel: Markierungen lesen → Betonung wählen → Grenzen setzen (`Grenzen`) · Belohnung: Werkzeug „sinnbetont vorlesen“, Station 1 komplett · Geschichte: Arion singt ein letztes Lied, springt ins Meer; der Delfin trägt ihn.
- `satz-fuer-satz/das-brauchst-du`: Recap: Satzglieder mit Fragen, Objekte, Hauptsatz/Nebensatz, AcI (je ein Satzbild-Beispiel ohne Geschichte); Links auf #532/#534.
- `konstruieren`: Einstieg: „Leōnem servus in silvā videt.“ – Wort-für-Wort-Übersetzung vs. Konstruktion: „Wer sieht wen?“ · Wechsel: Schritte ansehen (Satzbild wächst) → ordnen → Prädikat finden → übersetzen · Belohnung: Werkzeug „Prädikat zuerst“ · Geschichte: Androclus flieht vor seinem Herrn in die Wüste Afrikas und trifft einen verletzten Löwen.
- `satzbild`: Einstieg: langer Satz mit quod-Satz: „Was kann allein stehen?“ · Wechsel: Satzbild lesen → Teile zuordnen → Einrückmethode ordnen → AcI erkennen · Belohnung: Werkzeug „Satzbild/Einrücken“ · Geschichte: Androclus zieht dem Löwen den Dorn aus der Pfote, lebt mit ihm in der Höhle.
- `zielsprachengerecht`: Einstieg: zwei deutsche Fassungen, „Welche würdest du in einem Buch lesen?“ · Wechsel: Werkbank ansehen → Umbau begründen → selbst Spur 2 schreiben · Belohnung: Werkbank mit zwei Spuren · Geschichte: Androclus wird gefangen und in Rom zu den Tieren in die Arena geschickt.
- `pruefen`: Einstieg: Übersetzung mit einem Fehler, „Wo hakt es?“ · Wechsel: Prüfliste lesen → Fehler einordnen → verbessern · Belohnung: Prüfliste im Werkzeugkasten, Station 2 komplett · Geschichte: In der Arena erkennt der Löwe Androclus; Ende der Geschichte.
- `gliedern`: Einstieg: Daedalus-Text ohne Absätze, „Wo beginnt etwas Neues?“ · Wechsel: Gliederungsband ansehen → Grenzen setzen (`Grenzen`) → Überschriften zuordnen → wiedergeben (`open-task`) · Belohnung: Gliederungsband · Geschichte: Daedalus und Ikarus auf Kreta, die Flügel, der Flug.
- `deuten`: Einstieg: „War Ikarus selbst schuld?“ – erst Bauchgefühl wählen, am Ende vergleichen · Wechsel: Belege wählen → zuordnen → eigene Antwort schreiben und mit Musterantwort vergleichen (`open-task`) · Belohnung: Weg vollständig, Rückblick auf alle drei Stationen · Geschichte: Warnung des Vaters, Absturz, Trauer des Daedalus.

**Wie ein späteres Kapitel anbaut**

- Kap. 4 (7-8): neue Datensätze in `werkzeuge.yaml` (lineares Dekodieren in Station 2, „Übersetzungen vergleichen“ als Spur 3 der Werkbank, Prop `spuren` erweitert); neuer Text.
- Kap. 5 (9-10): Werkzeuge „Wörterbuch“ (Station 2), „Lektürekartei“ (Station 1), Originaltext mit Hilfen; Recap für `bedeutung-im-kontext`, `stammformen`, `wortfelder-und-sachfelder` nach Karte.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite vor-dem-uebersetzen/textsorten mit Recap Kapitel 1, Komponente Uebersetzungsweg und src/data/werkzeuge.yaml: zeigt den Weg, vier Arion-Stücke, Übungen und den Abschnitt Werkzeugkasten
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Creator · Checkpoint (b): Musterseite freigegeben. Die anderen Seiten dürfen diesem Muster folgen. v bleibt wie in den Schwester-Apps: v wie w (in Wasser). Position der richtigen Option über die App verteilen, Fundstellen von Kap. 2 und 3 in gemeinfreier Ausgabe prüfen, Gliederungsband und Deutung ohne einzig richtige Musterantwort.
- [x] Seite vor-dem-uebersetzen/vorerschliessen mit eigenem SVG-Bild zu Arion: zeigt Überschrift, Bild, Namen, Sachfeld und Vermutung
- [x] Komponente Grenzen (Übung) mit Logik und Tests und Seite vor-dem-uebersetzen/vorlesen: zeigt Pausen und Betonung, Station 1 komplett
- [x] Recap satz-fuer-satz/das-brauchst-du, Komponente Satzbild aus #532 mit rollen.yaml und Seite satz-fuer-satz/konstruieren: zeigt die Konstruktionsmethode am Androclus-Text
- [x] Seite satz-fuer-satz/satzbild: zeigt Hauptsatz, Nebensatz und AcI im Satzbild und die Einrückmethode
- [x] Komponente Werkbank und Seite satz-fuer-satz/zielsprachengerecht: zeigt Spur 1 und Spur 2 und den Umbau
- [x] Seite satz-fuer-satz/pruefen: zeigt die Prüfliste Sinn, Grammatik, Deutsch, Station 2 komplett
- [x] Komponente Gliederungsband und Seite nach-dem-uebersetzen/gliedern: zeigt Abschnitte, Überschriften und Wiedergabe am Daedalus-Text
- [x] Seite nach-dem-uebersetzen/deuten: zeigt Textbelege und die eigene Deutung mit Musterantwort, Rückblick auf den ganzen Weg
<!-- tasks: pages (8 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] (skipped: Repo, main, gh-pages und work vom Orchestrator angelegt; Pages-Einstellung über den Proxy nicht lesbar) Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Creator · Checkpoint (c): Ja, darf online. PR #1 geht an den Menschen zum Squash-Merge. Entry-Entwurf passt. Nach dem Merge im Plan-PR: Rule learned 7 genauer fassen (Präsens mit Zeitangabe für Zukunft gilt als Variante), Kapiteltitel aus dem Auftrag lassen und im Guide die Zuordnung zu den Stationen nennen.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] Commit this plan on `main` and push it: the listing check and the review read it there.
- [x] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
      Creator: Eintrag im Fork bereit, Listing-Prüfung bestanden; Listing-PR öffnet der Mensch.
- [x] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Der Übersetzungsweg: Texte erschließen und übersetzen"
subject: latein
grades: [6, 7, 8]
summary: >-
  Du bearbeitest kurze lateinische Texte in drei Stationen: vor dem Übersetzen erschließen, beim Übersetzen Satz für
  Satz konstruieren, in gutes Deutsch bringen und prüfen, nach dem Übersetzen gliedern und deuten. Dein
  Werkzeugkasten wächst mit jeder Seite – an Geschichten über Arion, Androclus und Daedalus.
url: https://rdmueller.github.io/latein-uebersetzen/
keywords:
  - Latein übersetzen
  - Texterschließung
  - Konstruktionsmethode
  - Satzbild
  - Übersetzung prüfen
  - Text deuten
creator:
  name: Ralf D. Müller
  url: https://github.com/rdmueller
source: https://github.com/rdmueller/latein-uebersetzen
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  checked: false
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

commit; Recherche und Plan bestätigt (Checkpoint a), Musterseite freigegeben (b), Veröffentlichen freigegeben (c);
PR #1 als Squash-Commit 6c6f309 auf `main` gemergt (vom Menschen), Pages-Lauf grün, live unter
https://rdmueller.github.io/latein-uebersetzen/ (Live-Prüfung bei 360 px: 7 Seiten 200, kein seitliches Scrollen,
Komponenten geladen, keine Skriptfehler). Katalogeintrag im Fork des Creators, Listing-Prüfung bestanden; den
Listing-PR öffnet der Mensch.

### Creator turns after the plan

4 Nachrichten nach der Bestätigung des Plans: (1) Checkpoint (b), Musterseite freigegeben, Aussprache v bleibt wie
in den Schwester-Apps; (2) Checkpoint (c), Veröffentlichen freigegeben, Rule 7 und Kapiteltitel für den Plan-PR;
(3) Copilot-Befund zu PR #1: Tausch in der Selbsteinschätzung noch in PR #1; (4) nach dem Merge: Pages-Lauf,
Live-Prüfung bei 360 px, Plan-PR, Antwort zum Checkpoint „list“.

### Where I had to guess

- Stoffe der drei Lehrtexte (Arion, Androclus, Daedalus) – vom Creator bestätigt.
- Keine Rahmenfiguren aus der Gegenwart – bestätigt.
- Werkbank mit Nummern an den Wörtern statt Verbindungslinien (Lesbarkeit bei 360 px).
- Gliederungsband am Arion-Text erklärt, damit die Übung am Daedalus-Text nichts verrät.
- `Grenzen` als eigene Übung, weil kein Block Grenzen zwischen Wörtern setzen lässt; später um `mindestens` und
  `vorschlag` erweitert, damit mehrere Gliederungen richtig sind.
- Suchbegriffe des Katalogeintrags.
- Die Skills-Aufgabe zum Archetyp übersprungen (vom Orchestrator gesetzt); Repo und Pages nicht selbst eingerichtet
  (vom Orchestrator angelegt, Pages-API über den Proxy nicht lesbar).
