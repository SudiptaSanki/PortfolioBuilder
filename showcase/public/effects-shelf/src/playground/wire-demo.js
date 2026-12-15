/* Wiring for the hand-built pieces that need real interaction: drawers,
   accordions, tabs, drag handles, counters, canvases. Called once per
   mounted instance with that instance's root element. */
export function wireCurated(id, root) {
  function q(sel) { return root.querySelector(sel); }
  function qa(sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function toggleOn(btnSel, rootSel) {
    var btn = q(btnSel);
    if (!btn) return;
    btn.addEventListener("click", function () {
      var r = btn.closest(rootSel);
      var open = r.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  }
  switch (id) {
    case "nav-drawer": toggleOn(".nv-drawer-btn", ".nv-drawer"); break;
    case "menu-classic": toggleOn(".mm-classic-btn", ".mm-classic"); break;
    case "menu-overlay":
      q(".mm-overlay-btn").addEventListener("click", function () { q(".mm-overlay").classList.add("open"); });
      q(".mm-overlay-close").addEventListener("click", function () { q(".mm-overlay").classList.remove("open"); });
      break;
    case "menu-drawer":
      q(".mm-side-btn").addEventListener("click", function () { q(".mm-side").classList.add("open"); });
      q(".mm-side-scrim").addEventListener("click", function () { q(".mm-side").classList.remove("open"); });
      break;
    case "menu-sheet":
      q(".mm-sheet-open").addEventListener("click", function () { q(".mm-sheet").classList.add("open"); });
      q(".mm-sheet-scrim").addEventListener("click", function () { q(".mm-sheet").classList.remove("open"); });
      break;
    case "bottom-tabs":
      qa(".bb-tabs-bar button").forEach(function (btn) {
        btn.addEventListener("click", function () {
          qa(".bb-tabs-bar button").forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
        });
      });
      break;
    case "bottom-action":
      qa(".bb-action-bar button:not(.bb-action-fab)").forEach(function (btn) {
        btn.addEventListener("click", function () {
          qa(".bb-action-bar button").forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
        });
      });
      break;
    case "btn-loading":
      q(".bt-load").addEventListener("click", function () {
        var btn = this;
        if (btn.disabled) return;
        btn.disabled = true;
        btn.innerHTML = '<span class="bt-load-spin"></span> Placing…';
        setTimeout(function () {
          btn.innerHTML = "✓ Order placed";
          setTimeout(function () {
            btn.innerHTML = '<span class="bt-load-label">Place order</span>';
            btn.disabled = false;
          }, 1600);
        }, 1400);
      });
      break;
    case "btn-group":
      qa(".bt-seg button").forEach(function (btn) {
        btn.addEventListener("click", function () {
          qa(".bt-seg button").forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
        });
      });
      break;
    case "more-toast":
      var timer = null;
      q(".mp-toast-btn").addEventListener("click", function () {
        var msg = q(".mp-toast-msg");
        msg.classList.add("show");
        clearTimeout(timer);
        timer = setTimeout(function () { msg.classList.remove("show"); }, 2200);
      });
      break;
    case "form-range":
      var fr = q(".fm-range-input"), fo = q(".fm-range-out");
      fr.addEventListener("input", function () { fo.textContent = "₹" + Number(fr.value).toLocaleString("en-IN"); });
      break;
    case "form-rating":
      var stars = qa(".fm-rating-stars button"), msg = q(".fm-rating-msg");
      var words = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];
      stars.forEach(function (star) {
        star.addEventListener("click", function () {
          var v = Number(star.dataset.v);
          stars.forEach(function (s) { s.classList.toggle("lit", Number(s.dataset.v) <= v); });
          msg.textContent = v + " of 5 — " + words[v];
        });
      });
      break;
    case "tabs-basic":
      var tBtns = qa(".tp-tabs-bar button"), tPanels = qa(".tp-tabs-panel");
      tBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          tBtns.forEach(function (b) { b.classList.remove("active"); });
          tPanels.forEach(function (p) { p.classList.remove("active"); });
          btn.classList.add("active");
          tPanels[Number(btn.dataset.t)].classList.add("active");
        });
      });
      break;
    case "modal-basic":
      var modal = q(".tp-modal");
      q(".tp-modal-open").addEventListener("click", function () { modal.classList.add("open"); });
      q(".tp-modal-cancel").addEventListener("click", function () { modal.classList.remove("open"); });
      q(".tp-modal-confirm").addEventListener("click", function () { modal.classList.remove("open"); });
      q(".tp-modal-veil").addEventListener("click", function (e) { if (e.target === this) modal.classList.remove("open"); });
      break;
    case "dropdown-basic":
      var drop = q(".tp-drop"), dropBtn = q(".tp-drop-btn");
      dropBtn.addEventListener("click", function () {
        var open = drop.classList.toggle("open");
        dropBtn.setAttribute("aria-expanded", open);
      });
      document.addEventListener("click", function (e) {
        if (!drop.isConnected || !dropBtn.isConnected) return;
        if (!drop.contains(e.target)) { drop.classList.remove("open"); dropBtn.setAttribute("aria-expanded", "false"); }
      });
      break;
    case "slider-beforeafter":
      var ba = q(".sl-ba"), baRange = q(".sl-ba-range");
      baRange.addEventListener("input", function () { ba.style.setProperty("--pos", baRange.value + "%"); });
      break;
    case "slider-carousel":
      var track = q(".sl-car-track"), dotsBox = q(".sl-car-dots"), idx = 0, total = track.children.length;
      for (var i = 0; i < total; i++) {
        (function (n) {
          var d = document.createElement("button");
          d.type = "button";
          d.setAttribute("aria-label", "Go to slide " + (n + 1));
          d.addEventListener("click", function () { go(n); });
          dotsBox.appendChild(d);
        })(i);
      }
      function go(n) {
        idx = (n + total) % total;
        track.style.transform = "translateX(-" + idx * 100 + "%)";
        Array.prototype.forEach.call(dotsBox.children, function (b, j) { b.classList.toggle("active", j === idx); });
      }
      q(".sl-car-prev").addEventListener("click", function () { go(idx - 1); });
      q(".sl-car-next").addEventListener("click", function () { go(idx + 1); });
      go(0);
      break;
    case "page-steps":
      var items = qa(".pg-steps-list li"), cur = 2;
      function render() {
        items.forEach(function (li, i2) {
          li.classList.toggle("done", i2 < cur);
          li.classList.toggle("current", i2 === cur);
        });
      }
      q(".pg-steps-next").addEventListener("click", function () { if (cur < items.length - 1) { cur++; render(); } });
      q(".pg-steps-back").addEventListener("click", function () { if (cur > 0) { cur--; render(); } });
      break;
    case "page-pagination":
      qa(".pg-pager button:not(.pg-pager-arrow)").forEach(function (btn) {
        btn.addEventListener("click", function () {
          qa(".pg-pager button").forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
        });
      });
      break;
    case "page-top":
      var box = q(".pg-top-scroll"), topBtn = q(".pg-top-btn");
      box.addEventListener("scroll", function () { topBtn.classList.toggle("show", box.scrollTop > 110); });
      topBtn.addEventListener("click", function () { box.scrollTo({ top: 0, behavior: "smooth" }); });
      break;
    case "nav-pill":
      qa(".nv-pill-links a").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          qa(".nv-pill-links a").forEach(function (x) { x.classList.remove("active"); });
          a.classList.add("active");
        });
      });
      break;
    case "bottom-dock":
      qa(".bb-dock-bar button").forEach(function (btn) {
        btn.addEventListener("click", function () {
          qa(".bb-dock-bar button").forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
        });
      });
      break;
    case "btn-ripple":
      qa(".bt-ripple").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          var rect = btn.getBoundingClientRect();
          var size = Math.max(rect.width, rect.height) * 2;
          var wave = document.createElement("span");
          wave.className = "bt-ripple-wave";
          wave.style.width = wave.style.height = size + "px";
          wave.style.left = (e.clientX - rect.left - size / 2) + "px";
          wave.style.top = (e.clientY - rect.top - size / 2) + "px";
          btn.appendChild(wave);
          setTimeout(function () { wave.remove(); }, 650);
        });
      });
      break;
    case "hover-tilt":
      var tilt = q(".hv-tilt");
      tilt.addEventListener("mousemove", function (e) {
        var r = tilt.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.transform = "perspective(700px) rotateY(" + (x * 14) + "deg) rotateX(" + (-y * 14) + "deg)";
      });
      tilt.addEventListener("mouseleave", function () { tilt.style.transform = ""; });
      break;
    case "more-counter":
      var cNums = qa(".mp-count-grid strong");
      function cRun() {
        cNums.forEach(function (numEl) {
          var target = Number(numEl.dataset.n), t0 = null;
          function step(ts) {
            if (!t0) t0 = ts;
            var p = Math.min((ts - t0) / 1200, 1);
            numEl.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-IN");
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
      }
      var cIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { cRun(); cIO.disconnect(); } });
      }, { threshold: 0.4 });
      cIO.observe(q(".mp-count"));
      q(".mp-count-btn").addEventListener("click", cRun);
      break;
    case "page-progress":
      var progBox = q(".pg-prog-scroll"), progFill = q(".pg-prog-fill");
      progBox.addEventListener("scroll", function () {
        var max = progBox.scrollHeight - progBox.clientHeight;
        progFill.style.width = (max > 0 ? (progBox.scrollTop / max) * 100 : 0) + "%";
      });
      break;

    case "3d-isometric-stack":
      q(".es-iso-wrap").addEventListener("click", function () { this.classList.toggle("open"); });
      break;
    case "3d-flip-dossier":
      q(".es-flip").addEventListener("click", function () {
        var flipped = this.classList.toggle("flipped");
        this.setAttribute("aria-pressed", String(flipped));
      });
      break;
    case "3d-depth-parallax":
      var dScene = q(".es-depth"), dStage = q(".es-depth-stage");
      dScene.addEventListener("mousemove", function (e) {
        var r = dScene.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        dStage.style.transform = "rotateY(" + (x * 18) + "deg) rotateX(" + (-y * 16) + "deg)";
      });
      dScene.addEventListener("mouseleave", function () { dStage.style.transform = ""; });
      break;
    case "3d-cube-dial":
      var cEl = q(".es-cube");
      qa(".es-cube-btns button").forEach(function (btn) {
        btn.addEventListener("click", function () {
          qa(".es-cube-btns button").forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
          cEl.style.transform = "translateZ(-36px) rotateX(" + btn.dataset.a + "deg)";
        });
      });
      break;
    case "canvas-particle-field":
      var nCv = q(".es-cv-net"), nCtx = nCv.getContext("2d");
      var pts = Array.from({ length: 22 }, function () {
        return { x: Math.random() * 320, y: Math.random() * 140, vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.6 };
      });
      var nmx = -99, nmy = -99;
      function parseAcc(el, fb) {
        var s = (getComputedStyle(el).getPropertyValue("--accent") || "").trim() || fb;
        var rm = /^rgb\(\s*(\d+),\s*(\d+),\s*(\d+)/i.exec(s);
        if (rm) return { css: s, rgb: rm[1] + "," + rm[2] + "," + rm[3] };
        var h = s.replace("#", "");
        if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        if (!/^[0-9a-f]{6}$/i.test(h)) h = fb.replace("#", "");
        return { css: "#" + h, rgb: parseInt(h.slice(0, 2), 16) + "," + parseInt(h.slice(2, 4), 16) + "," + parseInt(h.slice(4, 6), 16) };
      }
      nCv.addEventListener("mousemove", function (e) {
        var r = nCv.getBoundingClientRect();
        nmx = (e.clientX - r.left) * (320 / r.width);
        nmy = (e.clientY - r.top) * (140 / r.height);
      });
      nCv.addEventListener("mouseleave", function () { nmx = -99; nmy = -99; });
      (function tickNet() {
        if (!nCv.isConnected) return;
        var acc = parseAcc(root, "#60a5fa");
        var spd = parseFloat(getComputedStyle(root).getPropertyValue("--speed-factor")); spd = isFinite(spd) && spd > 0 ? spd : 1;
        var gf = parseFloat(getComputedStyle(root).getPropertyValue("--glow-factor")); gf = isFinite(gf) ? Math.max(0.15, Math.min(1.6, gf)) : 1;
        nCtx.clearRect(0, 0, 320, 140);
        pts.forEach(function (p) {
          p.x += p.vx * spd; p.y += p.vy * spd;
          if (p.x < 0 || p.x > 320) p.vx *= -1;
          if (p.y < 0 || p.y > 140) p.vy *= -1;
          var dx = p.x - nmx, dy = p.y - nmy, d = Math.hypot(dx, dy);
          if (d < 65 && d > 1) { p.x += (dx / d) * 1.4 * spd; p.y += (dy / d) * 1.4 * spd; }
          nCtx.fillStyle = acc.css; nCtx.beginPath(); nCtx.arc(p.x, p.y, 2, 0, Math.PI * 2); nCtx.fill();
        });
        for (var i = 0; i < pts.length; i++) for (var j = i + 1; j < pts.length; j++) {
          var dist = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (dist < 68) {
            nCtx.strokeStyle = "rgba(" + acc.rgb + "," + Math.min(1, (1 - dist / 68) * 0.55 * gf).toFixed(3) + ")";
            nCtx.beginPath(); nCtx.moveTo(pts[i].x, pts[i].y); nCtx.lineTo(pts[j].x, pts[j].y); nCtx.stroke();
          }
        }
        requestAnimationFrame(tickNet);
      })();
      break;
    case "canvas-wave-oscilloscope":
      var oCv = q(".es-osc-cv"), oCtx = oCv.getContext("2d"), oRng = q(".es-osc-rng"), ot = 0;
      (function drawOsc() {
        if (!oCv.isConnected) return;
        var freq = Number(oRng.value);
        var cs = getComputedStyle(root);
        var oCol = (cs.getPropertyValue("--accent") || "").trim() || "#60a5fa";
        var spd = parseFloat(cs.getPropertyValue("--speed-factor")); spd = isFinite(spd) && spd > 0 ? spd : 1;
        oCtx.clearRect(0, 0, 320, 104);
        oCtx.strokeStyle = oCol; oCtx.lineWidth = 2; oCtx.beginPath();
        for (var x = 0; x <= 320; x += 3) {
          var y = 52 + Math.sin(x * 0.025 * freq + ot) * 24 * Math.sin(x / 320 * Math.PI);
          x === 0 ? oCtx.moveTo(x, y) : oCtx.lineTo(x, y);
        }
        oCtx.stroke(); ot += 0.06 * spd; requestAnimationFrame(drawOsc);
      })();
      break;
    case "canvas-kaleido-grid":
      var rCv = q(".es-rose-cv"), rCtx = rCv.getContext("2d"), twist = 0.25;
      function renderRose() {
        if (!rCv.isConnected) return;
        var rCol = (getComputedStyle(root).getPropertyValue("--accent") || "").trim() || "#1d4ed8";
        rCtx.clearRect(0, 0, 220, 136);
        rCtx.save(); rCtx.translate(110, 68);
        for (var i = 0; i < 12; i++) {
          rCtx.rotate((Math.PI * 2) / 12);
          rCtx.beginPath();
          rCtx.ellipse(26, 0, 22, 8 + twist * 12, twist, 0, Math.PI * 2);
          rCtx.strokeStyle = i % 2 ? rCol : "#17191f";
          rCtx.lineWidth = 1.4; rCtx.stroke();
        }
        rCtx.restore();
      }
      rCv.addEventListener("mousemove", function (e) {
        var r = rCv.getBoundingClientRect();
        twist = ((e.clientX - r.left) / r.width) * 1.4;
        renderRose();
      });
      root.addEventListener("pg:tune", renderRose);
      renderRose();
      break;
    case "canvas-grain-spotlight":
      var sp = q(".es-spot"), sxy = q(".es-spot-xy");
      sp.addEventListener("mousemove", function (e) {
        var r = sp.getBoundingClientRect();
        var px = Math.round(((e.clientX - r.left) / r.width) * 100);
        var py = Math.round(((e.clientY - r.top) / r.height) * 100);
        sp.style.setProperty("--sx", px + "%");
        sp.style.setProperty("--sy", py + "%");
        sxy.textContent = "x: " + px + "% · y: " + py + "%";
      });
      break;
    case "edit-split-headline":
      var sLines = q(".es-split-lines");
      q(".es-split-btn").addEventListener("click", function () {
        sLines.classList.remove("in");
        void sLines.offsetWidth;
        sLines.classList.add("in");
      });
      break;
    case "edit-timeline-rail":
      qa(".es-tl-item").forEach(function (item) {
        item.addEventListener("click", function () {
          qa(".es-tl-item").forEach(function (n) { n.classList.remove("active"); });
          item.classList.add("active");
        });
      });
      break;
    case "edit-quote-pull":
      q(".es-q-btn").addEventListener("click", function () {
        var note = q(".es-q-note");
        note.hidden = !note.hidden;
      });
      break;
    case "tool-palette-swatch":
      var swCard = q(".es-sw-card"), swHex = q(".es-sw-hex");
      qa(".es-sw-row button").forEach(function (b) {
        b.addEventListener("click", function () {
          swCard.style.background = b.dataset.c;
          swHex.textContent = b.dataset.c;
        });
      });
      break;
    case "tool-cipher-decode":
      var ciph = q(".es-cipher"), cChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%";
      ciph.addEventListener("click", function () {
        var target = ciph.dataset.text, step = 0;
        var iv = setInterval(function () {
          ciph.textContent = target.split("").map(function (c, i) {
            if (c === " ") return " ";
            return i < step ? target[i] : cChars[Math.floor(Math.random() * cChars.length)];
          }).join("");
          step += 0.5;
          if (step >= target.length) { ciph.textContent = target; clearInterval(iv); }
        }, 28);
      });
      break;
    case "tool-magnetic-dock":
      var mZone = q(".es-mag-zone"), mBtn = q(".es-mag-btn");
      mZone.addEventListener("mousemove", function (e) {
        var r = mZone.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.35;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.35;
        mBtn.style.transform = "translate(" + dx + "px," + dy + "px)";
      });
      mZone.addEventListener("mouseleave", function () { mBtn.style.transform = ""; });
      break;
    case "tool-command-palette":
      var cmdIn = q(".es-cmd-in"), cmdItems = qa(".es-cmd-list li");
      cmdIn.addEventListener("input", function () {
        var term = cmdIn.value.trim().toLowerCase();
        cmdItems.forEach(function (li) { li.style.display = li.textContent.toLowerCase().indexOf(term) !== -1 ? "" : "none"; });
      });
      break;
    case "hover-glass-glare":
      var gl = q(".es-glare");
      gl.addEventListener("mousemove", function (e) {
        var r = gl.getBoundingClientRect();
        gl.style.setProperty("--gx", (e.clientX - r.left) + "px");
        gl.style.setProperty("--gy", (e.clientY - r.top) + "px");
      });
      gl.addEventListener("mouseleave", function () {
        gl.style.setProperty("--gx", "-100px"); gl.style.setProperty("--gy", "-100px");
      });
      break;

    case "page-reveal":
      var blocks = qa(".pg-reveal-block"), revealRoot = q(".pg-reveal");
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        blocks.forEach(function (b) { b.classList.add("in"); });
      } else {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
        }, { root: revealRoot, threshold: 0.4 });
        blocks.forEach(function (b) { io.observe(b); });
      }
      break;
  }
}
