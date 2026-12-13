---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Increment: lineares-lesen

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-13. Explore, Plan, Code, Commit.*

## Goal

Lernende lesen einen lateinischen Satz linear von links nach rechts, bilden an jedem Wort eine Erwartung und prüfen sie; sie vergleichen verschiedene Übersetzungen eines Textes und begründen, welche besser passt (Stufe 7-8, Kapitel 4).

## Key decisions

- Kapitel 4 „Linear lesen und Übersetzungen vergleichen“ mit zwei Seiten, wie im Auftrag #537; kein Recap, weil beide `requires` in Kapitel 2 stehen.
- Branch `increment/7-8` statt `increment/<NN>-<name>` (creator's words).
- Stoff (guess): Midas und das goldene Geschenk, frei nach Ovid, Metamorphosen 11,85–145 (geprüft in thelatinlibrary.com, ovid.met11). Nicht Pyramus und Thisbe (Selbstmord), Alternative Philemon und Baucis (met. 8,611–724).
- Werkzeuge 11 „Linear lesen“ und 12 „Übersetzungen vergleichen“, beide an Station 2; die Werkbank bekommt Spur 3 „fremde Übersetzung“ (Auftrag #537) (guess für die Station).
- Neue Anzeige-Komponente `LinearLesen` (guess): Satz Wort für Wort aufdecken, zu jedem Wort Bestimmung und offene Erwartungen; Übungen mit Blöcken.
- `grades` danach [6, 7, 8, 9] (creator's words).
- `scope` bleibt: die App hat ihn auf jeder Seite (open-task); die neuen Seiten bekommen ihn auch.

## Notes

### Kapitel 4 `linear-und-vergleichen` (Stufe 7-8)

- `lineares-dekodieren` – „Ich kann einen Satz Wort für Wort von links nach rechts lesen und dabei Erwartungen bilden und prüfen, wie der Satz weitergeht.“ (requires: satz-konstruieren, satzbild-zeichnen – beide Kap. 2)
- `uebersetzungen-vergleichen` – „Ich kann verschiedene Übersetzungen eines lateinischen Textes vergleichen und begründen, welche besser passt.“ (requires: zielsprachengerecht-uebersetzen – Kap. 2)
- Quelle der Karte: `map/latein.yaml` (Fundstellen HE 9, BY L9, NW St1/St2, KC Kap. 6).

### Didaktik

- Linear lesen: jedes Wort bestimmen, eine Erwartung bilden („Akkusativ – ein Prädikat kommt noch“, „quod – ein Nebensatz, sein Prädikat steht am Ende“, „Nominativ Sg. – das Prädikat endet auf -t“), beim nächsten Wort prüfen und korrigieren. Abgrenzung zur Konstruktionsmethode: Linear lesen hilft bei langen Sätzen im Lesefluss, Konstruieren bleibt der Weg, wenn man hängt. Fehler: Erwartung nicht korrigieren; mehrdeutige Endung (-ae, -is) zu früh festlegen.
- Übersetzungen vergleichen: zwei bis drei selbst geschriebene Übersetzungen (als „fremde Übersetzungen“ erfunden und gekennzeichnet) mit der Prüfliste vergleichen; eine kann gutes Deutsch sein und trotzdem falsch, eine wörtlich und richtig, eine frei und richtig. Begründen mit Textstelle. Fehler: die schönste Übersetzung wählen, ohne am Latein zu prüfen.
- Umfang: 1 Text (Midas, ca. 10 Sätze), 2 Seiten, Selbsteinschätzung für Kap. 4. Draußen: Wörterbuch, Originaltext (Kap. 5), Stilmittel (#538).
- Offen: Formen- und Wortbestand für Stufe 7-8 (welche Kapitel der Schwester-Apps); „Regel 96“.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Recherche bestätigt. Formenbestand ohne Glosse: alles aus 5-6; #529 Kap. 2–3; #531 Kap. 3; #533 Kap. 2; #530 Kap. 1–3 inkl. Relativpronomen. Partizipien noch nicht live, glossieren; #532 7-8 noch nicht live. Regel 96: Aufgaben der Selbsteinschätzung ohne Wortblock, Glossen und Übersetzung der Seite lösbar. Midas (met. 11,85–145) einverstanden, ohne Eselsohren; Darstellung aus #541 übernehmen. Beide Werkzeuge an Station 2. LinearLesen mit Rollenfarben aus #532, mehrdeutige Endungen offen mit allen Möglichkeiten. Fremde Übersetzungen als selbst geschrieben kennzeichnen, die falsche am Latein eindeutig falsch. exercise-needs-the-page auch für Einstiege. Go für den Plan.

### Answers

- „Go für Kapitel 4 (Stufe 7-8) von latein-uebersetzen.“ „Inhalt: die 7-8-Kompetenzen der Lernlandkarte, die #537 zugeordnet sind. Zuschnitt am Checkpoint Plan vorschlagen.“ „Gemeinsame Regeln gelten weiter (Regel 96; Schulregel „v wie w“; Satzbild aus #532 wiederverwenden statt neuer Bildwörter). grades danach [6,7,8,9].“
- Auftrag #537: Kap. 4 „Linear lesen und Übersetzungen vergleichen“ (7-8): lineares-dekodieren, uebersetzungen-vergleichen; Werkbank mit dritter Spur „fremde Übersetzung“.
- Stolpersteine und Menge: keine Angabe (guess, siehe Notes).
- Musterseite: „Ja, die Seite `vergleichen` darf diesem Muster folgen.“ „Was Subjekt ist, klärt hier der Sinn (Hände machen Dinge zu Gold, nicht umgekehrt), nicht die Wortstellung. … nie „der erste Akkusativ ist das Subjekt“. Prüf das auch in der Signaltabelle (Subjektsakkusativ).“ Umgesetzt in Signaltabelle, Meldung, Erklärung und scope.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja, mit Änderungen: Wunsch-Satz ohne Gliedsatz im AcI (Konjunktiv nicht verfügbar), z. B. einfacher AcI mit fierī und danach erzählend im Indikativ; Skizze auf einen anderen Satz umstellen. Signaltabelle mit wenn-Erwartungen, quod mehrdeutig (Relativpronomen oder weil/dass), Prädikat meist am Ende des Nebensatzes, AcI-Verben des Sagens, Meinens, Wissens und Wahrnehmens wie in #534. meliōra glossieren, Bacchus betrübt. -ae vollständig: Gen. Sg., Dat. Sg., Nom. Pl., Vok. Pl. Fakten nur aus Ovid: Zweig, Stein, Erdscholle, Ähren, Apfel, Wasser über den Händen; dann Brot und Wein. Rest bestätigt. Go für Code mit der Musterseite linear-lesen.

### Content method

**Kapitel 4 `linear-und-vergleichen` „Linear lesen und Übersetzungen vergleichen“** – Seitenaufbau wie im Guide
(einstieg → erklaerung → woerter → uebung → werkzeugkasten), Text „Midās et aurum“ frei nach Ovid, met. 11,85–145,
ohne die Eselsohren. Bacchus wie in #541: „Bacchus (Dionysos), Gott des Weines und der Feste“, lat. auch Līber.
Formenbestand ohne Glosse: alles aus 5-6, #529 Kap. 2–3, #531 Kap. 3 (alle Perfektbildungen, Plusquamperfekt),
#533 Kap. 2, #530 Kap. 1–3 (auch Relativpronomen); Partizipien, Passiv, Konjunktiv, Steigerung glossiert oder
vermieden.

- Slice 1, Seite `linear-lesen` (`lineares-dekodieren`), Sätze 1–6: Bauern bringen Silen zu Midas; Midas gibt ihn
  Bacchus zurück; Bacchus gewährt einen Wunsch; „Optō omnia, quae tangō, aurea esse.“ (AcI mit Relativsatz);
  Bacchus ist traurig, quod rēx nōn meliōra optāverat.
  - Einstieg: ein Satz Wort für Wort, nach dem dritten Wort „Was kommt wahrscheinlich noch?“ (single-choice; nur
    mit der Endung lösbar).
  - Erklärung: Komponente `LinearLesen` an einem Erklärsatz; Tabelle „Signal → Erwartung“ (Nominativ → Prädikat
    passend in Zahl; Akkusativ → Prädikat kommt noch; quod/postquam/quī → Nebensatz, Prädikat am Ende; Verb des
    Sagens/Wahrnehmens + Akkusativ → vielleicht AcI, Infinitiv kommt); Merke: mehrdeutige Endungen offen halten.
  - Übungen: single-choice Erwartung nach einem Wort; matching Signal → Erwartung; multiple-choice „Welche
    Möglichkeiten sind nach -ae noch offen?“; ordering der Schritte (bestimmen → erwarten → prüfen → korrigieren);
    language-task Übersetzung eines linear gelesenen Satzes; Werkzeug: matching (Situation → Linear lesen /
    Prädikat zuerst / Satzbild).
- Slice 2, Seite `vergleichen` (`uebersetzungen-vergleichen`), Sätze 7–14: Zweig und Stein werden Gold; Brot und
  Wasser auch; Midas kann nichts essen; Bitte an Bacchus; Bad in der Quelle des Paktolos bei Sardes; bis heute
  führt der Fluss Gold.
  - Einstieg: drei Übersetzungen eines Satzes, „Welche ist falsch?“ – die schönste ist am Latein falsch.
  - Erklärung: `Werkbank` mit drei Spuren (Spur 1 wörtlich, Spur 2 gutes Deutsch, Spur 3 „fremde Übersetzung“, als
    selbst geschrieben gekennzeichnet) und Prüfliste; Tabelle „Was Übersetzungen unterscheidet“ (frei/wörtlich,
    richtig/falsch, Geschmack/Fehler). Merke: Geschmack ist kein Fehler; ein Fehler ist es, wenn Sinn oder
    Grammatik nicht zum Latein passen.
  - Übungen: single-choice welche Übersetzung passt besser (mit Grund); multiple-choice welche Aussagen über zwei
    Übersetzungen stimmen; matching Unterschied → Art (Geschmack / Fehler); open-task „Begründe, welche
    Übersetzung besser passt“ mit Punkten (Textstelle, Prüflistenpunkt) – mehrere Begründungen gelten;
    Werkzeug: single-choice.
- Die falsche „fremde“ Übersetzung ist immer am Latein eindeutig falsch (Fall, Zahl, Zeit oder Bezug), nie nur
  Geschmackssache (creator's words).

**Komponenten**

- Neu `LinearLesen` (Anzeige; kein Block kann einen Satz schrittweise aufdecken und die offenen Erwartungen
  mitführen): Props `schritte` (je Wort: `text`, `bestimmung` – bei mehrdeutiger Endung alle Möglichkeiten,
  `erwartung` – was jetzt kommen müsste, `geklaert` – was dieses Wort festlegt, `rolle` – Rolle aus
  `src/data/rollen.yaml`, sobald sie feststeht), `rollen` (`{ data: rollen }`), `deutsch`, `texte`. Steuerung:
  „Nächstes Wort ▶“, „◀ Zurück“, „Von vorn“ (Tastatur, ≥ 44 px); die schon gelesenen Wörter stehen mit Farbe **und**
  Linie ihrer Rolle (#532), das aktuelle Wort mit Rahmen; darunter „Bestimmung“ (offene Möglichkeiten mit „oder“)
  und „Ich erwarte jetzt …“; `aria-live` liest den Schritt vor. Ohne JavaScript: die ganze Schrittfolge als Liste.
- `Werkbank`: dritte Spur nur als weiterer Eintrag in `spuren` (schon so gebaut); keine Codeänderung erwartet.
- `Uebersetzungsweg`: Werkzeuge 11 „Linear lesen“, 12 „Übersetzungen vergleichen“ (Station `beim`).
- Selbsteinschätzung Kap. 4 nach Regel 96: nur Aufgaben ohne Wortblock und Glossen lösbar (Signal → Erwartung,
  Schritte, Geschmack/Fehler mit deutscher Begründung).

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch increment/7-8 nach Vorgabe des Creators schon angelegt) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: Update schon zu Beginn ausgeführt und allein committet (94e833d)) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Slice lineares-dekodieren (Musterseite): Komponente LinearLesen mit Logik und Tests, Werkzeug 11 in werkzeuge.yaml, Kapitel 4 linear-und-vergleichen in app.yaml, Seite linear-lesen am Midas-Text Teil 1 (Silen, Bacchus, der Wunsch); kein Sub-Agent, weil Komponente und geteilte Dateien
- [x] Slice uebersetzungen-vergleichen: Werkbank mit Spur 3 fremde Übersetzung, Werkzeug 12, Seite vergleichen am Midas-Text Teil 2 (Gold, Hunger, Bitte, Paktolos), Selbsteinschätzung Kapitel 4; kein Sub-Agent, weil er auf Slice 1 aufbaut
<!-- tasks: slices (2 added): one per competency, as written in Plan -->
- [x] **Checkpoint:** the pattern page, after the first slice. A slice in a pattern the app already has: show it to
      the creator and go on. A new pattern: load skill `lernapps-learner-check`, do its learner check, fix what it
      finds, then ask the creator whether the others may follow it, and wait.
      Creator: Ja, die Seite vergleichen darf diesem Muster folgen. Musterseite, Auflösen, die manūs-Übung und die korrigierte quod-Zeile sind gut. Was Subjekt ist, klärt hier der Sinn (Hände machen Dinge zu Gold, nicht umgekehrt), nicht die Wortstellung.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [ ] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [ ] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [ ] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [ ] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, content guide, messages or answers, and your choice. "None" if none. -->
