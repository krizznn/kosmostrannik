function createRandom(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createStars(container, count = 120, seed = 42) {
  const rand = createRandom(seed);
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const star = document.createElement('span');
    star.className = 'star';

    const isBig = rand() > 0.85;
    const size = isBig ? 2.5 + rand() * 2.5 : 1 + rand() * 1.5;
    const opacity = 0.3 + rand() * 0.7;

    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${(rand() * 100).toFixed(2)}%`;
    star.style.top = `${(rand() * 100).toFixed(2)}%`;
    star.style.setProperty('--star-opacity', opacity.toFixed(2));
    star.style.setProperty('--twinkle-duration', `${(2 + rand() * 4).toFixed(1)}s`);
    star.style.setProperty('--twinkle-delay', `${rand().toFixed(2)}s`);

    if (isBig) {
      star.style.boxShadow = '0 0 6px 2px rgba(255, 255, 255, 0.8)';
    }

    fragment.appendChild(star);
  }

  container.appendChild(fragment);
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-stars]').forEach((el, i) => {
    const count = Number(el.dataset.stars) || 120;
    createStars(el, count, 42 + i * 1000);
  });
});