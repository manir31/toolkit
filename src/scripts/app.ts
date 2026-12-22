// Site wide behaviour: mobile menu, search, favourites, recently used and list filtering.
import { setupPalette } from './palette';
import { applyHandoff } from './handoff';
import { loadToolIndex, loadToolIcons, type IndexTool } from './tool-index';
import { getFavourites, getRecent, pushRecent, toggleFavourite } from './store';

/* ---------- Mobile menu ---------- */
function setupMenu() {
  const body = document.body;
  const openers = document.querySelectorAll<HTMLButtonElement>('[data-open-nav]');
  const sidebar = document.getElementById('sidebar');
  const isDrawer = () => window.matchMedia('(max-width: 1023px)').matches;

  function setOpen(open: boolean) {
    body.dataset.navOpen = String(open);
    openers.forEach((b) => b.setAttribute('aria-expanded', String(open)));
    if (open) sidebar?.querySelector<HTMLElement>('a, summary')?.focus();
    else if (isDrawer()) openers[0]?.focus();
  }

  openers.forEach((b) => b.addEventListener('click', () => setOpen(true)));
  document.querySelectorAll('[data-close-nav]').forEach((el) => el.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && body.dataset.navOpen === 'true') setOpen(false);
  });
  sidebar?.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a') && isDrawer()) body.dataset.navOpen = 'false';
  });
}

/* ---------- Favourites ---------- */
function syncFavouriteButtons() {
  const favs = new Set(getFavourites());
  document.querySelectorAll<HTMLButtonElement>('[data-fav]').forEach((btn) => {
    const on = favs.has(btn.dataset.fav!);
    btn.setAttribute('aria-pressed', String(on));
    btn.dataset.tooltip = on ? 'Remove favourite' : 'Favourite';
  });
}

function setupFavourites() {
  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-fav]');
    if (!btn) return;
    toggleFavourite(btn.dataset.fav!);
    syncFavouriteButtons();
    if (document.querySelector('[data-list="favourites"]')) renderLists();
  });
  syncFavouriteButtons();
}

/* ---------- Recent, Favourites and Recommended lists ---------- */
function buildCard(tpl: HTMLTemplateElement, t: IndexTool, art: string): Element {
  const li = (tpl.content.firstElementChild as Element).cloneNode(true) as HTMLElement;
  const card = li.querySelector<HTMLElement>('[data-tool-card]')!;
  card.dataset.category = t.category;
  card.dataset.toolCard = t.slug;
  card.dataset.name = t.name.toLowerCase();
  card.querySelector('svg.art')!.innerHTML = art;
  const link = card.querySelector<HTMLAnchorElement>('h3 a')!;
  link.href = `/tools/${t.slug}/`;
  link.textContent = t.name;
  card.querySelector('.desc')!.textContent = t.description;
  card.querySelector('.badge-category')!.textContent = t.categoryName;
  if (!t.popular) card.querySelector('.badge-popular')?.remove();
  const fav = card.querySelector<HTMLElement>('[data-fav]')!;
  fav.dataset.fav = t.slug;
  fav.setAttribute('aria-label', `Favourite ${t.name}`);
  return li;
}

