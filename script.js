(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".site-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
      navigation.classList.toggle("open", !isOpen);
    });

    const closeMenu = () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menú");
    };

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("pointerdown", (event) => {
      const isMobile = window.matchMedia("(max-width: 680px)").matches;
      const clickedOutside = !navigation.contains(event.target) && !menuButton.contains(event.target);
      if (isMobile && navigation.classList.contains("open") && clickedOutside) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (!window.matchMedia("(max-width: 680px)").matches) closeMenu();
    });
  }

  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = lightbox && lightbox.querySelector("img");
  const lightboxCaption = lightbox && lightbox.querySelector(".lightbox-caption");
  const closeButton = lightbox && lightbox.querySelector(".lightbox-close");

  document.querySelectorAll("[data-lightbox]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!lightbox || !lightboxImage) return;
      const imageElement = button.querySelector("img");
      if (!imageElement) return;
      lightboxImage.src = imageElement.src;
      lightboxImage.alt = imageElement.alt;
      if (lightboxCaption) lightboxCaption.textContent = imageElement.alt;
      lightbox.showModal();
    });
  });

  if (closeButton && lightbox) {
    closeButton.addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("close", () => {
      if (lightboxImage) lightboxImage.removeAttribute("src");
    });
  }

  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".site-nav a"));

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".section-heading, .brand-story, .identity-grid, .slogan-panel, .pieces-grid, .scene, .production-brief, .rights-grid, .legal-notes, .unauthorized-use").forEach((element) => {
      element.classList.add("reveal");
      revealObserver.observe(element);
    });

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const isCurrent = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("active", isCurrent);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach((section) => sectionObserver.observe(section));
  }

  const currentYear = document.querySelector("[data-current-year]");
  if (currentYear) currentYear.textContent = String(new Date().getFullYear());
})();