const AUTO_ADVANCE_MS = 5000;
const SWIPE_THRESHOLD_PX = 50;

/** Index after moving `step` slides, wrapping round at both ends. */
export function wrapIndex(index: number, step: number, total: number): number {
  return (((index + step) % total) + total) % total;
}

/** Slides to move for a finger movement: 1 to the left, -1 to the right, 0 if it is not a swipe. */
export function swipeStep(deltaX: number, deltaY: number): -1 | 0 | 1 {
  if (Math.abs(deltaX) <= SWIPE_THRESHOLD_PX || Math.abs(deltaX) <= Math.abs(deltaY)) return 0;
  return deltaX < 0 ? 1 : -1;
}

/**
 * Starts the carousel inside `root` and returns the function that stops it.
 * Page transitions replace the DOM without reloading scripts, so every visit
 * needs its own setup, and a teardown before the page is swapped.
 */
export function setupCarousel(root: HTMLElement): () => void {
  const frame = root.querySelector<HTMLElement>('[data-carousel-frame]');
  const track = root.querySelector<HTMLElement>('[data-carousel-track]');
  const slides = root.querySelectorAll<HTMLElement>('[data-carousel-slide]');
  const dots = root.querySelectorAll<HTMLElement>('[data-carousel-dot]');
  if (!frame || !track || slides.length === 0) return () => {};

  const controller = new AbortController();
  const { signal } = controller;
  let current = 0;
  let timer: number | undefined;
  let hovered = false;
  let touchStart: { x: number; y: number } | undefined;

  const show = (index: number) => {
    const hadFocus = slides[current].contains(document.activeElement);
    current = index;
    track.style.transform = `translateX(-${current * 100}%)`;
    slides.forEach((slide, i) => slide.toggleAttribute('inert', i !== current));
    dots.forEach((dot, i) => {
      if (i === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    // The slide that had focus is now inert, which would drop focus to the page.
    if (hadFocus) slides[current].querySelector('a')?.focus({ preventScroll: true });
  };

  const stopTimer = () => window.clearInterval(timer);

  const startTimer = () => {
    stopTimer();
    if (hovered || touchStart) return;
    timer = window.setInterval(() => {
      // Never take a slide away from someone who is on it with the keyboard.
      if (slides[current].querySelector(':focus-visible')) return;
      show(wrapIndex(current, 1, slides.length));
    }, AUTO_ADVANCE_MS);
  };

  const goTo = (index: number) => {
    show(index);
    startTimer();
  };
  const move = (step: number) => goTo(wrapIndex(current, step, slides.length));

  root
    .querySelector('[data-carousel-prev]')
    ?.addEventListener('click', () => move(-1), { signal });
  root.querySelector('[data-carousel-next]')?.addEventListener('click', () => move(1), { signal });
  dots.forEach((dot, index) => dot.addEventListener('click', () => goTo(index), { signal }));

  document.addEventListener(
    'keydown',
    (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key === 'ArrowLeft') move(-1);
      if (event.key === 'ArrowRight') move(1);
    },
    { signal },
  );

  // Mouse only: a tap also fires these events and would pause the carousel for good.
  frame.addEventListener(
    'pointerenter',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      hovered = true;
      stopTimer();
    },
    { signal },
  );
  frame.addEventListener(
    'pointerleave',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      hovered = false;
      startTimer();
    },
    { signal },
  );

  frame.addEventListener(
    'touchstart',
    (event) => {
      const { clientX, clientY } = event.changedTouches[0];
      touchStart = { x: clientX, y: clientY };
      stopTimer();
    },
    { signal, passive: true },
  );
  frame.addEventListener(
    'touchend',
    (event) => {
      if (!touchStart) return;
      const { clientX, clientY } = event.changedTouches[0];
      const step = swipeStep(clientX - touchStart.x, clientY - touchStart.y);
      touchStart = undefined;
      if (step === 0) startTimer();
      else move(step);
    },
    { signal },
  );
  frame.addEventListener(
    'touchcancel',
    () => {
      touchStart = undefined;
      startTimer();
    },
    { signal },
  );

  show(0);
  startTimer();

  return () => {
    controller.abort();
    stopTimer();
  };
}
