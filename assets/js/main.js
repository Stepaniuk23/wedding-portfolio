console.log("Wedding portfolio site is running!");

// main.js
const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");

burger.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// ===== Scroll to Top on Logo Click =====
const logo = document.querySelector(".logo");

logo.addEventListener("click", (e) => {
  e.preventDefault(); // отменяем стандартное поведение ссылки
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ===== Smooth Scroll for Menu =====
document.querySelectorAll(".nav a").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault(); // отменяем стандартный переход по ссылке
    const targetId = this.getAttribute("href").substring(1); // убираем #
    const targetSection = document.getElementById(targetId);

    targetSection.scrollIntoView({
      behavior: "smooth",
    });
  });
});

// ===== Hero Typing Effect =====
const text = "Denys Stepaniuk Wedding Photography";
const heroTitle = document.querySelector(".hero-title");
let i = 0;

function typeEffect() {
  if (i < text.length) {
    heroTitle.textContent += text.charAt(i);
    i++;
    setTimeout(typeEffect, 100);
  }
}
typeEffect();

// ===== Scroll Down Button =====
document.querySelector(".scroll-down").addEventListener("click", () => {
  document.querySelector("#gallery").scrollIntoView({
    behavior: "smooth",
  });
});

// ===== Счетчики =====
function animateCounter(id, target, speed) {
  const el = document.getElementById(id);
  let count = 0;
  const increment = target / (1000 / speed); // шаг анимации

  const interval = setInterval(() => {
    count += increment;
    if (count >= target) {
      count = target;
      clearInterval(interval);
    }
    el.textContent = Math.floor(count);
  }, speed);
}

// Запуск при скролле к секции About
let countersStarted = false;
window.addEventListener("scroll", () => {
  const aboutSection = document.querySelector("#about");
  const rect = aboutSection.getBoundingClientRect();

  if (!countersStarted && rect.top < window.innerHeight - 100) {
    animateCounter("years", 8, 200); // 8 лет
    animateCounter("weddings", 243, 80); // 243 свадьбы
    countersStarted = true; // чтобы запускалось только один раз
  }
});

// ===== Masonry Gallery =====
window.onload = () => {
  const grid = document.querySelector(".gallery-grid");
  const msnry = new Masonry(grid, {
    itemSelector: ".grid-item",
    columnWidth: ".grid-sizer",
    percentPosition: true,
    gutter: 0,
  });

  imagesLoaded(grid).on("always", () => {
    msnry.layout();
  });
};

// ===== Lightbox Functionality =====
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".gallery-grid img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.querySelector(".lightbox-image");
  const closeBtn = document.querySelector(".lightbox .close");
  const prevBtn = document.querySelector(".lightbox .prev");
  const nextBtn = document.querySelector(".lightbox .next");

  let currentIndex = 0;

  // открыть фото
  images.forEach((img, index) => {
    img.addEventListener("click", () => {
      currentIndex = index;
      showImage();
      lightbox.style.display = "flex";
    });
  });

  // закрыть
  closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

  // листать
  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage();
  });

  function showImage() {
    lightboxImage.src = images[currentIndex].src;
    lightboxImage.alt = images[currentIndex].alt;
  }
});

// ===== Contact Form Validation =====
import emailjs from "@emailjs/browser";

// Берём ключи из .env
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// Инициализация EmailJS с ключом из .env
emailjs.init({
  publicKey: PUBLIC_KEY,
});

const form = document.getElementById("contact-form");
const status = document.getElementById("status");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  emailjs
    .sendForm(SERVICE_ID, TEMPLATE_ID, form)
    .then(() => {
      status.innerText = "Message sent successfully!";
    })
    .catch((error) => {
      status.innerText = "Failed: " + JSON.stringify(error);
    });
});
