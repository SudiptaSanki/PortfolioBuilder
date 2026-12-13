/* Morita Kiln & Ceramics — home page extras */
(function () {
  'use strict';
  var list = document.querySelector('[data-firing-list]');
  var FIRINGS = window.MORITA_FIRINGS;
  if (!list || !FIRINGS) return;

  list.innerHTML = FIRINGS.map(function (f) {
    var month = (f.to.match(/[A-Za-z]{3}/) || [''])[0].toUpperCase();
    var date = (f.from.length === 1 ? '0' + f.from : f.from) + ' ' + month;
    return '' +
      '<div class="firing-row" data-past="' + (f.past ? 'true' : 'false') + '">' +
        '<span class="f-date">' + date + '</span>' +
        '<span class="f-name">' + f.label + '<small>' + f.detail + '</small></span>' +
        '<span class="f-state">' + f.state + '</span>' +
      '</div>';
  }).join('');
})();
