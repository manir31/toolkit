// Small helpers shared by every tool.

export type StatusKind = 'success' | 'error' | 'info';

/** Shows a message in a status element (which should have aria-live="polite"). */
export function setStatus(el: HTMLElement, kind: StatusKind, message: string) {
  el.dataset.kind = kind;
  el.textContent = message;
}

export function clearStatus(el: HTMLElement) {
  delete el.dataset.kind;
  el.textContent = '';
}

export async function copyText(text: string, status: HTMLElement) {
  if (!text) {
    setStatus(status, 'error', 'There is nothing to copy yet.');
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    setStatus(status, 'success', 'Copied to your clipboard.');
  } catch {
    setStatus(status, 'error', 'Could not copy. Select the text and copy it yourself.');
  }
}

export function downloadText(filename: string, text: string, type = 'text/plain') {
  const url = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let value = bytes / 1024;
  let i = 0;
  while (value >= 1024 && i < units.length - 1) {
    value /= 1024;
    i++;
  }
  return `${value >= 100 ? value.toFixed(0) : value.toFixed(1)} ${units[i]}`;
}

/** Removes the extension from a file name. */
export function baseName(name: string): string {
  const dot = name.lastIndexOf('.');
  return dot > 0 ? name.slice(0, dot) : name;
}

/**
 * Makes a drop area that also opens the file picker.
 * The zone needs an <input type="file"> inside it. Files are passed to onFiles.
 */
export function setupDropzone(zone: HTMLElement, onFiles: (files: File[]) => void, accept?: (file: File) => boolean) {
  const input = zone.querySelector<HTMLInputElement>('input[type="file"]')!;
  const handle = (list: FileList | null) => {
    if (!list) return;
    const files = [...list].filter((f) => (accept ? accept(f) : true));
    if (files.length) onFiles(files);
  };
  input.addEventListener('change', () => {
    handle(input.files);
    input.value = '';
  });
  ['dragenter', 'dragover'].forEach((type) =>
    zone.addEventListener(type, (e) => {
      e.preventDefault();
      zone.dataset.drag = 'true';
    }),
  );
  ['dragleave', 'drop'].forEach((type) =>
    zone.addEventListener(type, (e) => {
      e.preventDefault();
      delete zone.dataset.drag;
    }),
  );
  zone.addEventListener('drop', (e) => handle((e as DragEvent).dataTransfer?.files ?? null));
}

/** Lets the browser paint between heavy steps. */
export const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
