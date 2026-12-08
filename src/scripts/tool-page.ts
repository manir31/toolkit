// Tool page helpers: Focus mode, paste anywhere, and a sample picture for image tools.
const root = document.documentElement;

// Focus mode hides the side panel and header so the workspace gets the full width.
const focusBtn = document.getElementById('focus-btn') as HTMLButtonElement | null;
const setFocus = (on: boolean) => {
  if (on) root.dataset.focus = 'on'; else delete root.dataset.focus;
  if (focusBtn) {
    focusBtn.setAttribute('aria-pressed', String(on));
    const label = focusBtn.querySelector('.label');
    if (label) label.textContent = on ? 'Exit focus' : 'Focus';
  }
};
focusBtn?.addEventListener('click', () => setFocus(root.dataset.focus !== 'on'));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && root.dataset.focus === 'on') setFocus(false);
});

const accepts = (input: HTMLInputElement, f: File) => {
  const acc = input.accept.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (!acc.length) return true;
  const ext = '.' + (f.name.split('.').pop() || '').toLowerCase();
  return acc.some((a) => (a.endsWith('/*') ? f.type.startsWith(a.slice(0, -1)) : a.startsWith('.') ? a === ext : a === f.type));
};

const give = (input: HTMLInputElement, files: File[]) => {
  const list = files.filter((f) => accepts(input, f));
  if (!list.length) return false;
  const dt = new DataTransfer();
  (input.multiple ? list : [list[0]]).forEach((f) => dt.items.add(f));
  input.files = dt.files;
  input.dispatchEvent(new Event('change', { bubbles: true }));
  return true;
};

const fileInputs = () => [...document.querySelectorAll<HTMLInputElement>('.workspace input[type="file"]')];

// Paste a picture, PDF or text anywhere on the page and the tool takes it.
addEventListener('paste', (e) => {
  const t = e.target as HTMLElement | null;
  if (t && t.matches && (t.matches('input:not([type="file"]), textarea, select, [contenteditable="true"]'))) return;
  const cd = e.clipboardData;
  if (!cd) return;
  const files = [...cd.files];
  if (files.length) {
    for (const input of fileInputs()) {
      if (give(input, files)) { e.preventDefault(); announce('Pasted'); return; }
    }
    return;
  }
  const text = cd.getData('text/plain');
  if (text) {
    const ta = document.querySelector<HTMLTextAreaElement>('.workspace textarea:not([readonly]):not([disabled])');
    if (ta && !ta.value) {
      e.preventDefault();
      ta.value = text;
      ta.dispatchEvent(new Event('input', { bubbles: true }));
      announce('Pasted');
    }
  }
});

function announce(msg: string) {
  const live = document.getElementById('tool-live');
  if (live) { live.textContent = ''; setTimeout(() => (live.textContent = msg), 30); }
}

// "Try with sample picture" chip for image tools.
const chip = document.getElementById('sample-btn') as HTMLButtonElement | null;
if (chip) {
  const input = fileInputs().find((i) => /image/.test(i.accept));
  if (!input) chip.remove();
  else chip.addEventListener('click', async () => {
    const c = document.createElement('canvas');
    c.width = 1600; c.height = 1000;
    const g = c.getContext('2d')!;
    const sky = g.createLinearGradient(0, 0, 0, 1000);
    sky.addColorStop(0, '#7dd3fc'); sky.addColorStop(1, '#fde68a');
    g.fillStyle = sky; g.fillRect(0, 0, 1600, 1000);
    g.fillStyle = '#fbbf24'; g.beginPath(); g.arc(1250, 250, 110, 0, 7); g.fill();
    g.fillStyle = '#a78bfa'; g.beginPath(); g.moveTo(0, 1000); g.lineTo(450, 400); g.lineTo(900, 1000); g.fill();
    g.fillStyle = '#34d399'; g.beginPath(); g.moveTo(500, 1000); g.lineTo(1050, 480); g.lineTo(1600, 1000); g.fill();
    for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * 0.04})`; g.fillRect(Math.random() * 1600, Math.random() * 1000, 3, 3); }
    const blob: Blob = await new Promise((r) => c.toBlob((b) => r(b!), 'image/jpeg', 0.95));
    give(input, [new File([blob], 'sample-photo.jpg', { type: 'image/jpeg' })]);
    announce('Sample picture added');
  });
}
