(() => {
  const scenes = [...document.querySelectorAll('.scene')];
  const progress = document.getElementById('progress');
  const caption = document.getElementById('caption');
  const frames = [...document.querySelectorAll('[data-preview-frame]')];
  if (!scenes.length || !progress) return;

  const indexedImages = [...document.querySelectorAll('#screen img')];
  const taggedImages = [...document.querySelectorAll('[data-scene-img]')];
  const allImages = [...document.querySelectorAll('.frame-screen img, #screen img, .screen img')];

  // Force iOS Safari to fetch/decode off-screen / low-opacity images.
  allImages.forEach((img) => {
    img.loading = 'eager';
    img.decoding = 'async';
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {});
    }
  });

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
    dots.forEach((d, idx) => d.classList.toggle('is-on', idx === i));
    if (caption) caption.textContent = scenes[i].dataset.caption || '';

    const preview = scenes[i].dataset.preview || '';
    if (frames.length && preview) {
      frames.forEach((frame) => {
        const match = frame.getAttribute('data-preview-frame') === preview;
        frame.classList.toggle('is-hidden', !match);
      });
    }

    if (taggedImages.length) {
      taggedImages.forEach((img) => {
        img.classList.toggle('is-on', Number(img.dataset.sceneImg) === i);
      });
    } else {
      indexedImages.forEach((img, idx) => img.classList.toggle('is-on', idx === i));
    }
  }

  const io = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((e) => e.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    setActive(Number(visible.target.getAttribute('data-scene')));
  }, {
    threshold: [0.25, 0.45, 0.65],
    rootMargin: '-12% 0px -22% 0px'
  });

  scenes.forEach((s) => io.observe(s));
  setActive(0);
})();
