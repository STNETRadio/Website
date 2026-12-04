document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger-btn');
  const header = document.querySelector('header');
  if (!hamburger || !header) return;

  const nav = header.querySelector('nav');
  if (nav && !nav.id) nav.id = 'site-nav-menu';
  if (nav) hamburger.setAttribute('aria-controls', nav.id);
  hamburger.setAttribute('aria-expanded', 'false');

  const setOpen = (open) => {
    header.classList.toggle('mobile-nav-open', open);
    hamburger.setAttribute('aria-expanded', String(open));
  };

  hamburger.addEventListener('click', () => setOpen(!header.classList.contains('mobile-nav-open')));

  // Close on outside tap, link tap, Escape, or when the layout switches to desktop.
  document.addEventListener('click', (e) => {
    if (header.classList.contains('mobile-nav-open') && !header.contains(e.target)) setOpen(false);
  });
  if (nav) nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('mobile-nav-open')) { setOpen(false); hamburger.focus(); }
  });
  window.matchMedia('(min-width: 701px)').addEventListener('change', (m) => { if (m.matches) setOpen(false); });
});
