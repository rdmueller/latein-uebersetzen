import { expect, test } from "vite-plus/test";
import { baum, legende, liste, rolleVon, zeile } from "./Satzbild.ts";

const rollen = [
  {
    id: "praedikat",
    name: "Prädikat",
    kurz: "Prädikat",
    frage: "Was wird ausgesagt?",
    farbe: "#c0182a",
    farbeDunkel: "#ff8a94",
    linie: "doppelt",
  },
  {
    id: "subjekt",
    name: "Subjekt",
    kurz: "Subjekt",
    frage: "Wer oder was?",
    farbe: "#1f5fbf",
    farbeDunkel: "#8fb8ff",
    linie: "einfach",
  },
  {
    id: "akkobjekt",
    name: "Akkusativobjekt",
    kurz: "Akk.-Objekt",
    frage: "Wen oder was?",
    farbe: "#1d7a35",
    farbeDunkel: "#7fd99a",
    linie: "gestrichelt",
  },
  {
    id: "adverbiale",
    name: "adverbiale Bestimmung",
    kurz: "Adv. Bestimmung",
    frage: "Wo? Wann? Wie? Warum?",
    farbe: "#a35200",
    farbeDunkel: "#ffb366",
    linie: "strichpunktiert",
  },
  {
    id: "attribut",
    name: "Attribut",
    kurz: "Attribut",
    frage: "Was für ein …?",
    farbe: "#7a2fb3",
    farbeDunkel: "#d1a3f5",
    linie: "gewellt",
  },
  {
    id: "subjunktion",
    name: "Subjunktion",
    kurz: "Subjunktion",
    frage: "(leitet den Nebensatz ein)",
    farbe: "#555555",
    farbeDunkel: "#bbbbbb",
    linie: "rahmen",
  },
];

test("Konstruktion: the predicate is the core, the others dock with their question", () => {
  const satz = [
    { text: "Leōnem", rolle: "akkobjekt" },
    { text: "servus", rolle: "subjekt" },
    { text: "in silvā", rolle: "adverbiale", frage: "Wo?" },
    { text: "videt", rolle: "praedikat" },
  ];
  const b = baum(satz, rollen);
  expect(b.kern.map((k) => k.teil.text)).toEqual(["videt"]);
  expect(b.bausteine.map((k) => [k.teil.text, k.frage])).toEqual([
    ["Leōnem", "Wen oder was?"],
    ["servus", "Wer oder was?"],
    ["in silvā", "Wo?"],
  ]);
  expect(zeile(satz)).toBe("Leōnem servus in silvā videt");
});

test("an attribute hangs at its block; a hidden subject is no word of the line", () => {
  const satz = [
    { text: "er", rolle: "subjekt", verborgen: true },
    { text: "leōnem", rolle: "akkobjekt" },
    { text: "magnum", rolle: "attribut", an: [1] },
    { text: "videt", rolle: "praedikat" },
  ];
  const b = baum(satz, rollen);
  expect(b.bausteine.map((k) => k.teil.text)).toEqual(["er", "leōnem"]);
  expect(b.bausteine[1]?.kinder.map((k) => k.teil.text)).toEqual(["magnum"]);
  expect(zeile(satz)).toBe("leōnem magnum videt");
  expect(liste(satz, rollen)[2]).toBe("Attribut: magnum (hängt an leōnem) – Was für ein …?");
});

test("an AcI docks as accusative object with its own core", () => {
  const satz = [
    { text: "Servus", rolle: "subjekt" },
    {
      text: "leōnem venīre",
      rolle: "akkobjekt",
      nebensatz: [
        { text: "leōnem", rolle: "subjekt" },
        { text: "venīre", rolle: "praedikat" },
      ],
    },
    { text: "videt", rolle: "praedikat" },
  ];
  const b = baum(satz, rollen);
  expect(b.kern.map((k) => k.teil.text)).toEqual(["videt"]);
  expect(b.bausteine[1]?.frage).toBe("Wen oder was?");
  expect(b.bausteine[1]?.nebensatz?.kern.map((k) => k.teil.text)).toEqual(["venīre"]);
  expect(legende(satz, rollen).map((r) => r.id)).toEqual(["praedikat", "subjekt", "akkobjekt"]);
  expect(zeile(satz)).toBe("Servus leōnem venīre videt");
});

test("an unknown role is an error", () => {
  expect(() => rolleVon(rollen, "x")).toThrow();
});
