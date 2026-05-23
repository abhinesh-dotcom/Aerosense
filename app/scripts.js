// scripts.js - add interactive behavior to the AeroSense landing page

document.addEventListener("DOMContentLoaded", function () {
  // Smooth scroll for internal anchors
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      const href = anchor.getAttribute("href");

      // If it's just "#" then scroll to top
      if (href === "#") {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const targetId = href.slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Contact form validation + simple feedback (no backend integration)
  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");

  if (contactForm && contactFeedback) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = contactForm.querySelector('input[type="text"]').value.trim();
      const email = contactForm.querySelector('input[type="email"]').value.trim();
      const message = contactForm.querySelector("textarea").value.trim();

      if (!name || !email || !message) {
        contactFeedback.textContent = "Please fill in all fields before sending.";
        contactFeedback.style.color = "#c62828";
        contactFeedback.style.display = "block";
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        contactFeedback.textContent = "Please enter a valid email address.";
        contactFeedback.style.color = "#c62828";
        contactFeedback.style.display = "block";
        return;
      }

      contactFeedback.textContent = "Thanks! Your message has been received.";
      contactFeedback.style.color = "#0a5332";
      contactFeedback.style.display = "block";
      contactForm.reset();
    });
  }
});
