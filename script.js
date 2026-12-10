(() => {
  const root = document.documentElement;
  root.classList.add("js-enabled");
  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const themeToggle = document.querySelector(".theme-toggle");
  const backToTop = document.querySelector(".back-to-top");
  const form = document.querySelector("#contact-form");
  const feedback = document.querySelector("#form-feedback");
  const typingTarget = document.querySelector(".typing-text");
  const roles = ["Java Full Stack Developer", "Web Development Enthusiast", "BCA Student"];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const setTheme = (theme) => {
    root.dataset.theme = theme;
    const isLight = theme === "light";
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
    try {
      localStorage.setItem("prakash-portfolio-theme", theme);
    } catch (error) {
      // Theme selection still works when browser storage is unavailable.
    }
  };

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("prakash-portfolio-theme") || "dark";
  } catch (error) {
    savedTheme = "dark";
  }
  setTheme(savedTheme === "light" ? "light" : "dark");

  themeToggle.addEventListener("click", () => {
    setTheme(root.dataset.theme === "light" ? "dark" : "light");
  });

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navLinks.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const updateScrollState = () => {
    const scrolled = window.scrollY > 24;
    header.classList.toggle("is-scrolled", scrolled);
    backToTop.classList.toggle("visible", window.scrollY > 500);
  };
  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = navLinks.querySelectorAll('a[href^="#"]');
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navAnchors.forEach((anchor) => {
            const active = anchor.getAttribute("href") === `#${entry.target.id}`;
            anchor.classList.toggle("active", active);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  if (typingTarget && !reducedMotion) {
    let roleIndex = 0;
    let characterIndex = roles[0].length;
    let deleting = true;
    const typeNext = () => {
      const currentRole = roles[roleIndex];
      if (deleting) {
        characterIndex -= 1;
        typingTarget.textContent = currentRole.slice(0, characterIndex);
        if (characterIndex <= 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          window.setTimeout(typeNext, 350);
          return;
        }
      } else {
        characterIndex += 1;
        typingTarget.textContent = roles[roleIndex].slice(0, characterIndex);
        if (characterIndex >= roles[roleIndex].length) {
          deleting = true;
          window.setTimeout(typeNext, 1700);
          return;
        }
      }
      window.setTimeout(typeNext, deleting ? 38 : 65);
    };
    window.setTimeout(typeNext, 2200);
  }

  const cursorGlow = document.querySelector(".cursor-glow");
  if (cursorGlow && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("pointermove", (event) => {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
      cursorGlow.style.opacity = "1";
    }, { passive: true });
    document.addEventListener("pointerleave", () => {
      cursorGlow.style.opacity = "0";
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const name = String(formData.get("name")).trim();
    const email = String(formData.get("email")).trim();
    const subject = String(formData.get("subject")).trim();
    const message = String(formData.get("message")).trim();
    const body = `From: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:pprakash70359@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    feedback.textContent = "Opening your email app. Review the draft there and send it when you're ready.";
    window.location.href = mailto;
  });

  document.querySelector("#current-year").textContent = String(new Date().getFullYear());
})();
