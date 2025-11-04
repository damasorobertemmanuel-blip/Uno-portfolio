/* ===== Typing Text Animation ===== */
const typedTextSpan = document.querySelector(".typing-text span");
const textArray = ["Student", "Web Developer", "Designer", "Tech Enthusiast"];
const typingDelay = 150;
const erasingDelay = 100;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
  if (charIndex < textArray[textArrayIndex].length) {
    typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingDelay);
  } else {
    setTimeout(erase, newTextDelay);
  }
}

function erase() {
  if (charIndex > 0) {
    typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, erasingDelay);
  } else {
    textArrayIndex = (textArrayIndex + 1) % textArray.length;
    setTimeout(type, typingDelay + 500);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (textArray.length) setTimeout(type, newTextDelay + 250);
});

/* ===== Scroll Reveal Animation ===== */
const sections = document.querySelectorAll(
  ".achievement-box, .skill-box, .timeline-item, .home-content, .home-img"
);

function scrollAnimation() {
  const triggerBottom = window.innerHeight / 5 * 4;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) {
      section.classList.add("active");
    }
  });
}

window.addEventListener("scroll", scrollAnimation);
scrollAnimation();

/* ===== Responsive Navbar Toggle ===== */
const nav = document.querySelector("nav");
const menuBtn = document.createElement("div");
menuBtn.classList.add("menu-btn");
menuBtn.innerHTML = `<i class="fas fa-bars" style="font-size:2.5rem; color:#6eeaff; cursor:pointer;"></i>`;
document.querySelector("header").appendChild(menuBtn);

/* Function to toggle menu */
function toggleMenu() {
  nav.classList.toggle("active");

  const icon = menuBtn.querySelector("i");
  if (nav.classList.contains("active")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark"); // change to X
  } else {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars"); // change back to hamburger
  }
}

/* Click on menu button */
menuBtn.addEventListener("click", toggleMenu);

/* Close menu when a link is clicked */
const navLinks = document.querySelectorAll("nav a");
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (nav.classList.contains("active")) toggleMenu();
  });
});

/* Optional: close menu if click outside nav */
document.addEventListener("click", (e) => {
  if (!nav.contains(e.target) && !menuBtn.contains(e.target) && nav.classList.contains("active")) {
    toggleMenu();
  }
});
