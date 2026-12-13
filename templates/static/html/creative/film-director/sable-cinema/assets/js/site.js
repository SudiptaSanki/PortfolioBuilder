// Shared shell: menu drawer, reveal on scroll, small housekeeping.
const burger = document.querySelector('.burger');
const drawer = document.getElementById('drawer');
const backdrop = document.querySelector('.drawer-back');
const drawerClose = document.querySelector('.drawer-close');
let lastFocus = null;

function openDrawer() {
  if (!drawer) return;
  lastFocus = document.activeElement;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  backdrop.classList.add('open');
  burger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  const first = drawer.querySelector('a, button');
  if (first) setTimeout(() => first.focus({ preventScroll: true }), 60);
}

function closeDrawer() {
  if (!drawer) return;
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  backdrop.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

burger?.addEventListener('click', () => {
  drawer.classList.contains('open') ? closeDrawer() : openDrawer();
});
backdrop?.addEventListener('click', closeDrawer);
drawerClose?.addEventListener('click', closeDrawer);
drawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && drawer?.classList.contains('open')) closeDrawer();
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 960 && drawer?.classList.contains('open')) closeDrawer();
});

// Footer year
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

// Reveal sections once, without making the page depend on JS for layout.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const targets = document.querySelectorAll('[data-reveal]');
if (targets.length && !reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  targets.forEach((t) => io.observe(t));
} else {
  targets.forEach((t) => t.classList.add('in'));
}
