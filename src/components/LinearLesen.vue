<script setup lang="ts">
// LinearLesen: a Latin sentence read word by word from left to right. "Nächstes Wort" uncovers the next word; below
// stand what the word is (all possibilities while its ending is ambiguous), what the reader now expects and what it
// settles. Read words carry colour and line of their role (rollen.yaml, as in the Satzbild of #532) once the role is
// certain; before that they stand in a dotted grey frame ("offen"). Words of a subordinate clause stand in a grey
// frame. Display only; the model is in LinearLesen.ts.
import { computed, ref } from "vue";
import { gruppen, schritt, zeile } from "./LinearLesen.ts";

const props = defineProps<{
  /** One step per word: text, Bestimmung, Erwartung, optional geklaert, rolle, fest (index), nebensatz. */
  schritte: {
    text: string;
    bestimmung: string;
    erwartung: string;
    geklaert?: string;
    rolle: string;
    fest?: number;
    nebensatz?: boolean;
  }[];
  rollen: {
    id: string;
    name: string;
    kurz: string;
    frage: string;
    farbe: string;
    farbeDunkel: string;
    linie: string;
  }[];
  deutsch: string;
  /** The labels: weiter, zurueck, neu, aufloesen, denk ("Was ist das Wort, was erwartest du?"), start, wort ("Wort {n} von {m}"), bestimmung, erwartung, geklaert, deutsch, legende, offen, nebensatz. */
  texte: {
    aufloesen: string;
    denk: string;
    weiter: string;
    zurueck: string;
    neu: string;
    start: string;
    wort: string;
    bestimmung: string;
    erwartung: string;
    geklaert: string;
    deutsch: string;
    legende: string;
    offen: string;
    nebensatz: string;
  };
}>();

const index = ref(-1);
const offen = ref(false);
const woerter = computed(() => zeile(props.schritte, index.value));
const teile = computed(() => gruppen(woerter.value));
const aktuell = computed(() => (index.value >= 0 ? props.schritte[index.value] : undefined));
const ende = computed(() => index.value === props.schritte.length - 1);
const benutzt = computed(() => props.rollen.filter((r) => props.schritte.some((s) => s.rolle === r.id)));

function gehe(richtung: number): void {
  index.value = richtung === 0 ? -1 : schritt(index.value, richtung, props.schritte.length);
  offen.value = richtung < 0;
}

function stil(id: string | undefined): Record<string, string> {
  const r = props.rollen.find((x) => x.id === id);
  return r ? { "--rolle-hell": r.farbe, "--rolle-dunkel": r.farbeDunkel } : {};
}
const linie = (id: string | undefined) => `ll-linie-${props.rollen.find((x) => x.id === id)?.linie ?? "keine"}`;
</script>

<template>
  <div class="ll">
    <p class="ll-zeile" lang="la">
      <span
        v-for="(g, k) in teile"
        :key="k"
        class="ll-gruppe"
        :class="{ 'll-ns': g.nebensatz && g.woerter.some((w) => w.sichtbar) }"
      >
        <span
          v-for="w in g.woerter"
          :key="w.i"
          class="ll-wort"
          :class="[w.sichtbar ? (w.rolle ? linie(w.rolle) : 'll-offen') : 'll-verdeckt', { 'll-aktuell': w.aktuell }]"
          :style="stil(w.rolle)"
          >{{ w.sichtbar ? w.text : "···" }}</span
        >
      </span>
    </p>
    <div class="ll-knoepfe">
      <button type="button" :disabled="index < 0" @click="gehe(-1)">◀ {{ texte.zurueck }}</button>
      <button type="button" :disabled="ende" @click="gehe(1)">{{ texte.weiter }} ▶</button>
      <button type="button" :disabled="index < 0" @click="gehe(0)">{{ texte.neu }}</button>
    </div>
    <div class="ll-kasten" aria-live="polite">
      <template v-if="aktuell">
        <p class="ll-nr">
          {{ texte.wort.replace("{n}", String(index + 1)).replace("{m}", String(schritte.length)) }}:
          <span lang="la">{{ aktuell.text }}</span>
        </p>
        <template v-if="!offen">
          <p>{{ texte.denk }}</p>
          <button type="button" class="ll-aufloesen" @click="offen = true">{{ texte.aufloesen }}</button>
        </template>
        <template v-else>
          <p>
            <strong>{{ texte.bestimmung }}</strong> {{ aktuell.bestimmung }}
          </p>
          <p v-if="aktuell.geklaert">
            <strong>{{ texte.geklaert }}</strong> {{ aktuell.geklaert }}
          </p>
          <p>
            <strong>{{ texte.erwartung }}</strong> {{ aktuell.erwartung }}
          </p>
          <p v-if="ende" class="ll-deutsch">
            <strong>{{ texte.deutsch }}</strong> {{ deutsch }}
          </p>
        </template>
      </template>
      <p v-else>{{ texte.start }}</p>
    </div>
    <p class="ll-legende">
      <span>{{ texte.legende }}:</span>
      <span v-for="r in benutzt" :key="r.id" class="ll-eintrag">
        <span class="ll-wort ll-muster" :class="linie(r.id)" :style="stil(r.id)" aria-hidden="true">Abc</span>
        {{ r.name }}
      </span>
      <span class="ll-eintrag"
        ><span class="ll-wort ll-muster ll-offen" aria-hidden="true">Abc</span> {{ texte.offen }}</span
      >
      <span class="ll-eintrag"
        ><span class="ll-wort ll-muster ll-ns" aria-hidden="true">Abc</span> {{ texte.nebensatz }}</span
      >
    </p>
  </div>
