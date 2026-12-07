// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.classList.toggle('is-open', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// Signature slider arrows
const slider = document.getElementById('slider');
const step = () => Math.max(slider.clientWidth * 0.7, 260);
document.getElementById('next').addEventListener('click', () => slider.scrollBy({ left: step(), behavior: 'smooth' }));
document.getElementById('prev').addEventListener('click', () => slider.scrollBy({ left: -step(), behavior: 'smooth' }));
slider.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') slider.scrollBy({ left: step(), behavior: 'smooth' });
  if (e.key === 'ArrowLeft') slider.scrollBy({ left: -step(), behavior: 'smooth' });
});

// Only one accordion item open at a time
const items = document.querySelectorAll('.accordion details');
items.forEach(d => d.addEventListener('toggle', () => {
  if (d.open) items.forEach(o => { if (o !== d) o.open = false; });
}));
