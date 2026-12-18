(() => {
  const scenes = [...document.querySelectorAll('.scene')];
  const images = [...document.querySelectorAll('#screen img')];
  const progress = document.getElementById('progress');
  const caption = document.getElementById('caption');
  if (!scenes.length || !images.length || !progress) return;

  let active = -1;
  scenes.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', '장면 ' + (i + 1));
    b.addEventListener('click', () => {
      scenes[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    progress.appendChild(b);
  });
  const dots = [...progress.querySelectorAll('button')];

  function setActive(i) {
    if (i === active) return;
    active = i;
    scenes.forEach((el, idx) => el.classList.toggle('is-active', idx === i));
    images.forEach((img, idx) => img.classList.toggle('is-on', idx === i));
    dots.forEach((d, idx) => d.classList.toggle('is-on', idx === i));
    if (caption) caption.textContent = scenes[i].dataset.caption || '';
  }

  const io = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((e) => e.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    setActive(Number(visible.target.getAttribute('data-scene')));
  }, {
    threshold: [0.35, 0.55, 0.7],
    rootMargin: '-18% 0px -28% 0px'
  });

  scenes.forEach((s) => io.observe(s));
  setActive(0);
})();
