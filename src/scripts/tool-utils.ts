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
