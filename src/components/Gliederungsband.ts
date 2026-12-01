// The model of the Gliederungsband: a text as a band of numbered sentences, cut into sections, each with its
// heading, its letter (A, B, …), a line style of its own and the signal that starts it.

export interface Abschnitt {
  titel: string;
  saetze: string[];
  signal: string;
}

export const LINIEN = ["durchgezogen", "gestrichelt", "gepunktet", "doppelt"] as const;

export interface Band {
  buchstabe: string;
  linie: (typeof LINIEN)[number];
  titel: string;
  signal: string;
  saetze: { nr: number; text: string }[];
}

/** The sections with their letters, line styles and the running numbers of their sentences. */
export function band(abschnitte: readonly Abschnitt[]): Band[] {
  let nr = 0;
  return abschnitte.map((a, i) => ({
    buchstabe: String.fromCharCode(65 + i),
    linie: LINIEN[i % LINIEN.length] ?? "durchgezogen",
    titel: a.titel,
    signal: a.signal,
    saetze: a.saetze.map((text) => ({ nr: ++nr, text })),
  }));
}
