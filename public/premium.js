(() => {
  const navbar = document.getElementById("navbar");
  const navLinks = document.getElementById("nav-links");
  const navToggle = document.getElementById("nav-toggle");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      navToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
        navToggle.textContent = "☰";
      });
    });
  }

  if (!navbar) return;

  const scrollState = { lastY: 0, currentY: 0, ticking: false };

  const syncNavbar = () => {
    if (scrollState.currentY > scrollState.lastY && scrollState.currentY > 80) {
      navbar.style.transform = "translateY(-120%)";
    } else {
      navbar.style.transform = "translateY(0)";
    }
    scrollState.lastY = scrollState.currentY;
    scrollState.ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      scrollState.currentY = window.scrollY;
      if (!scrollState.ticking) {
        scrollState.ticking = true;
        window.requestAnimationFrame(syncNavbar);
      }
    },
    { passive: true }
  );
})();
