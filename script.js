function toggleMenu() {
  const navLinks = document.querySelector(".nav-links");
  navLinks.classList.toggle("active");
}

window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 100);
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }

    if (window.innerWidth <= 768) {
      document.querySelector(".nav-links").classList.remove("active");
    }
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        if (
          entry.target.classList.contains("stats") &&
          !entry.target.dataset.played
        ) {
          animateStats();
          entry.target.dataset.played = "true";
        }
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

function animateStats() {
  const statNumbers = document.querySelectorAll(".stat-number");
  const targets = ["25+", "100K+", "50K+", "15"];

  statNumbers.forEach((stat, index) => {
    const target = targets[index];
    const isPlus = target.includes("+");
    const isK = target.includes("K");
    let finalNum = parseInt(target.replace(/[^\d]/g, ""));
    if (isK) finalNum *= 1000;

    let current = 0;
    const increment = Math.ceil(finalNum / 100);

    const timer = setInterval(() => {
      current += increment;
      if (current >= finalNum) {
        current = finalNum;
        clearInterval(timer);
      }

      let display = current;
      if (isK) display = Math.floor(current / 1000) + "K";
      if (isPlus) display += "+";

      stat.textContent = display;
    }, 30);
  });
}

let cartCount = 0;

document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    cartCount++;
    updateCartIndicator();
    showNotification("☕ Added to cart!");
  });
});

function updateCartIndicator() {
  const logo = document.querySelector(".logo");
  let cartIndicator = document.querySelector(".cart-indicator");

  if (!cartIndicator) {
    cartIndicator = document.createElement("span");
    cartIndicator.className = "cart-indicator";
    cartIndicator.style.cssText = `
      background: var(--gold);
      color: var(--dark-brown);
      border-radius: 50%;
      width: 20px;
      height: 20px;
      font-size: 0.8rem;
      display: flex;
      align-items: center;
      justify-content: center;
      position: absolute;
      top: -5px;
      right: -10px;
    `;
    logo.style.position = "relative";
    logo.appendChild(cartIndicator);
  }
  cartIndicator.textContent = cartCount;
}

function SubmitForm(event) {
  event.preventDefault();
  const button = event.target.querySelector(".Submit-btn");
  button.textContent = "Sending...";
  button.disabled = true;

  setTimeout(() => {
    showNotification("✅ Message sent successfully!");
    event.target.reset();
    button.textContent = "Send message";
    button.disabled = false;
  }, 1200);
}

function showNotification(message) {
  const notification = document.createElement("div");
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: var(--gold);
    color: var(--dark-brown);
    padding: 0.8rem 1.5rem;
    border-radius: 5px;
    z-index: 1000;
    opacity: 0;
    transition: opacity 0.3s ease;
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.opacity = "1";
    setTimeout(() => {
      notification.style.opacity = "0";
      setTimeout(() => notification.remove(), 300);
    }, 2000);
  }, 100);
}
