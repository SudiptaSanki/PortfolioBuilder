/* ==========================================================================
   MAISON VERBENA — salon.js
   FAQ accordion + private blending salon modal:
   date validation (past / same-day / Sunday–Monday closing / 90-day window).
   ========================================================================== */
(function () {
  'use strict';

  var TIERS = { decouverte: 'Découverte', composition: 'Composition', signature: 'Signature' };

  function pad(n) { return String(n).padStart(2, '0'); }
  function isoDate(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function longDate(dt) {
    try {
      return cap(new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(dt));
    } catch (e) {
      return dt.toLocaleDateString('fr-FR');
    }
  }
  function parseDate(value) {
    if (!value) return null;
    var p = String(value).split('-');
    if (p.length !== 3) return null;
    var y = parseInt(p[0], 10), m = parseInt(p[1], 10), d = parseInt(p[2], 10);
    if (!y || !m || !d) return null;
    var dt = new Date(y, m - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
    return dt;
  }

  /* ---------- FAQ accordion ---------- */
  function initAccordion() {
    var acc = document.getElementById('accordion');
    if (!acc) return;
    var qs = Array.prototype.slice.call(acc.querySelectorAll('.acc-q'));
    qs.forEach(function (q) {
      q.addEventListener('click', function () {
        var open = q.getAttribute('aria-expanded') === 'true';
        qs.forEach(function (other) {
          var panel = document.getElementById(other.getAttribute('aria-controls'));
          var isOpen = other === q && !open;
          other.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          if (panel) panel.hidden = !isOpen;
        });
      });
    });
  }

  /* ---------- Modal ---------- */
  function initModal() {
    var backdrop = document.getElementById('salonModal');
    if (!backdrop) return;
    var modal = backdrop.querySelector('.modal');
    var formView = document.getElementById('salonFormView');
    var successView = document.getElementById('salonSuccess');
    var form = document.getElementById('salonForm');
    var closeBtn = document.getElementById('salonClose');
    var cancelBtn = document.getElementById('salonCancel');
    var successClose = document.getElementById('successClose');
    var successAgain = document.getElementById('successAgain');
    var summary = document.getElementById('formSummary');

    var sNom = document.getElementById('sNom');
    var sEmail = document.getElementById('sEmail');
    var sDate = document.getElementById('sDate');
    var sHeure = document.getElementById('sHeure');
    var sFormule = document.getElementById('sFormule');
    var sInvites = document.getElementById('sInvites');
    var sNotes = document.getElementById('sNotes');
    var errNom = document.getElementById('errNom');
    var errEmail = document.getElementById('errEmail');
    var errDate = document.getElementById('errDate');
    var errHeure = document.getElementById('errHeure');
    var successText = document.getElementById('successText');
    var successRecap = document.getElementById('successRecap');
    var successRef = document.getElementById('successRef');

    var lastFocus = null;
    var isOpen = false;

    function setBounds() {
      var today = new Date(); today.setHours(0, 0, 0, 0);
      var min = new Date(today); min.setDate(min.getDate() + 1);
      var max = new Date(today); max.setDate(max.getDate() + 90);
      sDate.min = isoDate(min);
      sDate.max = isoDate(max);
    }

    function err(input, errEl, msg) {
      if (msg) {
        input.setAttribute('aria-invalid', 'true');
        errEl.textContent = msg;
      } else {
        input.removeAttribute('aria-invalid');
        errEl.textContent = '';
      }
    }
    function clearErrors() {
      err(sNom, errNom, '');
      err(sEmail, errEmail, '');
      err(sDate, errDate, '');
      err(sHeure, errHeure, '');
    }

    function updateSummary() {
      if (!summary) return;
      var dt = parseDate(sDate.value);
      var h = sHeure.value;
      if (dt && h && dt.getDay() !== 0 && dt.getDay() !== 1) {
        var text = sHeure.options[sHeure.selectedIndex].text;
        summary.textContent = 'Créneau demandé : ' + longDate(dt) + ' à ' + text + ' — formule ' + TIERS[sFormule.value] + ', ' + sInvites.options[sInvites.selectedIndex].text.toLowerCase() + '.';
      } else if (dt && (dt.getDay() === 0 || dt.getDay() === 1)) {
        summary.textContent = 'La maison est fermée ce jour-là — choisissez un mardi, mercredi, jeudi, vendredi ou samedi.';
      } else if (dt) {
        summary.textContent = longDate(dt) + ' — choisissez encore un créneau horaire.';
      } else {
        summary.textContent = '';
      }
    }

    function resetToForm() {
      successView.hidden = true;
      formView.hidden = false;
      form.reset();
      sFormule.value = 'composition';
      clearErrors();
      setBounds();
      updateSummary();
    }

    function getFocusable() {
      return Array.prototype.filter.call(
        modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'),
        function (el) { return el.offsetParent !== null && !el.closest('[hidden]'); }
      );
    }

    function open(trigger, tier) {
      lastFocus = trigger || document.activeElement;
      if (!successView.hidden) resetToForm();
      clearErrors();
      setBounds();
      if (tier && TIERS[tier]) sFormule.value = tier;
      updateSummary();
      backdrop.hidden = false;
      document.body.classList.add('modal-open');
      isOpen = true;
      var target = tier ? sNom : (formView.hidden ? successClose : sNom);
      setTimeout(function () { if (target) target.focus(); }, 30);
    }

    function close() {
      if (!isOpen) return;
      backdrop.hidden = true;
      document.body.classList.remove('modal-open');
      isOpen = false;
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    document.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-open-salon]');
      if (opener) {
        e.preventDefault();
        open(opener, opener.getAttribute('data-tier'));
      }
    });

    closeBtn.addEventListener('click', close);
    if (cancelBtn) cancelBtn.addEventListener('click', close);
    successClose.addEventListener('click', close);
    successAgain.addEventListener('click', function () {
      resetToForm();
      sNom.focus();
    });
    backdrop.addEventListener('mousedown', function (e) {
      if (e.target === backdrop) close();
    });

    document.addEventListener('keydown', function (e) {
      if (!isOpen) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'Tab') {
        var list = getFocusable();
        if (!list.length) return;
        var first = list[0], last = list[list.length - 1];
        if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
          e.preventDefault(); first.focus();
        }
      }
    });

    [sDate, sHeure, sFormule, sInvites].forEach(function (field) {
      field.addEventListener('change', function () {
        if (field === sDate || field === sHeure) err(field, field === sDate ? errDate : errHeure, '');
        updateSummary();
      });
    });

    function validate() {
      var ok = true;
      var firstBad = null;
      function fail(input, errEl, msg) { ok = false; err(input, errEl, msg); if (!firstBad) firstBad = input; }

      if (!sNom.value.trim()) fail(sNom, errNom, 'Indiquez votre nom pour le carnet du salon.');
      else if (sNom.value.trim().length < 2) fail(sNom, errNom, 'Le nom semble trop court — indiquez au moins deux lettres.');
      else err(sNom, errNom, '');

      var ev = sEmail.value.trim();
      if (!ev) fail(sEmail, errEmail, 'Indiquez un courriel pour recevoir la confirmation.');
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ev)) fail(sEmail, errEmail, 'Cette adresse de courriel ne semble pas valide.');
      else err(sEmail, errEmail, '');

      var dv = sDate.value;
      if (!dv) {
        fail(sDate, errDate, 'Choisissez une date de séance.');
      } else {
        var dt = parseDate(dv);
        var today = new Date(); today.setHours(0, 0, 0, 0);
        if (!dt) {
          fail(sDate, errDate, 'Cette date n\'est pas valide.');
        } else if (dt < today) {
          fail(sDate, errDate, 'Cette date est passée — choisissez un jour à venir.');
        } else if (dt.getTime() === today.getTime()) {
          fail(sDate, errDate, 'Les séances se réservent au moins la veille — choisissez une date à partir de demain.');
        } else if (dt.getDay() === 0 || dt.getDay() === 1) {
          fail(sDate, errDate, 'La maison est fermée le dimanche et le lundi. Choisissez un mardi, mercredi, jeudi, vendredi ou samedi.');
        } else {
          var max = new Date(today); max.setDate(max.getDate() + 90);
          if (dt > max) fail(sDate, errDate, 'Les séances sont ouvertes 90 jours à l\'avance — choisissez une date plus proche.');
          else err(sDate, errDate, '');
        }
      }

      if (!sHeure.value) fail(sHeure, errHeure, 'Choisissez un créneau horaire.');
      else err(sHeure, errHeure, '');

      return { ok: ok, firstBad: firstBad };
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var res = validate();
      if (!res.ok) {
        if (res.firstBad) res.firstBad.focus();
        return;
      }
      var dt = parseDate(sDate.value);
      var ref = 'VS-' + String(new Date().getFullYear()).slice(2) + '-' + String(Math.floor(1000 + Math.random() * 9000));
      var nom = sNom.value.trim();
      var heureText = sHeure.options[sHeure.selectedIndex].text;
      var formuleText = sFormule.options[sFormule.selectedIndex].text;
      var invitesText = sInvites.options[sInvites.selectedIndex].text;
      var email = sEmail.value.trim();
      var notes = sNotes.value.trim();

      var rows = [
        ['Nom', nom], ['Courriel', email],
        ['Date', longDate(dt)], ['Heure', heureText],
        ['Formule', formuleText], ['Invités', invitesText]
      ];
      if (notes) rows.push(['Notes olfactives', notes]);
      successRecap.innerHTML = rows.map(function (r, i) {
        var wide = (i === 1 || r[0] === 'Formule' || r[0] === 'Notes olfactives') ? ' class="wide"' : '';
        return '<div' + wide + '><dt>' + r[0] + '</dt><dd>' + r[1].replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</dd></div>';
      }).join('');
      successRef.textContent = ref;
      successText.textContent = 'Merci ' + nom.split(' ')[0] + '. Votre demande pour la formule ' + TIERS[sFormule.value] + ' est inscrite au carnet du salon ; un courriel de confirmation part vers ' + email + ' sous 24 h ouvrées.';
      formView.hidden = true;
      successView.hidden = false;
      modal.scrollTop = 0;
      try {
        window.localStorage.setItem('verbena-derniere-demande', JSON.stringify({ ref: ref, nom: nom, date: sDate.value, heure: sHeure.value, formule: sFormule.value }));
      } catch (err2) { /* private mode */ }
      successClose.focus();
      if (window.Verbena && window.Verbena.toast) window.Verbena.toast('Demande de séance enregistrée — ' + ref);
    });

    /* deep-link #reserver opens the modal */
    function maybeOpenFromHash() {
      if (location.hash === '#reserver') open(null, null);
    }
    window.addEventListener('hashchange', maybeOpenFromHash);
    maybeOpenFromHash();
  }

  function boot() {
    initAccordion();
    initModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
