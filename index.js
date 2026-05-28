// Vostok Gyro & Shawarma - Interactive Features

// 1. Database of Detailed Food Items
const foodItems = {
  king_chicken_shawarma: {
    title: "King Chicken Shawarma",
    price: "$24.20",
    image: "./images/chicken_shawarma.png",
    description: "Bigger size of regular shawarma, packed with fire-roasted chicken, fresh tomato, crisp cucumber, cabbage, french fries, melted cheese, and our signature garlic house sauce rolled inside a giant flatbread wrap.",
    dietary: "100% Halal Certified",
    prepTime: "6 - 10 Minutes"
  },
  king_beef_shawarma: {
    title: "King Beef Shawarma",
    price: "$24.20",
    image: "./images/beef_shawarma.png",
    description: "Bigger size of regular shawarma, stuffed with tender slow-roasted beef, sliced tomato, cucumber, cabbage, golden french fries, melted cheese, and rich house sauce rolled in a giant flatbread wrap.",
    dietary: "100% Halal Certified",
    prepTime: "6 - 10 Minutes"
  },
  shawarma_chicken: {
    title: "Shawarma Chicken",
    price: "$17.55",
    image: "./images/chicken_shawarma.png",
    description: "Flame-grilled chicken thinly shaved, wrapped in warm flatbread with fresh tomato, cucumber, cabbage salad, crispy french fries, and our delicious signature garlic house sauce.",
    dietary: "100% Halal Certified",
    prepTime: "5 - 8 Minutes"
  },
  shawarma_beef: {
    title: "Shawarma Beef",
    price: "$18.65",
    image: "./images/beef_shawarma.png",
    description: "Slow-roasted seasoned beef shaved fresh off the spit, wrapped in toasted flatbread with tomato, cucumber, cabbage salad, french fries, and creamy house sauce.",
    dietary: "100% Halal Certified",
    prepTime: "5 - 8 Minutes"
  },
  beef_pita: {
    title: "Beef Pita",
    price: "$17.59",
    image: "./images/beef_pita.png",
    description: "Tender slices of fire-roasted seasoned beef, fresh sliced tomato, crisp cucumber, cabbage salad, and our signature house sauce stuffed inside a warm, fluffy pita pocket.",
    dietary: "100% Halal Certified",
    prepTime: "5 - 8 Minutes"
  },
  plov: {
    title: "Traditional Uzbek Plov",
    price: "$17.55",
    image: "./images/plov.png",
    description: "The crown jewel of Central Asian cuisine. Fragrant long-grain rice slow-cooked in a traditional cauldron with tender seasoned beef chunks, caramelized yellow and orange carrots, onions, and imported wild cumin for a rich and savory flavor.",
    dietary: "100% Halal Certified",
    prepTime: "10 - 15 Minutes"
  },
  lagman: {
    title: "Wok Lagman Noodles",
    price: "$18.65",
    image: "./images/wok_lagman.png",
    description: "Hand-pulled chewy wheat noodles stir-fried in a roaring wok with tender slices of beef, bell peppers, onions, cabbage salad, black wood ear mushrooms, and fragrant Central Asian spices. (Vegetarian option available).",
    dietary: "100% Halal Certified (Spicy option available)",
    prepTime: "8 - 12 Minutes"
  },
  dumplings: {
    title: "Crispy Fried Dumplings",
    price: "$17.25",
    image: "./images/pelmeni.png",
    description: "Traditional Russian bite-sized dumplings (Pelmeni) filled with seasoned beef and minced onions, pan-fried to a perfect golden crisp, served with fresh dill and a side of chilled sour cream and house dipping sauce.",
    dietary: "100% Halal Certified",
    prepTime: "6 - 10 Minutes"
  }
};

// 2. Header Scroll Effect
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// 3. Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Close menu when a link is clicked
  const navLinks = navMenu.querySelectorAll("a");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });
}

