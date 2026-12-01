import { expect, test } from "vite-plus/test";
import { kaesten } from "./Uebersetzungsweg.ts";

const stationen = [
  { id: "nach", nr: 3, name: "Nach dem Übersetzen" },
  { id: "vor", nr: 1, name: "Vor dem Übersetzen" },
  { id: "beim", nr: 2, name: "Beim Übersetzen" },
];
const werkzeuge = [
  { nr: 2, station: "vor", name: "Überschrift", wann: "b" },
  { nr: 1, station: "vor", name: "Textsorte", wann: "a" },
  { nr: 5, station: "beim", name: "Prädikat zuerst", wann: "c" },
];

test("stations in their order, tools up to bis in their order, the new ones marked", () => {
  const k = kaesten(stationen, werkzeuge, 2, [2], "vor");
  expect(k.map((x) => x.station.id)).toEqual(["vor", "beim", "nach"]);
  expect(k[0]?.werkzeuge.map((w) => [w.name, w.neu])).toEqual([
    ["Textsorte", false],
    ["Überschrift", true],
  ]);
  expect(k[1]?.werkzeuge).toEqual([]);
  expect(k.map((x) => x.aktiv)).toEqual([true, false, false]);
});

test("a later page shows the tools of the station before it too", () => {
  const k = kaesten(stationen, werkzeuge, 5, [5], "beim");
  expect(k[0]?.werkzeuge).toHaveLength(2);
  expect(k[1]?.werkzeuge.map((w) => w.neu)).toEqual([true]);
  expect(k[1]?.aktiv).toBe(true);
});

test("bis 0 shows the empty way", () => {
  expect(kaesten(stationen, werkzeuge, 0, [], "").every((x) => x.werkzeuge.length === 0 && !x.aktiv)).toBe(true);
});

test("a tool of an unknown station is an error", () => {
  expect(() => kaesten(stationen, [{ nr: 1, station: "x", name: "?", wann: "" }], 1, [], "vor")).toThrow();
});
