/* ==========================================================================
   REIGN D. SOTTO — PORTFOLIO INTERACTIVITY
   Pure Vanilla JavaScript (No frameworks required)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. MOBILE NAVIGATION MENU (HAMBURGER TOGGLE)
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  function closeMobileMenu() {
    if (!navMenu || !menuToggle) return;
    navMenu.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the mobile menu after clicking any navigation link
    navLinks.forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    // Close the mobile menu when pressing Escape
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeMobileMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. ACTIVE NAVIGATION LINK HIGHLIGHT ON SCROLL
     ------------------------------------------------------------------------ */
  const trackedSections = Array.from(navLinks)
    .map((link) => {
      const id = link.getAttribute("href");
      if (!id || !id.startsWith("#")) return null;
      const section = document.querySelector(id);
      return section ? { id, link, section } : null;
    })
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPosition = window.scrollY + 130;
    let currentId = "#home";

    // Check if the user has scrolled to the bottom of the page
    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 20;

    if (atBottom && trackedSections.length > 0) {
      currentId = trackedSections[trackedSections.length - 1].id;
    } else {
      for (const item of trackedSections) {
        if (scrollPosition >= item.section.offsetTop) {
          currentId = item.id;
        }
      }
    }

    trackedSections.forEach((item) => {
      item.link.classList.toggle("active", item.id === currentId);
    });
  }

  /* ------------------------------------------------------------------------
     3. BACK-TO-TOP BUTTON
     ------------------------------------------------------------------------ */
  const backToTopBtn = document.getElementById("back-to-top");

  function updateBackToTopVisibility() {
    if (!backToTopBtn) return;
    backToTopBtn.classList.toggle("is-visible", window.scrollY > 400);
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Throttle scroll work with requestAnimationFrame for smooth performance
  let scrollScheduled = false;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollScheduled) return;
      scrollScheduled = true;
      window.requestAnimationFrame(() => {
        updateActiveNav();
        updateBackToTopVisibility();
        scrollScheduled = false;
      });
    },
    { passive: true }
  );

  // Run once on load so initial state is accurate
  updateActiveNav();
  updateBackToTopVisibility();

  /* ------------------------------------------------------------------------
     4. CERTIFICATE IMAGE PREVIEW MODAL (LIGHTBOX)
     ------------------------------------------------------------------------ */
  const certTriggers = document.querySelectorAll(".cert-preview-trigger");
  const modal = document.getElementById("certificate-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-cert-img");
  const modalTitle = document.getElementById("modal-cert-title");
  const modalIssuer = document.getElementById("modal-cert-issuer");
  const modalDate = document.getElementById("modal-cert-date");

  let lastFocusedTrigger = null;

  function openCertificateModal(trigger) {
    if (!modal || !modalImg || !modalTitle || !modalIssuer || !modalDate) return;

    const imgSrc = trigger.getAttribute("data-cert-img") || "";
    const title = trigger.getAttribute("data-cert-title") || "";
    const issuer = trigger.getAttribute("data-cert-issuer") || "";
    const date = trigger.getAttribute("data-cert-date") || "";

    modalImg.src = imgSrc;
    modalImg.alt = `${title} certificate preview`;
    modalTitle.textContent = title;
    modalIssuer.textContent = issuer;
    modalDate.textContent = date;

    lastFocusedTrigger = trigger;
    modal.hidden = false;
    document.body.style.overflow = "hidden";

    if (modalCloseBtn) {
      modalCloseBtn.focus();
    }
  }

  function closeCertificateModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";

    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  certTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openCertificateModal(trigger));
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeCertificateModal);
  }

  if (modal) {
    // Close when clicking the dark backdrop outside the dialog
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeCertificateModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCertificateModal();
    }
  });

  /* ------------------------------------------------------------------------
     5. CONTACT FORM VALIDATION (Honest Static-Site Handling)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    errorEl.textContent = message;
    inputEl.classList.toggle("input-invalid", Boolean(message));
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (contactForm) {
    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const subjectInput = document.getElementById("contact-subject");
    const messageInput = document.getElementById("contact-message");

    const errorName = document.getElementById("error-name");
    const errorEmail = document.getElementById("error-email");
    const errorSubject = document.getElementById("error-subject");
    const errorMessage = document.getElementById("error-message");

    // Clear individual field error as the user types
    [
      [nameInput, errorName],
      [emailInput, errorEmail],
      [subjectInput, errorSubject],
      [messageInput, errorMessage],
    ].forEach(([inputEl, errorEl]) => {
      if (!inputEl) return;
      inputEl.addEventListener("input", () => {
        setFieldError(inputEl, errorEl, "");
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameVal = nameInput ? nameInput.value.trim() : "";
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const subjectVal = subjectInput ? subjectInput.value.trim() : "";
      const messageVal = messageInput ? messageInput.value.trim() : "";

      let isValid = true;

      if (nameVal.length < 2) {
        setFieldError(nameInput, errorName, "Please enter your name (at least 2 characters).");
        isValid = false;
      } else {
        setFieldError(nameInput, errorName, "");
      }

      if (!validateEmail(emailVal)) {
        setFieldError(emailInput, errorEmail, "Please enter a valid email address.");
        isValid = false;
      } else {
        setFieldError(emailInput, errorEmail, "");
      }

      if (subjectVal.length < 3) {
        setFieldError(subjectInput, errorSubject, "Please enter a subject (at least 3 characters).");
        isValid = false;
      } else {
        setFieldError(subjectInput, errorSubject, "");
      }

      if (messageVal.length < 10) {
        setFieldError(messageInput, errorMessage, "Please write a message (at least 10 characters).");
        isValid = false;
      } else {
        setFieldError(messageInput, errorMessage, "");
      }

      if (!formStatus) return;

      if (!isValid) {
        formStatus.className = "form-status is-visible is-error";
        formStatus.textContent = "Please fix the highlighted fields above before continuing.";
        return;
      }

      // Build a safe mailto draft link without pretending a backend sent the email
      const mailtoSubject = encodeURIComponent(subjectVal);
      const mailtoBody = encodeURIComponent(
        `Name: ${nameVal}\nEmail: ${emailVal}\n\n${messageVal}`
      );
      const mailtoHref = `mailto:reignsotto0@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

      formStatus.className = "form-status is-visible is-info";
      formStatus.textContent = "";

      const statusText = document.createElement("span");
      statusText.textContent =
        "Validation passed! Since this is a static portfolio without an email server yet, this form does not send messages automatically. ";

      const draftLink = document.createElement("a");
      draftLink.href = mailtoHref;
      draftLink.textContent = "Open your email app with this message";
      draftLink.style.color = "#60A5FA";
      draftLink.style.textDecoration = "underline";
      draftLink.style.fontWeight = "600";

      formStatus.appendChild(statusText);
      formStatus.appendChild(draftLink);
    });
  }

  /* ------------------------------------------------------------------------
     6. PROJECT SCREENSHOT GALLERY SWITCHER (CalTrack)
     ------------------------------------------------------------------------ */
  const caltrackMainImg = document.getElementById("caltrack-main-img");
  const projectThumbButtons = document.querySelectorAll(".project-thumb-btn");

  if (caltrackMainImg && projectThumbButtons.length > 0) {
    projectThumbButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextSrc = btn.getAttribute("data-project-img");
        const nextAlt = btn.getAttribute("data-project-alt");
        if (!nextSrc) return;

        caltrackMainImg.src = nextSrc;
        if (nextAlt) {
          caltrackMainImg.alt = nextAlt;
        }

        projectThumbButtons.forEach((item) => item.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });
  }
});
