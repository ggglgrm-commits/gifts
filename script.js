// Product data – images folder me in naam se photos daalna:
const products = [
  {
    id: 1,
    category: "bags",
    title: "Kids chest bags",
    tag: "Unicorn • Spiderman",
    desc: "Soft EVA chest bags with cute cartoon prints – perfect for small kids.",
    price: 250,
    image: "images/kids-chest.jpg",
  },
  {
    id: 2,
    category: "bags",
    title: "Kuromi lunchbags",
    tag: "Insulated",
    desc: "Good quality insulated lunchbags with kawaii Kuromi print.",
    price: 250,
    image: "images/kuromi-lunchbag.jpg",
  },
  {
    id: 3,
    category: "bags",
    title: "Kids duffle bag",
    tag: "Travel friendly",
    desc: "Spacious duffle bags for tuition, travel and sleepovers.",
    price: 300,
    image: "images/kids-duffle.jpg",
  },
  {
    id: 4,
    category: "other",
    title: "Christmas keychain pair",
    tag: "Festive",
    desc: "Cute Christmas themed keychain pair – perfect small return gift.",
    price: 180,
    image: "images/christmas-keychain.jpg",
  },
  {
    id: 5,
    category: "other",
    title: "Rainbow scratch DIY kit",
    tag: "DIY fun",
    desc: "Rainbow scratch art kit with 6 cards – fun creative activity for kids.",
    price: 110,
    image: "images/rainbow-kit.jpg",
  },
];

// DOM elements
const bagsList = document.getElementById("bags-list");
const allItemsList = document.getElementById("all-items-list");
const cartBtn = document.getElementById("cart-btn");
const closeCartBtn = document.getElementById("close-cart");
const cartSidebar = document.getElementById("cart-sidebar");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const cartCountEl = document.getElementById("cart-count");
const checkoutBtn = document.getElementById("checkout-btn");

// Image modal elements
const imageModal = document.getElementById("image-modal");
const imageModalBackdrop = document.getElementById("image-modal-backdrop");
const imageModalClose = document.getElementById("image-modal-close");
const imageModalImg = document.getElementById("image-modal-img");
const imageModalTitle = document.getElementById("image-modal-title");

// Cart object: { productId: quantity }
const cart = {};

// ---------- RENDER PRODUCTS ----------

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  card.innerHTML = `
    <div class="product-image-wrapper" data-image="${product.image}" data-title="${product.title}">
      <img src="${product.image}" alt="${product.title}" class="product-image" />
    </div>
    <div class="product-info">
      <div class="product-title-row">
        <h3 class="product-title">${product.title}</h3>
        <span class="product-pill">${product.tag}</span>
      </div>
      <p class="product-desc">${product.desc}</p>
      <div class="product-meta">
        <div>
          <div class="product-price">₹${product.price}</div>
          <div class="product-note">Approx 3–7 yrs (size may vary)</div>
        </div>
        <button
          class="pill-btn pill-btn-dark add-btn"
          data-id="${product.id}"
          id="add-btn-${product.id}"
        >
          Add
        </button>
      </div>
    </div>
  `;

  // Image click → open modal
  const imgWrapper = card.querySelector(".product-image-wrapper");
  imgWrapper.addEventListener("click", () => {
    openImageModal(product.image, product.title);
  });

  // Add button click
  const addBtn = card.querySelector(".add-btn");
  addBtn.addEventListener("click", () => handleAddClick(product.id));

  return card;
}

function renderProducts() {
  products.forEach((p) => {
    const card = createProductCard(p);

    if (p.category === "bags") {
      bagsList.appendChild(card);
    }

    // all items list me sab dikhayenge – naya card create karein
    const cardClone = createProductCard(p);
    allItemsList.appendChild(cardClone);
  });
}

// ---------- CART LOGIC ----------

function handleAddClick(productId) {
  if (!cart[productId]) {
    cart[productId] = 0;
  }
  cart[productId] += 1;

  updateCartDisplay();
  updateAddButtons();
}

function updateAddButtons() {
  Object.keys(cart).forEach((id) => {
    const btn = document.querySelector(`#add-btn-${id}`);
    if (btn) {
      const qty = cart[id];
      btn.textContent = `Add ${qty}`;
    }
  });
}

function updateCartDisplay() {
  cartItemsEl.innerHTML = "";
  let totalAmount = 0;
  let totalCount = 0;

  Object.entries(cart).forEach(([id, qty]) => {
    const product = products.find((p) => p.id === Number(id));
    if (!product) return;

    const itemTotal = product.price * qty;
    totalAmount += itemTotal;
    totalCount += qty;

    const row = document.createElement("div");
    row.className = "cart-item-row";
    row.innerHTML = `
      <div>
        <div class="cart-item-title">${product.title}</div>
        <div class="cart-item-qty">Qty: ${qty} × ₹${product.price}</div>
      </div>
      <div>₹${itemTotal}</div>
    `;
    cartItemsEl.appendChild(row);
  });

  if (totalCount === 0) {
    cartItemsEl.innerHTML =
      '<p style="font-size:12px; opacity:0.8;">Cart is empty. Products add karne ke liye "Add" button tap karein.</p>';
  }

  cartTotalEl.textContent = totalAmount;
  cartCountEl.textContent = totalCount;
}

// ---------- IMAGE MODAL ----------

function openImageModal(src, title) {
  imageModalImg.src = src;
  imageModalTitle.textContent = title;
  imageModal.classList.add("open");
}

function closeImageModal() {
  imageModal.classList.remove("open");
  imageModalImg.src = "";
}

// ---------- CHECKOUT (WhatsApp) ----------

function handleCheckout() {
  const entries = Object.entries(cart);
  if (!entries.length) {
    alert("Cart is empty. Pehle products add karein 🙂");
    return;
  }

  let message = "Hi Joyful Surprises,%0A%0AI would like to order:%0A";

  entries.forEach(([id, qty]) => {
    const product = products.find((p) => p.id === Number(id));
    if (!product) return;

    const line = `- ${product.title} × ${qty} = ₹${product.price * qty}`;
    message += `${encodeURIComponent(line)}%0A`;
  });

  const total = Object.entries(cart).reduce((sum, [id, qty]) => {
    const product = products.find((p) => p.id === Number(id));
    return product ? sum + product.price * qty : sum;
  }, 0);

  message += `%0ATotal: ₹${total}%0A%0AName:%0AAddress:%0APincode:%0APhone:%0A%0APlease share payment details.`;

  const phone = "911234567890";
  const url = `https://wa.me/${phone}?text=${message}`;

  window.open(url, "_blank");
}

// ---------- SIDEBAR & MODAL EVENTS ----------

cartBtn.addEventListener("click", () => {
  cartSidebar.classList.add("open");
});

closeCartBtn.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
});

imageModalBackdrop.addEventListener("click", closeImageModal);
imageModalClose.addEventListener("click", closeImageModal);

checkoutBtn.addEventListener("click", handleCheckout);

// ---------- INIT ----------

renderProducts();
updateCartDisplay();
