/* Arden Maglev — pinned corridor strip: vertical scroll drives a horizontal
   walk through the five guideway sections. */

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

    const index = Math.min(
      Number(total?.dataset.countTotal || 5),
      Math.max(1, Math.round(p * (Number(total?.dataset.countTotal || 5) - 1)) + 1)
    );
    if (count) count.textContent = String(index).padStart(2, '0');
    section.style.setProperty('--p', `${(p * 100).toFixed(1)}%`);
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
