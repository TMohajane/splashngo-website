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

  let lastScrollY = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY && currentY > 80) {
        navbar.style.transform = "translateY(-120%)";
      } else {
        navbar.style.transform = "translateY(0)";
      }
      lastScrollY = currentY;
    },
    { passive: true }
  );
})();
