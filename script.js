const menuItems = {
  sweets: [
    {
      name: "Akhroti Sohan Halwa",
      note: "Walnut rich, golden, and gift-ready.",
      price: "Signature",
      amount: 2400,
      image: "https://jallundharsweets.com/cdn/shop/files/IMG_21_1800x1800.webp?v=1741608985"
    },
    {
      name: "Premium Barfi",
      note: "Soft milk sweetness with a polished finish.",
      price: "Daily Fresh",
      amount: 1800,
      image: "https://images.pexels.com/photos/18488299/pexels-photo-18488299.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
      name: "Fresh Kheer",
      note: "Creamy, slow-cooked comfort for family tables.",
      price: "Customer Favorite",
      amount: 650,
      image: "https://images.pexels.com/photos/15698321/pexels-photo-15698321.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
      name: "Gulab Jamun",
      note: "Warm, glossy, and deeply indulgent.",
      price: "Classic",
      amount: 900,
      image: "https://images.pexels.com/photos/11887844/pexels-photo-11887844.jpeg?auto=compress&cs=tinysrgb&w=900"
    }
  ],
  bakery: [
    {
      name: "Fresh Cakes",
      note: "Elegant bakery cakes for birthdays and gatherings.",
      price: "Order Ahead",
      amount: 1800,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Biscuits & Cookies",
      note: "Tea-time bakery staples with a crisp bite.",
      price: "Daily Fresh",
      amount: 650,
      image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Pastries",
      note: "Soft layers, cream, and cafe-style presentation.",
      price: "Bakery Counter",
      amount: 450,
      image: "https://images.unsplash.com/photo-1587241321921-91a834d6d191?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Fresh Bread",
      note: "Everyday bakery freshness for home and cafe.",
      price: "Morning Batch",
      amount: 220,
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85"
    }
  ],
  snacks: [
    {
      name: "Crispy Samosas",
      note: "Golden, flaky, and perfect with evening chai.",
      price: "Hot Serve",
      amount: 420,
      image: "https://images.pexels.com/photos/14883757/pexels-photo-14883757.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
      name: "Tea Pairings",
      note: "Sweet and savory bites for cafe evenings.",
      price: "Cafe Favorite",
      amount: 350,
      image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Savory Bakery",
      note: "Fresh, filling options for quick family stops.",
      price: "Daily",
      amount: 500,
      image: "https://images.unsplash.com/photo-1621743478914-cc8a86d7e7b5?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Party Snacks",
      note: "Easy selections for guests, offices, and gatherings.",
      price: "Pre-Order",
      amount: 1600,
      image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=900&q=85"
    }
  ],
  seasonal: [
    {
      name: "Gajar Ka Halwa",
      note: "Rich winter sweetness finished with nuts and ghee.",
      price: "Seasonal",
      amount: 1200,
      image: "https://images.pexels.com/photos/35532835/pexels-photo-35532835.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
      name: "Eid Assorted Box",
      note: "Premium mithai selection for family visits.",
      price: "Festive",
      amount: 2500,
      image: "https://images.pexels.com/photos/19151502/pexels-photo-19151502.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
      name: "Wedding Trays",
      note: "Elegant sweets for nikkah, mehndi, and walima gifting.",
      price: "Custom",
      amount: 4500,
      image: "https://images.pexels.com/photos/34191837/pexels-photo-34191837.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
      name: "Corporate Boxes",
      note: "Respectful gifting for clients and office celebrations.",
      price: "Bulk Orders",
      amount: 3500,
      image: "https://images.pexels.com/photos/31746088/pexels-photo-31746088.jpeg?auto=compress&cs=tinysrgb&w=900"
    }
  ]
};

const reviews = [
  {
    name: "Awais R.",
    text: "Exceptionally delicious sweets and bakery items. The freshness is consistent every time.",
    meta: "Local Guide"
  },
  {
    name: "Hira M.",
    text: "Kheer and gajar ka halwa are unforgettable. Perfect for family evenings.",
    meta: "Khanpur Customer"
  },
  {
    name: "Faisal K.",
    text: "Best bakery experience in Khanpur with clean service and quality products.",
    meta: "Verified Customer"
  },
  {
    name: "Sadia N.",
    text: "Clean, hygienic, and consistently fresh. Their sweets are always gift-worthy.",
    meta: "Family Order"
  }
];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const nav = document.querySelector("[data-nav]");
const loader = document.querySelector(".loader");
const cursor = document.querySelector(".luxury-cursor");
const cursorTrail = document.querySelector(".cursor-trail");
const menuPanel = document.querySelector("[data-menu-panel]");
const menuButtons = document.querySelectorAll("[data-menu]");
const reviewCard = document.querySelector("[data-review-card]");
const reviewPrev = document.querySelector("[data-review-prev]");
const reviewNext = document.querySelector("[data-review-next]");
let activeReview = 0;

