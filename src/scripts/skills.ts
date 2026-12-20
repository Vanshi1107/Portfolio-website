// Skill tiles toggle one small window that says where the tool is used.
export function initSkills(): void {
  const win = document.querySelector<HTMLElement>('[data-skillwin]');
  const file = win?.querySelector<HTMLElement>('[data-skillfile]');
  const body = win?.querySelector<HTMLElement>('[data-skillbody]');
  if (!win || !file || !body) return;
  const tiles = [...document.querySelectorAll<HTMLButtonElement>('button.skill')];
  let active: HTMLButtonElement | null = null;

  // The window now carries the "used in" text, so hide the duplicate from screen readers.
  document.querySelectorAll('.skill .used').forEach((s) => s.setAttribute('aria-hidden', 'true'));

  const close = (refocus: boolean) => {
    const was = active;
    active?.setAttribute('aria-pressed', 'false');
    active = null;
    win.hidden = true;
    if (refocus) was?.focus();
  };
  const open = (tile: HTMLButtonElement) => {
    active?.setAttribute('aria-pressed', 'false');
    active = tile;
    tile.setAttribute('aria-pressed', 'true');
    file.textContent = tile.dataset.file ?? '';
    body.textContent = '';
    body.append(tile.dataset.name ?? '');
    if (tile.dataset.used) body.append(document.createElement('br'), `Used in: ${tile.dataset.used}`);
    win.hidden = false;
  };
  tiles.forEach((t) => t.addEventListener('click', () => (active === t ? close(false) : open(t))));
  win.querySelector('[data-skillclose]')?.addEventListener('click', () => close(true));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !active) return;
    if (document.querySelector('dialog[open]')) return; // the case file handles this Esc
    const f = document.activeElement;
    close(f === active || win.contains(f)); // only pull focus back if it was on the tile or window
  });
}
