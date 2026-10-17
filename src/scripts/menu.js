const root = document.documentElement;
const btn = document.getElementById('menu-toggle');
const set = (open) => {
  root.classList.toggle('menu-open', open);
  btn?.setAttribute('aria-expanded', String(open));
};
btn?.addEventListener('click', () => set(!root.classList.contains('menu-open')));
document.querySelectorAll('.menu-panel a').forEach((a) => a.addEventListener('click', () => set(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
window.matchMedia('(min-width: 769px)').addEventListener('change', (e) => { if (e.matches) set(false); });