function renderMenu(category) {
  if (!menuPanel) return;
  menuPanel.innerHTML = menuItems[category]
    .map(
      (item) => `
        <article class="menu-item reveal is-visible">
          <span class="product-tag">${item.price}</span>
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          <div>
            <small>${category === "seasonal" ? "Festive Highlight" : "Fresh Today"}</small>
            <h3>${item.name}</h3>
            <span class="price-pill">${formatPrice(item.amount)}</span>
            <p>${item.note}</p>
            <button class="cart-add" type="button" data-name="${item.name}" data-price="${item.amount || 1000}">Add to Cart</button>
          </div>
        </article>
      `
    )
    .join("");
}

function renderReview() {
  if (!reviewCard) return;
  const review = reviews[activeReview];
  reviewCard.classList.remove("is-changing");
  void reviewCard.offsetWidth;
  reviewCard.classList.add("is-changing");
  reviewCard.innerHTML = `
    <span class="review-avatar" aria-hidden="true">${review.name.charAt(0)}</span>
    <span class="stars" aria-label="Five star rating">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
    <blockquote>"${review.text}"</blockquote>
    <strong>${review.name}</strong>
    <p>${review.meta}</p>
  `;
  window.setTimeout(() => reviewCard.classList.remove("is-changing"), 560);
}

function formatPrice(amount) {
  if (!amount) return "Price on request";
  return `PKR ${amount.toLocaleString()}`;
}

function moveReview(direction) {
  activeReview = (activeReview + direction + reviews.length) % reviews.length;
  renderReview();
}

menuButtons.forEach((button) => {
  button.addEventListener("click", () => {
    menuButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderMenu(button.dataset.menu);
  });
});

if (reviewPrev) reviewPrev.addEventListener("click", () => moveReview(-1));
if (reviewNext) reviewNext.addEventListener("click", () => moveReview(1));

setInterval(() => moveReview(1), 5200);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        if (entry.target.parentElement) {
          [...entry.target.parentElement.children].forEach((child, index) => {
            if (child.classList.contains("reveal")) child.style.setProperty("--delay", `${index * 80}ms`);
          });
        }
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const countTarget = document.querySelector("[data-count]");
let counterStarted = false;

function animateCounter() {
  if (!countTarget || counterStarted) return;
  const rect = countTarget.getBoundingClientRect();
  if (rect.top > window.innerHeight) return;
  counterStarted = true;
  const target = Number(countTarget.dataset.count);
  const duration = 1400;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    countTarget.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

function updateHeader() {
  if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 24);
  animateCounter();
  updateParallax();
}

window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("load", () => {
  updateHeader();
  hideLoader();
});

renderMenu("sweets");
renderReview();

function hideLoader() {
  if (!loader) return;
  window.setTimeout(() => {
    loader.classList.add("is-hidden");
    document.body.classList.remove("is-loading");
  }, reduceMotion ? 50 : 900);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function smoothScrollTo(targetY, duration = 1100) {
  if (reduceMotion) {
    window.scrollTo(0, targetY);
    return;
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    window.scrollTo(0, startY + distance * easeInOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    smoothScrollTo(target.getBoundingClientRect().top + window.scrollY - 72);
  });
});

const parallaxItems = [
  ...document.querySelectorAll("[data-parallax-speed]"),
  ...document.querySelectorAll(".hero-content, .review-badge, .fresh-counter, .experience-content")
];

function updateParallax() {
  if (reduceMotion || window.innerWidth < 760) return;
  const viewportCenter = window.innerHeight / 2;
  parallaxItems.forEach((item, index) => {
    const speed = Number(item.dataset.parallaxSpeed || (index % 2 ? -0.035 : 0.045));
    const rect = item.getBoundingClientRect();
    const offset = (rect.top - viewportCenter) * speed;
    item.style.setProperty("--parallax", `${offset}px`);
    item.style.translate = `0 ${offset}px`;
  });
}

function setupCursor() {
  if (!cursor || !cursorTrail || window.innerWidth < 760 || reduceMotion) return;
  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let trailX = x;
  let trailY = y;

  window.addEventListener("pointermove", (event) => {
    x = event.clientX;
    y = event.clientY;
    document.body.classList.add("cursor-active");
  });

  window.addEventListener("pointerleave", () => {
    document.body.classList.remove("cursor-active");
  });

  function drawCursor() {
    trailX += (x - trailX) * 0.16;
    trailY += (y - trailY) * 0.16;
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    cursorTrail.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(drawCursor);
  }

  requestAnimationFrame(drawCursor);
}

