// Favourites and recently used tools, kept only in this browser (localStorage).
// Reads and writes are wrapped so the site still works when storage is blocked.

const FAV_KEY = 'toolkit:favourites';
const RECENT_KEY = 'toolkit:recent';
const RECENT_LIMIT = 12;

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

export function pushRecent(slug: string) {
  const list = getRecent().filter((s) => s !== slug);
  list.unshift(slug);
  write(RECENT_KEY, list.slice(0, RECENT_LIMIT));
}
