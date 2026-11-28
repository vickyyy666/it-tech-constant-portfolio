const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const currentYear = document.querySelector("#current-year");

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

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
