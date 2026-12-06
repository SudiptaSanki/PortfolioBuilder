/* Meridian Optics — journal
   3D page-turn book with drag, keys and buttons, plus the liquid pour rail. */
(function () {
  'use strict';

  var book = document.getElementById('book');
  var leftPage = document.getElementById('pageLeft');
  var rightPage = document.getElementById('pageRight');
  var countEl = document.getElementById('bookCount');
  var prevBtn = document.getElementById('bookPrev');
  var nextBtn = document.getElementById('bookNext');
  var source = document.getElementById('bookSource');
  if (!book || !source) return;

  var pages = Array.prototype.map.call(source.querySelectorAll('.pg'), function (a) { return a.innerHTML; });
  var total = pages.length;
  var spreadCount = Math.ceil(total / 2);
  var s = 0, p = 0;
  var turning = false;
  var sheet = null, dir = null, progress = 0;

  function mobile() { return window.matchMedia('(max-width:1060px)').matches; }
  function pageHTML(i) {
    if (i < 0 || i >= total) return '';
    return '<div class="pg">' + pages[i] + '</div>';
  }

  function render() {
    if (mobile()) {
      leftPage.innerHTML = '';
      rightPage.innerHTML = pageHTML(p);
      countEl.innerHTML = '<b>Page ' + (p + 1) + '</b> / ' + total;
    } else {
      leftPage.innerHTML = pageHTML(2 * s);
      rightPage.innerHTML = pageHTML(2 * s + 1);
      countEl.innerHTML = '<b>Spread ' + (s + 1) + '</b> / ' + spreadCount +
        ' · pp. ' + (2 * s + 1) + '–' + Math.min(2 * s + 2, total);
    }
    var first = mobile() ? p === 0 : s === 0;
    var last = mobile() ? p >= total - 1 : s >= spreadCount - 1;
    prevBtn.disabled = first;
    nextBtn.disabled = last;
  }

  function buildSheet(direction, fromIndex, toIndex) {
    var el = document.createElement('div');
    el.className = 'book__sheet' + (direction === 'prev' ? ' is-prev' : '');
    el.setAttribute('aria-hidden', 'true');
    var front = document.createElement('div');
    front.className = 'sheet-face sheet-face--front';
    front.innerHTML = pageHTML(fromIndex) + '<span class="book__edge"></span>';
    var back = document.createElement('div');
    back.className = 'sheet-face sheet-face--back';
    back.innerHTML = pageHTML(toIndex) + '<span class="book__edge"></span>';
    var shade = document.createElement('div');
    shade.className = 'sheet-shade';
    el.appendChild(front);
    el.appendChild(back);
    book.appendChild(el);
    return el;
  }

  function setProgress(pr) {
    progress = Math.max(0, Math.min(1, pr));
    var deg = dir === 'next' ? -progress * 180 : progress * 180;
    sheet.style.transform = 'rotateY(' + deg.toFixed(2) + 'deg)';
    var shade = sheet.querySelector('.sheet-shade');
    if (shade) shade.style.opacity = (progress * 0.3).toFixed(3);
  }

  function beginTurn(direction) {
    if (turning) return false;
    if (direction === 'next' && (mobile() ? p >= total - 1 : s >= spreadCount - 1)) return false;
    if (direction === 'prev' && (mobile() ? p <= 0 : s <= 0)) return false;
    dir = direction;
    turning = true;
    if (mobile()) {
      var target = direction === 'next' ? p + 1 : p - 1;
      sheet = buildSheet(direction, p, target);
      rightPage.innerHTML = pageHTML(target);
    } else if (direction === 'next') {
      sheet = buildSheet('next', 2 * s + 1, 2 * s + 2);
      rightPage.innerHTML = pageHTML(2 * s + 3);
    } else {
      sheet = buildSheet('prev', 2 * s, 2 * s - 1);
      leftPage.innerHTML = pageHTML(2 * s - 2);
    }
    setProgress(0);
    return true;
  }

  function clearSheet() {
    if (sheet && sheet.parentNode) sheet.parentNode.removeChild(sheet);
    sheet = null;
    turning = false;
    dir = null;
    progress = 0;
  }

  function commit() {
    if (dir === 'next') {
      if (mobile()) p = Math.min(total - 1, p + 1); else s = Math.min(spreadCount - 1, s + 1);
    } else {
      if (mobile()) p = Math.max(0, p - 1); else s = Math.max(0, s - 1);
    }
    clearSheet();
    render();
  }

  function animateTo(pr, done) {
    if (!sheet) return;
    sheet.style.transition = 'transform .8s cubic-bezier(.26,.72,.18,1)';
    var shade = sheet.querySelector('.sheet-shade');
    if (shade) shade.style.transition = 'opacity .8s linear';
    requestAnimationFrame(function () { requestAnimationFrame(function () { setProgress(pr); }); });
    setTimeout(function () {
      if (sheet) {
        sheet.style.transition = '';
        if (shade) shade.style.transition = '';
        if (done) done();
      }
    }, 820);
  }

  function turn(direction) {
    if (!beginTurn(direction)) return;
    animateTo(1, commit);
  }

  prevBtn.addEventListener('click', function () { turn('prev'); });
  nextBtn.addEventListener('click', function () { turn('next'); });

  book.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); turn('next'); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); turn('prev'); }
    else if (e.key === 'Home') { e.preventDefault(); if (!turning) { if (mobile()) p = 0; else s = 0; render(); } }
    else if (e.key === 'End') { e.preventDefault(); if (!turning) { if (mobile()) p = total - 1; else s = spreadCount - 1; render(); } }
  });

  /* drag */
  var down = null, dragDir = null, pageW = 0, lastX = 0, lastT = 0, velocity = 0, suppressClick = false;

  book.addEventListener('pointerdown', function (e) {
    if (turning || e.button > 0) return;
    if (e.target.closest('a, button')) return;
    down = { x: e.clientX, y: e.clientY, t: performance.now() };
    dragDir = null;
    pageW = book.clientWidth / (mobile() ? 1 : 2);
    lastX = e.clientX;
    lastT = down.t;
    velocity = 0;
  });

  window.addEventListener('pointermove', function (e) {
    if (!down) return;
    var dx = e.clientX - down.x;
    var dy = e.clientY - down.y;
    if (!dragDir) {
      if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy)) return;
      var want = dx < 0 ? 'next' : 'prev';
      if (!beginTurn(want)) { down = null; return; }
      dragDir = want;
      book.style.cursor = 'grabbing';
    }
    var now = performance.now();
    if (now - lastT > 12) {
      velocity = (e.clientX - lastX) / (now - lastT);
      lastX = e.clientX;
      lastT = now;
    }
    var travel = dragDir === 'next' ? -dx : dx;
    setProgress(travel / pageW);
    if (e.cancelable) e.preventDefault();
  }, { passive: false });

  function release() {
    if (!down) return;
    var started = dragDir;
    suppressClick = !!started;
    down = null;
    book.style.cursor = '';
    if (!started) return;
    var fast = Math.abs(velocity) > 0.55;
    var complete = progress > 0.34 || (fast && progress > 0.08);
    dragDir = null;
    if (complete) animateTo(1, commit);
    else {
      animateTo(0, function () {
        clearSheet();
        render();
      });
    }
  }
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);

  /* click zones */
  book.addEventListener('click', function (e) {
    var suppress = suppressClick;
    suppressClick = false;
    if (turning || suppress) return;
    if (e.target.closest('a, button')) return;
    var r = book.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width;
    if (x > 0.52) turn('next');
    else if (x < 0.48) turn('prev');
  });

  /* mobile: one page at a time, keep the position sensible on resize */
  var wasMobile = mobile();
  window.addEventListener('resize', function () {
    var nowMobile = mobile();
    if (nowMobile !== wasMobile) {
      if (nowMobile) p = Math.min(total - 1, 2 * s);
      else s = Math.min(spreadCount - 1, Math.floor(p / 2));
      wasMobile = nowMobile;
      clearSheet();
      render();
    }
  });

  render();

  /* ---------- pour rail ---------- */
  var body = document.getElementById('journalBody');
  var fill = document.getElementById('pourFill');
  var pct = document.getElementById('pourPct');
  if (body && fill) {
    var updatePour = function () {
      var r = body.getBoundingClientRect();
      var vh = window.innerHeight;
      var start = vh * 0.62;
      var span = Math.max(1, r.height - vh * 0.3);
      var v = Math.max(0, Math.min(1, (start - r.top) / span));
      fill.style.height = (v * 100).toFixed(2) + '%';
      pct.textContent = Math.round(v * 100) + '%';
    };
    window.addEventListener('scroll', updatePour, { passive: true });
    window.addEventListener('resize', updatePour);
    updatePour();
  }
})();
