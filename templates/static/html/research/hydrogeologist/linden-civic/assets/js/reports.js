/* Linden Civic Observatory — dossier rail.
   Keeps the plate index in step with whichever sheet is pinned. */

(function () {
  var rail = document.getElementById('plateIndex');
  var deck = document.getElementById('deck');
  if (!rail || !deck) return;

  var links = Array.prototype.slice.call(rail.querySelectorAll('a'));
  var plates = Array.prototype.slice.call(deck.querySelectorAll('.plate'));
  var head = document.querySelector('.site-head');

  function activate(n) {
    links.forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('data-p') === String(n));
    });
  }

  function onScroll() {
    var passed = window.scrollY + (head ? head.offsetHeight : 72) + 80;
    var best = 1;
    plates.forEach(function (p, i) {
      if (p.offsetTop <= passed) best = i + 1;
    });
    activate(best);
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      onScroll();
      ticking = false;
    });
  }, { passive: true });

  rail.addEventListener('mouseenter', function () { rail.classList.add('show-labels'); });
  rail.addEventListener('mouseleave', function () { rail.classList.remove('show-labels'); });
  rail.addEventListener('focusin', function () { rail.classList.add('show-labels'); });
  rail.addEventListener('focusout', function () { rail.classList.remove('show-labels'); });

  links.forEach(function (a) {
    a.addEventListener('click', function () {
      activate(parseInt(a.getAttribute('data-p'), 10));
    });
  });

  onScroll();
})();
