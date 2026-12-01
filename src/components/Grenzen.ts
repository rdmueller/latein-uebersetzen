// The logic of Grenzen.vue: the learner sets boundaries between the parts of a text, words (reading aloud: a short
// pause | between word groups, a long pause ‖ at the end of a sentence) or sentences (structuring a text: one kind of
// boundary between sections). Pure functions, which the build tests over fixed seeds (the exercise contract).
//
// A task is a list of parts and a plan of its gaps, one character per gap between two parts:
//   "-" no boundary here (the parts belong together), "1" a short boundary, "2" a long boundary,
//   "o" a short boundary is allowed but not needed, "x" a boundary is needed, short or long (before direct speech).
// An answer is the level the learner set in each gap: 0 none, 1 short, 2 long.

/** One task of the props: the parts and the plan of the gaps. */
export interface Aufgabe {
  /** The words or sentences, in order. */
  teile: string[];
  /** @verbatim One character per gap: "-", "1", "2", "o" or "x". */
  plan: string;
  /** At least this many boundaries (for a text with several right structures); default 0. */
  mindestens?: number;
  /** The gaps (from 0) of one right structure, shown as the solution besides the needed ones. */
  vorschlag?: number[];
}

/** The props the logic needs. */
export interface Props {
  /** The tasks; task number n is task (n - 1) modulo their number. */
  aufgaben: readonly Aufgabe[];
  /** How many kinds of boundary: 2 (| and ‖) for reading aloud, 1 for sections. */
  stufen: number;
  /** What to do, shown above the parts. */
  anleitung: string;
  /** The app's messages: getrennt (a boundary inside a group), fehlt (a short one missing), ende (a long one missing), stufe (a boundary of the wrong kind). */
  meldungen: { getrennt: string; fehlt: string; ende: string; stufe: string };
}

export interface Task {
  nummer: number;
  teile: string[];
  plan: string;
  stufen: number;
  mindestens: number;
  vorschlag: number[];
}

export type Answer = number[];

/** The task of `seed`: the tasks of the props in turn. */
export function generate(seed: number, props: Props): Task {
  const n = props.aufgaben.length;
  const index = (((Math.floor(seed) - 1) % n) + n) % n;
  const a = props.aufgaben[index] as Aufgabe;
  if (a.plan.length !== a.teile.length - 1) {
    throw new Error(`Grenzen: Der Plan „${a.plan}“ braucht ${a.teile.length - 1} Zeichen.`);
  }
  const mindestens = a.mindestens ?? 0;
  const vorschlag = [...(a.vorschlag ?? [])];
  if (!/[12x]/.test(a.plan) && mindestens === 0) {
    throw new Error(`Grenzen: Der Plan „${a.plan}“ braucht eine nötige Grenze oder mindestens > 0.`);
  }
  const task = { nummer: index + 1, teile: [...a.teile], plan: a.plan, stufen: props.stufen, mindestens, vorschlag };
  if (!check(task, solution(task))) throw new Error(`Grenzen: Der Vorschlag passt nicht zum Plan „${a.plan}“.`);
  return task;
}

const erlaubt = (zeichen: string, stufe: number): boolean =>
  zeichen === "-"
    ? stufe === 0
    : zeichen === "o"
      ? stufe === 0 || stufe === 1
      : zeichen === "x"
        ? stufe > 0
        : stufe === Number(zeichen);

const anzahl = (answer: Answer) => answer.filter((s) => s > 0).length;

/** Whether every gap has a level its plan allows, and there are enough boundaries. */
export function check(task: Task, answer: Answer): boolean {
  return (
    answer.length === task.plan.length &&
    [...task.plan].every((z, i) => erlaubt(z, answer[i] ?? 0)) &&
    anzahl(answer) >= task.mindestens
  );
}

/** The right answer: the boundaries needed, none of the optional ones. */
export function solution(task: Task): Answer {
  return [...task.plan].map((z, i) =>
    z === "1" || z === "x" ? 1 : z === "2" ? 2 : z === "o" && task.vorschlag.includes(i) ? 1 : 0,
  );
}

/** A wrong answer: no boundary at all (every task needs one). */
export function wrong(task: Task): Answer {
  return task.plan.split("").map(() => 0);
}

