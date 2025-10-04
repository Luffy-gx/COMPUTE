// Canvas Matrix Effect Script
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let W = (canvas.width = window.innerWidth);
let H = (canvas.height = window.innerHeight);
const fontSize = 20;
let columns = Math.floor(W / fontSize);
let drops = [];

// Initialize drops array
function initDrops() {
  drops = [];
  for (let i = 0; i < columns; i++) {
    drops[i] = 0;
  }
}
initDrops();

const characters = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()";
const matrixColors = ["#ffeb3b", "#ff005c", "#00bfff", "#00ff00"];

function draw() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  ctx.fillRect(0, 0, W, H);

  ctx.font = `${fontSize}px VT323`;


  for (let i = 0; i < drops.length; i++) {
    const text = characters.charAt(Math.floor(Math.random() * characters.length));
    const x = i * fontSize;
    const y = drops[i] * fontSize;

    const colorIndex = Math.floor(Math.random() * matrixColors.length);
    ctx.fillStyle = matrixColors[colorIndex];

    ctx.fillText(text, x, y);

    if (y > H && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

window.addEventListener("resize", () => {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  columns = Math.floor(W / fontSize);
  initDrops();
});

setInterval(draw, 33);

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 100) {
    navbar.style.padding = "0.5rem 5%";
  } else {
    navbar.style.padding = "1rem 5%";
  }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Mobile menu toggle
const mobileMenu = document.querySelector(".mobile-menu");
const navLinks = document.querySelector(".nav-links");
mobileMenu.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Contact form submit handler
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Message submitted! ");
  contactForm.reset();
});
