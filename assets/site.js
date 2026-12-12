(() => {
  const config = window.UNVEIL_SITE_CONFIG || {};
  const storeUrl = typeof config.playStoreUrl === "string" ? config.playStoreUrl.trim() : "";
  const validStoreUrl = (() => {
    try {
      const url = new URL(storeUrl);
      return url.protocol === "https:" && url.hostname === "play.google.com" && url.pathname.startsWith("/store/apps/details");
    } catch {
      return false;
    }
  })();

  document.querySelectorAll("[data-play-store-cta]").forEach((link) => {
    if (validStoreUrl) {
      link.href = storeUrl;
      link.textContent = "Get it on Google Play ↗";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.setAttribute("aria-label", "Google Play listing coming soon");
      link.textContent = "Google Play · Coming soon";
    }
  });

  document.querySelectorAll("[data-current-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  if (!toggle || !nav) return;

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
  };
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav.classList.toggle("is-open", !isOpen);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      toggle.focus();
    }
  });
})();
