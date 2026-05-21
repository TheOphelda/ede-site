(function () {
  "use strict";

  document.body.classList.add("ede-site", "ede-js");

  const header = document.querySelector("header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("ede-header-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const revealSelectors = [
    "ul.chiffres_cles > li",
    "a.card",
    ".node__content > .layout:not(:first-child)",
    "footer .col-sm-4",
  ];

  const revealTargets = document.querySelectorAll(revealSelectors.join(", "));
  if (revealTargets.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach((el) => el.classList.add("ede-reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ede-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.08 },
    );

    revealTargets.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i % 6, 5) * 60}ms`;
      observer.observe(el);
    });
  }

  document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
    try {
      const path = window.location.pathname.replace(/\/$/, "");
      const href = link.getAttribute("href")?.replace(/\/$/, "");
      if (href && href !== "/" && path.startsWith(href)) {
        link.classList.add("active");
      }
    } catch {
      /* ignore */
    }
  });
})();
