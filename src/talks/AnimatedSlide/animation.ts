for (const slide of document.querySelectorAll<HTMLElement>(
  '[data-animation]',
)) {
  const svg = slide.querySelector('svg')!;
  const button = slide.closest('figure')!.querySelector('button');

  // The paths finish at different times. Keep all their animations so Replay
  // also restarts the ones that finished before the final animationend.
  const animations = svg.getAnimations({ subtree: true });

  function update(state: 'paused' | 'running' | 'finished') {
    slide.dataset.state = state;
    for (const item of button?.querySelectorAll<HTMLElement>('[data-state]') ??
      [])
      item.hidden = item.dataset.state !== state;
  }

  function play() {
    for (const animation of animations) animation.play();
    update('running');
  }

  update('paused');
  if (slide.dataset.animation === 'enabled') play();

  if (slide.dataset.animation === 'on-viewport-entry') {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.intersectionRatio >= 0.5)) {
          observer.disconnect();
          if (slide.dataset.state === 'paused') play();
        }
      },
      { threshold: 0.5 },
    );

    // On a 390 × 650 screen the figure is 657px tall, including the caption.
    // Watch the 196px animation itself so autoplay can start on that screen.
    observer.observe(svg);
    button?.addEventListener('click', () => observer.disconnect(), {
      once: true,
    });
  }

  button?.addEventListener('click', () => {
    if (slide.dataset.state === 'running') {
      for (const animation of animations) animation.pause();
      update('paused');
    } else {
      play();
    }
  });

  svg.addEventListener('animationend', () => {
    if (animations.every((animation) => animation.playState === 'finished'))
      update('finished');
  });
}
