import { expect, test } from "vite-plus/test";
import { alsText, probleme } from "./Werkbank.ts";

const latein = [
  { text: "Tandem", nr: 1 },
  { text: "mīlitēs", nr: 2 },
  { text: "portāvērunt", nr: 3 },
];

test("a workbench whose tracks use every Latin group has no problems", () => {
  const spuren = [
    {
      name: "Spur 1",
      teile: [
        { text: "Endlich", nr: 1 },
        { text: "Soldaten", nr: 2 },
        { text: "trugen", nr: 3 },
      ],
    },
    {
      name: "Spur 2",
      teile: [
        { text: "Endlich", nr: 1 },
        { text: "brachten", nr: 3 },
        { text: "die", nr: 0 },
        { text: "Soldaten", nr: 2 },
      ],
    },
  ];
  expect(probleme(latein, spuren)).toEqual([]);
});

test("an unknown number and a missing group are named", () => {
  const spuren = [
    {
      name: "Spur 2",
      teile: [
        { text: "Endlich", nr: 1 },
        { text: "trugen", nr: 4 },
      ],
    },
  ];
  expect(probleme(latein, spuren)).toEqual([
    "Spur 2: „trugen“ hat die Nummer 4, die es im Latein nicht gibt.",
    "Spur 2: Gruppe 2 fehlt.",
    "Spur 2: Gruppe 3 fehlt.",
  ]);
});

test("a track as text names the number of each part, or that it is new", () => {
  expect(
    alsText(
      [
        { text: "die", nr: 0 },
        { text: "Soldaten", nr: 2 },
      ],
      "neu",
    ),
  ).toBe("die (neu) Soldaten (2)");
});
