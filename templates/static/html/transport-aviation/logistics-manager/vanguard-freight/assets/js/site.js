/* Vanguard Maritime Freight: shared chrome.
   Menu drawer, header state over the hero, and the desk clock. */

(function () {
  const header = document.querySelector("[data-header]");
  const hero = document.querySelector(".hero");
  const navToggle = document.querySelector(".nav-toggle");
  const drawer = document.getElementById("drawer");
  const backdrop = document.querySelector(".drawer-backdrop");
  const closeButtons = document.querySelectorAll("[data-drawer-close]");
  let lastFocus = null;

  /* Header sits clear over the hero, then takes its steel ground on scroll. */
  if (header && hero) {
    header.classList.add("is-over");
    const setHeader = () => {
      const threshold = Math.max(40, hero.offsetHeight - header.offsetHeight - 8);
      header.classList.toggle("is-over", window.scrollY < threshold);
    };
    setHeader();
    window.addEventListener("scroll", setHeader, { passive: true });
    window.addEventListener("resize", setHeader);
  }

  /* Drawer */
  if (drawer && navToggle) {
    const isOpen = () => drawer.classList.contains("is-open");

    const open = () => {
      lastFocus = document.activeElement;
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      if (backdrop) backdrop.classList.add("is-open");
      navToggle.setAttribute("aria-expanded", "true");
      navToggle.setAttribute("aria-label", "Close menu");
      document.body.classList.add("is-locked");
      requestAnimationFrame(() => {
        const first = drawer.querySelector("nav a");
        if (first) first.focus();
      });
    };

    const close = (restore = true) => {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      if (backdrop) backdrop.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
      document.body.classList.remove("is-locked");
      if (restore && lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    };

    navToggle.addEventListener("click", () => (isOpen() ? close() : open()));
    closeButtons.forEach((btn) => btn.addEventListener("click", () => close()));
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => close(false));
    });

    document.addEventListener("keydown", (event) => {
      if (!isOpen()) return;
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(drawer.querySelectorAll("a[href], button:not([disabled])")).filter(
        (el) => el.offsetParent !== null
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1040 && isOpen()) close(false);
    });
  }

  /* Desk clock, 24-hour UTC, wherever it appears. */
  const clock = document.querySelector('[data-tel="clock"]');
  if (clock) {
    const tick = () => {
      const now = new Date();
      const hh = String(now.getUTCHours()).padStart(2, "0");
      const mm = String(now.getUTCMinutes()).padStart(2, "0");
      clock.textContent = `${hh}:${mm} UTC`;
    };
    tick();
    window.setInterval(tick, 15000);
  }
})();
