// Carries what a visitor dropped on the home page to the tool they pick.
// Files are kept in this browser only (IndexedDB) and removed as soon as the tool page reads them.

const DB = 'pebblebox-handoff';
const STORE = 'items';
const KEY = 'drop';

export type Handoff = { files?: File[]; text?: string };

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function putHandoff(value: Handoff): Promise<void> {
  const db = await open();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(value, KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function takeHandoff(): Promise<Handoff | null> {
  try {
    const db = await open();
    const value = await new Promise<Handoff | null>((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      const store = tx.objectStore(STORE);
      const get = store.get(KEY);
      get.onsuccess = () => {
        store.delete(KEY);
        resolve((get.result as Handoff) ?? null);
      };
      get.onerror = () => reject(get.error);
    });
    db.close();
    return value;
  } catch {
    return null;
  }
}

/** On a tool page opened from the home drop box, hands the file or text to the tool. */
export async function applyHandoff() {
  if (new URLSearchParams(location.search).get('drop') !== '1') return;
  const data = await takeHandoff();
  history.replaceState(null, '', location.pathname);
  if (!data) return;
  // Tool scripts attach their listeners after this module runs, so wait a moment.
  await new Promise((r) => setTimeout(r, 250));
  const ws = document.querySelector('.workspace');
  if (!ws) return;
  if (data.files?.length) {
    const input = ws.querySelector<HTMLInputElement>('input[type="file"]');
    if (input) {
      const dt = new DataTransfer();
      const multi = input.multiple;
      (multi ? data.files : data.files.slice(0, 1)).forEach((f) => dt.items.add(f));
      input.files = dt.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
      return;
    }
    const first = data.files[0];
    const area = ws.querySelector<HTMLTextAreaElement>('textarea');
    if (area && first && first.size < 2_000_000) {
      area.value = await first.text();
      area.dispatchEvent(new Event('input', { bubbles: true }));
    }
  } else if (data.text) {
    const area = ws.querySelector<HTMLTextAreaElement>('textarea');
    if (area) {
      area.value = data.text;
      area.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }
}
