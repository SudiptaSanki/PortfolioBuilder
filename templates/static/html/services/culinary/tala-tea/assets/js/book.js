/* Tala Tea — tasting journal: a two-page spread that turns. */
(function () {
  'use strict';

  var data = (window.TALA && window.TALA.journal) || [];
  var stage = document.getElementById('bookStage');
  var left = document.getElementById('bookLeft');
  var right = document.getElementById('bookRight');
  var turn = document.getElementById('bookTurn');
  var front = document.getElementById('bookFront');
  var back = document.getElementById('bookBack');
  var meta = document.getElementById('bookMeta');
  var prevBtn = document.getElementById('bookPrev');
  var nextBtn = document.getElementById('bookNext');
  if (!stage || !left || !right || !turn || !data.length) return;

  var index = 0;
  var busy = false;
  var mobileMQ = window.matchMedia('(max-width: 720px)');

  function sketch(kind) {
    if (kind === 'bowl') {
      return '<svg viewBox="0 0 200 108" aria-hidden="true">' +
        '<ellipse cx="100" cy="96" rx="54" ry="6" fill="#14261C" opacity="0.08"/>' +
        '<path d="M32 42c2 30 30 48 68 48s66-18 68-48Z" fill="#F7FAF3" stroke="#A9BCA4" stroke-width="1.3"/>' +
        '<ellipse cx="100" cy="42" rx="68" ry="13" fill="#E8EFE1" stroke="#A9BCA4" stroke-width="1.3"/>' +
        '<ellipse cx="100" cy="43" rx="56" ry="9" fill="#8C9A6A" opacity="0.85"/>' +
        '<path d="M40 76c14 10 106 10 120 0" fill="none" stroke="#BFCDB8" stroke-width="1"/>' +
        '</svg>';
    }
    return '<svg viewBox="0 0 200 108" aria-hidden="true">' +
      '<ellipse cx="100" cy="96" rx="38" ry="6" fill="#14261C" opacity="0.08"/>' +
      '<path d="M62 34h76l-5 34c-2 13-14 20-33 20s-31-7-33-20Z" fill="#F7FAF3" stroke="#A9BCA4" stroke-width="1.3"/>' +
      '<ellipse cx="100" cy="34" rx="38" ry="9" fill="#E8EFE1" stroke="#A9BCA4" stroke-width="1.3"/>' +
      '<ellipse cx="100" cy="35" rx="30" ry="6" fill="#8FA36A" opacity="0.9"/>' +
      '<path d="M78 88c8 6 36 6 44 0" fill="none" stroke="#BFCDB8" stroke-width="1"/>' +
      '</svg>';
  }

  function entry(e, pageNo) {
    if (!e) return '';
    return '<article class="entry">' +
      '<p class="entry__date"><span>' + e.date + '</span><b>' + e.tag + '</b></p>' +
      '<h3 class="entry__title">' + e.title + '</h3>' +
      '<p class="entry__text">' + e.text + '</p>' +
      '<div class="entry__sketch">' + sketch(e.art) + '</div>' +
      '</article>' +
      '<span class="page-no">' + pageNo + '</span>';
  }

  function paint(i) {
    left.innerHTML = entry(data[i].left, i * 2 + 1);
    right.innerHTML = entry(data[i].right, i * 2 + 2);
    meta.innerHTML = 'Spread <b>0' + (i + 1) + '</b> / 0' + data.length;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === data.length - 1;
    stage.setAttribute('aria-label', 'Journal spread ' + (i + 1) + ' of ' + data.length + ': ' + data[i].left.title + ', and ' + data[i].right.title + '.');
  }

  function forward() {
    if (busy || index >= data.length - 1) return;
    if (mobileMQ.matches) { index += 1; paint(index); return; }
    busy = true;
    var n = index + 1;
    front.innerHTML = entry(data[index].right, index * 2 + 2);
    back.innerHTML = entry(data[n].left, n * 2 + 1);
    turn.style.transition = 'none';
    turn.className = 'book__turn is-active is-fwd';
    void turn.offsetWidth;
    turn.style.transition = '';
    requestAnimationFrame(function () { turn.classList.add('is-on'); });

    setTimeout(function () {
      right.innerHTML = entry(data[n].right, n * 2 + 2);
    }, 380);

    setTimeout(function () {
      index = n;
      left.innerHTML = entry(data[n].left, n * 2 + 1);
      right.innerHTML = entry(data[n].right, n * 2 + 2);
      turn.className = 'book__turn';
      busy = false;
      paintMeta();
    }, 950);
  }

  function backward() {
    if (busy || index === 0) return;
    if (mobileMQ.matches) { index -= 1; paint(index); return; }
    busy = true;
    var n = index - 1;
    back.innerHTML = entry(data[index].left, index * 2 + 1);
    front.innerHTML = entry(data[n].right, n * 2 + 2);
    turn.style.transition = 'none';
    turn.className = 'book__turn is-active is-back';
    void turn.offsetWidth;
    turn.style.transition = '';
    left.innerHTML = entry(data[n].left, n * 2 + 1);
    requestAnimationFrame(function () { turn.classList.add('is-on'); });

    setTimeout(function () {
      index = n;
      left.innerHTML = entry(data[n].left, n * 2 + 1);
      right.innerHTML = entry(data[n].right, n * 2 + 2);
      turn.className = 'book__turn';
      busy = false;
      paintMeta();
    }, 950);
  }

  function paintMeta() {
    meta.innerHTML = 'Spread <b>0' + (index + 1) + '</b> / 0' + data.length;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === data.length - 1;
    stage.setAttribute('aria-label', 'Journal spread ' + (index + 1) + ' of ' + data.length + ': ' + data[index].left.title + ', and ' + data[index].right.title + '.');
  }

  prevBtn.addEventListener('click', backward);
  nextBtn.addEventListener('click', forward);

  stage.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); forward(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); backward(); }
  });

  paint(0);
})();
