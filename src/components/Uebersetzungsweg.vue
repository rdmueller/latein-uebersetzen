<script setup lang="ts">
// The Übersetzungsweg: three stations along a path, each with its toolbox. It shows the tools learnt so far
// (nr up to bis), marks the new ones with a frame and a star, and the station of the page with a thick frame and
// "hier". Display only; the logic is in Uebersetzungsweg.ts. At 360 px the stations stand below each other.
import { computed } from "vue";
import { kaesten } from "./Uebersetzungsweg.ts";

const props = defineProps<{
  /** The tools, from src/data/werkzeuge.yaml. */
  werkzeuge: { nr: number; station: string; name: string; wann: string }[];
  /** The stations, from src/data/stationen.yaml. */
  stationen: { id: string; nr: number; name: string }[];
  /** The number of the last tool shown. */
  bis: number;
  /** The numbers of the tools that are new on this page. */
  neu: number[];
  /** @verbatim The id of the station this page is about, or "" for none. */
  aktiv: string;
  /** The labels: station ("Station"), neu ("neu"), hier ("Du bist hier"), leer ("noch leer"), kasten ("Werkzeugkasten"), wann ("Wann hilft es?"). */
  texte: { station: string; neu: string; hier: string; leer: string; kasten: string; wann: string };
}>();

const weg = computed(() => kaesten(props.stationen, props.werkzeuge, props.bis, props.neu, props.aktiv));
</script>

<template>
  <ol class="weg">
    <li
      v-for="k in weg"
      :key="k.station.id"
      class="weg-station"
      :class="{ 'weg-aktiv': k.aktiv }"
      :aria-current="k.aktiv ? 'step' : undefined"
    >
      <p class="weg-kopf">
        <span class="weg-nr" aria-hidden="true">{{ k.station.nr }}</span>
        <span>
          <span class="weg-name">{{ texte.station }} {{ k.station.nr }}: {{ k.station.name }}</span>
          <span v-if="k.aktiv" class="weg-hier">◀ {{ texte.hier }}</span>
        </span>
      </p>
      <div class="weg-kasten">
        <p class="weg-kasten-name">🧰 {{ texte.kasten }}</p>
        <ul v-if="k.werkzeuge.length > 0" class="weg-liste">
          <li v-for="w in k.werkzeuge" :key="w.nr" class="weg-werkzeug" :class="{ 'weg-neu': w.neu }">
            <span class="weg-werkzeug-name">
              <span v-if="w.neu" class="weg-stern">★ {{ texte.neu }}:</span>
              {{ w.name }}
            </span>
            <span v-if="w.neu" class="weg-wann">{{ texte.wann }} {{ w.wann }}</span>
          </li>
        </ul>
        <p v-else class="weg-leer">{{ texte.leer }}</p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.weg {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin: 1rem 0;
  padding: 0;
  list-style: none;
  color: var(--page-text);
}

.weg-station {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
}

/* the path: a dashed line from one station to the next */
.weg-station + .weg-station::before {
  position: absolute;
  top: 1.6rem;
  left: calc(-1rem - 2px);
  width: 1rem;
  border-top: 3px dashed var(--page-muted);
  content: "";
}

.weg-aktiv {
  border: 4px solid var(--page-accent);
}

.weg-kopf {
  display: flex;
  gap: 0.6rem;
  align-items: flex-start;
  margin: 0;
}

.weg-nr {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border: 2px solid var(--page-text);
  border-radius: 50%;
  font-weight: 700;
}

.weg-aktiv .weg-nr {
  border-color: var(--page-accent);
  background: var(--page-accent);
  color: var(--page-on-accent);
}

.weg-name {
  display: block;
  font-weight: 700;
}

.weg-hier {
  display: block;
  font-weight: 700;
}

.weg-kasten {
  padding: 0.5rem;
  border: 2px solid var(--page-border);
  border-radius: 0.3rem;
  background: var(--page-background);
}

.weg-kasten-name {
  margin: 0 0 0.3rem;
  color: var(--page-muted);
  font-size: 0.9rem;
}

.weg-liste {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.weg-werkzeug {
  padding: 0.3rem 0.4rem;
}

.weg-werkzeug::before {
  content: "▪\00a0";
}

.weg-neu {
  border: 2px dashed var(--page-accent);
  border-radius: 0.3rem;
}

.weg-neu::before {
  content: "";
}

.weg-stern,
.weg-werkzeug-name {
  font-weight: 700;
}

.weg-werkzeug:not(.weg-neu) .weg-werkzeug-name {
  font-weight: 400;
}

.weg-wann {
  display: block;
  margin-top: 0.2rem;
  font-size: 0.95rem;
}

.weg-leer {
  margin: 0;
  color: var(--page-muted);
  font-style: italic;
}

@media (max-width: 640px) {
  .weg {
    grid-template-columns: 1fr;
  }

  .weg-station + .weg-station::before {
    top: calc(-1rem - 2px);
    left: 1.75rem;
    width: 0;
    height: 1rem;
    border-top: none;
    border-left: 3px dashed var(--page-muted);
  }
}
</style>
