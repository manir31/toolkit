import { filesFromDrop, filesFromInput, type Picked } from './files-kit';

/** Wires a FileWorkbench drop area. */
export function fileDrop(root: HTMLElement, onFiles: (files: Picked[]) => void) {
  root.querySelectorAll<HTMLInputElement>('input[type="file"]').forEach((input) =>
    input.addEventListener('change', () => {
      const list = filesFromInput(input);
      if (list.length) onFiles(list);
      input.value = '';
    }),
  );
  root.addEventListener('dragover', (e) => { e.preventDefault(); root.dataset.drag = 'true'; });
  root.addEventListener('dragleave', (e) => { if (!root.contains(e.relatedTarget as Node)) delete root.dataset.drag; });
  root.addEventListener('drop', async (e) => {
    e.preventDefault();
    delete root.dataset.drag;
    if (!e.dataTransfer) return;
    const list = await filesFromDrop(e.dataTransfer);
    if (list.length) onFiles(list);
  });
}