function setupMagnetic() {
  const magneticItems = document.querySelectorAll(".button, .nav-cta, .menu-tabs button, .review-control, .sticky-whatsapp");
  magneticItems.forEach((item) => {
    item.addEventListener("pointerenter", () => document.body.classList.add("cursor-hover"));
    item.addEventListener("pointerleave", () => {
      document.body.classList.remove("cursor-hover");
      item.style.setProperty("--mx", "0px");
      item.style.setProperty("--my", "0px");
    });
    item.addEventListener("pointermove", (event) => {
      if (reduceMotion || window.innerWidth < 760) return;
      const rect = item.getBoundingClientRect();
      const xMove = (event.clientX - rect.left - rect.width / 2) * 0.18;
      const yMove = (event.clientY - rect.top - rect.height / 2) * 0.18;
      const shineX = ((event.clientX - rect.left) / rect.width) * 100;
      item.style.setProperty("--mx", `${xMove}px`);
      item.style.setProperty("--my", `${yMove}px`);
      item.style.setProperty("--shine-x", `${shineX}%`);
    });
  });
}

function setupTiltCards() {
  const cards = document.querySelectorAll(".product-card, .menu-item, .gift-card, .trust-card, .review-card");
  cards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (reduceMotion || window.innerWidth < 900) return;
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 5;
      const rotateX = ((y / rect.height) - 0.5) * -5;
      card.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function setupGalleryParallax() {
  document.querySelectorAll(".instagram-strip figure").forEach((figure) => {
    const image = figure.querySelector("img");
    figure.addEventListener("pointermove", (event) => {
      if (reduceMotion || window.innerWidth < 760) return;
      const rect = figure.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 16;
      image.style.transform = `scale(1.14) translate(${x}px, ${y}px)`;
    });
    figure.addEventListener("pointerleave", () => {
      image.style.transform = "";
    });
  });
}

setupCursor();
setupMagnetic();
setupTiltCards();
setupGalleryParallax();
setupCart();

function setupCart() {
  const cart = [];
  const openButtons = document.querySelectorAll("[data-cart-open]");
  const closeButtons = document.querySelectorAll("[data-cart-close]");
  const countNode = document.querySelector("[data-cart-count]");
  const listNode = document.querySelector("[data-cart-list]");
  const totalNode = document.querySelector("[data-cart-total]");
  const checkoutNode = document.querySelector("[data-checkout]");

  if (!listNode || !totalNode) return;

  function openCart() {
    document.body.classList.add("cart-open");
  }

  function closeCart() {
    document.body.classList.remove("cart-open");
  }

  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const total = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
    if (countNode) countNode.textContent = totalQty;
    totalNode.textContent = `PKR ${total.toLocaleString()}`;

    if (!cart.length) {
      listNode.innerHTML = "<p>Your cart is empty.</p>";
    } else {
      listNode.innerHTML = cart
        .map(
          (item, index) => `
            <div class="cart-row">
              <div>
                <strong>${item.name}</strong>
                <small>PKR ${item.price.toLocaleString()} x ${item.qty}</small>
              </div>
              <button type="button" data-cart-remove="${index}" aria-label="Remove ${item.name}">-</button>
            </div>
          `
        )
        .join("");
    }

    if (checkoutNode) {
      const orderText = cart.length
        ? cart.map((item) => `${item.qty} x ${item.name}`).join(", ")
        : "I want to place an online delivery order.";
      checkoutNode.href = `https://wa.me/92685575757?text=${encodeURIComponent(`Cafe Sajawal order: ${orderText}. Total estimate: PKR ${total.toLocaleString()}. Please confirm delivery in Khanpur.`)}`;
    }
  }

  document.addEventListener("click", (event) => {
    const addButton = event.target.closest(".cart-add");
    const removeButton = event.target.closest("[data-cart-remove]");

    if (addButton) {
      const name = addButton.dataset.name || "Cafe Sajawal item";
      const price = Number(addButton.dataset.price || 0);
      const existing = cart.find((item) => item.name === name);
      if (existing) existing.qty += 1;
      else cart.push({ name, price, qty: 1 });
      addButton.textContent = "Added";
      window.setTimeout(() => {
        addButton.textContent = "Add to Cart";
      }, 900);
      renderCart();
      openCart();
    }

    if (removeButton) {
      const index = Number(removeButton.dataset.cartRemove);
      cart.splice(index, 1);
      renderCart();
    }
  });

  openButtons.forEach((button) => button.addEventListener("click", openCart));
  closeButtons.forEach((button) => button.addEventListener("click", closeCart));
  renderCart();
}
