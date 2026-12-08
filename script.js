
/* ==================================
   AMNA CREATES - JAVASCRIPT
================================== */


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close menu when a navigation link is clicked

document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");

  });

});


// Close menu when clicking outside

document.addEventListener("click", (event) => {

  if (
    !menuToggle.contains(event.target) &&
    !navLinks.contains(event.target)
  ) {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  }

});


// 2. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

  (entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  },

  {
    threshold: 0.12
  }

);


revealElements.forEach(element => {

  revealObserver.observe(element);

});


// 3. AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();



// 5. SMOOTH SCROLLING FOR INTERNAL LINKS

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", function(event) {

    const targetId = this.getAttribute("href");

    if (targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    }

  });

});

// CONTACT FORM

const contactForm = document.querySelector(".contact-form-wrapper form");

if (contactForm) {
  contactForm.addEventListener("submit", function () {
    const button = contactForm.querySelector('button[type="submit"]');
    if (button) {
      button.textContent = "Sending...";
    }
  });
}
