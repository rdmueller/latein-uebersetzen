import { expect, test } from "vite-plus/test";
import {
  check,
  describe,
  fehler,
  generate,
  mistakes,
  params,
  reason,
  show,
  solution,
  template,
  wrong,
} from "./Grenzen.ts";

const props = {
  aufgaben: [
    { teile: ["Arīōn", "in", "nāve", "cantābat.", "Nautae", "audiēbant."], plan: "o-12-" },
    { teile: ["Satz 1.", "Satz 2.", "Satz 3."], plan: "1-" },
  ],
  stufen: 2,
  anleitung: "Setze die Pausen.",
  meldungen: { getrennt: "G", fehlt: "F", ende: "E", stufe: "S" },
};

test("the tasks come in turn; the solution is right, the wrong answer and every mistake are wrong", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(task.nummer).toBe(((seed - 1) % 2) + 1);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    for (const m of mistakes(task)) if (m !== undefined) expect(check(task, m)).toBe(false);
  }
});

test("an optional short pause is right too, a long one there is not", () => {
  const task = generate(1, props);
  expect(solution(task)).toEqual([0, 0, 1, 2, 0]);
  expect(check(task, [1, 0, 1, 2, 0])).toBe(true);
  expect(check(task, [2, 0, 1, 2, 0])).toBe(false);
  expect(reason(task, [2, 0, 1, 2, 0], props)).toBe("S");
});

test("each problem gets the message of its rule, by priority", () => {
  const task = generate(1, props);
  expect(fehler(task, [0, 1, 1, 2, 0])).toBe("getrennt");
  expect(reason(task, [0, 0, 1, 0, 0], props)).toBe("E");
  expect(reason(task, [0, 0, 0, 2, 0], props)).toBe("F");
  expect(reason(task, [0, 0, 2, 2, 0], props)).toBe("S");
  expect(reason(task, solution(task), props)).toBeUndefined();
  expect(check(task, [0, 0, 1])).toBe(false);
});

test("describe, show and the tutor table", () => {
  const task = generate(1, props);
  expect(describe(task, props, "de")).toEqual({
    task: "Setze die Pausen. Arīōn ◦ in ◦ nāve ◦ cantābat. ◦ Nautae ◦ audiēbant.",
    solution: "Arīōn in nāve | cantābat. ‖ Nautae audiēbant. Eine kurze Pause ist auch möglich: nach „Arīōn“.",
  });
  expect(show([0, 0, 1, 2, 0], task)).toBe("Arīōn in nāve | cantābat. ‖ Nautae audiēbant.");
  expect(template(props, "de")).toBe("Setze die Pausen. {Text}");
  expect(Object.keys(params(task, props, "de"))).toEqual(["Text"]);
  const t2 = generate(2, props);
  expect(mistakes(t2)).toEqual([[1, 1], undefined, [0, 0]]);
});

test("x needs a boundary of either kind", () => {
  const task = generate(1, { ...props, aufgaben: [{ teile: ["dīxit:", "„Venī!“"], plan: "x" }] });
  expect(check(task, [1])).toBe(true);
  expect(check(task, [2])).toBe(true);
  expect(check(task, [0])).toBe(false);
  expect(reason(task, [0], props)).toBe("F");
});

test("several right structures: optional gaps, at least n boundaries, the proposal as solution", () => {
  const p = {
    ...props,
    stufen: 1,
    aufgaben: [{ teile: ["1", "2", "3", "4", "5"], plan: "-ooo", mindestens: 2, vorschlag: [1, 3] }],
  };
  const task = generate(1, p);
  expect(solution(task)).toEqual([0, 1, 0, 1]);
  expect(check(task, [0, 1, 1, 0])).toBe(true);
  expect(check(task, [0, 0, 0, 1])).toBe(false);
  expect(reason(task, [0, 0, 0, 1], p)).toBe("F");
  expect(reason(task, [1, 1, 0, 0], p)).toBe("G");
  expect(check(task, wrong(task))).toBe(false);
  for (const m of mistakes(task)) if (m !== undefined) expect(check(task, m)).toBe(false);
});

test("a plan without a needed boundary needs mindestens, and the proposal must fit", () => {
  expect(() => generate(1, { ...props, aufgaben: [{ teile: ["a", "b"], plan: "o" }] })).toThrow();
  expect(() =>
    generate(1, { ...props, aufgaben: [{ teile: ["a", "b", "c"], plan: "-o", mindestens: 1, vorschlag: [0] }] }),
  ).toThrow();
});

test("a plan of the wrong length is an error", () => {
  expect(() => generate(1, { ...props, aufgaben: [{ teile: ["a", "b"], plan: "11" }] })).toThrow();
});
