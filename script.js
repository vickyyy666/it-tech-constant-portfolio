const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme !== "dark";
    const nextTheme = isDark ? "dark" : "light";
    const nextLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

    document.documentElement.dataset.theme = nextTheme;
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", nextLabel);
    themeToggle.setAttribute("title", nextLabel);

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", isDark ? "#0e1722" : "#ffffff");
    }
  });
}

const sectionNext = document.querySelector(".section-next");

if (sectionNext) {
  const sectionSequence = [
    { element: document.querySelector("#top"), label: "Home" },
    { element: document.querySelector("#services"), label: "Services" },
    { element: document.querySelector("#approach"), label: "Who we help" },
    { element: document.querySelector("#about"), label: "About" },
    { element: document.querySelector("#work"), label: "Work" },
    { element: document.querySelector("#process"), label: "Process" },
    { element: document.querySelector("#engagement"), label: "Ways to work" },
    { element: document.querySelector("#contact"), label: "Contact" },
  ].filter((section) => section.element);
  const sectionNextTitle = sectionNext.querySelector(".section-next-title");
  let sectionNextUpdatePending = false;

  sectionNext.hidden = false;

  const updateSectionNext = () => {
    const activeIndex = sectionSequence.reduce((currentIndex, section, index) => {
      return section.element.getBoundingClientRect().top <= window.innerHeight * 0.4
        ? index
        : currentIndex;
    }, 0);
    const nextSection = sectionSequence[activeIndex + 1];

    sectionNext.classList.toggle("is-visible", window.scrollY > 160 && Boolean(nextSection));

    if (!nextSection) {
      return;
    }

    sectionNext.href = `#${nextSection.element.id}`;
    sectionNext.setAttribute("aria-label", `Go to next section: ${nextSection.label}`);

    if (sectionNextTitle && sectionNextTitle.textContent !== nextSection.label) {
      sectionNextTitle.textContent = nextSection.label;
    }
  };

  const scheduleSectionNextUpdate = () => {
    if (sectionNextUpdatePending) {
      return;
    }

    sectionNextUpdatePending = true;
    window.requestAnimationFrame(() => {
      sectionNextUpdatePending = false;
      updateSectionNext();
    });
  };

  window.addEventListener("scroll", scheduleSectionNextUpdate, { passive: true });
  window.addEventListener("resize", scheduleSectionNextUpdate);
  updateSectionNext();
}

const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window && !reducedMotionPreference.matches) {
  const revealTargets = Array.from(
    document.querySelectorAll(
      ".intro-band, #services, #approach, #about, #work, #process, .engagement-section, #contact",
    ),
  );
  const conceptCards = Array.from(document.querySelectorAll(".concept-card"));
  const serviceRevealCards = Array.from(document.querySelectorAll(".service-card"));
  const revealCards = serviceRevealCards.concat(conceptCards);
  const allRevealTargets = revealTargets.concat(revealCards);

  if (allRevealTargets.length > 0) {
    document.documentElement.classList.add("has-scroll-reveal");

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -6% 0px",
    });

    revealTargets.forEach((target) => {
      target.classList.add("scroll-reveal");
      revealObserver.observe(target);
    });

    revealCards.forEach((card) => {
      card.classList.add("scroll-reveal-card");
      revealObserver.observe(card);
    });

    serviceRevealCards.forEach((card, index) => {
      card.style.setProperty("--reveal-delay", `${Math.min(index * 45, 225)}ms`);
    });

    conceptCards.forEach((card, index) => {
      card.style.setProperty("--reveal-delay", `${index * 90}ms`);
    });
  }
}

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuToggle && navigation) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

const quickQueryForm = document.querySelector("#quick-query-form");

