<script setup lang="ts">
// The input of the exercise "Grenzen": the parts of a Latin text (words, or sentences) with a gap button between
// each two of them. Tapping a gap switches it: no boundary → | (short) → ‖ (long) → none, or with one level only
// none ↔ boundary. It emits the level of each gap; the explainer draws "Prüfen", checks with Grenzen.ts and shows
// the message. The arrow keys move between the gaps. A live line counts the boundaries set, without saying whether
// they are right.
import { computed, ref } from "vue";
import { ZEICHEN, generate } from "./Grenzen.ts";

const props = defineProps<{
  /** The tasks: the parts and, per gap, "-" none, "1" short, "2" long, "o" short allowed. */
  aufgaben: { teile: string[]; plan: string; mindestens?: number; vorschlag?: number[] }[];
  /** How many kinds of boundary: 2 (| and ‖) or 1. */
  stufen: number;
  /** What to do, shown above the parts. */
  anleitung: string;
  /** The app's messages for a wrong answer (used by the logic module). */
  meldungen: { getrennt: string; fehlt: string; ende: string; stufe: string };
  /** The labels: luecke ("Lücke nach {wort}: {stand}"), keine, kurz, lang (the states), gesetzt ("{n} Grenzen gesetzt"). */
  texte: { luecke: string; keine: string; kurz: string; lang: string; gesetzt: string };
  /** True: one part per line (sentences); false: the parts in a row (words). */
  untereinander: boolean;
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer shown now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [number[] | undefined] }>();

const task = computed(() => generate(props.seed, props));
const stand = ref<number[]>(task.value.plan.split("").map(() => 0));
const luecken = ref<HTMLButtonElement[]>([]);

const gesetzt = computed(() => stand.value.filter((s) => s > 0).length);
const name = (s: number) => [props.texte.keine, props.texte.kurz, props.texte.lang][s] ?? props.texte.keine;

function schalten(i: number): void {
  const max = props.stufen >= 2 ? 2 : 1;
  stand.value[i] = ((stand.value[i] ?? 0) + 1) % (max + 1);
  emit("answer", gesetzt.value > 0 ? [...stand.value] : undefined);
}

function taste(event: KeyboardEvent, i: number): void {
  const weiter = event.key === "ArrowRight" || event.key === "ArrowDown";
  const zurueck = event.key === "ArrowLeft" || event.key === "ArrowUp";
  if (!weiter && !zurueck) return;
  event.preventDefault();
  const n = stand.value.length;
  const ziel = (i + (weiter ? 1 : -1) + n) % n;
  luecken.value[ziel]?.focus();
}
</script>

<template>
  <div class="grenzen" :class="{ 'grenzen-untereinander': untereinander, 'grenzen-geprueft': checked }">
    <p class="grenzen-anleitung">{{ anleitung }}</p>
    <p class="grenzen-text" lang="la">
      <template v-for="(teil, i) in task.teile" :key="i">
        <span class="grenzen-teil">{{ teil }}</span>
        <button
          v-if="i < task.teile.length - 1"
          :ref="
            (el) => {
              if (el) luecken[i] = el as HTMLButtonElement;
            }
          "
          type="button"
          class="grenzen-luecke"
          :class="`grenzen-stufe-${stand[i] ?? 0}`"
          lang="de"
          :aria-label="texte.luecke.replace('{wort}', teil).replace('{stand}', name(stand[i] ?? 0))"
          @click="schalten(i)"
          @keydown="taste($event, i)"
        >
          <span aria-hidden="true">{{
            untereinander ? name(stand[i] ?? 0) : (stand[i] ?? 0) > 0 ? ZEICHEN[stand[i] ?? 0] : "◦"
          }}</span>
        </button>
      </template>
    </p>
    <p class="grenzen-stand" aria-live="polite">{{ texte.gesetzt.replace("{n}", String(gesetzt)) }}</p>
  </div>
</template>

<style scoped>
.grenzen-anleitung {
  margin: 0 0 0.5rem;
}

.grenzen-text {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem;
  margin: 0;
  font-size: 1.25rem;
  line-height: 1.6;
}

.grenzen-untereinander .grenzen-text {
  flex-direction: column;
  align-items: stretch;
}

.grenzen-untereinander .grenzen-teil {
  padding: 0.3rem 0.5rem;
  border-left: 3px solid var(--page-border);
}

.grenzen-luecke {
  min-width: 44px;
  min-height: 44px;
  padding: 0 0.4rem;
  border: 2px dashed var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-background);
  color: var(--page-muted);
  font-size: 1.3rem;
  font-weight: 700;
  cursor: pointer;
}

.grenzen-untereinander .grenzen-luecke {
  align-self: flex-start;
  min-width: 6rem;
}

.grenzen-luecke:focus-visible {
  outline: 3px solid var(--page-accent);
  outline-offset: 2px;
}

.grenzen-stufe-1,
.grenzen-stufe-2 {
  border-style: solid;
  border-color: var(--page-accent);
  color: var(--page-text);
}

.grenzen-stufe-2 {
  border-width: 4px;
}

.grenzen-stand {
  margin: 0.5rem 0 0;
  color: var(--page-muted);
}
</style>
