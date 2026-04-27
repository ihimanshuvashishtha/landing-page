// MOBILE OVERLAY CONTROLS
const menuOpenBtn = document.getElementById("menu-open-btn");
const menuCloseBtn = document.getElementById("menu-close-btn");
const mobileOverlay = document.getElementById("mobile-overlay");
const mobileBg = document.getElementById("mobile-bg");
const mobileLinks = document.querySelectorAll(".mobile-link");

const openMenu = () => {
  mobileOverlay.classList.add("active");
  mobileBg.classList.add("active");
};
const closeMenu = () => {
  mobileOverlay.classList.remove("active");
  mobileBg.classList.remove("active");
};

menuOpenBtn.addEventListener("click", openMenu);
menuCloseBtn.addEventListener("click", closeMenu);
mobileBg.addEventListener("click", closeMenu);
mobileLinks.forEach((link) => link.addEventListener("click", closeMenu));

// FADE-IN ON SCROLL (IntersectionObserver)
const observerOptions = {
  threshold: 0.1,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

// FORM SUBMISSION HANDLER
const proposalForm = document.getElementById("proposal-form");
const formContainer = document.getElementById("form-container");
const successMsg = document.getElementById("success-msg");

proposalForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = new FormData(e.target);
  const button = e.target.querySelector("button");
  const originalBtnText = button.textContent;

  button.disabled = true;
  button.textContent = "Sending...";

  try {
    const response = await fetch(e.target.action, {
      method: "POST",
      body: data,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      formContainer.style.display = "none";
      successMsg.style.display = "block";
      window.scrollTo({
        top: document.getElementById("contact").offsetTop - 100,
        behavior: "smooth",
      });
    } else {
      const result = await response.json();
      alert(
        result.errors
          ? result.errors.map((error) => error.message).join(", ")
          : "Oops! There was a problem submitting your form",
      );
    }
  } catch (error) {
    alert("Oops! There was a problem submitting your form");
  } finally {
    button.disabled = false;
    button.textContent = originalBtnText;
  }
});

// SMOOTH SCROLL OFFSET FOR STICKY HEADER
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const header = document.querySelector("header");
      const offset = header.offsetHeight + 20; // Dynamic height + 20px breathing room
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});
