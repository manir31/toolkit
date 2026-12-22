// Floating tool search (the Cmd K or Ctrl K window). Opens on every page.
import { getRecent } from './store';
import { loadToolIndex, type IndexTool } from './tool-index';
import { applyShortcutHints } from './platform';


export function setupPalette() {
  let tools: IndexTool[] = [];
  const cats: { slug: string; name: string }[] = [];

  const root = document.createElement('div');
  root.className = 'cmdk';
  root.hidden = true;
  root.innerHTML = `
    <div class="cmdk-backdrop" data-close></div>
    <div class="cmdk-panel" role="dialog" aria-modal="true" aria-label="Search tools">
      <div class="cmdk-field">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input class="cmdk-input" type="text" role="combobox" aria-expanded="true" aria-controls="cmdk-list" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="Search tools" aria-label="Search tools" />
        <button type="button" class="cmdk-esc" data-close aria-label="Close search">Esc</button>
      </div>
      <div class="cmdk-filters" role="group" aria-label="Filter by category"></div>
      <div class="cmdk-list" id="cmdk-list" role="listbox" aria-label="Results"></div>
      <div class="cmdk-foot" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>Tab</kbd> next category</span><span><kbd>Esc</kbd> close</span><span data-kbd-hint><kbd data-mod>Ctrl</kbd><kbd>K</kbd> toggle</span></div>
    </div>`;
  document.body.append(root);
  applyShortcutHints(root);

  const input = root.querySelector<HTMLInputElement>('.cmdk-input')!;
  const list = root.querySelector<HTMLElement>('.cmdk-list')!;
  const filters = root.querySelector<HTMLElement>('.cmdk-filters')!;
  let cat = '';
  let options: HTMLAnchorElement[] = [];
  let active = 0;
  let opener: HTMLElement | null = null;

  const chip = (slug: string, name: string) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cmdk-chip';
    b.dataset.cat = slug;
    b.textContent = name;
    b.setAttribute('aria-pressed', String(slug === cat));
    b.addEventListener('click', () => { cat = slug; syncChips(); render(); input.focus(); });
    return b;
  };
  // The tool list is fetched the first time the window opens.
  let failed = false;
  async function load() {
    if (tools.length) return;
    failed = false;
    try {
      tools = (await loadToolIndex()).filter((t) => t.status === 'ready');
      tools.forEach((t) => { if (!cats.some((c) => c.slug === t.category)) cats.push({ slug: t.category, name: t.categoryName }); });
      filters.replaceChildren(chip('', 'All'), ...cats.map((c) => chip(c.slug, c.name)));
    } catch {
      failed = true;
    }
    if (!root.hidden) render();
  }
  const syncChips = () => filters.querySelectorAll<HTMLElement>('.cmdk-chip').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.cat ?? '') === cat)));

  function score(t: IndexTool, words: string[]): number {
    const name = t.name.toLowerCase();
    const rest = `${t.description} ${t.categoryName}`.toLowerCase();
    let total = 0;
    for (const w of words) {
      let s = 0;
      if (name.startsWith(w)) s = 4;
      else if (name.split(/\s+/).some((x) => x.startsWith(w))) s = 3;
      else if (name.includes(w)) s = 2;
      else if (rest.includes(w)) s = 1;
      if (!s) return 0;
      total += s;
    }
    return total;
  }

  function highlight(i: number) {
    active = i;
    options.forEach((o, n) => o.setAttribute('aria-selected', String(n === i)));
    if (options[i]) {
      input.setAttribute('aria-activedescendant', options[i].id);
      options[i].scrollIntoView({ block: 'nearest' });
    } else input.removeAttribute('aria-activedescendant');
  }

  function render() {
    const q = input.value.trim().toLowerCase();
    const words = q.split(/\s+/).filter(Boolean);
    const pool = cat ? tools.filter((t) => t.category === cat) : tools;
    let heading = '';
    let found: IndexTool[];
    if (!words.length) {
      const recent = getRecent().map((s) => pool.find((t) => t.slug === s)).filter((t): t is IndexTool => !!t);
      found = (recent.length ? recent : pool).slice(0, 8);
      heading = recent.length ? 'Recent tools' : 'Tools';
    } else {
      found = pool
        .map((t) => ({ t, s: score(t, words) }))
        .filter((x) => x.s > 0)
        .sort((a, b) => b.s - a.s || a.t.name.localeCompare(b.t.name))
        .slice(0, 30)
        .map((x) => x.t);
    }
    list.replaceChildren();
    options = [];
    if (heading) {
      const h = document.createElement('p');
      h.className = 'cmdk-heading';
      h.textContent = heading;
      list.append(h);
    }
    if (!found.length) {
      const none = document.createElement('p');
      none.className = 'cmdk-empty';
      none.textContent = failed ? 'Could not load the tool list. Check your connection and open search again.' : tools.length ? 'No tool matches that search.' : 'Loading tools...';
      list.append(none);
    }
    found.forEach((t, i) => {
      const a = document.createElement('a');
      a.className = 'cmdk-item';
      a.href = `/tools/${t.slug}/`;
      a.id = `cmdk-opt-${i}`;
      a.setAttribute('role', 'option');
      a.setAttribute('aria-selected', 'false');
      const text = document.createElement('span');
      const strong = document.createElement('strong');
      strong.textContent = t.name;
      const small = document.createElement('small');
      small.textContent = t.description;
      text.append(strong, small);
      const tag = document.createElement('span');
      tag.className = 'cmdk-tag';
      tag.textContent = t.categoryName;
      a.append(text, tag);
      a.addEventListener('mousemove', () => { if (active !== i) highlight(i); });
      list.append(a);
      options.push(a);
    });
    highlight(options.length ? 0 : -1);
  }

  function open() {
    if (!root.hidden) return;
    opener = document.activeElement as HTMLElement | null;
    root.hidden = false;
    document.body.classList.add('cmdk-open');
    input.value = '';
    cat = '';
    syncChips();
    render();
    input.focus();
    load();
  }
  function close() {
    if (root.hidden) return;
    root.hidden = true;
    document.body.classList.remove('cmdk-open');
    opener?.focus?.();
  }

  root.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', close));
  input.addEventListener('input', render);
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowDown' && options.length) { e.preventDefault(); highlight((active + 1) % options.length); }
    else if (e.key === 'ArrowUp' && options.length) { e.preventDefault(); highlight(active <= 0 ? options.length - 1 : active - 1); }
    else if (e.key === 'Enter' && options[active] && (e.target === input)) { e.preventDefault(); location.href = options[active].href; }
    else if (e.key === 'Tab' && e.target === input) {
      // Tab on the search box steps through the category filter, Shift Tab goes back.
      e.preventDefault();
      const slugs = ['', ...cats.map((c) => c.slug)];
      const at = slugs.indexOf(cat);
      cat = slugs[(at + (e.shiftKey ? -1 : 1) + slugs.length) % slugs.length];
      syncChips();
      render();
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (root.hidden) open(); else close();
    }
  });
  window.addEventListener('open-palette', open);
  document.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('[data-open-palette]')) { e.preventDefault(); open(); }
  });
}
