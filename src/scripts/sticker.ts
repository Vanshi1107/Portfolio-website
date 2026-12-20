// The star sticker can be dragged (pointer) or nudged (arrow keys, Shift = bigger steps).
export function initSticker(): void {
  const s = document.querySelector<HTMLElement>('[data-sticker]');
  const area = s?.closest<HTMLElement>('[data-sticker-area]');
  if (!s || !area) return;
  let x = 0, y = 0;
  const apply = () => {
    const a = area.getBoundingClientRect();
    const r = s.getBoundingClientRect();
    const baseL = r.left - x - a.left, baseT = r.top - y - a.top;
    x = Math.min(Math.max(x, -baseL - 20), a.width - baseL - r.width + 20);
    y = Math.min(Math.max(y, -baseT - 20), a.height - baseT - r.height + 20);
    s.style.transform = `translate(${x}px, ${y}px)`;
  };
  s.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 32 : 8;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!d) return;
    e.preventDefault();
    x += d[0]!; y += d[1]!;
    apply();
  });
  s.addEventListener('pointerdown', (e) => {
    s.setPointerCapture(e.pointerId);
    const sx = e.clientX - x, sy = e.clientY - y;
    const move = (ev: PointerEvent) => { x = ev.clientX - sx; y = ev.clientY - sy; apply(); };
    const up = () => { s.removeEventListener('pointermove', move); s.removeEventListener('pointerup', up); };
    s.addEventListener('pointermove', move);
    s.addEventListener('pointerup', up);
  });
}