/** The kind of the first problem of an answer, by priority: a group cut, a long one missing, a short one missing, the wrong kind. */
export function fehler(task: Task, answer: Answer): keyof Props["meldungen"] | undefined {
  const plan = [...task.plan];
  const stufe = (i: number) => answer[i] ?? 0;
  if (plan.some((z, i) => z === "-" && stufe(i) > 0)) return "getrennt";
  if (plan.some((z, i) => z === "2" && stufe(i) === 0)) return "ende";
  if (plan.some((z, i) => (z === "1" || z === "x") && stufe(i) === 0)) return "fehlt";
  if (anzahl(answer) < task.mindestens) return "fehlt";
  if (plan.some((z, i) => !erlaubt(z, stufe(i)))) return "stufe";
  return undefined;
}

/** The app's message for a wrong answer: the rule of its first problem. */
export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  const art = fehler(task, answer);
  return art === undefined ? undefined : props.meldungen[art];
}

/** Shown when the learner checks before setting any boundary. */
export function unanswered(_props?: Props, _lang?: string): string {
  return "Setze zuerst mindestens eine Grenze: Tippe auf eine Lücke zwischen zwei Teilen.";
}

/** The marks of the levels. */
export const ZEICHEN = ["", "|", "‖"] as const;

/** An answer as text: the parts with the marks set between them. */
export function show(answer: Answer, task?: Task, _props?: Props, _lang?: string): string {
  if (!task) return answer.map((s) => ZEICHEN[s] || "–").join(" ");
  return task.teile
    .map((t, i) => (i < task.teile.length - 1 && (answer[i] ?? 0) > 0 ? `${t} ${ZEICHEN[answer[i] ?? 0]}` : t))
    .join(" ");
}

/** The task as a learner sees it, and its solution. */
export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const optional = [...task.plan].map((z, i) => (z === "o" ? `nach „${task.teile[i]}“` : "")).filter((t) => t !== "");
  const art = task.stufen >= 2 ? "Eine kurze Pause" : "Eine Grenze";
  const extra = optional.length > 0 ? ` ${art} ist auch möglich: ${optional.join(", ")}.` : "";
  return {
    task: `${props.anleitung} ${task.teile.join(" ◦ ")}`,
    solution: `${show(solution(task), task)}${extra}`,
  };
}

/** The task once, for a tutor. */
export function template(props: Props, _lang: string): string {
  return `${props.anleitung} {Text}`;
}

/** What sets a task: its text. */
export function params(task: Task, _props: Props, _lang: string): Record<string, string> {
  return { Text: task.teile.join(" ◦ ") };
}

/** The answer of each typical mistake of about.mistakes. */
export function mistakes(task: Task, _props?: Props): (Answer | undefined)[] {
  const richtig = solution(task);
  const getrennt = [...task.plan].findIndex((z) => z === "-");
  const ende = [...task.plan].findIndex((z) => z === "2");
  const kurz = [...task.plan].findIndex((z) => z === "1" || z === "x");
  const leer = task.plan.split("").map(() => 0);
  const mit = (i: number, s: number) => richtig.map((x, j) => (j === i ? s : x));
  return [
    getrennt < 0 ? undefined : mit(getrennt, 1),
    ende < 0 ? undefined : mit(ende, 0),
    kurz < 0 ? (task.mindestens > 0 ? leer : undefined) : mit(kurz, 0),
  ];
}

/** What the exercise is, for a tutor. */
export const about = {
  task: "Zwischen den Wörtern (oder Sätzen) eines lateinischen Textes liegen Lücken. Das Kind tippt eine Lücke an und setzt dort eine Grenze: beim Vorlesen | für eine kurze Pause zwischen Wortgruppen und ‖ für eine lange Pause am Satzende, beim Gliedern eine Grenze zwischen zwei Abschnitten. Dann drückt es „Prüfen“.",
  answer: "Für jede Lücke: keine Grenze, kurze Grenze oder lange Grenze.",
  correct:
    "Richtig, wenn jede nötige Grenze gesetzt ist und keine Wortgruppe zerschnitten wird; manche kurzen Pausen sind erlaubt, aber nicht nötig.",
  mistakes: [
    "Eine Grenze mitten in einer Wortgruppe, etwa zwischen Präposition und Nomen.",
    "Die lange Pause am Satzende fehlt.",
    "Eine nötige kurze Pause fehlt.",
  ],
};
