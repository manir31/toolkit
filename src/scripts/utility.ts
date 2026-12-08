// Shared pieces for the Utilities two column workspace: shareable state in the
// address (after #, so it never reaches a server), remembered settings and pill groups.

/** Reads key=value pairs from the address after #. */
export function readHash(): Record<string, string> {
  const out: Record<string, string> = {};
  new URLSearchParams(location.hash.slice(1)).forEach((v, k) => (out[k] = v));
  return out;
}

/** Writes state into the address after # without adding history entries. */
export function writeHash(state: Record<string, string | number | boolean | undefined>) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(state)) if (v !== undefined && v !== '') p.set(k, String(v));
  history.replaceState(null, '', `${location.pathname}${location.search}#${p.toString()}`);
}

export function shareUrl() {
  return location.href;
}

export function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(`toolkit:${key}`);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save(key: string, value: unknown) {
  try { localStorage.setItem(`toolkit:${key}`, JSON.stringify(value)); } catch { /* full or blocked */ }
}

/** Makes a group of buttons behave as single choice pills (aria-pressed). */
export function pills(root: ParentNode, attr: string, onPick: (value: string) => void) {
  const all = [...root.querySelectorAll<HTMLButtonElement>(`[data-${attr}]`)];
  const pick = (v: string, fire = true) => {
    all.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[attr] === v)));
    if (fire) onPick(v);
  };
  all.forEach((b) => b.addEventListener('click', () => pick(b.dataset[attr]!)));
  return pick;
}
