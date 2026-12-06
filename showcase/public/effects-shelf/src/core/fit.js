/* ============================================================
   FIT — scale a piece down so the whole of it is visible inside
   its preview stage. Nothing is cropped, no CSS is rewritten, and
   the copied code is untouched: this only touches the shelf's and
   the playground's own preview boxes.
   ============================================================ */

function contentBox(el) {
  var cs = getComputedStyle(el);
  return {
    w: el.clientWidth - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0),
    h: el.clientHeight - parseFloat(cs.paddingTop || 0) - parseFloat(cs.paddingBottom || 0)
  };
}

/* Union of a piece's own rectangles, so nested overflow counts too. */
function naturalSize(content) {
  var w = 0, h = 0;
  var nodes = content.querySelectorAll("*");
  var box = content.getBoundingClientRect();
  w = box.width; h = box.height;
  for (var i = 0; i < nodes.length; i++) {
    var el = nodes[i];
    var cs = getComputedStyle(el);
    if (cs.position === "fixed") continue;
    var r = el.getBoundingClientRect();
    if (r.width > w && r.width < 4000) w = r.width;
    if (r.height > h && r.height < 4000) h = r.height;
    if (el.scrollWidth > w && el.scrollWidth < 4000) w = el.scrollWidth;
    if (el.scrollHeight > h && el.scrollHeight < 4000) h = el.scrollHeight;
  }
  return { w: w, h: h };
}

export function fitInto(stage, content, opts) {
  if (!stage || !content) return 1;
  opts = opts || {};
  var min = opts.min == null ? 0.42 : opts.min;
  content.style.transform = "";
  content.style.transformOrigin = "50% 50%";
  /* A piece built on a deliberately overflowing reel — a marquee track, a
     ticker — reports a natural width many times its frame, which would shrink
     the whole piece to fit a strip nobody sees. Such a piece opts out of the
     scale and keeps 1:1; its own CSS keeps it inside a narrow stage. */
  if (content.hasAttribute && (content.hasAttribute("data-nofit") || content.querySelector("[data-nofit]"))) {
    stage.classList.remove("stage-fit");
    return 1;
  }
  var box = contentBox(stage);
  if (box.w < 8 || box.h < 8) return 1;
  var nat = naturalSize(content);
  if (!nat.w || !nat.h) return 1;
  var scale = Math.min(1, box.w / nat.w, box.h / nat.h);
  /* a piece that is only a hair over stays at 1:1 rather than looking odd */
  if (scale > 0.965) { stage.classList.remove("stage-fit"); return 1; }
  scale = Math.max(min, Math.round(scale * 1000) / 1000);
  content.style.transform = "scale(" + scale + ")";
  stage.classList.add("stage-fit");
  return scale;
}

export function clearFit(content) {
  if (!content) return;
  content.style.transform = "";
  content.style.transformOrigin = "";
}

/* Re-fit every preview currently on screen (called on resize). */
export function refitAll() {
  document.querySelectorAll("#grid .card .stage").forEach(function (stage) {
    var holder = stage.querySelector(":scope > .holder");
    if (holder) fitInto(stage, holder);
  });
}
