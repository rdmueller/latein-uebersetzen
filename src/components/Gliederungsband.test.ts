import { expect, test } from "vite-plus/test";
import { band } from "./Gliederungsband.ts";

test("sections get letters, line styles and running sentence numbers", () => {
  const b = band([
    { titel: "Gefangen", saetze: ["a", "b"], signal: "" },
    { titel: "Flügel", saetze: ["c"], signal: "tum" },
    { titel: "Flug", saetze: ["d", "e"], signal: "mox" },
  ]);
  expect(b.map((x) => x.buchstabe)).toEqual(["A", "B", "C"]);
  expect(b.map((x) => x.linie)).toEqual(["durchgezogen", "gestrichelt", "gepunktet"]);
  expect(b[2]?.saetze).toEqual([
    { nr: 4, text: "d" },
    { nr: 5, text: "e" },
  ]);
});

test("a fifth section takes the first line style again", () => {
  const b = band(Array.from({ length: 5 }, (_, i) => ({ titel: String(i), saetze: ["x"], signal: "" })));
  expect(b[4]?.linie).toBe("durchgezogen");
  expect(b[4]?.buchstabe).toBe("E");
});
