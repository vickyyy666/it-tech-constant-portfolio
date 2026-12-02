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

const enquiryForm = document.querySelector("#enquiry-form");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", () => {
    const bodyField = enquiryForm.querySelector('input[name="body"]');
    const name = enquiryForm.querySelector("#enquiry-name").value.trim();
    const email = enquiryForm.querySelector("#enquiry-email").value.trim();
    const service = enquiryForm.querySelector("#enquiry-service").value;
    const phone = enquiryForm.querySelector("#enquiry-phone").value.trim();
    const message = enquiryForm.querySelector("#enquiry-message").value.trim();

    bodyField.value = [
      `Name: ${name}`,
      `Email: ${email || "Not provided"}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      "",
      "Question / enquiry:",
      message || "No additional details provided.",
    ].join("\n");
  });
}

const clientAccessForm = document.querySelector("#client-access-form");

if (clientAccessForm) {
  clientAccessForm.addEventListener("submit", () => {
    const bodyField = clientAccessForm.querySelector('input[name="body"]');
    const name = clientAccessForm.querySelector("#client-access-name").value.trim();
    const email = clientAccessForm.querySelector("#client-access-email").value.trim();
    const project = clientAccessForm.querySelector("#client-access-project").value.trim();

    bodyField.value = [
      "Client access request",
      `Name: ${name}`,
      `Email: ${email}`,
      `Company or project: ${project || "Not provided"}`,
      "",
      "Please follow up with client access details.",
    ].join("\n");
  });
}

const servicesSection = document.querySelector(".services-section");

const serviceCards = document.querySelectorAll(".service-card");
const servicesGrid = document.querySelector(".services-grid");
const canHoverServices = window.matchMedia(
  "(hover: hover) and (pointer: fine) and (min-width: 701px)",
).matches;

if (canHoverServices && servicesGrid) {
  const hoverOpenTimers = new WeakMap();
  const hoverCloseTimers = new WeakMap();
  const hoverExitTimers = new WeakMap();
  const hoverCloseDelay = 420;
  const hoverExitDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180;
  let hoveredServiceCard;

  const clearHoverTimer = (timers, card) => {
    const timer = timers.get(card);

    if (timer !== undefined) {
      window.clearTimeout(timer);
      timers.delete(card);
    }
  };

  const cancelHoverClosures = () => {
    serviceCards.forEach((card) => clearHoverTimer(hoverCloseTimers, card));
  };

  const closeHoverPreview = (card, animate = true) => {
    if (card.dataset.hoverOpened !== "true") {
      if (animate || !card.open) {
        return;
      }
    } else {
      delete card.dataset.hoverOpened;
    }

    if (!animate || hoverExitDuration === 0) {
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

  const scheduleHoverClosures = () => {
    serviceCards.forEach((card) => {
      if (card.dataset.hoverOpened !== "true") {
        return;
      }

      clearHoverTimer(hoverCloseTimers, card);
      const timer = window.setTimeout(() => {
        hoverCloseTimers.delete(card);

        if (servicesGrid.matches(":hover")) {
          return;
        }

        closeHoverPreview(card);
      }, hoverCloseDelay);

      hoverCloseTimers.set(card, timer);
    });
  };

  const resumeHoverPreview = (card) => {
    clearHoverTimer(hoverExitTimers, card);
    delete card.dataset.hoverClosing;
    card.dataset.hoverOpened = "true";
  };

  servicesGrid.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse") {
      return;
    }

    cancelHoverClosures();
  });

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

    summary.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "mouse") {
        return;
      }

      hoveredServiceCard = card;
      cancelHoverClosures();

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

        serviceCards.forEach((otherCard) => {
          if (otherCard !== card) {
            closeHoverPreview(otherCard, false);
          }
        });

        card.dataset.hoverOpened = "true";
        card.open = true;
      }, 350);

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

if (
  servicesSection &&
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  servicesSection.classList.add("is-reveal-ready");

  const servicesObserver = new IntersectionObserver((entries, observer) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      servicesSection.classList.add("is-visible");
      observer.disconnect();
    }
  }, { threshold: 0.12 });

  servicesObserver.observe(servicesSection);
}
