// The model of the Übersetzungsweg: three stations in a row, each with its toolbox. A page shows the tools learnt
// so far (nr up to bis); the new ones are marked, the station the page is about is the current one.

export interface Station {
  id: string;
  nr: number;
  name: string;
}

export interface Werkzeug {
  nr: number;
  station: string;
  name: string;
  wann: string;
}

export interface Kasten {
  station: Station;
  werkzeuge: (Werkzeug & { neu: boolean })[];
  aktiv: boolean;
}

/** The stations in their order, each with the tools learnt up to bis; an unknown station of a tool is an error. */
export function kaesten(
  stationen: readonly Station[],
  werkzeuge: readonly Werkzeug[],
  bis: number,
  neu: readonly number[],
  aktiv: string,
): Kasten[] {
  for (const w of werkzeuge) {
    if (!stationen.some((s) => s.id === w.station))
      throw new Error(`Uebersetzungsweg: unbekannte Station „${w.station}“.`);
  }
  return [...stationen]
    .sort((a, b) => a.nr - b.nr)
    .map((station) => ({
      station,
      aktiv: station.id === aktiv,
      werkzeuge: werkzeuge
        .filter((w) => w.station === station.id && w.nr <= bis)
        .sort((a, b) => a.nr - b.nr)
        .map((w) => ({ ...w, neu: neu.includes(w.nr) })),
    }));
}
