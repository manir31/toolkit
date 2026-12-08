// Shows the right shortcut keys for this visitor's computer.
// The key press itself works everywhere: Ctrl K and Cmd K both open search.

export const isApple = /mac|iphone|ipad|ipod/i.test(navigator.platform || '') || /iphone|ipad|ipod/i.test(navigator.userAgent || '');

// Phones and tablets without a keyboard: no hover and a coarse pointer.
export const touchOnly = typeof matchMedia === 'function' && matchMedia('(hover: none) and (pointer: coarse)').matches;

export const modKey = isApple ? '⌘' : 'Ctrl';
export const modName = isApple ? 'Cmd' : 'Ctrl';

export function applyShortcutHints(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-mod]').forEach((el) => (el.textContent = modKey));
  root.querySelectorAll<HTMLElement>('[data-hint-title]').forEach((el) => {
    el.title = `${el.dataset.hintTitle} (${modName} K)`;
  });
  document.documentElement.classList.toggle('no-kbd', touchOnly);
}