// 4. Time-Based Operating Status (Santa Clara, CA is Pacific Time)
function updateOperatingStatus() {
  const statusPill = document.getElementById("liveStatus");
  const statusText = statusPill.querySelector(".status-text");

  // Get Pacific Time Date Object
  const options = { timeZone: "America/Los_Angeles", hour12: false };
  const formatter = new Intl.DateTimeFormat("en-US", {
    ...options,
    weekday: "long",
    hour: "numeric",
    minute: "numeric"
  });
  
  const parts = formatter.formatToParts(new Date());
  let dayOfWeek = "";
  let hour = 0;
  let minute = 0;

  parts.forEach(part => {
    if (part.type === "weekday") dayOfWeek = part.value.toLowerCase();
    if (part.type === "hour") hour = parseInt(part.value, 10);
    if (part.type === "minute") minute = parseInt(part.value, 10);
  });

  // Define hours (12:00 PM to 11:00 PM / 12:00 to 23:00)
  const openTime = 12;
  const closeTime = 23;

  // Highlight current day in the location & hours card
  const todayRowId = `day-${dayOfWeek}`;
  const todayRow = document.getElementById(todayRowId);
  if (todayRow) {
    // Clear other highlights just in case
    document.querySelectorAll(".hour-row").forEach(row => row.classList.remove("active-day"));
    todayRow.classList.add("active-day");
  }

  // Check if open
  const isCurrentlyOpen = hour >= openTime && hour < closeTime;

  if (isCurrentlyOpen) {
    statusPill.className = "status-pill open";
    statusText.textContent = "Open Now - Serving Until 11:00 PM";
  } else {
    statusPill.className = "status-pill closed";
    statusText.textContent = "Closed - Opens Daily at 12:00 PM";
  }
}

// Initialize operating status checks
updateOperatingStatus();
setInterval(updateOperatingStatus, 60000); // Re-check every minute


// 6. Detailed Modal Logic
const modal = document.getElementById("itemModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalDietary = document.getElementById("modalDietary");
const modalPrepTime = document.getElementById("modalPrepTime");

const closeElements = [
  document.getElementById("modalClose"),
  document.getElementById("modalCloseBtn"),
  document.getElementById("modalBackdrop")
];

function openModal(itemId) {
  const item = foodItems[itemId];
  if (!item) return;

  modalImage.src = item.image;
  modalImage.alt = item.title;
  modalTitle.textContent = item.title;
  modalDescription.textContent = item.description;
  modalDietary.textContent = item.dietary;
  modalPrepTime.textContent = item.prepTime;

  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeModal() {
  modal.classList.remove("active");
  document.body.style.overflow = ""; // Re-enable background scroll
}

// Attach click listener to menu cards
const menuCards = document.querySelectorAll(".menu-card");
menuCards.forEach(card => {
  card.addEventListener("click", () => {
    const itemId = card.dataset.itemId;
    openModal(itemId);
  });
});

// Attach click listener to close elements
closeElements.forEach(elem => {
  if (elem) {
    elem.addEventListener("click", closeModal);
  }
});

// Escape key to close modals
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (modal && modal.classList.contains("active")) {
      closeModal();
    }
    if (orderSelectorModal && orderSelectorModal.classList.contains("active")) {
      closeOrderSelectorModal();
    }
  }
});

// 7. Reveal Scroll Animations (Intersection Observer)
const revealElements = document.querySelectorAll("section, .concept-badge, .info-card, .instagram-card");

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

// Set initial animation properties via CSS dynamically or just rely on CSS classes
revealElements.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
});

// Helper style definition for reveal trigger
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  .revealed {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(styleSheet);

revealElements.forEach(el => {
  revealObserver.observe(el);
});

// 8. Order Service Selector Modal Logic
const orderSelectorModal = document.getElementById("orderSelectorModal");
const orderCloseElements = [
  document.getElementById("orderModalClose"),
  document.getElementById("orderModalBackdrop"),
  document.getElementById("orderModalLocatorLink")
];

function openOrderSelectorModal(e) {
  if (e) e.preventDefault();
  
  // Close details modal if open
  closeModal();
  
  orderSelectorModal.classList.add("active");
  document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeOrderSelectorModal() {
  orderSelectorModal.classList.remove("active");
  document.body.style.overflow = ""; // Re-enable background scroll
}

// Target "Order Now" button in the header (nav-right)
const headerOrderBtn = document.querySelector(".nav-right .btn-primary");
if (headerOrderBtn) {
  headerOrderBtn.addEventListener("click", openOrderSelectorModal);
}

// Target "Order Online" link in mobile navigation / nav menu
const navOrderLink = document.querySelector('#navMenu a[href="#order"]');
if (navOrderLink) {
  navOrderLink.addEventListener("click", openOrderSelectorModal);
}

// Target the "Order Online Now" button inside the food item detailed modal
const modalOrderBtn = document.getElementById("modalOrderBtn");
if (modalOrderBtn) {
  modalOrderBtn.addEventListener("click", openOrderSelectorModal);
}

// Attach click listeners to close elements of the order selector modal
orderCloseElements.forEach(elem => {
  if (elem) {
    elem.addEventListener("click", closeOrderSelectorModal);
  }
});