if (quickQueryForm) {
  quickQueryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(quickQueryForm);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const subject = "Website query — IT Tech Constant";
    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\r\n");
    const mailto = `mailto:consultingfirm000@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  });
  quickQueryForm.hidden = false;
}

const serviceCards = document.querySelectorAll(".service-card");
const servicesGrid = document.querySelector(".services-grid");
const siteHeader = document.querySelector(".site-header");

const keepOpenServiceVisible = (card) => {
  window.requestAnimationFrame(() => {
    if (!card.open) {
      return;
    }

    const cardBounds = card.getBoundingClientRect();
    const headerHeight = siteHeader?.getBoundingClientRect().height ?? 0;
    const bottomOverflow = cardBounds.bottom - (window.innerHeight - 20);
    let scrollAdjustment = 0;

    if (bottomOverflow > 1) {
      scrollAdjustment = bottomOverflow;
    } else if (cardBounds.top < headerHeight + 12) {
      scrollAdjustment = cardBounds.top - (headerHeight + 12);
    }

    if (Math.abs(scrollAdjustment) > 1) {
      window.scrollBy({
        top: scrollAdjustment,
        behavior: reducedMotionPreference.matches ? "auto" : "smooth",
      });
    }
  });
};

serviceCards.forEach((card) => {
  card.addEventListener("toggle", () => {
    if (card.open) {
      keepOpenServiceVisible(card);
    }
  });
});

const canHoverServices = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (canHoverServices && servicesGrid) {
  const hoverOpenTimers = new WeakMap();
  const hoverCloseTimers = new WeakMap();
  const hoverExitTimers = new WeakMap();
  const hoverOpenDelay = 260;
  const hoverCloseDelay = 130;
  const hoverExitDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 120;
  let hoveredServiceCard;

  const clearHoverTimer = (timers, card) => {
    const timer = timers.get(card);

    if (timer !== undefined) {
      window.clearTimeout(timer);
      timers.delete(card);
    }
  };

  const closeHoverPreview = (card, force = false) => {
    if (card.dataset.hoverOpened !== "true") {
      if (!force || !card.open) {
        return;
      }
    } else {
      delete card.dataset.hoverOpened;
    }

    if (hoverExitDuration === 0) {
      clearHoverTimer(hoverExitTimers, card);
      delete card.dataset.hoverClosing;
      card.open = false;
      return;
    }

    card.dataset.hoverClosing = "true";
    const timer = window.setTimeout(() => {
      if (card.dataset.hoverClosing !== "true") {
        return;
      }

      delete card.dataset.hoverClosing;
      card.open = false;
      hoverExitTimers.delete(card);
    }, hoverExitDuration);

    hoverExitTimers.set(card, timer);
  };

  const scheduleHoverClosure = (card, force = false) => {
    if (!card.open || (card.dataset.hoverOpened !== "true" && !force)) {
      return;
    }

    clearHoverTimer(hoverCloseTimers, card);
    const timer = window.setTimeout(() => {
      hoverCloseTimers.delete(card);

      if (card.matches(":hover")) {
        return;
      }

      closeHoverPreview(card, force);
    }, hoverCloseDelay);

    hoverCloseTimers.set(card, timer);
  };

  const scheduleHoverClosures = () => {
    serviceCards.forEach((card) => {
      if (card.dataset.hoverOpened !== "true") {
        return;
      }

      scheduleHoverClosure(card);
    });
  };

  const resumeHoverPreview = (card) => {
    clearHoverTimer(hoverExitTimers, card);
    delete card.dataset.hoverClosing;
    card.dataset.hoverOpened = "true";
  };

  servicesGrid.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse") {
      return;
    }

    hoveredServiceCard = undefined;
    serviceCards.forEach((card) => clearHoverTimer(hoverOpenTimers, card));
    scheduleHoverClosures();
  });

  serviceCards.forEach((card) => {
    const summary = card.querySelector("summary");

    card.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "mouse") {
        return;
      }

      clearHoverTimer(hoverCloseTimers, card);

      if (hoverExitTimers.has(card)) {
        resumeHoverPreview(card);
      }
    });

    summary.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "mouse") {
        return;
      }

      hoveredServiceCard = card;
      clearHoverTimer(hoverCloseTimers, card);
      serviceCards.forEach((otherCard) => {
        if (otherCard !== card && otherCard.open) {
          scheduleHoverClosure(otherCard, true);
        }
      });

      if (hoverExitTimers.has(card)) {
        resumeHoverPreview(card);
        return;
      }

      if (card.open) {
        return;
      }

      clearHoverTimer(hoverOpenTimers, card);
      const timer = window.setTimeout(() => {
        hoverOpenTimers.delete(card);

        if (hoveredServiceCard !== card || card.open) {
          return;
        }

        card.dataset.hoverOpened = "true";
        card.open = true;
      }, hoverOpenDelay);

      hoverOpenTimers.set(card, timer);
    });

    summary.addEventListener("pointerleave", (event) => {
      if (event.pointerType !== "mouse") {
        return;
      }

      clearHoverTimer(hoverOpenTimers, card);

      if (hoveredServiceCard === card) {
        hoveredServiceCard = undefined;
      }
    });

    card.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("summary")) {
        clearHoverTimer(hoverOpenTimers, card);

        if (card.dataset.hoverOpened === "true") {
          event.preventDefault();
          clearHoverTimer(hoverCloseTimers, card);
          delete card.dataset.hoverOpened;
        }
      }
    });
  });
}
