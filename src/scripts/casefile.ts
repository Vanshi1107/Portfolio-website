// Project cards open a native <dialog>; without JS they are plain links to the project page.
export function initCaseFiles(): void {
  let opener: HTMLElement | null = null;
  const unlock = () => { document.documentElement.style.overflow = ''; };

  document.querySelectorAll<HTMLAnchorElement>('a[data-casefile]').forEach((card) => {
    const dlg = document.querySelector<HTMLDialogElement>(`dialog[data-casefile-dialog="${card.dataset.casefile}"]`);
    if (!dlg) return;
    card.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let new-tab clicks through
      e.preventDefault();
      opener = card;
      const content = dlg.querySelector<HTMLElement>('[data-casefile-content]');
      document.documentElement.style.overflow = 'hidden';
      dlg.showModal();
      if (content) content.scrollTop = 0;
    });
  });

  document.querySelectorAll<HTMLDialogElement>('dialog[data-casefile-dialog]').forEach((dlg) => {
    const content = dlg.querySelector<HTMLElement>('[data-casefile-content]');
    dlg.querySelector('[data-casefile-close]')?.addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // backdrop click
    dlg.addEventListener('close', () => { unlock(); opener?.focus(); opener = null; });
    dlg.querySelectorAll<HTMLAnchorElement>('a[data-cf-jump]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const target = content?.querySelector<HTMLElement>(a.hash);
        if (!content || !target) return;
        e.preventDefault();
        content.scrollTop = target.offsetTop - content.offsetTop - 12;
      });
    });
  });
}
