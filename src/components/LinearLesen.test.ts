import { expect, test } from "vite-plus/test";
import { gruppen, probleme, schritt, zeile } from "./LinearLesen.ts";

const schritte = [
  { text: "Midās", bestimmung: "Nom. Sg.", erwartung: "Prädikat auf -t", rolle: "subjekt", fest: 7 },
  { text: "Sīlēnum", bestimmung: "Akk. Sg.", erwartung: "Prädikat kommt noch", rolle: "akkobjekt" },
  { text: "quem", bestimmung: "Relativpronomen", erwartung: "Relativsatz", rolle: "akkobjekt", nebensatz: true },
  {
    text: "agricolae",
    bestimmung: "Gen./Dat. Sg. oder Nom./Vok. Pl.",
    erwartung: "wenn Nom. Pl.: -nt",
    rolle: "subjekt",
    fest: 5,
    nebensatz: true,
  },
  {
    text: "ad eum",
    bestimmung: "zu ihm",
    erwartung: "Prädikat des Relativsatzes",
    rolle: "adverbiale",
    nebensatz: true,
  },
  {
    text: "dūxerant",
    bestimmung: "3. Pl. Plusquamperfekt",
    erwartung: "Hauptsatz geht weiter",
    rolle: "praedikat",
    nebensatz: true,
  },
  { text: "benignē", bestimmung: "Adverb", erwartung: "Prädikat", rolle: "adverbiale" },
  { text: "accēpit", bestimmung: "3. Sg. Perfekt", erwartung: "Satzende", rolle: "praedikat" },
];

test("at the start nothing is shown", () => {
  expect(zeile(schritte, -1).every((w) => !w.sichtbar && !w.aktuell && w.rolle === undefined)).toBe(true);
});

test("an ambiguous word stays open until the word that settles it", () => {
  const vor = zeile(schritte, 4);
  expect(vor[3]).toMatchObject({ sichtbar: true, offen: true, nebensatz: true });
  expect(zeile(schritte, 1)[3]).toMatchObject({ sichtbar: false, nebensatz: true });
  expect(vor[3]?.rolle).toBeUndefined();
  expect(vor[1]?.rolle).toBe("akkobjekt");
  expect(vor[4]?.aktuell).toBe(true);
  const nach = zeile(schritte, 5);
  expect(nach[3]).toMatchObject({ rolle: "subjekt", offen: false });
  expect(nach[0]?.offen).toBe(true);
  expect(zeile(schritte, 7)[0]?.rolle).toBe("subjekt");
});

test("consecutive words of a subordinate clause form one group", () => {
  const g = gruppen(zeile(schritte, 7));
  expect(g.map((x) => [x.nebensatz, x.woerter.map((w) => w.text)])).toEqual([
    [false, ["Midās", "Sīlēnum"]],
    [true, ["quem", "agricolae", "ad eum", "dūxerant"]],
    [false, ["benignē", "accēpit"]],
  ]);
  expect(gruppen(zeile(schritte, 1)).map((x) => x.nebensatz)).toEqual([false, true, false]);
});

test("the step stays within the sentence", () => {
  expect(schritt(-1, -1, 8)).toBe(-1);
  expect(schritt(7, 1, 8)).toBe(7);
  expect(schritt(2, 1, 8)).toBe(3);
});

test("a fest before its word, beyond the sentence or an unknown role is a problem", () => {
  const rollen = ["subjekt", "akkobjekt", "adverbiale", "praedikat"];
  expect(probleme(schritte, rollen)).toEqual([]);
  expect(probleme([{ text: "x", bestimmung: "", erwartung: "", rolle: "y", fest: 3 }], rollen)).toHaveLength(2);
});
