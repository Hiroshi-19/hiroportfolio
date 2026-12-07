const menu = document.querySelector('.menu');
const navLinks = document.querySelector('.nav-links');

menu.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

// TUKLAS panel gallery: thumbnails, previous/next buttons and arrow keys.
document.querySelectorAll('[data-gallery]').forEach((gallery) => {
  const image = gallery.querySelector('[data-gallery-image]');
  const title = gallery.querySelector('[data-gallery-title]');
  const text = gallery.querySelector('[data-gallery-text]');
  const count = gallery.querySelector('[data-gallery-count]');
  const thumbs = [...gallery.querySelectorAll('.tuklas-thumb')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = (n) => String(n).padStart(2, '0');
  let current = 0;
  let request = 0;

  const show = (index) => {
    current = (index + thumbs.length) % thumbs.length;
    const thumb = thumbs[current];
    const ticket = ++request;

    thumbs.forEach((item, i) => {
      item.classList.toggle('is-active', i === current);
      item.setAttribute('aria-pressed', String(i === current));
    });
    title.textContent = thumb.dataset.title;
    text.textContent = thumb.dataset.text;
    count.textContent = `${pad(current + 1)} / ${pad(thumbs.length)}`;
    const strip = thumb.parentElement;
    if (strip.scrollWidth > strip.clientWidth) {
      const offset = thumb.getBoundingClientRect().left - strip.getBoundingClientRect().left;
      strip.scrollTo({ left: strip.scrollLeft + offset - 12, behavior: reduceMotion ? 'auto' : 'smooth' });
    }

    const next = new Image();
    next.onload = () => {
      if (ticket !== request) return;
      image.classList.add('is-swapping');
      setTimeout(() => {
        if (ticket !== request) return;
        image.src = thumb.dataset.full;
        image.alt = thumb.dataset.alt;
        image.classList.remove('is-swapping');
      }, reduceMotion ? 0 : 200);
    };
    next.src = thumb.dataset.full;
  };

  thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => show(i)));
  gallery.querySelector('[data-gallery-prev]').addEventListener('click', () => show(current - 1));
  gallery.querySelector('[data-gallery-next]').addEventListener('click', () => show(current + 1));
  gallery.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(current + (event.key === 'ArrowRight' ? 1 : -1));
  });
});