</template>

<style scoped>
.ll {
  margin: 1rem 0;
  padding: 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
}
.ll-wort {
  --rolle: var(--rolle-hell, var(--page-muted));
  padding: 0 0.15rem 0.15rem;
  text-underline-offset: 0.3em;
  text-decoration-thickness: 3px;
  text-decoration-color: var(--rolle);
}
@media (prefers-color-scheme: dark) {
  .ll-wort {
    --rolle: var(--rolle-dunkel, var(--page-muted));
  }
}
.ll-gruppe {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.6rem 0.7rem;
  padding: 0 0.3rem;
  border-radius: 0.4rem;
}
.ll-aufloesen {
  min-height: 44px;
  padding: 0.3rem 0.9rem;
  border: 2px solid var(--page-accent);
  border-radius: 0.4rem;
  background: var(--page-accent);
  color: var(--page-on-accent);
  font: inherit;
  cursor: pointer;
}
.ll-zeile {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem 0.7rem;
  margin: 0 0 0.75rem;
  font-size: 1.3rem;
  line-height: 1.9;
}
.ll-verdeckt {
  color: var(--page-muted);
}
.ll-offen {
  border: 2px dotted var(--page-muted);
  border-radius: 0.3rem;
}
.ll-ns {
  border: 2px solid var(--page-muted);
  background: var(--page-background);
}
.ll-aktuell {
  box-shadow: 0 0 0 3px var(--page-accent);
  border-radius: 0.3rem;
}
.ll-linie-doppelt {
  text-decoration-line: underline;
  text-decoration-style: double;
  font-weight: 700;
}
.ll-linie-einfach {
  text-decoration-line: underline;
  text-decoration-style: solid;
}
.ll-linie-gestrichelt {
  text-decoration-line: underline;
  text-decoration-style: dashed;
}
.ll-linie-gepunktet {
  text-decoration-line: underline;
  text-decoration-style: dotted;
}
.ll-linie-gewellt {
  text-decoration-line: underline;
  text-decoration-style: wavy;
  text-decoration-thickness: 2px;
}
.ll-linie-strichpunktiert {
  background-image: repeating-linear-gradient(
    90deg,
    var(--rolle) 0 12px,
    transparent 12px 16px,
    var(--rolle) 16px 19px,
    transparent 19px 23px
  );
  background-position: 0 100%;
  background-size: 100% 3px;
  background-repeat: no-repeat;
}
.ll-linie-rahmen {
  border: 2px solid var(--rolle);
  border-radius: 0.3rem;
  font-weight: 700;
}
.ll-knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}
.ll-knoepfe button {
  min-height: 44px;
  padding: 0.3rem 0.9rem;
  border: 2px solid var(--page-accent);
  border-radius: 0.4rem;
  background: var(--page-background);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}
.ll-knoepfe button:disabled {
  border-color: var(--page-border);
  color: var(--page-muted);
  cursor: default;
}
.ll-knoepfe button:focus-visible {
  outline: 3px solid var(--page-accent);
  outline-offset: 2px;
}
.ll-kasten {
  padding: 0.6rem 0.75rem;
  border-left: 4px solid var(--page-accent);
  background: var(--page-background);
}
.ll-kasten p {
  margin: 0.25rem 0;
}
.ll-nr {
  color: var(--page-muted);
}
.ll-legende {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin: 0.75rem 0 0;
  color: var(--page-muted);
  font-size: 0.9rem;
}
.ll-muster {
  color: var(--page-text);
}
</style>
