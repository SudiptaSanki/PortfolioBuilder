/* Hand-built pieces, kept exactly as they were. */
export const COMPONENTS = [

/* ================= NAV BARS ================= */
{
  id:"nav-underline", name:"Underline nav bar", cat:"Nav bars",
  note:"Plain top bar. Links get an underline that grows from the left on hover.",
  html:`<nav class="nv-under">
  <a class="nv-under-logo" href="#">Studio</a>
  <div class="nv-under-links">
    <a href="#">Work</a><a href="#">About</a><a href="#">Pricing</a><a href="#">Contact</a>
  </div>
</nav>`,
  css:`.nv-under{display:flex;justify-content:space-between;align-items:center;width:100%;background:#fffdf6;border:1px solid #e8dcc3;border-radius:8px;padding:12px 16px;font-family:sans-serif}
.nv-under-logo{font-weight:700;color:#17191f;text-decoration:none}
.nv-under-links{display:flex;gap:20px}
.nv-under-links a{color:#474136;text-decoration:none;font-size:14px;position:relative;padding:2px 0}
.nv-under-links a::after{content:"";position:absolute;left:0;bottom:0;height:2px;width:0;background:#1d4ed8;transition:width .25s ease}
.nv-under-links a:hover::after{width:100%}`
},
{
  id:"nav-blur", name:"Frosted nav bar", cat:"Nav bars",
  note:"Sticky-style bar with a soft blur over whatever scrolls beneath it. Scroll the preview box to see it work.",
  html:`<div class="nv-blur-scroll">
  <nav class="nv-blur">
    <a class="nv-blur-logo" href="#">Northwind</a>
    <div class="nv-blur-links"><a href="#">Shop</a><a href="#">Stories</a><a href="#">Cart (0)</a></div>
  </nav>
  <p class="nv-blur-text">New season stock is on the shelves: linen shirts, canvas totes and the rain jackets everyone asked about. Order before 4 pm for same-day dispatch. Returns are free within 30 days — keep the tag on and bring the receipt. Scroll down and watch the bar stay clear while the words pass underneath it.</p>
</div>`,
  css:`.nv-blur-scroll{height:170px;overflow-y:auto;width:100%;background:linear-gradient(#f0e6cd,#e7dab6);border-radius:8px;font-family:sans-serif}
.nv-blur{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:rgba(255,253,246,.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid rgba(0,0,0,.08)}
.nv-blur-logo{font-weight:700;color:#17191f;text-decoration:none}
.nv-blur-links{display:flex;gap:18px}
.nv-blur-links a{color:#332e25;text-decoration:none;font-size:14px}
.nv-blur-text{padding:16px;line-height:1.7;color:#5d5648;margin:0}`
},
{
  id:"nav-centred", name:"Centred logo nav", cat:"Nav bars",
  note:"Logo in the middle, links split on both sides — the classic editorial header.",
  html:`<nav class="nv-centre">
  <div class="nv-centre-side">
    <a href="#">Shop</a><a href="#">Journal</a>
  </div>
  <a class="nv-centre-logo" href="#">MAISON</a>
  <div class="nv-centre-side nv-centre-right">
    <a href="#">About</a><a href="#">Basket</a>
  </div>
</nav>`,
  css:`.nv-centre{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;width:100%;background:#fffdf6;border:1px solid #e8dcc3;border-radius:8px;padding:14px 16px;font-family:sans-serif}
.nv-centre-side{display:flex;gap:18px}
.nv-centre-right{justify-content:flex-end}
.nv-centre-side a{color:#474136;text-decoration:none;font-size:14px}
.nv-centre-side a:hover{color:#000}
.nv-centre-logo{font-weight:700;letter-spacing:.28em;color:#17191f;text-decoration:none;font-size:15px}`
},
{
  id:"nav-drawer", name:"Nav bar with drawer", cat:"Nav bars",
  note:"A menu button opens a panel that slides down under the bar. Click “Menu”.",
  html:`<div class="nv-drawer">
  <nav class="nv-drawer-bar">
    <a class="nv-drawer-logo" href="#">Fieldnotes</a>
    <button class="nv-drawer-btn" type="button" aria-expanded="false">Menu</button>
  </nav>
  <div class="nv-drawer-panel">
    <a href="#">Latest stories</a><a href="#">Topics</a><a href="#">Newsletter</a><a href="#">About the author</a>
  </div>
</div>`,
  css:`.nv-drawer{width:100%;background:#fffdf6;border:1px solid #e8dcc3;border-radius:8px;overflow:hidden;font-family:sans-serif}
.nv-drawer-bar{display:flex;justify-content:space-between;align-items:center;padding:12px 16px}
.nv-drawer-logo{font-weight:700;color:#17191f;text-decoration:none}
.nv-drawer-btn{border:1px solid #d9cdb0;background:#fffdf6;border-radius:7px;padding:6px 12px;font-size:13.5px;cursor:pointer}
.nv-drawer-panel{max-height:0;overflow:hidden;visibility:hidden;transition:max-height .35s ease,visibility 0s linear .35s;background:#faf3e3}
.nv-drawer.open .nv-drawer-panel{max-height:220px;visibility:visible;transition:max-height .35s ease,visibility 0s}
.nv-drawer-panel a{display:block;padding:11px 16px;color:#332e25;text-decoration:none;font-size:14px;border-top:1px solid #f1e8d2}
.nv-drawer-panel a:hover{background:#efefec}`,
  js:`document.querySelector(".nv-drawer-btn").addEventListener("click", function () {
  var root = this.closest(".nv-drawer");
  var open = root.classList.toggle("open");
  this.setAttribute("aria-expanded", open);
});`
},

{
  id:"nav-pill", name:"Floating pill nav", cat:"Nav bars",
  note:"A rounded bar that floats over the page with a soft shadow. The page you are on fills in blue. Click the links.",
  html:`<nav class="nv-pill">
  <a class="nv-pill-logo" href="#">Atlas</a>
  <div class="nv-pill-links">
    <a href="#" class="active">Home</a><a href="#">Tours</a><a href="#">Stories</a><a href="#">Contact</a>
  </div>
</nav>`,
  css:`.nv-pill{display:flex;align-items:center;gap:20px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:999px;padding:8px 10px 8px 20px;box-shadow:0 10px 26px rgba(23,25,31,.12);font-family:sans-serif;max-width:100%;flex-wrap:wrap;row-gap:6px}
.nv-pill-logo{font-weight:700;color:#17191f;text-decoration:none;letter-spacing:-.01em}
.nv-pill-links{display:flex;gap:4px;flex-wrap:wrap}
.nv-pill-links a{color:#5d5648;text-decoration:none;font-size:14px;padding:8px 14px;border-radius:999px;transition:background .2s ease,color .2s ease}
.nv-pill-links a:hover{color:#17191f;background:#f3ead2}
.nv-pill-links a.active{background:#1d4ed8;color:#fff;font-weight:600}`,
  js:`document.querySelectorAll(".nv-pill-links a").forEach(function (a) {
  a.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelectorAll(".nv-pill-links a").forEach(function (x) { x.classList.remove("active"); });
    a.classList.add("active");
  });
});`
},

/* ================= MOBILE MENUS ================= */
{
  id:"menu-classic", name:"Hamburger to X — drop panel", cat:"Mobile menus", frame:"phone",
  note:"The standard one: three lines become an X, a panel drops under the bar. Tap the icon.",
  html:`<div class="mm-classic">
  <header class="mm-classic-bar">
    <span class="mm-classic-logo">bakery.</span>
    <button class="mm-classic-btn" type="button" aria-label="Menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </header>
  <nav class="mm-classic-panel">
    <a href="#">Today's bakes</a><a href="#">Order ahead</a><a href="#">Our story</a><a href="#">Find us</a>
  </nav>
  <p class="mm-classic-body">Fresh sourdough at 8, croissants at 8:30. The panel above is the whole menu pattern — tap the icon again to close it.</p>
</div>`,
  css:`.mm-classic{font-family:sans-serif;height:100%;display:flex;flex-direction:column}
.mm-classic-bar{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-bottom:1px solid #eee1c2}
.mm-classic-logo{font-weight:700;font-size:17px}
.mm-classic-btn{width:40px;height:40px;border:0;background:none;cursor:pointer;position:relative}
.mm-classic-btn span{position:absolute;left:9px;width:22px;height:2px;background:#1d4ed8;transition:.3s ease}
.mm-classic-btn span:nth-child(1){top:13px}
.mm-classic-btn span:nth-child(2){top:19px}
.mm-classic-btn span:nth-child(3){top:25px}
.mm-classic.open .mm-classic-btn span:nth-child(1){top:19px;transform:rotate(45deg)}
.mm-classic.open .mm-classic-btn span:nth-child(2){opacity:0}
.mm-classic.open .mm-classic-btn span:nth-child(3){top:19px;transform:rotate(-45deg)}
.mm-classic-panel{max-height:0;overflow:hidden;visibility:hidden;transition:max-height .35s ease,visibility 0s linear .35s;background:#fbf5e8}
.mm-classic.open .mm-classic-panel{max-height:240px;visibility:visible;transition:max-height .35s ease,visibility 0s}
.mm-classic-panel a{display:block;padding:13px 16px;color:#26221b;text-decoration:none;border-bottom:1px solid #eee1c2;font-size:15px}
.mm-classic-body{padding:16px;color:#6a6151;font-size:14px;line-height:1.6;margin:0}`,
  js:`document.querySelector(".mm-classic-btn").addEventListener("click", function () {
  var root = this.closest(".mm-classic");
  var open = root.classList.toggle("open");
  this.setAttribute("aria-expanded", open);
});`
},
{
  id:"menu-overlay", name:"Full-screen overlay menu", cat:"Mobile menus", frame:"phone",
  note:"The menu takes the whole screen — big links, nothing else competing. Tap the icon.",
  html:`<div class="mm-overlay">
  <header class="mm-overlay-bar">
    <span class="mm-overlay-logo">STUDIO&nbsp;N</span>
    <button class="mm-overlay-btn" type="button" aria-label="Open menu">Menu</button>
  </header>
  <div class="mm-overlay-screen">
    <button class="mm-overlay-close" type="button" aria-label="Close menu">✕</button>
    <nav>
      <a href="#">Work</a><a href="#">Services</a><a href="#">Studio</a><a href="#">Contact</a>
    </nav>
    <p class="mm-overlay-foot">hello@studion.example</p>
  </div>
  <p class="mm-overlay-body">A portfolio home page underneath. The overlay covers everything until it is closed.</p>
</div>`,
  css:`.mm-overlay{font-family:sans-serif;height:100%;display:flex;flex-direction:column;position:relative}
.mm-overlay-bar{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-bottom:1px solid #eee1c2}
.mm-overlay-logo{font-weight:700;letter-spacing:.14em;font-size:14px}
.mm-overlay-btn{border:1px solid #d9cdb0;background:#fffdf6;border-radius:7px;padding:6px 12px;cursor:pointer;font-size:13.5px}
.mm-overlay-screen{position:absolute;inset:0;background:#1d4ed8;color:#fff;display:flex;flex-direction:column;justify-content:center;padding:28px;opacity:0;pointer-events:none;transition:opacity .3s ease;z-index:3}
.mm-overlay.open .mm-overlay-screen{opacity:1;pointer-events:auto}
.mm-overlay-close{position:absolute;top:12px;right:12px;width:40px;height:40px;border:0;background:none;color:#fff;font-size:17px;cursor:pointer}
.mm-overlay-screen nav a{display:block;color:#fff;text-decoration:none;font-size:30px;font-weight:600;padding:8px 0;letter-spacing:-.01em}
.mm-overlay-foot{color:#c7d3f8;font-size:13.5px;margin:22px 0 0}
.mm-overlay-body{padding:16px;color:#6a6151;font-size:14px;line-height:1.6;margin:0}`,
  js:`var mmOverlay = document.querySelector(".mm-overlay");
document.querySelector(".mm-overlay-btn").addEventListener("click", function () { mmOverlay.classList.add("open"); });
document.querySelector(".mm-overlay-close").addEventListener("click", function () { mmOverlay.classList.remove("open"); });`
},
{
  id:"menu-drawer", name:"Slide-in side drawer", cat:"Mobile menus", frame:"phone",
  note:"Panel slides in from the left over a dimmed page. Common in shops and dashboards.",
  html:`<div class="mm-side">
  <header class="mm-side-bar">
    <button class="mm-side-btn" type="button" aria-label="Open menu"><span></span><span></span><span></span></button>
    <span class="mm-side-logo">Trail Shop</span>
  </header>
  <div class="mm-side-scrim"></div>
  <aside class="mm-side-panel">
    <p class="mm-side-title">Browse</p>
    <a href="#">Boots</a><a href="#">Tents</a><a href="#">Jackets</a><a href="#">Sale</a>
    <p class="mm-side-title">Help</p>
    <a href="#">Sizing guide</a><a href="#">Returns</a>
  </aside>
  <p class="mm-side-body">Product grid underneath. Tap the dimmed area or swipe back to close the drawer.</p>
</div>`,
  css:`.mm-side{font-family:sans-serif;height:100%;display:flex;flex-direction:column;position:relative;overflow:hidden}
.mm-side-bar{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid #eee1c2}
.mm-side-btn{width:38px;height:38px;border:0;background:none;cursor:pointer;position:relative}
.mm-side-btn span{position:absolute;left:8px;width:22px;height:2px;background:#1d4ed8}
.mm-side-btn span:nth-child(1){top:12px}.mm-side-btn span:nth-child(2){top:18px}.mm-side-btn span:nth-child(3){top:24px}
.mm-side-logo{font-weight:600}
.mm-side-scrim{position:absolute;inset:0;background:rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:opacity .3s ease;z-index:2}
.mm-side.open .mm-side-scrim{opacity:1;pointer-events:auto}
.mm-side-panel{position:absolute;top:0;left:0;bottom:0;width:220px;background:#fffdf6;z-index:3;transform:translateX(-100%);transition:transform .32s ease;padding:18px 6px;box-shadow:2px 0 14px rgba(0,0,0,.08)}
.mm-side.open .mm-side-panel{transform:translateX(0)}
.mm-side-title{font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#8b7f66;margin:14px 12px 6px}
.mm-side-panel a{display:block;padding:9px 12px;color:#26221b;text-decoration:none;font-size:15px;border-radius:6px}
.mm-side-panel a:hover{background:#f5edd9}
.mm-side-body{padding:16px;color:#6a6151;font-size:14px;line-height:1.6;margin:0}`,
  js:`var mmSide = document.querySelector(".mm-side");
document.querySelector(".mm-side-btn").addEventListener("click", function () { mmSide.classList.add("open"); });
document.querySelector(".mm-side-scrim").addEventListener("click", function () { mmSide.classList.remove("open"); });`
},
{
  id:"menu-sheet", name:"Bottom sheet menu", cat:"Mobile menus", frame:"phone",
  note:"Menu rises from the bottom of the screen — the pattern maps and photo apps use.",
  html:`<div class="mm-sheet">
  <p class="mm-sheet-body">A photo page underneath. Tap “Options” and the sheet rises from the bottom edge.</p>
  <button class="mm-sheet-open" type="button">Options</button>
  <div class="mm-sheet-scrim"></div>
  <div class="mm-sheet-panel">
    <div class="mm-sheet-grip"></div>
    <a href="#">Share photo</a><a href="#">Add to album</a><a href="#">Edit details</a><a href="#" class="mm-sheet-danger">Delete photo</a>
  </div>
</div>`,
  css:`.mm-sheet{font-family:sans-serif;height:100%;display:flex;flex-direction:column;position:relative;overflow:hidden;padding:16px}
.mm-sheet-body{color:#6a6151;font-size:14px;line-height:1.6;margin:0 0 14px}
.mm-sheet-open{margin-top:auto;border:0;background:#1d4ed8;color:#fff;border-radius:9px;padding:13px;font-size:15px;font-weight:500;cursor:pointer;width:100%}
.mm-sheet-scrim{position:absolute;inset:0;background:rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:opacity .3s ease}
.mm-sheet.open .mm-sheet-scrim{opacity:1;pointer-events:auto}
.mm-sheet-panel{position:absolute;left:0;right:0;bottom:0;background:#fffdf6;border-radius:16px 16px 0 0;padding:10px 8px 16px;transform:translateY(105%);transition:transform .34s ease;z-index:2}
.mm-sheet.open .mm-sheet-panel{transform:translateY(0)}
.mm-sheet-grip{width:38px;height:4px;border-radius:2px;background:#ddd0b2;margin:4px auto 10px}
.mm-sheet-panel a{display:block;padding:12px 14px;color:#26221b;text-decoration:none;font-size:15px;border-radius:8px}
.mm-sheet-panel a:hover{background:#f5edd9}
.mm-sheet-danger{color:#b3261e !important}`,
  js:`var mmSheet = document.querySelector(".mm-sheet");
document.querySelector(".mm-sheet-open").addEventListener("click", function () { mmSheet.classList.add("open"); });
document.querySelector(".mm-sheet-scrim").addEventListener("click", function () { mmSheet.classList.remove("open"); });`
},

/* ================= BOTTOM BARS ================= */
{
  id:"bottom-tabs", name:"Bottom tab bar", cat:"Bottom bars", frame:"phone",
  note:"The app-style tab bar. The active tab fills in and a dot marks where you are. Tap the tabs.",
  html:`<div class="bb-tabs">
  <p class="bb-tabs-body">App content sits above. On phones the main sections live down here, in thumb reach.</p>
  <nav class="bb-tabs-bar">
    <button type="button" class="active"><span class="bb-tabs-ico">⌂</span>Home</button>
    <button type="button"><span class="bb-tabs-ico">◎</span>Explore</button>
    <button type="button"><span class="bb-tabs-ico">♡</span>Saved</button>
    <button type="button"><span class="bb-tabs-ico">◐</span>Profile</button>
  </nav>
</div>`,
  css:`.bb-tabs{font-family:sans-serif;height:100%;display:flex;flex-direction:column}
.bb-tabs-body{padding:16px;color:#6a6151;font-size:14px;line-height:1.6;margin:0}
.bb-tabs-bar{margin-top:auto;display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid #eee3cb;background:#fffdf6;padding:6px 4px 10px}
.bb-tabs-bar button{border:0;background:none;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11.5px;color:#8b7f66;padding:6px 0 2px;position:relative;font-family:inherit}
.bb-tabs-ico{font-size:19px;line-height:1}
.bb-tabs-bar button.active{color:#17191f;font-weight:600}
.bb-tabs-bar button.active::after{content:"";width:5px;height:5px;border-radius:50%;background:#1d4ed8;margin-top:2px}`,
  js:`document.querySelectorAll(".bb-tabs-bar button").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".bb-tabs-bar button").forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
  });
});`
},
{
  id:"bottom-action", name:"Bottom action button bar", cat:"Bottom bars", frame:"phone",
  note:"One big round action button raised in the middle of the bar — post, scan, add.",
  html:`<div class="bb-action">
  <p class="bb-action-body">A feed underneath. The raised middle button is the one thing the app wants you to do.</p>
  <nav class="bb-action-bar">
    <button type="button" class="active">Feed</button>
    <button type="button">Search</button>
    <button type="button" class="bb-action-fab" aria-label="Create">+</button>
    <button type="button">Alerts</button>
    <button type="button">You</button>
  </nav>
</div>`,
  css:`.bb-action{font-family:sans-serif;height:100%;display:flex;flex-direction:column}
.bb-action-body{padding:16px;color:#6a6151;font-size:14px;line-height:1.6;margin:0}
.bb-action-bar{margin-top:auto;display:grid;grid-template-columns:1fr 1fr 64px 1fr 1fr;align-items:center;border-top:1px solid #eee3cb;background:#fffdf6;padding:10px 6px 12px;position:relative}
.bb-action-bar button{border:0;background:none;cursor:pointer;font-size:12.5px;color:#8b7f66;font-family:inherit;padding:6px 0}
.bb-action-bar button.active{color:#17191f;font-weight:600}
.bb-action-fab{width:52px;height:52px;border-radius:50% !important;background:#1d4ed8 !important;color:#fff !important;font-size:26px !important;line-height:1;margin:-26px auto 0;box-shadow:0 4px 14px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;padding:0 !important}`,
  js:`document.querySelectorAll(".bb-action-bar button:not(.bb-action-fab)").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".bb-action-bar button").forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
  });
});`
},
{
  id:"bottom-sticky", name:"Sticky buy bar", cat:"Bottom bars",
  note:"Price on the left, buy button on the right — pinned to the bottom while the page scrolls.",
  html:`<div class="bb-sticky">
  <div class="bb-sticky-scroll">
    <p><strong>Trail boots — size 9</strong></p>
    <p>Full-grain leather, resoleable, 640 g per boot. Broken in over a weekend, comfortable for a full day on the trail. Keep scrolling — the bar below stays put while the page moves.</p>
    <p>Care is simple: brush off the mud, let them dry away from heat, and feed the leather once a season.</p>
  </div>
  <div class="bb-sticky-bar">
    <div class="bb-sticky-price"><strong>₹7,499</strong><span>Free delivery</span></div>
    <button type="button" class="bb-sticky-buy">Add to cart</button>
  </div>
</div>`,
  css:`.bb-sticky{font-family:sans-serif;height:100%;display:flex;flex-direction:column}
.bb-sticky-scroll{overflow-y:auto;padding:16px;color:#5d5648;font-size:14px;line-height:1.65}
.bb-sticky-scroll p{margin:0 0 12px}
.bb-sticky-bar{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:12px;border-top:1px solid #eee3cb;background:#fffdf6;padding:12px 16px}
.bb-sticky-price{display:flex;flex-direction:column}
.bb-sticky-price strong{font-size:17px;color:#17191f}
.bb-sticky-price span{font-size:12px;color:#8b7f66}
.bb-sticky-buy{border:0;background:#1d4ed8;color:#fff;border-radius:9px;padding:12px 20px;font-size:14.5px;font-weight:600;cursor:pointer;font-family:inherit}
.bb-sticky-buy:active{transform:scale(.97)}`
},

{
  id:"bottom-dock", name:"Floating dock bar", cat:"Bottom bars", frame:"phone",
  note:"A black bar that floats above the bottom edge with a deep shadow — the active icon lifts and fills blue. Tap the icons.",
  html:`<div class="bb-dock">
  <p class="bb-dock-body">Page content sits underneath; the dock hovers above it, clear of the screen edge, always in thumb reach.</p>
  <nav class="bb-dock-bar">
    <button type="button" class="active"><span>⌂</span>Home</button>
    <button type="button"><span>◎</span>Explore</button>
    <button type="button"><span>♡</span>Saved</button>
    <button type="button"><span>◐</span>Profile</button>
  </nav>
</div>`,
  css:`.bb-dock{font-family:sans-serif;height:100%;display:flex;flex-direction:column;position:relative;background:#fbf5e8}
.bb-dock-body{padding:16px;color:#6a6151;font-size:14px;line-height:1.6;margin:0}
.bb-dock-bar{position:absolute;left:14px;right:14px;bottom:14px;display:grid;grid-template-columns:repeat(4,1fr);background:#17191f;border-radius:18px;padding:8px;box-shadow:0 14px 30px rgba(23,25,31,.35)}
.bb-dock-bar button{border:0;background:none;cursor:pointer;color:#a89e88;font-family:inherit;font-size:11px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 0 6px;border-radius:12px;transition:background .2s ease,color .2s ease,transform .2s ease}
.bb-dock-bar button span{font-size:18px;line-height:1}
.bb-dock-bar button.active{background:#1d4ed8;color:#fff;transform:translateY(-4px);font-weight:600}`,
  js:`document.querySelectorAll(".bb-dock-bar button").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".bb-dock-bar button").forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
  });
});`
},

/* ================= BUTTONS ================= */
{
  id:"btn-fill", name:"Fill-up button", cat:"Buttons",
  note:"Colour rises from the bottom on hover and the text flips. Pure CSS.",
  html:`<div class="bt-row">
  <a class="bt-fill" href="#"><span>See the work</span></a>
  <a class="bt-fill bt-fill-light" href="#"><span>Read more</span></a>
</div>`,
  css:`.bt-row{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;font-family:sans-serif}
.bt-fill{position:relative;display:inline-block;padding:13px 26px;border:1.5px solid #17191f;border-radius:9px;color:#17191f;text-decoration:none;font-weight:600;font-size:14.5px;overflow:hidden;transition:color .3s ease}
.bt-fill span{position:relative;z-index:1}
.bt-fill::before{content:"";position:absolute;left:0;right:0;bottom:0;height:0;background:#1d4ed8;transition:height .3s ease}
.bt-fill:hover{color:#fff}
.bt-fill:hover::before{height:100%}
.bt-fill-light{border-color:#c9bc9c;color:#5d5648}
.bt-fill-light::before{background:#5d5648}
.bt-fill-light:hover{color:#fff}`
},
{
  id:"btn-arrow", name:"Slide-arrow button", cat:"Buttons",
  note:"The arrow slides in from the right on hover and nudges the label over.",
  html:`<div class="bt-row">
  <a class="bt-arrow" href="#">Book a table <span class="bt-arrow-ico">→</span></a>
  <a class="bt-arrow" href="#">View menu <span class="bt-arrow-ico">→</span></a>
</div>`,
  css:`.bt-arrow{display:inline-flex;align-items:center;gap:8px;background:#1d4ed8;color:#fff;text-decoration:none;font-weight:600;font-size:14.5px;padding:13px 22px;border-radius:9px;font-family:sans-serif}
.bt-arrow-ico{display:inline-block;transition:transform .25s ease}
.bt-arrow:hover .bt-arrow-ico{transform:translateX(5px)}`
},
{
  id:"btn-push", name:"Push button (3D press)", cat:"Buttons",
  note:"A hard shadow under the button; pressing pushes the button down into it. Try clicking.",
  html:`<div class="bt-row">
  <button class="bt-push" type="button">Save changes</button>
  <button class="bt-push bt-push-soft" type="button">Cancel</button>
</div>`,
  css:`.bt-push{border:1.5px solid #17191f;background:#fffdf6;color:#17191f;border-radius:9px;padding:12px 24px;font-weight:600;font-size:14.5px;cursor:pointer;box-shadow:0 4px 0 #17191f;transition:transform .08s ease,box-shadow .08s ease;font-family:sans-serif}
.bt-push:hover{transform:translateY(1px);box-shadow:0 3px 0 #17191f}
.bt-push:active{transform:translateY(4px);box-shadow:0 0 0 #17191f}
.bt-push-soft{border-color:#c9bc9c;color:#5d5648;box-shadow:0 4px 0 #c9bc9c}
.bt-push-soft:hover{box-shadow:0 3px 0 #c9bc9c}
.bt-push-soft:active{box-shadow:0 0 0 #c9bc9c}`
},
{
  id:"btn-loading", name:"Loading button", cat:"Buttons",
  note:"Click it: the label becomes a spinner, then a tick. The pattern every form needs.",
  html:`<div class="bt-row">
  <button class="bt-load" type="button"><span class="bt-load-label">Place order</span></button>
</div>`,
  css:`.bt-load{border:0;background:#1d4ed8;color:#fff;border-radius:9px;padding:13px 28px;font-weight:600;font-size:14.5px;cursor:pointer;min-width:170px;font-family:sans-serif;display:inline-flex;align-items:center;justify-content:center;gap:9px}
.bt-load[disabled]{opacity:.85;cursor:default}
.bt-load-spin{width:16px;height:16px;border-radius:50%;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;animation:bt-spin .7s linear infinite;flex:none}
@keyframes bt-spin{to{transform:rotate(360deg)}}`,
  js:`document.querySelector(".bt-load").addEventListener("click", function () {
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
});`
},
{
  id:"btn-group", name:"Segmented button group", cat:"Buttons",
  note:"A row of options in one pill — the selected one fills in. Used for sizes, periods, filters.",
  html:`<div class="bt-seg" role="group" aria-label="Billing period">
  <button type="button">Monthly</button>
  <button type="button" class="active">Yearly</button>
  <button type="button">Lifetime</button>
</div>`,
  css:`.bt-seg{display:inline-flex;background:#f1e8d2;border-radius:10px;padding:4px;gap:2px;font-family:sans-serif}
.bt-seg button{border:0;background:transparent;padding:9px 18px;border-radius:7px;font-size:14px;font-weight:500;color:#6a6151;cursor:pointer;font-family:inherit;transition:background .2s ease,color .2s ease}
.bt-seg button.active{background:#fffdf6;color:#17191f;font-weight:600;box-shadow:0 1px 4px rgba(0,0,0,.12)}`,
  js:`document.querySelectorAll(".bt-seg button").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".bt-seg button").forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
  });
});`
},

{
  id:"btn-shine", name:"Shine sweep button", cat:"Buttons",
  note:"A band of light sweeps across the button on hover. Pure CSS — save it for the one main action on a page.",
  html:`<div class="bt-row">
  <a class="bt-shine" href="#">Get started</a>
  <a class="bt-shine bt-shine-dark" href="#">See pricing</a>
</div>`,
  css:`.bt-shine{position:relative;display:inline-block;overflow:hidden;background:#1d4ed8;color:#fff;text-decoration:none;font-weight:600;font-size:14.5px;padding:13px 28px;border-radius:9px;font-family:sans-serif}
.bt-shine::after{content:"";position:absolute;top:0;bottom:0;left:-70%;width:45%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-20deg);transition:left .55s ease}
.bt-shine:hover::after{left:130%}
.bt-shine-dark{background:#17191f}`
},
{
  id:"btn-ripple", name:"Ripple button", cat:"Buttons",
  note:"A ripple spreads from exactly where you click — the tap feedback pattern from Android apps. Click either button a few times.",
  html:`<div class="bt-row">
  <button class="bt-ripple" type="button">Download report</button>
  <button class="bt-ripple bt-ripple-dark" type="button">Continue</button>
</div>`,
  css:`.bt-ripple{position:relative;overflow:hidden;border:0;background:#1d4ed8;color:#fff;border-radius:9px;padding:13px 26px;font-weight:600;font-size:14.5px;cursor:pointer;font-family:sans-serif}
.bt-ripple-dark{background:#17191f}
.bt-ripple-wave{position:absolute;border-radius:50%;background:rgba(255,255,255,.45);transform:scale(0);animation:bt-ripple .6s ease-out forwards;pointer-events:none}
@keyframes bt-ripple{to{transform:scale(1);opacity:0}}`,
  js:`document.querySelectorAll(".bt-ripple").forEach(function (btn) {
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
});`
},

/* ================= HOVER EFFECTS ================= */
{
  id:"hover-lift", name:"Lift card", cat:"Hover effects",
  note:"The card rises a few pixels and its shadow deepens. The safest hover effect there is.",
  html:`<article class="hv-lift">
  <p class="hv-lift-tag">Case study</p>
  <h3>Rebuilding the checkout</h3>
  <p>How a two-step form cut drop-offs by a third. Hover this card — it lifts.</p>
  <span class="hv-lift-link">Read the story →</span>
</article>`,
  css:`.hv-lift{background:#fffdf6;border:1px solid #e8dcc3;border-radius:10px;padding:20px;max-width:300px;font-family:sans-serif;transition:transform .25s ease,box-shadow .25s ease;cursor:pointer}
.hv-lift:hover{transform:translateY(-5px);box-shadow:0 14px 28px rgba(0,0,0,.10)}
.hv-lift-tag{font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#8b7f66;margin:0 0 8px}
.hv-lift h3{margin:0 0 8px;font-size:17px}
.hv-lift p{margin:0 0 12px;color:#6a6151;font-size:14px;line-height:1.6}
.hv-lift-link{font-size:14px;font-weight:600;color:#17191f}`
},
{
  id:"hover-zoom", name:"Image zoom card", cat:"Hover effects",
  note:"The picture slowly zooms inside its frame while the frame stays still.",
  html:`<article class="hv-zoom">
  <div class="hv-zoom-img">
    <svg viewBox="0 0 300 190" role="img" aria-label="Illustrated hills at dusk"><rect width="300" height="190" fill="#eee1c2"/><circle cx="238" cy="46" r="20" fill="#d9c491"/><path d="M0 140 L90 84 L170 128 L225 96 L300 138 L300 190 L0 190 Z" fill="#b3a37e"/><path d="M0 160 L110 112 L210 152 L300 118 L300 190 L0 190 Z" fill="#9a8c66"/></svg>
  </div>
  <div class="hv-zoom-body"><h3>Hill station guide</h3><p>Twelve walks, rated by shade and tea stops.</p></div>
</article>`,
  css:`.hv-zoom{background:#fffdf6;border:1px solid #e8dcc3;border-radius:10px;overflow:hidden;max-width:300px;font-family:sans-serif;cursor:pointer}
.hv-zoom-img{overflow:hidden;line-height:0}
.hv-zoom-img svg{width:100%;height:auto;display:block;transition:transform .5s ease}
.hv-zoom:hover .hv-zoom-img svg{transform:scale(1.07)}
.hv-zoom-body{padding:14px 16px}
.hv-zoom-body h3{margin:0 0 5px;font-size:16px}
.hv-zoom-body p{margin:0;color:#6a6151;font-size:13.5px;line-height:1.55}`
},
{
  id:"hover-reveal", name:"Caption reveal card", cat:"Hover effects",
  note:"A caption panel slides up over the picture on hover — extra detail without a new page.",
  html:`<article class="hv-reveal">
  <svg viewBox="0 0 300 220" role="img" aria-label="Illustrated coastline"><rect width="300" height="220" fill="#eee1c2"/><path d="M0 150 Q75 128 150 148 T300 142 L300 220 L0 220 Z" fill="#b3a37e"/><path d="M0 178 Q80 160 160 176 T300 170 L300 220 L0 220 Z" fill="#9a8c66"/><circle cx="52" cy="44" r="17" fill="#d9c491"/></svg>
  <div class="hv-reveal-cap">
    <h3>Konkan coast, 4 days</h3>
    <p>Ferries, fish thalis and one very slow train. Full itinerary inside.</p>
  </div>
</article>`,
  css:`.hv-reveal{position:relative;width:300px;max-width:100%;border-radius:10px;overflow:hidden;font-family:sans-serif;cursor:pointer;line-height:0}
.hv-reveal svg{width:100%;height:auto;display:block}
.hv-reveal-cap{position:absolute;left:0;right:0;bottom:0;background:rgba(255,253,246,.95);padding:14px 16px;line-height:1.5;transform:translateY(calc(100% - 49px));transition:transform .35s ease}
.hv-reveal:hover .hv-reveal-cap{transform:translateY(0)}
.hv-reveal-cap h3{margin:0 0 5px;font-size:15.5px}
.hv-reveal-cap p{margin:0;color:#6a6151;font-size:13.5px}`
},
{
  id:"hover-links", name:"Underline styles", cat:"Hover effects",
  note:"Four link underlines: grow, slide, fade and highlight. Hover each word.",
  html:`<p class="hv-links">
  <a href="#" class="hv-link-grow">Grow</a>
  <a href="#" class="hv-link-slide">Slide</a>
  <a href="#" class="hv-link-fade">Fade</a>
  <a href="#" class="hv-link-mark">Highlight</a>
</p>`,
  css:`.hv-links{display:flex;gap:26px;flex-wrap:wrap;justify-content:center;font-family:sans-serif;font-size:16px;margin:0}
.hv-links a{color:#17191f;text-decoration:none;font-weight:500}
.hv-link-grow{background-image:linear-gradient(#1d4ed8,#1d4ed8);background-size:0% 2px;background-repeat:no-repeat;background-position:left calc(100% - 1px);transition:background-size .3s ease;padding-bottom:3px}
.hv-link-grow:hover{background-size:100% 2px}
.hv-link-slide{background-image:linear-gradient(#1d4ed8,#1d4ed8);background-size:100% 2px;background-repeat:no-repeat;background-position:right calc(100% - 1px);transition:background-size .3s ease;padding-bottom:3px}
.hv-link-slide:hover{background-size:0% 2px;background-position:left calc(100% - 1px)}
.hv-link-fade{border-bottom:2px solid rgba(23,25,31,.18);transition:border-color .3s ease;padding-bottom:2px}
.hv-link-fade:hover{border-color:#1d4ed8}
.hv-link-mark{background-image:linear-gradient(rgba(29,78,216,.16),rgba(29,78,216,.16));background-size:100% 0%;background-repeat:no-repeat;background-position:left 88%;transition:background-size .3s ease;padding:0 2px}
.hv-link-mark:hover{background-size:100% 42%}`
},

{
  id:"hover-tilt", name:"Tilt card", cat:"Hover effects",
  note:"The card leans toward your cursor in 3D and settles flat when you leave. Move the pointer over it slowly, try the corners.",
  html:`<article class="hv-tilt">
  <p class="hv-tilt-tag">Workshop</p>
  <h3>Pottery weekends</h3>
  <p>Two days at the wheel, glaze included. This card follows your cursor — a small delight, best used once per page.</p>
</article>`,
  css:`.hv-tilt{background:#fffdf6;border:1px solid #e8dcc3;border-radius:12px;padding:22px;max-width:300px;font-family:sans-serif;transition:transform .25s ease;will-change:transform}
.hv-tilt-tag{font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#1d4ed8;margin:0 0 8px}
.hv-tilt h3{margin:0 0 8px;font-size:17px;color:#17191f}
.hv-tilt p{margin:0;color:#6a6151;font-size:14px;line-height:1.6}`,
  js:`var hvTilt = document.querySelector(".hv-tilt");
hvTilt.addEventListener("mousemove", function (e) {
  var r = hvTilt.getBoundingClientRect();
  var x = (e.clientX - r.left) / r.width - 0.5;
  var y = (e.clientY - r.top) / r.height - 0.5;
  hvTilt.style.transform = "perspective(700px) rotateY(" + (x * 14) + "deg) rotateX(" + (-y * 14) + "deg)";
});
hvTilt.addEventListener("mouseleave", function () { hvTilt.style.transform = ""; });`
},

/* ================= MORE PIECES ================= */
{
  id:"more-toggle", name:"Toggle switch", cat:"More pieces",
  note:"The on/off switch from settings screens. Pure CSS on a checkbox — keyboard friendly.",
  html:`<label class="mp-toggle">
  <input type="checkbox" checked>
  <span class="mp-toggle-track"><span class="mp-toggle-dot"></span></span>
  Email notifications
</label>`,
  css:`.mp-toggle{display:inline-flex;align-items:center;gap:11px;cursor:pointer;font-family:sans-serif;font-size:14.5px;color:#17191f}
.mp-toggle input{position:absolute;opacity:0;width:0;height:0}
.mp-toggle-track{width:46px;height:26px;border-radius:999px;background:#d9cdb0;position:relative;transition:background .25s ease;flex:none}
.mp-toggle-dot{position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fffdf6;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .25s ease}
.mp-toggle input:checked + .mp-toggle-track{background:#1d4ed8}
.mp-toggle input:checked + .mp-toggle-track .mp-toggle-dot{transform:translateX(20px)}
.mp-toggle input:focus-visible + .mp-toggle-track{outline:2px solid #17191f;outline-offset:2px}`
},
{
  id:"more-accordion", name:"Accordion", cat:"More pieces",
  note:"Questions that open one at a time. Built on the native details element — no JS at all.",
  html:`<div class="mp-acc">
  <details open>
    <summary>How long does delivery take?</summary>
    <p>Two to four working days in the city, up to a week outside it.</p>
  </details>
  <details>
    <summary>Can I return a piece?</summary>
    <p>Yes — within 30 days, unworn, with the receipt.</p>
  </details>
  <details>
    <summary>Do you repair old pieces?</summary>
    <p>We do. Bring it in or post it; assessment is free.</p>
  </details>
</div>`,
  css:`.mp-acc{width:320px;max-width:100%;font-family:sans-serif;background:#fffdf6;border:1px solid #e8dcc3;border-radius:10px;overflow:hidden}
.mp-acc details{border-bottom:1px solid #eee1c2}
.mp-acc details:last-child{border-bottom:0}
.mp-acc summary{padding:14px 16px;font-weight:600;font-size:14.5px;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center}
.mp-acc summary::-webkit-details-marker{display:none}
.mp-acc summary::after{content:"+";font-size:18px;color:#8b7f66;font-weight:400}
.mp-acc details[open ] summary::after{content:"–"}
.mp-acc p{margin:0;padding:0 16px 15px;color:#6a6151;font-size:14px;line-height:1.6}`
},
{
  id:"more-skeleton", name:"Skeleton loader", cat:"More pieces",
  note:"Grey shapes that shimmer while content loads — kinder than a spinner.",
  html:`<div class="mp-skel" aria-hidden="true">
  <div class="mp-skel-row">
    <div class="mp-skel-avatar"></div>
    <div class="mp-skel-lines"><div class="mp-skel-line w60"></div><div class="mp-skel-line w40"></div></div>
  </div>
  <div class="mp-skel-line w100"></div>
  <div class="mp-skel-line w80"></div>
</div>`,
  css:`.mp-skel{width:320px;max-width:100%;background:#fffdf6;border:1px solid #e8dcc3;border-radius:10px;padding:18px;font-family:sans-serif}
.mp-skel-row{display:flex;gap:12px;align-items:center;margin-bottom:16px}
.mp-skel-avatar{width:42px;height:42px;border-radius:50%;flex:none}
.mp-skel-lines{flex:1;display:flex;flex-direction:column;gap:8px}
.mp-skel-line{height:12px;border-radius:6px;margin-bottom:10px}
.mp-skel-line:last-child{margin-bottom:0}
.mp-skel-lines .mp-skel-line{margin-bottom:0}
.w40{width:40%}.w60{width:60%}.w80{width:80%}.w100{width:100%}
.mp-skel-avatar,.mp-skel-line{background:linear-gradient(100deg,#ede2c6 40%,#faf3e3 50%,#ede2c6 60%);background-size:200% 100%;animation:mp-shimmer 1.4s linear infinite}
@keyframes mp-shimmer{to{background-position:-200% 0}}`
},
{
  id:"more-marquee", name:"Marquee strip", cat:"More pieces",
  note:"An endlessly scrolling strip — offers, names, press mentions. Pauses on hover.",
  html:`<div class="mp-marquee">
  <div class="mp-marquee-track">
    <span>Free delivery over ₹999</span><span>•</span><span>30-day returns</span><span>•</span><span>Handmade in small batches</span><span>•</span><span>Free delivery over ₹999</span><span>•</span><span>30-day returns</span><span>•</span><span>Handmade in small batches</span><span>•</span>
  </div>
</div>`,
  css:`.mp-marquee{width:100%;overflow:hidden;background:#1d4ed8;color:#fff;border-radius:8px;font-family:sans-serif;padding:11px 0}
.mp-marquee-track{display:inline-flex;gap:26px;white-space:nowrap;padding-left:26px;animation:mp-scroll 16s linear infinite;font-size:13.5px;font-weight:500}
.mp-marquee:hover .mp-marquee-track{animation-play-state:paused}
@keyframes mp-scroll{to{transform:translateX(-50%)}}`
},
{
  id:"more-toast", name:"Toast message", cat:"More pieces",
  note:"A small confirmation that slides up and fades away. Click the button.",
  html:`<div class="mp-toastdemo">
  <button class="mp-toast-btn" type="button">Save address</button>
  <div class="mp-toast-msg" role="status">✓ Address saved</div>
</div>`,
  css:`.mp-toastdemo{position:relative;width:100%;min-height:120px;display:flex;align-items:center;justify-content:center;font-family:sans-serif}
.mp-toast-btn{border:0;background:#1d4ed8;color:#fff;border-radius:9px;padding:12px 22px;font-weight:600;font-size:14.5px;cursor:pointer;font-family:inherit}
.mp-toast-msg{position:absolute;left:50%;bottom:6px;transform:translate(-50%,10px);background:#1d4ed8;color:#fff;padding:10px 16px;border-radius:8px;font-size:13.5px;opacity:0;pointer-events:none;transition:opacity .3s ease,transform .3s ease;white-space:nowrap}
.mp-toast-msg.show{opacity:1;transform:translate(-50%,0)}`,
  js:`var mpToastTimer;
document.querySelector(".mp-toast-btn").addEventListener("click", function () {
  var msg = document.querySelector(".mp-toast-msg");
  msg.classList.add("show");
  clearTimeout(mpToastTimer);
  mpToastTimer = setTimeout(function () { msg.classList.remove("show"); }, 2200);
});`
},

{
  id:"more-counter", name:"Count-up numbers", cat:"More pieces",
  note:"Stats that count up when they scroll into view — the numbers strip on landing pages. Scroll this card in, or press Replay.",
  html:`<div class="mp-count">
  <div class="mp-count-grid">
    <div><strong data-n="1280">0</strong><span>Orders shipped</span></div>
    <div><strong data-n="96">0</strong><span>Five-star reviews %</span></div>
    <div><strong data-n="14">0</strong><span>Years at the bench</span></div>
  </div>
  <button class="mp-count-btn" type="button">Replay</button>
</div>`,
  css:`.mp-count{width:340px;max-width:100%;background:#fffdf6;border:1px solid #e8dcc3;border-radius:10px;padding:20px;font-family:sans-serif;text-align:center}
.mp-count-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px}
.mp-count-grid strong{display:block;font-size:26px;color:#1d4ed8;letter-spacing:-.02em}
.mp-count-grid span{font-size:12px;color:#8b7f66}
.mp-count-btn{border:1px solid #d9cdb0;background:#fffdf6;border-radius:8px;padding:8px 16px;font-size:13.5px;font-weight:500;cursor:pointer;font-family:inherit;color:#17191f}`,
  js:`var mpNums = document.querySelectorAll(".mp-count-grid strong");
function mpRun() {
  mpNums.forEach(function (el) {
    var target = Number(el.dataset.n), start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1200, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-IN");
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}
var mpIO = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) { if (e.isIntersecting) { mpRun(); mpIO.disconnect(); } });
}, { threshold: 0.4 });
mpIO.observe(document.querySelector(".mp-count"));
document.querySelector(".mp-count-btn").addEventListener("click", mpRun);`
},

/* ================= FORMS ================= */
{
  id:"form-float", name:"Floating label input", cat:"Forms",
  note:"The label sits inside the box, then floats up when you type. Standard on signup and checkout forms.",
  html:`<div class="fm-float">
  <div class="fm-float-field">
    <input type="text" id="fm-name" placeholder=" " autocomplete="off">
    <label for="fm-name">Full name</label>
  </div>
  <div class="fm-float-field">
    <input type="email" id="fm-email" placeholder=" " autocomplete="off">
    <label for="fm-email">Email address</label>
  </div>
</div>`,
  css:`.fm-float{width:300px;max-width:100%;display:flex;flex-direction:column;gap:14px;font-family:sans-serif}
.fm-float-field{position:relative}
.fm-float-field input{width:100%;padding:15px 13px 13px;border:1px solid #d9cdb0;border-radius:9px;font-size:15px;font-family:inherit;background:#fffdf6;color:#17191f}
.fm-float-field input:focus{outline:2px solid #17191f;outline-offset:0;border-color:#1d4ed8}
.fm-float-field label{position:absolute;left:10px;top:14px;padding:0 4px;background:#fffdf6;color:#8b7f66;font-size:15px;pointer-events:none;transition:all .18s ease}
.fm-float-field input:focus + label,.fm-float-field input:not(:placeholder-shown) + label{top:-8px;font-size:12px;color:#17191f;font-weight:600}`
},
{
  id:"form-check", name:"Custom checkbox & radio pills", cat:"Forms",
  note:"Native inputs restyled: a tick box you can actually see, and radio choices as tappable pills.",
  html:`<div class="fm-check">
  <label class="fm-check-box"><input type="checkbox" checked><span class="fm-check-mark"></span> Add gift wrapping</label>
  <label class="fm-check-box"><input type="checkbox"><span class="fm-check-mark"></span> Email me the receipt</label>
  <div class="fm-check-pills" role="group" aria-label="Size">
    <label><input type="radio" name="fm-size"><span>S</span></label>
    <label><input type="radio" name="fm-size" checked><span>M</span></label>
    <label><input type="radio" name="fm-size"><span>L</span></label>
    <label><input type="radio" name="fm-size"><span>XL</span></label>
  </div>
</div>`,
  css:`.fm-check{display:flex;flex-direction:column;gap:13px;font-family:sans-serif;font-size:14.5px;color:#17191f}
.fm-check-box{display:flex;align-items:center;gap:10px;cursor:pointer}
.fm-check-box input{position:absolute;opacity:0;width:0;height:0}
.fm-check-mark{width:21px;height:21px;border:1.5px solid #c9bc9c;border-radius:6px;flex:none;position:relative;transition:background .15s ease,border-color .15s ease;background:#fffdf6}
.fm-check-box input:checked + .fm-check-mark{background:#1d4ed8;border-color:#1d4ed8}
.fm-check-box input:checked + .fm-check-mark::after{content:"";position:absolute;left:6px;top:2.5px;width:5px;height:10px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}
.fm-check-box input:focus-visible + .fm-check-mark{outline:2px solid #17191f;outline-offset:2px}
.fm-check-pills{display:flex;gap:8px}
.fm-check-pills input{position:absolute;opacity:0;width:0;height:0}
.fm-check-pills span{display:inline-block;padding:8px 16px;border:1.5px solid #d9cdb0;border-radius:999px;cursor:pointer;font-weight:500;background:#fffdf6}
.fm-check-pills input:checked + span{background:#1d4ed8;color:#fff;border-color:#1d4ed8}
.fm-check-pills input:focus-visible + span{outline:2px solid #17191f;outline-offset:2px}`
},
{
  id:"form-range", name:"Range slider with value", cat:"Forms",
  note:"A styled slider that prints its value as it moves — budgets, quantities, distances. Drag it.",
  html:`<div class="fm-range">
  <div class="fm-range-head"><label for="fm-range-input">Budget</label><output class="fm-range-out" for="fm-range-input">₹2,500</output></div>
  <input type="range" id="fm-range-input" class="fm-range-input" min="500" max="10000" step="100" value="2500">
  <div class="fm-range-scale"><span>₹500</span><span>₹10,000</span></div>
</div>`,
  css:`.fm-range{width:300px;max-width:100%;font-family:sans-serif}
.fm-range-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}
.fm-range-head label{font-size:14px;font-weight:600;color:#17191f}
.fm-range-out{font-size:15px;font-weight:700;color:#17191f}
.fm-range-input{width:100%;appearance:none;-webkit-appearance:none;height:6px;border-radius:3px;background:#e9dec6;outline-offset:4px;cursor:pointer}
.fm-range-input::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#fffdf6;border:2px solid #17191f;box-shadow:0 1px 4px rgba(0,0,0,.2);cursor:grab}
.fm-range-input::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:#fffdf6;border:2px solid #17191f;box-shadow:0 1px 4px rgba(0,0,0,.2);cursor:grab}
.fm-range-scale{display:flex;justify-content:space-between;font-size:12px;color:#8b7f66;margin-top:8px}`,
  js:`var fmRange = document.querySelector(".fm-range-input");
var fmOut = document.querySelector(".fm-range-out");
fmRange.addEventListener("input", function () {
  fmOut.textContent = "₹" + Number(fmRange.value).toLocaleString("en-IN");
});`
},
{
  id:"form-rating", name:"Star rating", cat:"Forms",
  note:"Tap a star to rate; the choice stays lit. The feedback widget on every shop and app.",
  html:`<div class="fm-rating">
  <p class="fm-rating-q">How was the delivery?</p>
  <div class="fm-rating-stars" role="radiogroup" aria-label="Your rating">
    <button type="button" data-v="1" aria-label="1 star">★</button>
    <button type="button" data-v="2" aria-label="2 stars">★</button>
    <button type="button" data-v="3" aria-label="3 stars">★</button>
    <button type="button" data-v="4" aria-label="4 stars">★</button>
    <button type="button" data-v="5" aria-label="5 stars">★</button>
  </div>
  <p class="fm-rating-msg">Tap a star</p>
</div>`,
  css:`.fm-rating{text-align:center;font-family:sans-serif}
.fm-rating-q{margin:0 0 10px;font-size:15px;font-weight:600;color:#17191f}
.fm-rating-stars{display:flex;gap:4px;justify-content:center}
.fm-rating-stars button{border:0;background:none;font-size:32px;line-height:1;color:#ddd0b2;cursor:pointer;padding:2px;transition:transform .12s ease,color .12s ease}
.fm-rating-stars button:hover{transform:scale(1.15)}
.fm-rating-stars button.lit{color:#1d4ed8}
.fm-rating-msg{margin:10px 0 0;font-size:13.5px;color:#8b7f66;min-height:20px}`,
  js:`var fmStars = document.querySelectorAll(".fm-rating-stars button");
var fmMsg = document.querySelector(".fm-rating-msg");
var fmWords = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];
fmStars.forEach(function (star) {
  star.addEventListener("click", function () {
    var v = Number(star.dataset.v);
    fmStars.forEach(function (s) { s.classList.toggle("lit", Number(s.dataset.v) <= v); });
    fmMsg.textContent = v + " of 5 — " + fmWords[v];
  });
});`
},

{
  id:"form-search", name:"Expanding search box", cat:"Forms",
  note:"A small quiet search field that stretches wide when you click into it. Pure CSS, using :focus-within.",
  html:`<div class="fm-search" role="search">
  <span class="fm-search-ico" aria-hidden="true">⌕</span>
  <input type="search" placeholder="Search the shelf…" aria-label="Search">
</div>`,
  css:`.fm-search{display:flex;align-items:center;gap:8px;width:190px;max-width:100%;background:#fffdf6;border:1.5px solid #d9cdb0;border-radius:999px;padding:10px 16px;font-family:sans-serif;transition:width .35s ease,border-color .2s ease}
.fm-search:focus-within{width:300px;border-color:#1d4ed8}
.fm-search-ico{color:#8b7f66;font-size:17px;line-height:1;flex:none}
.fm-search input{border:0;background:none;outline:none;font:inherit;font-size:14.5px;color:#17191f;width:100%;min-width:0}
.fm-search input::placeholder{color:#a3977d}`
},

/* ================= TABS & POPUPS ================= */
{
  id:"tabs-basic", name:"Content tabs", cat:"Tabs & popups",
  note:"One box, several panels — description, specs, reviews. Click the tabs.",
  html:`<div class="tp-tabs">
  <div class="tp-tabs-bar" role="tablist">
    <button type="button" class="active" data-t="0">Description</button>
    <button type="button" data-t="1">Specifications</button>
    <button type="button" data-t="2">Reviews</button>
  </div>
  <div class="tp-tabs-panel active">A resoleable trail boot in full-grain leather. Broken in over a weekend, comfortable for a full day out.</div>
  <div class="tp-tabs-panel">Weight 640 g per boot · Leather upper · Vibram-style lugged sole · Sizes 6–12.</div>
  <div class="tp-tabs-panel">“Walked 90 km in them the first week. No blisters.” — and 41 more reviews like it.</div>
</div>`,
  css:`.tp-tabs{width:340px;max-width:100%;background:#fffdf6;border:1px solid #e8dcc3;border-radius:10px;overflow:hidden;font-family:sans-serif}
.tp-tabs-bar{display:flex;border-bottom:1px solid #e8dcc3;background:#faf3e3}
.tp-tabs-bar button{flex:1;border:0;background:none;padding:12px 6px;font-size:13.5px;font-weight:500;color:#8b7f66;cursor:pointer;font-family:inherit;border-bottom:2px solid transparent;margin-bottom:-1px}
.tp-tabs-bar button.active{color:#17191f;font-weight:600;border-bottom-color:#1d4ed8;background:#fffdf6}
.tp-tabs-panel{display:none;padding:16px;font-size:14px;line-height:1.65;color:#5d5648}
.tp-tabs-panel.active{display:block}`,
  js:`var tpBtns = document.querySelectorAll(".tp-tabs-bar button");
var tpPanels = document.querySelectorAll(".tp-tabs-panel");
tpBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    tpBtns.forEach(function (b) { b.classList.remove("active"); });
    tpPanels.forEach(function (p) { p.classList.remove("active"); });
    btn.classList.add("active");
    tpPanels[Number(btn.dataset.t)].classList.add("active");
  });
});`
},
{
  id:"modal-basic", name:"Popup / modal dialog", cat:"Tabs & popups",
  note:"A box that appears over the page with the background dimmed. Click “Delete account”.",
  html:`<div class="tp-modal">
  <p class="tp-modal-body">Account settings live here. The dangerous button opens a confirmation first.</p>
  <button class="tp-modal-open" type="button">Delete account</button>
  <div class="tp-modal-veil">
    <div class="tp-modal-box" role="dialog" aria-modal="true" aria-labelledby="tp-modal-title">
      <h3 id="tp-modal-title">Delete this account?</h3>
      <p>Your orders and saved addresses go with it. This cannot be undone.</p>
      <div class="tp-modal-actions">
        <button class="tp-modal-cancel" type="button">Keep account</button>
        <button class="tp-modal-confirm" type="button">Yes, delete</button>
      </div>
    </div>
  </div>
</div>`,
  css:`.tp-modal{position:relative;width:100%;max-width:360px;height:230px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:10px;padding:18px;font-family:sans-serif;overflow:hidden}
.tp-modal-body{color:#6a6151;font-size:14px;line-height:1.6;margin:0 0 14px}
.tp-modal-open{border:1.5px solid #b3261e;color:#b3261e;background:#fffdf6;border-radius:8px;padding:10px 16px;font-weight:600;font-size:14px;cursor:pointer;font-family:inherit}
.tp-modal-veil{position:absolute;inset:0;background:rgba(20,20,20,.45);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;pointer-events:none;transition:opacity .25s ease}
.tp-modal.open .tp-modal-veil{opacity:1;pointer-events:auto}
.tp-modal-box{background:#fffdf6;border-radius:12px;padding:20px;max-width:290px;transform:translateY(8px) scale(.98);transition:transform .25s ease}
.tp-modal.open .tp-modal-box{transform:none}
.tp-modal-box h3{margin:0 0 8px;font-size:16.5px}
.tp-modal-box p{margin:0 0 16px;color:#6a6151;font-size:14px;line-height:1.6}
.tp-modal-actions{display:flex;gap:9px;justify-content:flex-end}
.tp-modal-cancel{border:1px solid #d9cdb0;background:#fffdf6;border-radius:8px;padding:9px 14px;font-size:13.5px;font-weight:500;cursor:pointer;font-family:inherit}
.tp-modal-confirm{border:0;background:#b3261e;color:#fff;border-radius:8px;padding:9px 14px;font-size:13.5px;font-weight:600;cursor:pointer;font-family:inherit}`,
  js:`var tpModal = document.querySelector(".tp-modal");
document.querySelector(".tp-modal-open").addEventListener("click", function () { tpModal.classList.add("open"); });
document.querySelector(".tp-modal-cancel").addEventListener("click", function () { tpModal.classList.remove("open"); });
document.querySelector(".tp-modal-confirm").addEventListener("click", function () { tpModal.classList.remove("open"); });
document.querySelector(".tp-modal-veil").addEventListener("click", function (e) { if (e.target === this) tpModal.classList.remove("open"); });`
},
{
  id:"dropdown-basic", name:"Dropdown menu", cat:"Tabs & popups",
  note:"A button that opens a small menu underneath it — profile menus, sort options, actions.",
  html:`<div class="tp-drop">
  <button class="tp-drop-btn" type="button" aria-expanded="false">My account <span class="tp-drop-caret">▾</span></button>
  <div class="tp-drop-menu">
    <a href="#">Orders</a><a href="#">Saved addresses</a><a href="#">Wishlist</a>
    <span class="tp-drop-sep"></span>
    <a href="#">Sign out</a>
  </div>
</div>`,
  css:`.tp-drop{position:relative;font-family:sans-serif;display:inline-block}
.tp-drop-btn{display:inline-flex;align-items:center;gap:8px;border:1px solid #d9cdb0;background:#fffdf6;border-radius:9px;padding:10px 15px;font-size:14.5px;font-weight:500;cursor:pointer;font-family:inherit;color:#17191f}
.tp-drop-caret{font-size:11px;color:#8b7f66;transition:transform .2s ease}
.tp-drop.open .tp-drop-caret{transform:rotate(180deg)}
.tp-drop-menu{position:absolute;top:calc(100% + 6px);left:0;min-width:200px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:10px;box-shadow:0 12px 28px rgba(0,0,0,.10);padding:6px;opacity:0;transform:translateY(-4px);pointer-events:none;transition:opacity .18s ease,transform .18s ease;z-index:5}
.tp-drop.open .tp-drop-menu{opacity:1;transform:none;pointer-events:auto}
.tp-drop-menu a{display:block;padding:9px 11px;color:#26221b;text-decoration:none;font-size:14px;border-radius:6px}
.tp-drop-menu a:hover{background:#f5edd9}
.tp-drop-sep{display:block;height:1px;background:#eee1c2;margin:5px 4px}`,
  js:`var tpDrop = document.querySelector(".tp-drop");
var tpDropBtn = document.querySelector(".tp-drop-btn");
tpDropBtn.addEventListener("click", function () {
  var open = tpDrop.classList.toggle("open");
  tpDropBtn.setAttribute("aria-expanded", open);
});
document.addEventListener("click", function (e) {
  if (!tpDrop.contains(e.target)) { tpDrop.classList.remove("open"); tpDropBtn.setAttribute("aria-expanded", "false"); }
});`
},
{
  id:"tooltip-basic", name:"Tooltip", cat:"Tabs & popups",
  note:"A small label that appears when you hover or focus a word. Pure CSS — hover the dotted words.",
  html:`<p class="tp-tip-text">Orders ship in <span class="tp-tip" tabindex="0">2–4 days<span class="tp-tip-box">Working days, Mon–Sat. Holidays add a day.</span></span> and returns are <span class="tp-tip" tabindex="0">free<span class="tp-tip-box">Free within 30 days, tag still on.</span></span> in the city.</p>`,
  css:`.tp-tip-text{font-family:sans-serif;font-size:15px;color:#474136;line-height:1.7;max-width:320px;margin:0;text-align:center}
.tp-tip{position:relative;border-bottom:1.5px dotted #17191f;color:#17191f;font-weight:600;cursor:help}
.tp-tip-box{position:absolute;left:50%;bottom:calc(100% + 9px);transform:translate(-50%,4px);width:190px;background:#1d4ed8;color:#fff;font-size:12.5px;font-weight:400;line-height:1.5;padding:8px 11px;border-radius:8px;opacity:0;pointer-events:none;transition:opacity .2s ease,transform .2s ease;z-index:5;text-align:left}
.tp-tip-box::after{content:"";position:absolute;top:100%;left:50%;transform:translateX(-50%);border:5px solid transparent;border-top-color:#1d4ed8}
.tp-tip:hover .tp-tip-box,.tp-tip:focus .tp-tip-box{opacity:1;transform:translate(-50%,0)}`
},

/* ================= SLIDERS ================= */
{
  id:"slider-beforeafter", name:"Before / after slider", cat:"Sliders",
  note:"Drag the handle to compare two pictures — the tool for renovations, retouching, restorations.",
  html:`<div class="sl-ba">
  <svg class="sl-ba-img" viewBox="0 0 320 210" role="img" aria-label="Room before renovation"><rect width="320" height="210" fill="#e0d5b6"/><rect x="34" y="52" width="86" height="102" fill="#cabd9d"/><rect x="200" y="52" width="86" height="102" fill="#cabd9d"/><rect y="168" width="320" height="42" fill="#c2b48f"/><path d="M60 154 L96 96 M96 154 L60 96" stroke="#ab9c72" stroke-width="5"/></svg>
  <div class="sl-ba-top">
    <svg class="sl-ba-img" viewBox="0 0 320 210" role="img" aria-label="Room after renovation"><rect width="320" height="210" fill="#f7efdb"/><rect x="34" y="52" width="86" height="102" fill="#cfe0ea"/><rect x="200" y="52" width="86" height="102" fill="#cfe0ea"/><rect y="168" width="320" height="42" fill="#c9b18a"/><rect x="138" y="118" width="44" height="50" rx="4" fill="#8a6f4d"/><circle cx="243" cy="86" r="15" fill="#e8c96a"/></svg>
  </div>
  <span class="sl-ba-tag sl-ba-tag-l">Before</span>
  <span class="sl-ba-tag sl-ba-tag-r">After</span>
  <div class="sl-ba-handle"></div>
  <input type="range" class="sl-ba-range" min="0" max="100" value="50" aria-label="Compare before and after">
</div>`,
  css:`.sl-ba{position:relative;width:320px;max-width:100%;border-radius:10px;overflow:hidden;font-family:sans-serif;line-height:0;--pos:50%}
.sl-ba-img{width:100%;height:auto;display:block}
.sl-ba-top{position:absolute;inset:0;overflow:hidden;width:var(--pos)}
.sl-ba-top .sl-ba-img{width:320px;max-width:none}
.sl-ba-tag{position:absolute;top:10px;font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;background:rgba(255,255,255,.88);color:#17191f;padding:4px 9px;border-radius:6px;line-height:1.4}
.sl-ba-tag-l{left:10px}
.sl-ba-tag-r{right:10px}
.sl-ba-handle{position:absolute;top:0;bottom:0;left:var(--pos);width:2.5px;background:#fffdf6;box-shadow:0 0 8px rgba(0,0,0,.35);transform:translateX(-50%);pointer-events:none}
.sl-ba-handle::after{content:"⇔";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:34px;height:34px;border-radius:50%;background:#fffdf6;color:#17191f;display:flex;align-items:center;justify-content:center;font-size:15px;box-shadow:0 2px 8px rgba(0,0,0,.3);line-height:1}
.sl-ba-range{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0;-webkit-appearance:none;appearance:none}
.sl-ba-range::-webkit-slider-thumb{-webkit-appearance:none;width:34px;height:210px;cursor:ew-resize}`,
  js:`var slBa = document.querySelector(".sl-ba");
var slRange = document.querySelector(".sl-ba-range");
slRange.addEventListener("input", function () {
  slBa.style.setProperty("--pos", slRange.value + "%");
});`
},
{
  id:"slider-carousel", name:"Simple carousel", cat:"Sliders",
  note:"Pictures that slide sideways with arrows and dots. No auto-play — the visitor drives.",
  html:`<div class="sl-car">
  <div class="sl-car-track">
    <figure><svg viewBox="0 0 320 200"><rect width="320" height="200" fill="#eee1c2"/><path d="M0 150 L100 84 L190 132 L250 96 L320 140 L320 200 L0 200 Z" fill="#b3a37e"/><circle cx="262" cy="44" r="19" fill="#d9c491"/></svg><figcaption>Walk 1 — The ridge loop</figcaption></figure>
    <figure><svg viewBox="0 0 320 200"><rect width="320" height="200" fill="#dde8ee"/><path d="M0 168 Q80 140 160 162 T320 156 L320 200 L0 200 Z" fill="#7e97a8"/><rect x="36" y="60" width="52" height="66" fill="#b7c9d4"/></svg><figcaption>Walk 2 — Lakeside cottages</figcaption></figure>
    <figure><svg viewBox="0 0 320 200"><rect width="320" height="200" fill="#f2e8d0"/><path d="M0 176 L320 120 L320 200 L0 200 Z" fill="#c4ad7c"/><circle cx="70" cy="52" r="22" fill="#dcc793"/></svg><figcaption>Walk 3 — The high pass</figcaption></figure>
  </div>
  <button class="sl-car-btn sl-car-prev" type="button" aria-label="Previous">‹</button>
  <button class="sl-car-btn sl-car-next" type="button" aria-label="Next">›</button>
  <div class="sl-car-dots"></div>
</div>`,
  css:`.sl-car{position:relative;width:320px;max-width:100%;border-radius:10px;overflow:hidden;font-family:sans-serif;background:#fffdf6;border:1px solid #e8dcc3}
.sl-car-track{display:flex;transition:transform .45s ease}
.sl-car-track figure{margin:0;flex:0 0 100%;line-height:0}
.sl-car-track svg{width:100%;height:auto;display:block}
.sl-car-track figcaption{line-height:1.5;padding:11px 14px;font-size:13.5px;font-weight:500;color:#332e25}
.sl-car-btn{position:absolute;top:86px;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:#17191f;font-size:21px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center;line-height:1}
.sl-car-prev{left:10px}
.sl-car-next{right:10px}
.sl-car-dots{position:absolute;top:176px;left:0;right:0;display:flex;gap:6px;justify-content:center}
.sl-car-dots button{width:8px;height:8px;border-radius:50%;border:0;background:rgba(255,255,255,.55);cursor:pointer;padding:0}
.sl-car-dots button.active{background:#fffdf6;transform:scale(1.25)}`,
  js:`var slTrack = document.querySelector(".sl-car-track");
var slSlides = slTrack.children.length;
var slDots = document.querySelector(".sl-car-dots");
var slIndex = 0;
for (var i = 0; i < slSlides; i++) {
  var d = document.createElement("button");
  d.type = "button";
  d.setAttribute("aria-label", "Go to slide " + (i + 1));
  (function (n) { d.addEventListener("click", function () { slGo(n); }); })(i);
  slDots.appendChild(d);
}
function slGo(n) {
  slIndex = (n + slSlides) % slSlides;
  slTrack.style.transform = "translateX(-" + slIndex * 100 + "%)";
  slDots.querySelectorAll("button").forEach(function (b, j) { b.classList.toggle("active", j === slIndex); });
}
document.querySelector(".sl-car-prev").addEventListener("click", function () { slGo(slIndex - 1); });
document.querySelector(".sl-car-next").addEventListener("click", function () { slGo(slIndex + 1); });
slGo(0);`
},

/* ================= PAGE PIECES ================= */
{
  id:"page-pricing", name:"Pricing table", cat:"Page pieces",
  note:"Three plans side by side, the middle one marked as the usual choice.",
  html:`<div class="pg-price">
  <div class="pg-price-card">
    <h3>Starter</h3><p class="pg-price-amt">₹499<span>/mo</span></p>
    <ul><li>1 project</li><li>Basic analytics</li><li>Email support</li></ul>
    <a href="#" class="pg-price-btn">Choose Starter</a>
  </div>
  <div class="pg-price-card pg-price-mid">
    <p class="pg-price-flag">Most chosen</p>
    <h3>Studio</h3><p class="pg-price-amt">₹1,499<span>/mo</span></p>
    <ul><li>10 projects</li><li>Full analytics</li><li>Priority support</li><li>Custom domain</li></ul>
    <a href="#" class="pg-price-btn">Choose Studio</a>
  </div>
  <div class="pg-price-card">
    <h3>Agency</h3><p class="pg-price-amt">₹3,999<span>/mo</span></p>
    <ul><li>Unlimited projects</li><li>Team seats</li><li>Phone support</li></ul>
    <a href="#" class="pg-price-btn">Choose Agency</a>
  </div>
</div>`,
  css:`.pg-price{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:100%;max-width:560px;font-family:sans-serif}
.pg-price-card{background:#fffdf6;border:1px solid #e8dcc3;border-radius:10px;padding:18px 16px;display:flex;flex-direction:column;position:relative}
.pg-price-card h3{margin:0 0 6px;font-size:15px}
.pg-price-amt{margin:0 0 12px;font-size:24px;font-weight:700}
.pg-price-amt span{font-size:13px;font-weight:500;color:#8b7f66}
.pg-price-card ul{margin:0 0 16px;padding:0;list-style:none;font-size:13px;color:#6a6151;line-height:2}
.pg-price-btn{margin-top:auto;text-align:center;border:1.5px solid #17191f;color:#17191f;text-decoration:none;border-radius:8px;padding:9px;font-size:13.5px;font-weight:600}
.pg-price-mid{border:2px solid #17191f}
.pg-price-mid .pg-price-btn{background:#1d4ed8;color:#fff}
.pg-price-flag{position:absolute;top:-11px;left:50%;transform:translateX(-50%);background:#1d4ed8;color:#fff;font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:3px 10px;border-radius:999px;margin:0;white-space:nowrap}
@media (max-width:520px){.pg-price{grid-template-columns:1fr}}`
},
{
  id:"page-steps", name:"Progress steps", cat:"Page pieces",
  note:"Where am I in the process — cart, address, payment, done. Use the buttons to move it.",
  html:`<div class="pg-steps">
  <ol class="pg-steps-list">
    <li class="done"><span>1</span>Cart</li>
    <li class="done"><span>2</span>Address</li>
    <li class="current"><span>3</span>Payment</li>
    <li><span>4</span>Done</li>
  </ol>
  <div class="pg-steps-btns">
    <button type="button" class="pg-steps-back">← Back</button>
    <button type="button" class="pg-steps-next">Next →</button>
  </div>
</div>`,
  css:`.pg-steps{width:100%;max-width:460px;font-family:sans-serif}
.pg-steps-list{display:flex;list-style:none;margin:0 0 18px;padding:0}
.pg-steps-list li{flex:1;text-align:center;font-size:12.5px;color:#8b7f66;font-weight:500;position:relative;padding-top:2px}
.pg-steps-list li span{display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;border:2px solid #d9cdb0;background:#fffdf6;color:#8b7f66;font-weight:700;font-size:13px;margin:0 auto 7px;position:relative;z-index:1}
.pg-steps-list li::before{content:"";position:absolute;top:16px;left:-50%;width:100%;height:2px;background:#e9dec6;z-index:0}
.pg-steps-list li:first-child::before{display:none}
.pg-steps-list li.done{color:#17191f}
.pg-steps-list li.done span{background:#1d4ed8;border-color:#1d4ed8;color:#fff}
.pg-steps-list li.done::before{background:#1d4ed8}
.pg-steps-list li.current{color:#17191f;font-weight:700}
.pg-steps-list li.current span{border-color:#1d4ed8;color:#17191f}
.pg-steps-btns{display:flex;gap:9px;justify-content:center}
.pg-steps-btns button{border:1px solid #d9cdb0;background:#fffdf6;border-radius:8px;padding:9px 16px;font-size:13.5px;font-weight:500;cursor:pointer;font-family:inherit}
.pg-steps-next{background:#1d4ed8 !important;color:#fff;border-color:#1d4ed8 !important}`,
  js:`var pgItems = document.querySelectorAll(".pg-steps-list li");
var pgCurrent = 2;
function pgRender() {
  pgItems.forEach(function (li, i) {
    li.classList.toggle("done", i < pgCurrent);
    li.classList.toggle("current", i === pgCurrent);
  });
}
document.querySelector(".pg-steps-next").addEventListener("click", function () { if (pgCurrent < pgItems.length - 1) { pgCurrent++; pgRender(); } });
document.querySelector(".pg-steps-back").addEventListener("click", function () { if (pgCurrent > 0) { pgCurrent--; pgRender(); } });`
},
{
  id:"page-pagination", name:"Pagination", cat:"Page pieces",
  note:"Page numbers for long lists — the current page filled, the rest quiet. Click a number.",
  html:`<nav class="pg-pager" aria-label="Pages">
  <button type="button" class="pg-pager-arrow">‹ Prev</button>
  <button type="button">1</button>
  <button type="button" class="active">2</button>
  <button type="button">3</button>
  <button type="button">4</button>
  <span class="pg-pager-gap">…</span>
  <button type="button">12</button>
  <button type="button" class="pg-pager-arrow">Next ›</button>
</nav>`,
  css:`.pg-pager{display:flex;align-items:center;gap:5px;font-family:sans-serif;flex-wrap:wrap;justify-content:center}
.pg-pager button{min-width:38px;height:38px;padding:0 10px;border:1px solid #e9dec6;background:#fffdf6;border-radius:8px;font-size:14px;color:#332e25;cursor:pointer;font-family:inherit}
.pg-pager button:hover{border-color:#1d4ed8}
.pg-pager button.active{background:#1d4ed8;color:#fff;border-color:#1d4ed8;font-weight:600}
.pg-pager-arrow{font-size:13.5px !important;color:#6a6151 !important}
.pg-pager-gap{color:#8b7f66;padding:0 2px}`,
  js:`document.querySelectorAll(".pg-pager button:not(.pg-pager-arrow)").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".pg-pager button").forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
  });
});`
},
{
  id:"page-crumbs", name:"Breadcrumbs", cat:"Page pieces",
  note:"The trail at the top of a page — where you are and the way back. Pure CSS.",
  html:`<nav class="pg-crumbs" aria-label="Breadcrumb">
  <a href="#">Home</a><span aria-hidden="true">›</span>
  <a href="#">Shop</a><span aria-hidden="true">›</span>
  <a href="#">Boots</a><span aria-hidden="true">›</span>
  <strong aria-current="page">Trail boots — size 9</strong>
</nav>`,
  css:`.pg-crumbs{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-family:sans-serif;font-size:13.5px}
.pg-crumbs a{color:#8b7f66;text-decoration:none}
.pg-crumbs a:hover{color:#17191f;text-decoration:underline}
.pg-crumbs span{color:#cdc0a0;font-size:12px}
.pg-crumbs strong{color:#17191f;font-weight:600}`
},
{
  id:"page-top", name:"Back-to-top button", cat:"Page pieces",
  note:"Scroll the box — a button fades in at the corner and takes you back up. Click it.",
  html:`<div class="pg-top">
  <div class="pg-top-scroll">
    <h3>Our story, since 1998</h3>
    <p>We started with one workbench and a second-hand kiln. Scroll down — the button appears once you are deep in the page.</p>
    <p>By 2005 we were six people. By 2012, the workshop had a waiting list for commissions and a small shop at the front.</p>
    <p>Everything is still made in the same room. Clay on Mondays, glazing on Thursdays, the kiln opened on Saturday mornings.</p>
    <p>Visitors are welcome any day except Sunday. The kettle is usually on.</p>
    <p>That is the whole story — now tap the button and go back up.</p>
  </div>
  <button class="pg-top-btn" type="button" aria-label="Back to top">↑</button>
</div>`,
  css:`.pg-top{position:relative;width:100%;max-width:360px;font-family:sans-serif}
.pg-top-scroll{height:230px;overflow-y:auto;background:#fffdf6;border:1px solid #e8dcc3;border-radius:10px;padding:18px;font-size:14px;line-height:1.7;color:#5d5648}
.pg-top-scroll h3{margin:0 0 10px;color:#17191f;font-size:16px}
.pg-top-scroll p{margin:0 0 14px}
.pg-top-btn{position:absolute;right:14px;bottom:14px;width:42px;height:42px;border-radius:50%;border:0;background:#1d4ed8;color:#fff;font-size:18px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.25);opacity:0;transform:translateY(8px);pointer-events:none;transition:opacity .25s ease,transform .25s ease}
.pg-top-btn.show{opacity:1;transform:none;pointer-events:auto}`,
  js:`var pgBox = document.querySelector(".pg-top-scroll");
var pgBtn = document.querySelector(".pg-top-btn");
pgBox.addEventListener("scroll", function () {
  pgBtn.classList.toggle("show", pgBox.scrollTop > 110);
});
pgBtn.addEventListener("click", function () {
  pgBox.scrollTo({ top: 0, behavior: "smooth" });
});`
},
{
  id:"page-reveal", name:"Scroll reveal", cat:"Page pieces",
  note:"Blocks fade and rise as they enter the screen. Scroll the box slowly.",
  html:`<div class="pg-reveal">
  <p class="pg-reveal-hint">↓ Scroll</p>
  <div class="pg-reveal-block">First — the problem, stated plainly.</div>
  <div class="pg-reveal-block">Second — what we tried, and what failed.</div>
  <div class="pg-reveal-block">Third — the version that worked.</div>
  <div class="pg-reveal-block">Fourth — the numbers after a month.</div>
  <div class="pg-reveal-block">Last — what we would do differently.</div>
</div>`,
  css:`.pg-reveal{height:250px;overflow-y:auto;width:100%;max-width:360px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:10px;padding:16px;font-family:sans-serif}
.pg-reveal-hint{text-align:center;color:#8b7f66;font-size:12.5px;margin:2px 0 12px}
.pg-reveal-block{background:#f7efdb;border:1px solid #eee3cb;border-radius:9px;padding:16px;font-size:14px;color:#332e25;margin-bottom:12px;opacity:0;transform:translateY(16px);transition:opacity .55s ease,transform .55s ease}
.pg-reveal-block.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.pg-reveal-block{opacity:1;transform:none;transition:none}}`,
  js:`var pgBlocks = document.querySelectorAll(".pg-reveal-block");
var pgRoot = document.querySelector(".pg-reveal");
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  pgBlocks.forEach(function (b) { b.classList.add("in"); });
} else {
  var pgIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); pgIO.unobserve(e.target); } });
  }, { root: pgRoot, threshold: 0.4 });
  pgBlocks.forEach(function (b) { pgIO.observe(b); });
}`
},
{
  id:"page-progress", name:"Reading progress bar", cat:"Page pieces",
  note:"A thin blue bar pinned to the top that fills as you read — long articles use it to show how far through you are. Scroll the box.",
  html:`<div class="pg-prog">
  <div class="pg-prog-track"><div class="pg-prog-fill"></div></div>
  <div class="pg-prog-scroll">
    <h3>The long way down the coast</h3>
    <p>Day one began before the light did, with the ferry horn and a thermos of tea. Scroll — the bar above fills as you go.</p>
    <p>By noon the road had narrowed to a single lane of laterite, red dust on every leaf, the sea appearing and vanishing between the hills.</p>
    <p>We stopped where the fishermen mend nets, ate what they were eating, and were told — firmly — to stay for the evening catch.</p>
    <p>The last stretch is always the quietest. Lights come on one by one in the villages below, and the bar above reaches the end with you.</p>
  </div>
</div>`,
  css:`.pg-prog{position:relative;width:100%;max-width:360px;font-family:sans-serif}
.pg-prog-track{position:absolute;top:0;left:0;right:0;height:4px;background:#eee1c2;border-radius:10px 10px 0 0;overflow:hidden;z-index:2}
.pg-prog-fill{height:100%;width:0;background:#1d4ed8;transition:width .1s linear}
.pg-prog-scroll{height:230px;overflow-y:auto;background:#fffdf6;border:1px solid #e8dcc3;border-radius:10px;padding:20px 18px 18px;font-size:14px;line-height:1.7;color:#5d5648}
.pg-prog-scroll h3{margin:0 0 10px;color:#17191f;font-size:16px}
.pg-prog-scroll p{margin:0 0 14px}`,
  js:`var pgProgBox = document.querySelector(".pg-prog-scroll");
var pgProgFill = document.querySelector(".pg-prog-fill");
pgProgBox.addEventListener("scroll", function () {
  var max = pgProgBox.scrollHeight - pgProgBox.clientHeight;
  pgProgFill.style.width = (max > 0 ? (pgProgBox.scrollTop / max) * 100 : 0) + "%";
});`
}
,{
  id:"3d-isometric-stack", name:"3D Isometric Layer Stack", cat:"3D & Perspective",
  note:"Layered 3D cards that fan apart in Z-space on hover or tap — inspired by our Server Room & Hardware Lab builds.",
  html:`<div class="es-iso-wrap" tabindex="0" aria-label="3D isometric layer stack">
  <div class="es-iso-stack">
    <div class="es-iso-layer es-iso-1"><span>01 · Surface</span><strong>UI & Motion</strong></div>
    <div class="es-iso-layer es-iso-2"><span>02 · Logic</span><strong>State Engine</strong></div>
    <div class="es-iso-layer es-iso-3"><span>03 · Core</span><strong>WebGL / Canvas</strong></div>
  </div>
</div>`,
  css:`.es-iso-wrap{perspective:900px;padding:18px 0;cursor:pointer;outline:none}
.es-iso-stack{position:relative;width:190px;height:110px;transform-style:preserve-3d;transform:rotateX(52deg) rotateZ(-36deg);transition:transform .45s cubic-bezier(.22,1,.36,1)}
.es-iso-layer{position:absolute;inset:0;border-radius:10px;padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;border:1px solid #d5c69e;background:#fffdf6;box-shadow:0 10px 24px rgba(23,25,31,.08);transition:transform .45s cubic-bezier(.22,1,.36,1),border-color .25s}
.es-iso-layer span{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:#7d7261;font-weight:600}
.es-iso-layer strong{font-size:13.5px;color:#17191f}
.es-iso-1{transform:translateZ(26px);background:#fffdf6;border-color:#1d4ed8}
.es-iso-2{transform:translateZ(0);background:#f6eeda}
.es-iso-3{transform:translateZ(-26px);background:#efe3c4}
.es-iso-wrap:hover .es-iso-1,.es-iso-wrap.open .es-iso-1{transform:translateZ(52px)}
.es-iso-wrap:hover .es-iso-3,.es-iso-wrap.open .es-iso-3{transform:translateZ(-52px)}
.es-iso-wrap:hover .es-iso-stack,.es-iso-wrap.open .es-iso-stack{transform:rotateX(46deg) rotateZ(-28deg)}`,
  js:`document.querySelector(".es-iso-wrap").addEventListener("click", function () {
  this.classList.toggle("open");
});`
},
{
  id:"3d-flip-dossier", name:"3D Flip Dossier Card", cat:"3D & Perspective",
  note:"Click-to-flip 180° specimen card using CSS preserve-3d — great for case studies, specs, or legal/research briefs.",
  html:`<button type="button" class="es-flip" aria-pressed="false">
  <span class="es-flip-inner">
    <span class="es-flip-face es-flip-front">
      <span class="es-flip-tag">Case · 04</span>
      <strong>Arch-Gravity Dam Telemetry</strong>
      <span class="es-flip-hint">Click to inspect specs →</span>
    </span>
    <span class="es-flip-face es-flip-back">
      <span class="es-flip-tag">Verified Build</span>
      <span>Three.js + Francis Cutaway · 60 fps · Responsive 1440px / 390px</span>
      <span class="es-flip-hint">← Click to flip back</span>
    </span>
  </span>
</button>`,
  css:`.es-flip{width:260px;height:142px;perspective:900px;border:0;background:transparent;padding:0;text-align:left;cursor:pointer}
.es-flip-inner{position:relative;display:block;width:100%;height:100%;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.22,1,.36,1)}
.es-flip.flipped .es-flip-inner{transform:rotateY(180deg)}
.es-flip-face{position:absolute;inset:0;backface-visibility:hidden;border-radius:10px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;border:1px solid #d5c69e}
.es-flip-front{background:#fffdf6;color:#17191f}
.es-flip-back{background:#1d4ed8;color:#fff;transform:rotateY(180deg);border-color:#173f9e}
.es-flip-tag{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;opacity:.75}
.es-flip-face strong{font-size:15px;line-height:1.3}
.es-flip-hint{font-size:12px;opacity:.8}`,
  js:`document.querySelector(".es-flip").addEventListener("click", function () {
  var flipped = this.classList.toggle("flipped");
  this.setAttribute("aria-pressed", String(flipped));
});`
},
{
  id:"3d-depth-parallax", name:"3D Pointer Depth Scene", cat:"3D & Perspective",
  note:"Multi-plane pointer parallax diorama with independent Z-depth layers — zero WebGL required.",
  html:`<div class="es-depth" aria-label="Interactive 3D depth scene">
  <div class="es-depth-stage">
    <div class="es-depth-bg"></div>
    <div class="es-depth-mid">VERDANT RIDGE</div>
    <div class="es-depth-fg">Elevation 2,420 m · Live Terrain</div>
  </div>
</div>`,
  css:`.es-depth{width:280px;height:144px;perspective:800px;cursor:crosshair}
.es-depth-stage{position:relative;width:100%;height:100%;border-radius:10px;background:#0d1322;border:1px solid #26324d;transform-style:preserve-3d;transition:transform .18s ease-out;overflow:hidden;display:flex;align-items:center;justify-content:center}
.es-depth-bg{position:absolute;inset:-16px;background:radial-gradient(circle at 30% 30%,#1d4ed8 0%,transparent 55%),radial-gradient(circle at 75% 75%,#2e6df6 0%,transparent 50%);opacity:.45;transform:translateZ(-24px)}
.es-depth-mid{position:relative;font-weight:700;font-size:17px;letter-spacing:.08em;color:#fffdf6;transform:translateZ(18px);pointer-events:none}
.es-depth-fg{position:absolute;bottom:14px;left:16px;right:16px;font-size:12px;color:#c3d2f8;text-align:center;transform:translateZ(36px);pointer-events:none}`,
  js:`var scene = document.querySelector(".es-depth");
var stage = scene.querySelector(".es-depth-stage");
scene.addEventListener("mousemove", function (e) {
  var r = scene.getBoundingClientRect();
  var x = (e.clientX - r.left) / r.width - 0.5;
  var y = (e.clientY - r.top) / r.height - 0.5;
  stage.style.transform = "rotateY(" + (x * 18) + "deg) rotateX(" + (-y * 16) + "deg)";
});
scene.addEventListener("mouseleave", function () { stage.style.transform = ""; });`
},
{
  id:"3d-cube-dial", name:"3D Cube Face Switcher", cat:"3D & Perspective",
  note:"4-face CSS 3D rotating cube specimen — click the controls to spin between project phases.",
  html:`<div class="es-cube-box">
  <div class="es-cube-scene">
    <div class="es-cube">
      <div class="es-face f1">01 · Brief</div>
      <div class="es-face f2">02 · Craft</div>
      <div class="es-face f3">03 · Verify</div>
      <div class="es-face f4">04 · Ship</div>
    </div>
  </div>
  <div class="es-cube-btns">
    <button type="button" data-a="0" class="active">Brief</button>
    <button type="button" data-a="-90">Craft</button>
    <button type="button" data-a="-180">Verify</button>
    <button type="button" data-a="-270">Ship</button>
  </div>
</div>`,
  css:`.es-cube-box{display:flex;flex-direction:column;align-items:center;gap:14px}
.es-cube-scene{width:140px;height:72px;perspective:500px}
.es-cube{width:100%;height:100%;position:relative;transform-style:preserve-3d;transform:translateZ(-36px) rotateX(0deg);transition:transform .55s cubic-bezier(.22,1,.36,1)}
.es-face{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;border-radius:8px;border:1px solid #d5c69e;backface-visibility:hidden}
.es-face.f1{background:#fffdf6;color:#17191f;transform:rotateX(0deg) translateZ(36px)}
.es-face.f2{background:#1d4ed8;color:#fff;transform:rotateX(90deg) translateZ(36px)}
.es-face.f3{background:#0d1322;color:#e9edf7;transform:rotateX(180deg) translateZ(36px)}
.es-face.f4{background:#f1e7cb;color:#17191f;transform:rotateX(-90deg) translateZ(36px)}
.es-cube-btns{display:flex;gap:6px}
.es-cube-btns button{padding:5px 10px;border:1px solid #d5c69e;border-radius:6px;background:#fffdf6;font-size:12px;font-weight:600;color:#17191f}
.es-cube-btns button.active{background:#1d4ed8;color:#fff;border-color:#1d4ed8}`,
  js:`var cube = document.querySelector(".es-cube");
document.querySelectorAll(".es-cube-btns button").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".es-cube-btns button").forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    cube.style.transform = "translateZ(-36px) rotateX(" + btn.dataset.a + "deg)";
  });
});`
},
{
  id:"canvas-particle-field", name:"Interactive Particle Constellation", cat:"Canvas & Shaders",
  note:"Lightweight Canvas 2D node network that connects nearby particles and reacts to your pointer.",
  html:`<div class="es-cv-wrap">
  <canvas class="es-cv-net" width="320" height="140"></canvas>
  <span class="es-cv-badge">Move cursor across field</span>
</div>`,
  css:`.es-cv-wrap{position:relative;width:100%;max-width:320px;border-radius:10px;overflow:hidden;border:1px solid #26324d;background:#0d1322}
.es-cv-net{display:block;width:100%;height:140px}
.es-cv-badge{position:absolute;left:10px;bottom:8px;font-size:11px;color:#93a3c4;pointer-events:none}`,
  js:`var cv = document.querySelector(".es-cv-net"), ctx = cv.getContext("2d");
var pts = Array.from({length: 22}, function () {
  return { x: Math.random()*320, y: Math.random()*140, vx: (Math.random()-.5)*.6, vy: (Math.random()-.5)*.6 };
});
var mx = -99, my = -99;
cv.addEventListener("mousemove", function (e) {
  var r = cv.getBoundingClientRect();
  mx = (e.clientX - r.left) * (320 / r.width);
  my = (e.clientY - r.top) * (140 / r.height);
});
cv.addEventListener("mouseleave", function () { mx = -99; my = -99; });
(function tick() {
  var col = (getComputedStyle(cv).getPropertyValue("--accent") || "").trim() || "#60a5fa";
  ctx.clearRect(0, 0, 320, 140);
  pts.forEach(function (p) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > 320) p.vx *= -1;
    if (p.y < 0 || p.y > 140) p.vy *= -1;
    var dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
    if (d < 65 && d > 1) { p.x += (dx / d) * 1.4; p.y += (dy / d) * 1.4; }
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI*2); ctx.fill();
  });
  for (var i = 0; i < pts.length; i++) for (var j = i + 1; j < pts.length; j++) {
    var dist = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
    if (dist < 68) {
      ctx.globalAlpha = (1 - dist / 68) * 0.55;
      ctx.strokeStyle = col;
      ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }
  requestAnimationFrame(tick);
})();`
},
{
  id:"canvas-wave-oscilloscope", name:"Live Wave Oscilloscope", cat:"Canvas & Shaders",
  note:"Multi-harmonic Canvas 2D wave monitor with live frequency control — adapted from our Hydrophone & Seismic portfolios.",
  html:`<div class="es-osc">
  <canvas class="es-osc-cv" width="320" height="104"></canvas>
  <label class="es-osc-ctrl"><span>Harmonic</span><input type="range" min="1" max="8" value="3" class="es-osc-rng"></label>
</div>`,
  css:`.es-osc{width:100%;max-width:320px;background:#0d1322;border:1px solid #26324d;border-radius:10px;padding:10px 12px;color:#e9edf7}
.es-osc-cv{display:block;width:100%;height:104px}
.es-osc-ctrl{display:flex;align-items:center;gap:10px;margin-top:6px;font-size:12px;color:#93a3c4}
.es-osc-rng{flex:1;accent-color:#1d4ed8}`,
  js:`var cv = document.querySelector(".es-osc-cv"), ctx = cv.getContext("2d"), rng = document.querySelector(".es-osc-rng"), t = 0;
(function draw() {
  var freq = Number(rng.value);
  ctx.clearRect(0, 0, 320, 104);
  ctx.strokeStyle = (getComputedStyle(cv).getPropertyValue("--accent") || "").trim() || "#60a5fa"; ctx.lineWidth = 2; ctx.beginPath();
  for (var x = 0; x <= 320; x += 3) {
    var y = 52 + Math.sin(x * 0.025 * freq + t) * 24 * Math.sin(x / 320 * Math.PI);
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke(); t += 0.06; requestAnimationFrame(draw);
})();`
},
{
  id:"canvas-kaleido-grid", name:"Procedural Symmetry Ring", cat:"Canvas & Shaders",
  note:"Interactive geometric mandala/rose-window generator that rotates and scales with pointer position.",
  html:`<div class="es-rose-wrap">
  <canvas class="es-rose-cv" width="220" height="136"></canvas>
</div>`,
  css:`.es-rose-wrap{display:flex;justify-content:center;width:100%}
.es-rose-cv{border-radius:10px;background:#fffdf6;border:1px solid #d5c69e;cursor:pointer}`,
  js:`var cv = document.querySelector(".es-rose-cv"), ctx = cv.getContext("2d"), twist = 0.25, petals = 12;
function renderRose() {
  var col = (getComputedStyle(cv).getPropertyValue("--accent") || "").trim() || "#1d4ed8";
  ctx.clearRect(0, 0, 220, 136);
  ctx.save(); ctx.translate(110, 68);
  for (var i = 0; i < petals; i++) {
    ctx.rotate((Math.PI * 2) / petals);
    ctx.beginPath();
    ctx.ellipse(26, 0, 22, 8 + twist * 12, twist, 0, Math.PI * 2);
    ctx.strokeStyle = i % 2 ? col : "#17191f";
    ctx.lineWidth = 1.4; ctx.stroke();
  }
  ctx.restore();
}
cv.addEventListener("mousemove", function (e) {
  var r = cv.getBoundingClientRect();
  twist = ((e.clientX - r.left) / r.width) * 1.4;
  renderRose();
});
renderRose();`
},
{
  id:"canvas-grain-spotlight", name:"Magnetic Cursor Spotlight", cat:"Canvas & Shaders",
  note:"Smooth radial spotlight & coordinate readout on hover — ideal for dark editorial hero sections.",
  html:`<div class="es-spot">
  <div class="es-spot-glow"></div>
  <strong>Obsidian Surface</strong>
  <span class="es-spot-xy">x: 50% · y: 50%</span>
</div>`,
  css:`.es-spot{position:relative;width:280px;height:132px;border-radius:10px;background:#0d1322;border:1px solid #26324d;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fffdf6;cursor:crosshair}
.es-spot-glow{position:absolute;inset:0;background:radial-gradient(140px circle at var(--sx,50%) var(--sy,50%),rgba(29,78,216,.45),transparent 70%);pointer-events:none}
.es-spot strong{position:relative;font-size:15px}
.es-spot-xy{position:relative;font-family:monospace;font-size:12px;color:#93a3c4}`,
  js:`var spot = document.querySelector(".es-spot"), xy = spot.querySelector(".es-spot-xy");
spot.addEventListener("mousemove", function (e) {
  var r = spot.getBoundingClientRect();
  var px = Math.round(((e.clientX - r.left) / r.width) * 100);
  var py = Math.round(((e.clientY - r.top) / r.height) * 100);
  spot.style.setProperty("--sx", px + "%");
  spot.style.setProperty("--sy", py + "%");
  xy.textContent = "x: " + px + "% · y: " + py + "%";
});`
},
{
  id:"edit-split-headline", name:"Staggered Split-Line Reveal", cat:"Editorial & Type",
  note:"Masked typographic headline reveal with staggered line timing — click Replay to trigger.",
  html:`<div class="es-split">
  <div class="es-split-lines in">
    <span><em>Crafted by hand,</em></span>
    <span><em>verified in motion.</em></span>
  </div>
  <button type="button" class="es-split-btn">Replay reveal</button>
</div>`,
  css:`.es-split{display:flex;flex-direction:column;align-items:flex-start;gap:12px;width:100%;max-width:290px}
.es-split-lines{display:flex;flex-direction:column;gap:2px;font-size:21px;font-weight:700;line-height:1.2;letter-spacing:-0.02em;color:#17191f}
.es-split-lines span{display:block;overflow:hidden}
.es-split-lines em{display:block;font-style:normal;transform:translateY(110%);transition:transform .55s cubic-bezier(.22,1,.36,1)}
.es-split-lines span:nth-child(2) em{transition-delay:.12s;color:#1d4ed8}
.es-split-lines.in em{transform:translateY(0)}
.es-split-btn{padding:6px 12px;border-radius:7px;border:1px solid #d5c69e;background:#fffdf6;font-size:12.5px;font-weight:600;color:#17191f}`,
  js:`var lines = document.querySelector(".es-split-lines");
document.querySelector(".es-split-btn").addEventListener("click", function () {
  lines.classList.remove("in");
  void lines.offsetWidth;
  lines.classList.add("in");
});`
},
{
  id:"edit-bento-telemetry", name:"Live Telemetry Bento Grid", cat:"Editorial & Type",
  note:"Compact asymmetric metric & status grid adapted from our AI/ML & Hydro Dam dashboards.",
  html:`<div class="es-bento">
  <div class="es-bento-card wide"><span class="es-b-lbl">Cluster Status</span><strong>253 / 253 Live</strong></div>
  <div class="es-bento-card"><span class="es-b-lbl">Latency</span><strong>18 ms</strong></div>
  <div class="es-bento-card"><span class="es-b-lbl">Uptime</span><strong>99.98%</strong></div>
</div>`,
  css:`.es-bento{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;max-width:280px}
.es-bento-card{background:#fffdf6;border:1px solid #d5c69e;border-radius:8px;padding:10px 12px;display:flex;flex-direction:column;gap:3px}
.es-bento-card.wide{grid-column:1 / -1;border-left:3px solid #1d4ed8}
.es-b-lbl{font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:#7d7261;font-weight:600}
.es-bento-card strong{font-size:15px;color:#17191f}`,
  js:``
},
{
  id:"edit-timeline-rail", name:"Vertical Archive Timeline", cat:"Editorial & Type",
  note:"Interactive milestone rail where clicking any node updates the active highlight.",
  html:`<div class="es-tl">
  <button type="button" class="es-tl-item active"><b>2024</b><span>Foundation & Core Grid</span></button>
  <button type="button" class="es-tl-item"><b>2025</b><span>Interactive 3D Systems</span></button>
  <button type="button" class="es-tl-item"><b>2026</b><span>253 Bespoke Portfolios</span></button>
</div>`,
  css:`.es-tl{display:flex;flex-direction:column;gap:6px;border-left:2px solid #d5c69e;padding-left:14px;width:100%;max-width:260px}
.es-tl-item{position:relative;text-align:left;border:1px solid transparent;background:transparent;padding:7px 10px;border-radius:8px;display:flex;gap:10px;align-items:baseline;color:#7d7261;cursor:pointer}
.es-tl-item::before{content:"";position:absolute;left:-20px;top:13px;width:8px;height:8px;border-radius:50%;background:#d5c69e;border:2px solid #f1e7cb}
.es-tl-item.active{background:#fffdf6;border-color:#d5c69e;color:#17191f}
.es-tl-item.active::before{background:#1d4ed8}
.es-tl-item b{font-size:12.5px;color:#1d4ed8}
.es-tl-item span{font-size:13.5px;font-weight:500}`,
  js:`document.querySelectorAll(".es-tl-item").forEach(function (item) {
  item.addEventListener("click", function () {
    document.querySelectorAll(".es-tl-item").forEach(function (n) { n.classList.remove("active"); });
    item.classList.add("active");
  });
});`
},
{
  id:"edit-quote-pull", name:"Editorial Pull-Quote & Note", cat:"Editorial & Type",
  note:"Asymmetric pull-quote block with expandable source citation — ideal for legal & research portfolios.",
  html:`<figure class="es-quote">
  <blockquote>“Good interfaces disappear into the rhythm of the craft.”</blockquote>
  <figcaption>
    <span>— Vance & Partners, Folio IV</span>
    <button type="button" class="es-q-btn">Source</button>
  </figcaption>
  <p class="es-q-note" hidden>Recorded in the 2026 Editorial Design Monograph, p. 42.</p>
</figure>`,
  css:`.es-quote{margin:0;width:100%;max-width:300px;background:#fffdf6;border:1px solid #d5c69e;border-left:3px solid #1d4ed8;border-radius:8px;padding:14px 16px}
.es-quote blockquote{margin:0 0 8px;font-size:14.5px;font-weight:600;line-height:1.45;color:#17191f}
.es-quote figcaption{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#7d7261}
.es-q-btn{border:1px solid #d5c69e;background:#f6eeda;border-radius:5px;padding:2px 8px;font-size:11.5px;font-weight:600;color:#17191f}
.es-q-note{margin:8px 0 0;padding-top:8px;border-top:1px dashed #d5c69e;font-size:12px;color:#5d5648}`,
  js:`document.querySelector(".es-q-btn").addEventListener("click", function () {
  var note = document.querySelector(".es-q-note");
  note.hidden = !note.hidden;
});`
},
{
  id:"tool-palette-swatch", name:"Live Token & Swatch Switcher", cat:"Interactive Tools",
  note:"Interactive color-token previewer — click any swatch to retheme the sample card and inspect its hex.",
  html:`<div class="es-sw-box">
  <div class="es-sw-card"><strong class="es-sw-title">Studio Accent</strong><span class="es-sw-hex">#1d4ed8</span></div>
  <div class="es-sw-row">
    <button type="button" data-c="#1d4ed8" style="background:#1d4ed8" aria-label="Cobalt"></button>
    <button type="button" data-c="#0f766e" style="background:#0f766e" aria-label="Teal"></button>
    <button type="button" data-c="#b45309" style="background:#b45309" aria-label="Amber"></button>
    <button type="button" data-c="#be123c" style="background:#be123c" aria-label="Crimson"></button>
  </div>
</div>`,
  css:`.es-sw-box{display:flex;flex-direction:column;gap:10px;width:100%;max-width:250px}
.es-sw-card{padding:12px 14px;border-radius:8px;background:#1d4ed8;color:#fff;display:flex;justify-content:space-between;align-items:center;transition:background .25s}
.es-sw-hex{font-family:monospace;font-size:12.5px;opacity:.9}
.es-sw-row{display:flex;gap:8px}
.es-sw-row button{width:28px;height:28px;border-radius:50%;border:2px solid #fffdf6;box-shadow:0 0 0 1px #d5c69e;cursor:pointer}`,
  js:`var card = document.querySelector(".es-sw-card"), hex = document.querySelector(".es-sw-hex");
document.querySelectorAll(".es-sw-row button").forEach(function (b) {
  b.addEventListener("click", function () {
    card.style.background = b.dataset.c;
    hex.textContent = b.dataset.c;
  });
});`
},
{
  id:"tool-cipher-decode", name:"Scramble Text Cipher", cat:"Interactive Tools",
  note:"Glyph scramble-to-decode effect on click or hover — adapted from our Qubit Cipher & Zero-Day portfolios.",
  html:`<button type="button" class="es-cipher" data-text="QUANTUM VERIFIED">QUANTUM VERIFIED</button>`,
  css:`.es-cipher{padding:12px 18px;border-radius:8px;border:1px solid #26324d;background:#0d1322;color:#60a5fa;font-family:"IBM Plex Mono",monospace;font-size:14px;font-weight:600;letter-spacing:.1em;cursor:pointer}`,
  js:`var el = document.querySelector(".es-cipher"), chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%";
function scramble() {
  var target = el.dataset.text, step = 0;
  var iv = setInterval(function () {
    el.textContent = target.split("").map(function (c, i) {
      if (c === " ") return " ";
      return i < step ? target[i] : chars[Math.floor(Math.random() * chars.length)];
    }).join("");
    step += 0.5;
    if (step >= target.length) { el.textContent = target; clearInterval(iv); }
  }, 28);
}
el.addEventListener("click", scramble);`
},
{
  id:"tool-magnetic-dock", name:"Magnetic Pointer CTA", cat:"Interactive Tools",
  note:"Springy button that subtly tracks the pointer within its hit zone and snaps back on leave.",
  html:`<div class="es-mag-zone"><button type="button" class="es-mag-btn">Launch Prototype ↗</button></div>`,
  css:`.es-mag-zone{padding:20px 28px;display:inline-flex}
.es-mag-btn{padding:11px 18px;border-radius:999px;border:1px solid #1d4ed8;background:#1d4ed8;color:#fff;font-size:13.5px;font-weight:600;transition:transform .2s cubic-bezier(.22,1,.36,1)}`,
  js:`var zone = document.querySelector(".es-mag-zone"), btn = zone.querySelector(".es-mag-btn");
zone.addEventListener("mousemove", function (e) {
  var r = zone.getBoundingClientRect();
  var dx = (e.clientX - (r.left + r.width / 2)) * 0.35;
  var dy = (e.clientY - (r.top + r.height / 2)) * 0.35;
  btn.style.transform = "translate(" + dx + "px," + dy + "px)";
});
zone.addEventListener("mouseleave", function () { btn.style.transform = ""; });`
},
{
  id:"tool-command-palette", name:"Inline Command Filter", cat:"Interactive Tools",
  note:"Compact command-bar input that filters quick actions in real time.",
  html:`<div class="es-cmd">
  <input type="text" class="es-cmd-in" placeholder="Type command (e.g. build, export)…" aria-label="Filter commands">
  <ul class="es-cmd-list">
    <li>deploy --live</li>
    <li>export --zip</li>
    <li>verify --chromium</li>
  </ul>
</div>`,
  css:`.es-cmd{width:100%;max-width:260px;background:#fffdf6;border:1px solid #d5c69e;border-radius:8px;overflow:hidden}
.es-cmd-in{width:100%;border:0;border-bottom:1px solid #e7dbc0;padding:9px 12px;font-size:13px;background:transparent;color:#17191f;outline:none}
.es-cmd-list{list-style:none;margin:0;padding:4px}
.es-cmd-list li{padding:6px 10px;font-family:monospace;font-size:12.5px;border-radius:5px;color:#17191f}
.es-cmd-list li:hover{background:#f1e7cb}`,
  js:`var cin = document.querySelector(".es-cmd-in"), items = document.querySelectorAll(".es-cmd-list li");
cin.addEventListener("input", function () {
  var q = cin.value.trim().toLowerCase();
  items.forEach(function (li) { li.style.display = li.textContent.toLowerCase().indexOf(q) !== -1 ? "" : "none"; });
});`
},
{
  id:"btn-magnetic-border", name:"Conic Border Glow Button", cat:"Buttons",
  note:"Animated rotating gradient border ring on hover — pure CSS with zero layout shift.",
  html:`<button type="button" class="es-conic-btn"><span>Inspect Build</span></button>`,
  css:`.es-conic-btn{position:relative;padding:2px;border-radius:999px;border:0;background:conic-gradient(from 0deg,#1d4ed8,#60a5fa,#d5c69e,#1d4ed8);cursor:pointer;overflow:hidden}
.es-conic-btn span{display:block;padding:9px 18px;border-radius:999px;background:#fffdf6;color:#17191f;font-size:13.5px;font-weight:600;transition:background .2s,color .2s}
.es-conic-btn:hover span{background:#1d4ed8;color:#fff}`,
  js:``
},
{
  id:"hover-glass-glare", name:"Specular Glare Card", cat:"Hover effects",
  note:"Dynamic light-sheen reflection that sweeps across the card surface as you move the cursor.",
  html:`<div class="es-glare">
  <strong>Specular Surface</strong>
  <span>Move cursor to sweep light</span>
</div>`,
  css:`.es-glare{position:relative;width:240px;height:124px;border-radius:10px;background:linear-gradient(135deg,#fffdf6,#f1e7cb);border:1px solid #d5c69e;padding:16px;display:flex;flex-direction:column;justify-content:flex-end;gap:3px;overflow:hidden}
.es-glare::after{content:"";position:absolute;inset:0;background:radial-gradient(110px circle at var(--gx,-100px) var(--gy,-100px),rgba(255,255,255,.75),transparent 70%);pointer-events:none}
.es-glare strong{font-size:14.5px;color:#17191f}
.es-glare span{font-size:12.5px;color:#7d7261}`,
  js:`var gl = document.querySelector(".es-glare");
gl.addEventListener("mousemove", function (e) {
  var r = gl.getBoundingClientRect();
  gl.style.setProperty("--gx", (e.clientX - r.left) + "px");
  gl.style.setProperty("--gy", (e.clientY - r.top) + "px");
});
gl.addEventListener("mouseleave", function () {
  gl.style.setProperty("--gx", "-100px"); gl.style.setProperty("--gy", "-100px");
});`
}

];
