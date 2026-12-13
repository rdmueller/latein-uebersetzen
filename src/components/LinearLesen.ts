// The model of LinearLesen: a Latin sentence read word by word from left to right. Each step is one word with what it
// is (all possibilities while its ending is ambiguous), what the reader now expects, and what it settles. A word's role
// (from rollen.yaml, as in the Satzbild) shows only from the step on that settles it (fest), before that it is "open".

export interface Schritt {
  text: string;
  bestimmung: string;
  erwartung: string;
  geklaert?: string;
  rolle: string;
  /** The index of the step from which the role is certain; default: the word's own step. */
  fest?: number;
  /** True for a word of a subordinate clause (drawn in a grey frame). */
  nebensatz?: boolean;
}

export interface Wort {
  text: string;
  sichtbar: boolean;
  aktuell: boolean;
  /** The role, once it is certain; undefined while open or hidden. */
  rolle?: string;
  offen: boolean;
  nebensatz: boolean;
}

/** The words of the line at step `index` (-1: nothing read yet). */
export function zeile(schritte: readonly Schritt[], index: number): Wort[] {
  return schritte.map((s, i) => {
    const sichtbar = i <= index;
    const fest = s.fest ?? i;
    const bekannt = sichtbar && index >= fest;
    return {
      text: s.text,
      sichtbar,
      aktuell: i === index,
      ...(bekannt ? { rolle: s.rolle } : {}),
      offen: sichtbar && !bekannt,
      nebensatz: s.nebensatz ?? false,
    };
  });
}

/** The words in runs: consecutive words of a subordinate clause form one group (one frame). */
export function gruppen(woerter: readonly Wort[]): { nebensatz: boolean; woerter: (Wort & { i: number })[] }[] {
  const out: { nebensatz: boolean; woerter: (Wort & { i: number })[] }[] = [];
  woerter.forEach((w, i) => {
    const letzte = out[out.length - 1];
    if (letzte && letzte.nebensatz === w.nebensatz) letzte.woerter.push({ ...w, i });
    else out.push({ nebensatz: w.nebensatz, woerter: [{ ...w, i }] });
  });
  return out;
}

/** The next index, kept within -1 … last. */
export function schritt(index: number, richtung: number, anzahl: number): number {
  return Math.max(-1, Math.min(anzahl - 1, index + richtung));
}

/** The problems of the steps: a fest before its own word or beyond the sentence, an unknown role. */
export function probleme(schritte: readonly Schritt[], rollen: readonly string[]): string[] {
  const out: string[] = [];
  schritte.forEach((s, i) => {
    if (s.fest !== undefined && (s.fest < i || s.fest >= schritte.length))
      out.push(`„${s.text}“: fest ${s.fest} passt nicht.`);
    if (!rollen.includes(s.rolle)) out.push(`„${s.text}“: unbekannte Rolle „${s.rolle}“.`);
  });
  return out;
}
