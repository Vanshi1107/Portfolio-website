// The star sticker can be dragged (pointer) or nudged (arrow keys, Shift = bigger steps).
// It stays inside its card column, measured from the un-transformed layout box.
export function initSticker(): void {
  const s = document.querySelector<HTMLElement>('[data-sticker]');
  const area = s?.closest<HTMLElement>('[data-sticker-area]');
  if (!s || !area) return;
  let x = 0, y = 0;
  const apply = () => {
    // offsetLeft/offsetTop ignore transforms, so they give the resting position.
    const minX = -s.offsetLeft, maxX = area.clientWidth - s.offsetLeft - s.offsetWidth;
    const minY = -s.offsetTop, maxY = area.clientHeight - s.offsetTop - s.offsetHeight;
    x = Math.min(Math.max(x, minX), maxX);
    y = Math.min(Math.max(y, minY), maxY);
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
    const end = () => {
      s.removeEventListener('pointermove', move);
      s.removeEventListener('pointerup', end);
      s.removeEventListener('pointercancel', end);
    };
    s.addEventListener('pointermove', move);
    s.addEventListener('pointerup', end);
    s.addEventListener('pointercancel', end);
  });
}
