(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js-motion");
  const revealItems = document.querySelectorAll(".project-group, .card, .reflection, .quick-facts, .profile-layout, .table-wrap, .form-group");
  revealItems.forEach((item, index) => {
    item.classList.add("reveal");
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  });
  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Keep navigation accessible: hide it on downward scroll and reveal it
  // as soon as the visitor scrolls upward (Facebook-style behavior).
  const siteHeader = document.querySelector(".site-header");
  if (siteHeader && !reduceMotion) {
    let previousScrollY = window.scrollY;
    let ticking = false;
    const scrollThreshold = 6;
    const topRevealOffset = 80;

    const updateHeaderOnScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY);
      const scrollDifference = currentScrollY - previousScrollY;

      if (currentScrollY <= topRevealOffset) {
        siteHeader.classList.remove("nav-hidden");
      } else if (scrollDifference > scrollThreshold) {
        siteHeader.classList.add("nav-hidden");
      } else if (scrollDifference < -scrollThreshold) {
        siteHeader.classList.remove("nav-hidden");
      }

      previousScrollY = currentScrollY;
      ticking = false;
    };

    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeaderOnScroll);
        ticking = true;
      }
    }, { passive: true });
  }

  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || link.target === "_blank") return;
    const target = new URL(link.href, window.location.href);
    if (target.origin !== window.location.origin || target.pathname === window.location.pathname) return;
    link.addEventListener("click", event => {
      if (reduceMotion || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      document.body.classList.add("page-leaving");
      window.setTimeout(() => { window.location.href = target.href; }, 180);
    });
  });
})();