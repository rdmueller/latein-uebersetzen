// The model of the Übersetzungswerkbank: a Latin sentence in numbered word groups and below it one track per kind of
// translation (Spur 1 wörtlich, Spur 2 zielsprachengerecht; a later chapter adds a third). Each German part carries
// the number of the Latin group it comes from, or 0 for a word German needs in addition (an article, "zu").
// Below: the Prüfliste, each point with its question and whether it holds.

export interface Teil {
  text: string;
  nr: number;
}

export interface Spur {
  name: string;
  teile: Teil[];
}

/** The problems of a workbench: a part with a number no Latin group has, a Latin group no track uses. */
export function probleme(latein: readonly Teil[], spuren: readonly Spur[]): string[] {
  const nummern = new Set(latein.map((t) => t.nr));
  const out: string[] = [];
  for (const s of spuren) {
    for (const t of s.teile) {
      if (t.nr !== 0 && !nummern.has(t.nr))
        out.push(`${s.name}: „${t.text}“ hat die Nummer ${t.nr}, die es im Latein nicht gibt.`);
    }
    for (const n of nummern) {
      if (!s.teile.some((t) => t.nr === n)) out.push(`${s.name}: Gruppe ${n} fehlt.`);
    }
  }
  return out;
}

/** A track as plain text, with the number of each part in brackets: for readers without the figure. */
export function alsText(teile: readonly Teil[], neu: string): string {
  return teile.map((t) => `${t.text} (${t.nr === 0 ? neu : t.nr})`).join(" ");
}
