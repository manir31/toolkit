// Favourites and recently used tools, kept only in this browser (localStorage).
// Reads and writes are wrapped so the site still works when storage is blocked.

const FAV_KEY = 'toolkit:favourites';
const RECENT_KEY = 'toolkit:recent';
const RECENT_LIMIT = 12;
const SETTINGS_KEY = 'toolkit:settings';

function read(key: string): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function write(key: string, value: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage blocked or full. Nothing to do.
  }
}

export const getFavourites = () => read(FAV_KEY);
export const getRecent = () => read(RECENT_KEY);

/** Returns true when the tool is now a favourite. */
export function toggleFavourite(slug: string): boolean {
  const list = getFavourites();
  const index = list.indexOf(slug);
  if (index >= 0) list.splice(index, 1);
  else list.unshift(slug);
  write(FAV_KEY, list);
  return index < 0;
}

export type Theme = 'system' | 'light' | 'dark';
export type Settings = { rememberRecent: boolean; theme: Theme };

export function getSettings(): Settings {
  try {
    const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    return { rememberRecent: raw.rememberRecent !== false, theme: raw.theme === 'light' || raw.theme === 'dark' ? raw.theme : 'system' };
  } catch {
    return { rememberRecent: true, theme: 'system' };
  }
}

export function saveSettings(next: Settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
  } catch {
    // Storage blocked or full.
  }
}

export function clearRecent() {
  write(RECENT_KEY, []);
}

export function clearFavourites() {
  write(FAV_KEY, []);
}

/** Removes everything this site stored in this browser. */
export function eraseAllLocalData() {
  try {
    for (const key of Object.keys(localStorage)) if (key.startsWith('toolkit:')) localStorage.removeItem(key);
  } catch {
    // Storage blocked.
  }
}

/** Approximate bytes this site keeps in localStorage. */
export function usedBytes(): number {
  try {
    let n = 0;
    for (const key of Object.keys(localStorage)) if (key.startsWith('toolkit:')) n += (key.length + (localStorage.getItem(key) ?? '').length) * 2;
    return n;
  } catch {
    return 0;
  }
}

export function pushRecent(slug: string) {
  if (!getSettings().rememberRecent) return;
  const list = getRecent().filter((s) => s !== slug);
  list.unshift(slug);
  write(RECENT_KEY, list.slice(0, RECENT_LIMIT));
}
