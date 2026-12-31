/** Index after moving `step` photos, stopping at both ends. */
export function clampIndex(index: number, step: number, total: number): number {
  return Math.max(0, Math.min(index + step, total - 1));
}

/**
 * Connects the gallery buttons (`data-photo-src`, `data-photo-alt`) to the
 * viewer `dialog` and returns the function that disconnects them. Page
 * transitions replace the DOM without reloading scripts, so every visit needs
 * its own setup, and a teardown before the page is swapped.
 */
export function setupPhotoViewer(dialog: HTMLDialogElement, openers: HTMLElement[]): () => void {
  let image = dialog.querySelector<HTMLImageElement>('[data-viewer-image]');
  const counter = dialog.querySelector<HTMLElement>('[data-viewer-counter]');
  const previous = dialog.querySelector<HTMLElement>('[data-viewer-prev]');
  const next = dialog.querySelector<HTMLElement>('[data-viewer-next]');
  if (!image || !counter || !previous || !next || openers.length === 0) return () => {};

  const controller = new AbortController();
  const { signal } = controller;
  const last = openers.length - 1;
  const blankImage = image.cloneNode() as HTMLImageElement;
  let current = 0;
  let opener: HTMLElement | undefined;

  const show = (index: number) => {
    current = index;
    const { photoSrc = '', photoAlt = '' } = openers[index].dataset;
    // An `img` keeps painting its old photo until the new one arrives, so each photo gets its own.
    if (image?.getAttribute('src') !== photoSrc) {
      const newImage = blankImage.cloneNode() as HTMLImageElement;
      newImage.src = photoSrc;
      newImage.alt = photoAlt;
      image?.replaceWith(newImage);
      image = newImage;
    }
    counter.textContent = `${index + 1} / ${openers.length}`;
    // Not `disabled`: that would drop the focus of the button just pressed.
    previous.setAttribute('aria-disabled', String(index === 0));
    next.setAttribute('aria-disabled', String(index === last));
  };

  const move = (step: number) => {
    const index = clampIndex(current, step, openers.length);
    if (index !== current) show(index);
  };

  openers.forEach((button, index) =>
    button.addEventListener(
      'click',
      () => {
        opener = button;
        show(index);
        dialog.showModal();
      },
      { signal }
    )
  );

  previous.addEventListener('click', () => move(-1), { signal });
  next.addEventListener('click', () => move(1), { signal });
  dialog
    .querySelector('[data-viewer-close]')
    ?.addEventListener('click', () => dialog.close(), { signal });

  // The dialog fills the screen, so a click on the dialog itself is on the backdrop.
  dialog.addEventListener(
    'click',
    (event) => {
      if (event.target === dialog) dialog.close();
    },
    { signal }
  );

  // Safari does not focus a clicked button, so the browser cannot restore it alone.
  dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }), { signal });

  // On the document: after the last control, Tab leaves the focus on the page body.
  document.addEventListener(
    'keydown',
    (event) => {
      if (!dialog.open) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key === 'ArrowLeft') move(-1);
      if (event.key === 'ArrowRight') move(1);
    },
    { signal }
  );

  return () => {
    controller.abort();
    dialog.close();
  };
}
