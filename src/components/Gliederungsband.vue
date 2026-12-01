<script setup lang="ts">
// The Gliederungsband: the sentences of a text as a band, cut into sections. Each section has a letter, a heading,
// a frame with a line style of its own (so it is known without colour) and the signal that starts it. Display only;
// the model is in Gliederungsband.ts. Side by side on a wide screen, below each other at 360 px.
import { computed } from "vue";
import { band } from "./Gliederungsband.ts";

const props = defineProps<{
  /** The sections in order: heading, sentences, the signal that starts it ("" for the first). */
  abschnitte: { titel: string; saetze: string[]; signal: string }[];
  /** The labels: abschnitt ("Abschnitt"), signal ("Signal:"). */
  texte: { abschnitt: string; signal: string };
}>();

const teile = computed(() => band(props.abschnitte));
</script>

<template>
  <ol class="band">
    <li v-for="t in teile" :key="t.buchstabe" class="band-abschnitt" :class="`band-linie-${t.linie}`">
      <p class="band-titel">
        <span class="band-buchstabe">{{ texte.abschnitt }} {{ t.buchstabe }}</span>
        {{ t.titel }}
      </p>
      <p v-if="t.signal" class="band-signal">
        {{ texte.signal }} <span lang="la">{{ t.signal }}</span>
      </p>
      <ol class="band-saetze" lang="la">
        <li v-for="s in t.saetze" :key="s.nr" :value="s.nr">{{ s.text }}</li>
      </ol>
    </li>
  </ol>
</template>

<style scoped>
.band {
  display: flex;
  gap: 0.75rem;
  margin: 1rem 0;
  padding: 0;
  list-style: none;
  color: var(--page-text);
}

.band-abschnitt {
  flex: 1 1 0;
  min-width: 0;
  padding: 0.6rem;
  border: 3px solid var(--page-text);
  border-radius: 0.5rem;
  background: var(--page-surface);
}

.band-linie-gestrichelt {
  border-style: dashed;
}

.band-linie-gepunktet {
  border-style: dotted;
}

.band-linie-doppelt {
  border-style: double;
  border-width: 5px;
}

.band-titel {
  margin: 0 0 0.3rem;
  font-weight: 700;
}

.band-buchstabe {
  display: block;
  color: var(--page-muted);
  font-size: 0.85rem;
}

.band-signal {
  margin: 0 0 0.3rem;
  font-size: 0.9rem;
}

.band-saetze {
  margin: 0;
  padding-left: 1.6rem;
}

.band-saetze li {
  margin-bottom: 0.2rem;
}

@media (max-width: 720px) {
  .band {
    flex-direction: column;
  }
}
</style>