async function renderLists() {
  const boxes = document.querySelectorAll<HTMLElement>('[data-list]');
  const tpl = document.getElementById('card-template') as HTMLTemplateElement | null;
  if (!tpl || !boxes.length) return;
  const favs = getFavourites();
  const recent = getRecent();
  let toolIndex: IndexTool[];
  let art: Awaited<ReturnType<typeof loadToolIcons>>;
  try {
    [toolIndex, art] = await Promise.all([loadToolIndex(), loadToolIcons()]);
  } catch {
    // No connection. The lists stay empty, and the rest of the page still works.
    return;
  }
  const bySlug = new Map(toolIndex.filter((t) => t.status === 'ready').map((t) => [t.slug, t]));

  boxes.forEach((box) => {
    const kind = box.dataset.list;
    const limit = Number(box.dataset.limit || 12);
    let slugs: string[] = [];

    if (kind === 'recent') slugs = recent;
    else if (kind === 'favourites') slugs = favs;
    else if (kind === 'recommended') {
      const usedCategories = new Set([...recent, ...favs].map((s) => bySlug.get(s)?.category).filter(Boolean));
      slugs = [...bySlug.values()]
        .filter((t) => !recent.includes(t.slug))
        .sort((a, b) => Number(usedCategories.has(b.category)) - Number(usedCategories.has(a.category)))
        .map((t) => t.slug);
    }

    const cards = slugs
      .map((s) => bySlug.get(s))
      .filter((t): t is IndexTool => !!t)
      .slice(0, limit)
      .map((t) => buildCard(tpl, t, art.icons[t.slug] ?? art.icons[art.same[t.slug]] ?? ''));

    const list = box.querySelector<HTMLElement>('ul');
    list?.replaceChildren(...cards);
    if (list) list.hidden = cards.length === 0;
    const empty = box.querySelector<HTMLElement>('[data-empty]');
    if (empty) empty.hidden = cards.length > 0;
  });
  syncFavouriteButtons();
}

/* ---------- Search ---------- */
function score(tool: IndexTool, q: string): number {
  const name = tool.name.toLowerCase();
  if (name.startsWith(q)) return 4;
  if (name.split(/\s+/).some((w) => w.startsWith(q))) return 3;
  if (name.includes(q)) return 2;
  if (`${tool.description} ${tool.categoryName}`.toLowerCase().includes(q)) return 1;
  return 0;
}

function setupSearch() {
  const boxes = document.querySelectorAll<HTMLElement>('[data-global-search]');

  boxes.forEach((box) => {
    const input = box.querySelector<HTMLInputElement>('input')!;
    const panel = box.querySelector<HTMLElement>('.search-panel')!;
    let active = -1;
    let options: HTMLAnchorElement[] = [];

    const close = () => {
      panel.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      active = -1;
    };

    const highlight = (index: number) => {
      options.forEach((o, i) => o.setAttribute('aria-selected', String(i === index)));
      active = index;
      if (index >= 0) {
        input.setAttribute('aria-activedescendant', options[index].id);
        options[index].scrollIntoView({ block: 'nearest' });
      } else input.removeAttribute('aria-activedescendant');
    };

    const render = async () => {
      let toolIndex: IndexTool[] = [];
      try {
        toolIndex = await loadToolIndex();
      } catch {}
      const q = input.value.trim().toLowerCase();
      if (!q || document.activeElement !== input) return close();
      const found = toolIndex
        .map((t) => ({ t, s: score(t, q) }))
        .filter((x) => x.s > 0)
        .sort(
          (a, b) =>
            Number(b.t.status === 'ready') - Number(a.t.status === 'ready') ||
            b.s - a.s ||
            a.t.name.localeCompare(b.t.name),
        )
        .slice(0, 8);

      panel.replaceChildren();
      options = [];
      if (found.length === 0) {
        const none = document.createElement('p');
        none.className = 'search-empty';
        none.textContent = 'No tool matches that search.';
        panel.append(none);
      }
      found.forEach(({ t }) => {
        const live = t.status === 'ready';
        const row = document.createElement(live ? 'a' : 'div');
        row.className = live ? 'search-option' : 'search-option is-soon';
        row.setAttribute('role', 'option');
        if (live) {
          (row as HTMLAnchorElement).href = `/tools/${t.slug}/`;
          row.id = `${input.id}-opt-${options.length}`;
          row.setAttribute('aria-selected', 'false');
        } else {
          row.setAttribute('aria-disabled', 'true');
        }
        const text = document.createElement('span');
        const strong = document.createElement('strong');
        strong.textContent = t.name;
        const small = document.createElement('small');
        small.textContent = `${t.categoryName}: ${t.description}`;
        text.append(strong, small);
        row.append(text);
        if (!live) {
          const badge = document.createElement('span');
          badge.className = 'badge badge-soon';
          badge.textContent = 'Coming soon';
          row.append(badge);
        }
        panel.append(row);
        if (live) options.push(row as HTMLAnchorElement);
      });
      panel.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      active = -1;
    };

    input.addEventListener('input', render);
    input.addEventListener('focus', render);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' && options.length) {
        e.preventDefault();
        highlight((active + 1) % options.length);
      } else if (e.key === 'ArrowUp' && options.length) {
        e.preventDefault();
        highlight(active <= 0 ? options.length - 1 : active - 1);
      } else if (e.key === 'Enter' && options.length) {
        e.preventDefault();
        window.location.href = options[active >= 0 ? active : 0].href;
      } else if (e.key === 'Escape') {
        close();
      }
    });
    document.addEventListener('click', (e) => {
      if (!box.contains(e.target as Node)) close();
    });
  });
}

