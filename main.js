document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const navLinks = document.querySelectorAll(".primary-nav a");
  const topButton = document.querySelector(".top-button");
  const year = document.getElementById("year");

  if (year) year.textContent = new Date().getFullYear();

  const closeMenu = () => {
    nav?.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "메뉴 열기");
  };

  menuButton?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
  });

  navLinks.forEach(link => link.addEventListener("click", closeMenu));

  const updateTopButton = () => {
    topButton?.classList.toggle("visible", window.scrollY > 420);
  };
  window.addEventListener("scroll", updateTopButton, { passive: true });
  updateTopButton();

  topButton?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const revealTargets = document.querySelectorAll(
    ".section-heading, .about-grid, .expertise-row, .program-card, .sai-visual, .sai-copy, .portfolio-placeholder, .community-inner, .notice-empty, .contact-details"
  );
  revealTargets.forEach(el => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add("is-visible"));
  }

  // Close the mobile navigation when the viewport returns to desktop size.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
});
