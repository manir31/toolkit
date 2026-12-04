// A list of files the person can reorder and remove, used by Merge PDF, JPG to PDF and the ZIP maker.
import { formatBytes } from './tool-utils';

export function orderedList(container: HTMLElement, onChange: (files: File[]) => void) {
  let files: File[] = [];

  function render() {
    container.replaceChildren();
    files.forEach((file, i) => {
      const row = document.createElement('li');
      row.className = 'file-row';
      const num = document.createElement('span');
      num.className = 'file-num';
      num.textContent = String(i + 1);
      const info = document.createElement('div');
      info.className = 'file-info';
      const name = document.createElement('b');
      name.textContent = file.name;
      const meta = document.createElement('span');
      meta.className = 'muted';
      meta.textContent = formatBytes(file.size);
      info.append(name, meta);

      const mk = (label: string, text: string, handler: () => void, disabled = false) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'icon-btn sm';
        b.setAttribute('aria-label', `${label} ${file.name}`);
        b.textContent = text;
        b.disabled = disabled;
        b.addEventListener('click', handler);
        return b;
      };
      const swap = (a: number, b: number) => {
        [files[a], files[b]] = [files[b], files[a]];
        render();
        onChange(files);
      };
      row.append(
        num,
        info,
        mk('Move up', '↑', () => swap(i, i - 1), i === 0),
        mk('Move down', '↓', () => swap(i, i + 1), i === files.length - 1),
        mk('Remove', '×', () => {
          files.splice(i, 1);
          render();
          onChange(files);
        }),
      );
      container.append(row);
    });
  }

  return {
    get files() {
      return files;
    },
    add(added: File[]) {
      files = files.concat(added);
      render();
      onChange(files);
    },
    clear() {
      files = [];
      render();
      onChange(files);
    },
  };
}
