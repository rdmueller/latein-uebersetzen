<script setup lang="ts">
// The Übersetzungswerkbank: the Latin sentence in numbered word groups, below it one row per track (Spur 1 wörtlich,
// Spur 2 zielsprachengerecht, later a third), each German part with the number of the Latin group it comes from, or
// "+" for a word German needs in addition. Below the Prüfliste: Sinn, Grammatik, Deutsch, each with ✓ or ✗ and a
// short text. Display only; the model is in Werkbank.ts. At 360 px the label of each row stands above its parts.
import { computed } from "vue";
import { probleme } from "./Werkbank.ts";

const props = defineProps<{
  /** The Latin word groups, numbered from 1. */
  latein: { text: string; nr: number }[];
  /** The tracks, each with its name and its parts (nr 0: a word German adds). */
  spuren: { name: string; teile: { text: string; nr: number }[] }[];
  /** The Prüfliste; empty for none. */
  pruefliste: { punkt: string; ergebnis: string; ok: boolean }[];
  /** The labels: latein ("Latein"), neu ("neu im Deutschen"), pruefliste ("Prüfliste"), ok ("passt"), nichtOk ("hakt"). */
  texte: { latein: string; neu: string; pruefliste: string; ok: string; nichtOk: string };
}>();

const fehler = computed(() => probleme(props.latein, props.spuren));
</script>

<template>
  <div class="werkbank">
    <div class="werkbank-reihe">
      <p class="werkbank-name">{{ texte.latein }}</p>
      <p class="werkbank-teile" lang="la">
        <span v-for="t in latein" :key="`l-${t.nr}`" class="werkbank-teil werkbank-latein">
          {{ t.text }}<sup class="werkbank-nr">{{ t.nr }}</sup>
        </span>
      </p>
    </div>
    <div v-for="(s, i) in spuren" :key="`s-${i}`" class="werkbank-reihe" :class="`werkbank-spur-${i + 1}`">
      <p class="werkbank-name">{{ s.name }}</p>
      <p class="werkbank-teile">
        <span
          v-for="(t, j) in s.teile"
          :key="`t-${i}-${j}`"
          class="werkbank-teil"
          :class="{ 'werkbank-zusatz': t.nr === 0 }"
        >
          {{ t.text
          }}<sup class="werkbank-nr" :aria-label="t.nr === 0 ? texte.neu : undefined">{{
            t.nr === 0 ? "+" : t.nr
          }}</sup>
        </span>
      </p>
    </div>
    <div v-if="pruefliste.length > 0" class="werkbank-pruefliste">
      <p class="werkbank-name">{{ texte.pruefliste }}</p>
      <ul>
        <li v-for="p in pruefliste" :key="p.punkt" :class="p.ok ? 'werkbank-ok' : 'werkbank-hakt'">
          <span class="werkbank-zeichen" aria-hidden="true">{{ p.ok ? "✓" : "✗" }}</span>
          <span>
            <strong>{{ p.punkt }}</strong> ({{ p.ok ? texte.ok : texte.nichtOk }}): {{ p.ergebnis }}
          </span>
        </li>
      </ul>
    </div>
    <p v-if="fehler.length > 0" class="werkbank-fehler">{{ fehler.join(" ") }}</p>
  </div>
</template>

<style scoped>
.werkbank {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin: 1rem 0;
  padding: 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
}

.werkbank-reihe {
  display: grid;
  grid-template-columns: 9rem 1fr;
  gap: 0.75rem;
  align-items: baseline;
  padding-bottom: 0.5rem;
  border-bottom: 1px dashed var(--page-border);
}

.werkbank-name {
  margin: 0;
  font-weight: 700;
}

.werkbank-teile {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.8rem;
  margin: 0;
  font-size: 1.15rem;
}

.werkbank-teil {
  white-space: nowrap;
}

.werkbank-latein {
  font-weight: 700;
}

.werkbank-nr {
  margin-left: 0.15rem;
  padding: 0 0.3rem;
  border: 1px solid var(--page-text);
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 700;
}

.werkbank-zusatz {
  font-style: italic;
}

.werkbank-zusatz .werkbank-nr {
  border-style: dashed;
}

.werkbank-pruefliste ul {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  margin: 0.3rem 0 0;
  padding: 0;
  list-style: none;
}

.werkbank-pruefliste li {
  display: flex;
  gap: 0.5rem;
}

.werkbank-zeichen {
  font-weight: 700;
}

.werkbank-ok .werkbank-zeichen {
  color: var(--page-right);
}

.werkbank-hakt .werkbank-zeichen {
  color: var(--page-wrong);
}

.werkbank-fehler {
  margin: 0;
  color: var(--page-wrong);
}

@media (max-width: 520px) {
  .werkbank-reihe {
    grid-template-columns: 1fr;
    gap: 0.3rem;
  }
}
</style>
