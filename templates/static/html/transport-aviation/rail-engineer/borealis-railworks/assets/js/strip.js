/* Borealis Railworks — pinned grade strip: vertical scroll walks the five
   sections of the Nordfjell climb horizontally. */

const section = document.querySelector('[data-strip]');

if (section) {
  const track = section.querySelector('[data-track]');
  const count = section.querySelector('[data-count]');
  const total = section.querySelector('[data-count-total]');
  const viewport = section.querySelector('[data-viewport]');
  let queued = false;

  function update() {
    queued = false;
    const outer = section.offsetHeight - window.innerHeight;
    const rect = section.getBoundingClientRect();
    const p = outer > 0 ? Math.min(1, Math.max(0, -rect.top / outer)) : 0;

    const max = Math.max(0, track.scrollWidth - viewport.clientWidth);
    track.style.transform = `translate3d(${-max * p}px, 0, 0)`;

    const n = Number(total?.dataset.countTotal || 5);
    const index = Math.min(n, Math.max(1, Math.round(p * (n - 1)) + 1));
    if (count) count.textContent = String(index).padStart(2, '0');
    const bar = section.querySelector('[data-count-bar]');
    if (bar) bar.style.setProperty('--p', `${(p * 100).toFixed(1)}%`);
  }

  function onScroll() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}