/* ---------- List filtering and sorting (category and all tools pages) ---------- */
function setupFilters() {
  document.querySelectorAll<HTMLElement>('[data-filter-root]').forEach((root) => {
    const search = root.querySelector<HTMLInputElement>('[data-filter-search]');
    const sort = root.querySelector<HTMLSelectElement>('[data-filter-sort]');
    const status = root.querySelector<HTMLSelectElement>('[data-filter-status]');
    const list = root.querySelector<HTMLElement>('[data-filter-list]');
    const count = root.querySelector<HTMLElement>('[data-filter-count]');
    const empty = root.querySelector<HTMLElement>('[data-filter-empty]');
    if (!list) return;

    const items = [...list.children] as HTMLElement[];
    items.forEach((li, i) => (li.dataset.index = String(i)));
    const card = (li: HTMLElement) => li.querySelector<HTMLElement>('[data-tool-card]')!;

    const apply = () => {
      const q = (search?.value || '').trim().toLowerCase();
      const wanted = status?.value || 'all';
      const visible = items.filter((li) => {
        const c = card(li);
        const okText = !q || (c.dataset.name || '').includes(q) || (c.textContent || '').toLowerCase().includes(q);
        const okStatus = wanted === 'all' || c.dataset.status === wanted;
        return okText && okStatus;
      });
      const mode = sort?.value || 'default';
      const ordered = [...visible].sort((a, b) => {
        if (mode === 'az') return (card(a).dataset.name || '').localeCompare(card(b).dataset.name || '');
        if (mode === 'za') return (card(b).dataset.name || '').localeCompare(card(a).dataset.name || '');
        return Number(a.dataset.index) - Number(b.dataset.index);
      });
      items.forEach((li) => (li.hidden = !visible.includes(li)));
      ordered.forEach((li) => list.append(li));
      if (count) count.textContent = `${visible.length} ${visible.length === 1 ? 'tool' : 'tools'}`;
      if (empty) empty.hidden = visible.length > 0;
    };

    [search, sort, status].forEach((el) => el?.addEventListener('input', apply));
    apply();
  });
}

/* ---------- Start ---------- */
const slug = document.getElementById('content')?.dataset.toolSlug;
if (slug) pushRecent(slug);

setupMenu();
setupFavourites();
renderLists();
setupSearch();
setupPalette();
setupFilters();
applyHandoff();

/* Scrollable tables must be reachable by keyboard. Tools draw tables late, so watch for them. */
function markScrollableTables(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('.table-wrap:not([tabindex])').forEach((el) => {
    el.tabIndex = 0;
    el.setAttribute('role', 'region');
    if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', 'Table, scrollable');
  });
}
markScrollableTables(document);
const wsEl = document.querySelector('.workspace');
if (wsEl) new MutationObserver(() => markScrollableTables(wsEl)).observe(wsEl, { childList: true, subtree: true });
