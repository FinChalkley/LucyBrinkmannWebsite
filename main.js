document.querySelectorAll('.slider').forEach(slider => {
  const slides = slider.querySelectorAll('.slides > *');
  const delay = 5000; // milliseconds each slide is shown
  let current = 0, timer;

  const dots = [...slides].map((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Show slide ${i + 1}`);
    dot.addEventListener('click', () => { show(i); start(); });
    slider.querySelector('.dots').append(dot);
    return dot;
  });

  function show(i) {
    current = i;
    slides.forEach((s, n) => s.classList.toggle('active', n === i));
    dots.forEach((d, n) => d.setAttribute('aria-current', n === i));
  }
  function stop() { clearInterval(timer); }
  function start() {
    stop();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(() => show((current + 1) % slides.length), delay);
  }

  // Pause while the mouse is over it or using the dots by keyboard
  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);
  slider.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) stop(); });
  slider.addEventListener('focusout', start);

  show(0);
  start();
});