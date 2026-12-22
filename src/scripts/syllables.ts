// Counts English syllables: a small list from the CMU Pronouncing Dictionary first, then spelling rules.
import { syllable } from 'syllable';

// Words with two common counts. The shorter one is used, the way most people say them in verse.
const EITHER: Record<string, number> = {
  every: 2, everyone: 3, everything: 3, everyday: 3, fire: 1, fires: 1, hour: 1, hours: 1, our: 1, ours: 1, flower: 2, flowers: 2,
  power: 2, powers: 2, tower: 2, shower: 2, chocolate: 2, tired: 1, wire: 1, desire: 2, higher: 2, poem: 2, poems: 2,
};

let known: Map<string, number> | null = null;
let job: Promise<void> | null = null;

/** Loads the word list once. Without it the spelling rules still work. */
export function loadSyllables(): Promise<void> {
  return (job ??= fetch('/data/syllables.json')
    .then((r) => {
      if (!r.ok) throw new Error('No list');
      return r.json() as Promise<Record<string, string>>;
    })
    .then((data) => {
      known = new Map();
      for (const [n, words] of Object.entries(data)) for (const w of words.split(' ')) known.set(w, Number(n));
    })
    .catch(() => {
      job = null;
    }));
}

export function countSyllables(word: string): number {
  const w = word.toLowerCase().replace(/’/g, "'").replace(/^'+|'+$/g, '');
  return EITHER[w] ?? known?.get(w) ?? Math.max(1, syllable(w));
}
