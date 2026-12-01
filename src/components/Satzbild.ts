// Taken from the app "Sätze bauen und zerlegen" (lernapps/apps#532, MIT, same author).
// The model of the Satzbild: a sentence as a list of word groups, each with its role. The groups with the role
// "praedikat" (and a "praedikatsnomen" that hangs at nothing) form the core (Kern); every other group docks at the core
// with its question, or hangs at another group (an: [index]), as an attribute does. A group may hold a whole clause
// (nebensatz): its own groups, with its own core, docked as one building block. An AcI is drawn the same way: a group
// with the role "akkobjekt" that holds the accusative and the infinitive, labelled "AcI".

export interface Rolle {
  id: string;
  name: string;
  kurz: string;
  frage: string;
  farbe: string;
  farbeDunkel: string;
  linie: string;
}

/** One word group of a clause. */
export interface Teil {
  text: string;
  rolle: string;
  /** The indices of the groups it hangs at; none: it docks at the core. */
  an?: number[];
  /** The question it answers, if not the role's. */
  frage?: string;
  /** True for a subject that is no word of the sentence: it is in the ending of the predicate. */
  verborgen?: boolean;
}

/** A word group of the main clause, which may hold a whole clause. */
export interface Gruppe extends Teil {
  nebensatz?: Teil[];
}

export interface Knoten {
  index: number;
  teil: Teil;
  frage: string;
  kinder: Knoten[];
  nebensatz?: Baum;
}
export interface Baum {
  kern: { index: number; teil: Teil }[];
  bausteine: Knoten[];
}

const istKern = (teil: Teil) =>
  teil.rolle === "praedikat" || (teil.rolle === "praedikatsnomen" && !(teil.an && teil.an.length > 0));

export function rolleVon(rollen: readonly Rolle[], id: string): Rolle {
  const rolle = rollen.find((r) => r.id === id);
  if (!rolle) throw new Error(`Satzbild: unbekannte Rolle „${id}“.`);
  return rolle;
}

export function baum(gruppen: readonly Gruppe[], rollen: readonly Rolle[]): Baum {
  const knoten = (index: number): Knoten => {
    const teil = gruppen[index] as Gruppe;
    const kinder = gruppen
      .map((g, i) => ({ g, i }))
      .filter(({ g, i }) => i !== index && (g.an ?? [])[0] === index)
      .map(({ i }) => knoten(i));
    return {
      index,
      teil,
      frage: teil.frage ?? rolleVon(rollen, teil.rolle).frage,
      kinder,
      ...(teil.nebensatz ? { nebensatz: baum(teil.nebensatz, rollen) } : {}),
    };
  };
  const kern = gruppen.map((teil, index) => ({ index, teil })).filter(({ teil }) => istKern(teil));
  const bausteine = gruppen
    .map((teil, index) => ({ teil, index }))
    .filter(({ teil }) => !istKern(teil) && !(teil.an && teil.an.length > 0))
    .map(({ index }) => knoten(index));
  return { kern, bausteine };
}

/** The roles a sentence uses, in the order of the data file: the legend. */
export function legende(gruppen: readonly Gruppe[], rollen: readonly Rolle[]): Rolle[] {
  const ids = new Set<string>();
  for (const g of gruppen) {
    ids.add(g.rolle);
    for (const t of g.nebensatz ?? []) ids.add(t.rolle);
  }
  return rollen.filter((r) => ids.has(r.id));
}

export const sichtbar = <T extends Teil>(gruppen: readonly T[]): T[] => gruppen.filter((g) => !g.verborgen);

export function zeile(gruppen: readonly Gruppe[]): string {
  return sichtbar(gruppen)
    .map((g) =>
      g.nebensatz
        ? sichtbar(g.nebensatz)
            .map((t) => t.text)
            .join(" ")
        : g.text,
    )
    .join(" ");
}

export function liste(gruppen: readonly Gruppe[], rollen: readonly Rolle[]): string[] {
  const zeilen: string[] = [];
  gruppen.forEach((g) => {
    const rolle = rolleVon(rollen, g.rolle);
    const an = g.an?.[0];
    const ziel = an === undefined ? "" : ` (hängt an ${gruppen[an]?.text ?? ""})`;
    zeilen.push(`${rolle.name}: ${g.text}${ziel} – ${g.frage ?? rolle.frage}`);
  });
  return zeilen;
}
