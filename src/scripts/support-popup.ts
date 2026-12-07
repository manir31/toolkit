// Shows the support card once per visit, about a minute after the visitor arrives.
// Closing it or choosing "Maybe later" hides it for 30 days. Visiting the coffee page hides it for 90 days.
const DELAY_MS = 60_000;
const HIDE_LATER_DAYS = 30;
const HIDE_DONE_DAYS = 90;
const HIDDEN_UNTIL = 'toolkit:support-hidden-until';
const VISIT_START = 'toolkit:support-visit-start'; // sessionStorage, so moving between pages does not restart the clock
const SHOWN = 'toolkit:support-shown'; // sessionStorage, once per visit

const pop = document.getElementById('support-pop') as HTMLElement | null;

function hiddenForNow(): boolean {
  try { return Number(localStorage.getItem(HIDDEN_UNTIL) || 0) > Date.now(); } catch { return false; }
}
function hideFor(days: number) {
  try { localStorage.setItem(HIDDEN_UNTIL, String(Date.now() + days * 86_400_000)); } catch {}
  try { sessionStorage.setItem(SHOWN, '1'); } catch {}
}
function close(returnFocus: boolean) {
  if (!pop || pop.hidden) return;
  const hadFocus = pop.contains(document.activeElement);
  pop.dataset.state = 'out';
  window.setTimeout(() => { pop.hidden = true; }, 160);
  hideFor(HIDE_LATER_DAYS);
  if (returnFocus && hadFocus) (document.querySelector('#content') as HTMLElement | null)?.focus?.({ preventScroll: true });
}

if (pop && !hiddenForNow()) {
  let start = Date.now();
  try {
    const saved = Number(sessionStorage.getItem(VISIT_START));
    if (saved) start = saved; else sessionStorage.setItem(VISIT_START, String(start));
    if (sessionStorage.getItem(SHOWN)) start = 0; // already handled this visit
  } catch {}

  if (start) {
    let timer = 0;
    const typing = () => {
      const a = document.activeElement as HTMLElement | null;
      return !!a && (/INPUT|TEXTAREA|SELECT/.test(a.tagName) || a.isContentEditable);
    };
    const paletteOpen = () => !!document.querySelector('.cmdk:not([hidden]), dialog[open]');
    const tryShow = () => {
      window.clearTimeout(timer);
      if (hiddenForNow()) return;
      // Wait for a calm moment: tab visible, not typing, no search box open.
      if (document.hidden || typing() || paletteOpen()) { timer = window.setTimeout(tryShow, 5000); return; }
      pop.hidden = false;
      pop.dataset.state = 'in';
      try { sessionStorage.setItem(SHOWN, '1'); } catch {}
    };
    timer = window.setTimeout(tryShow, Math.max(0, DELAY_MS - (Date.now() - start)));
  }

  pop.querySelectorAll('[data-support-close]').forEach((b) => b.addEventListener('click', () => close(true)));
  pop.querySelector('[data-support-yes]')?.addEventListener('click', () => {
    hideFor(HIDE_DONE_DAYS);
    window.setTimeout(() => { pop.hidden = true; }, 300);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || pop.hidden || e.defaultPrevented) return;
    const t = e.target as HTMLElement;
    if (t === document.body || pop.contains(t)) close(true);
  });
}
