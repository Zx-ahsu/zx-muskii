// ========== STATE ==========
let cart = [];
let currentFilter = { category: "all", temp: "all" };
let modalProduct = null;
let modalQty = 1;

// ========== INIT ==========
document.addEventListener("DOMContentLoaded", () => {
  loadCart();
  renderProducts();
  updateCartUI();
});

// ========== SECTIONS ==========
function showSection(section) {
  document.getElementById("welcomeSection").classList.add("hidden");
  document.getElementById("shopTourSection").classList.add("hidden");
  document.getElementById("menuSection").classList.add("hidden");

  if (section === "welcome") {
    document.getElementById("welcomeSection").classList.remove("hidden");
  } else if (section === "shop-tour") {
    document.getElementById("shopTourSection").classList.remove("hidden");
  } else if (section === "menu") {
    document.getElementById("menuSection").classList.remove("hidden");
    renderProducts();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ========== PRODUCTS ==========
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const filtered = PRODUCTS.filter((p) => {
    const catMatch = currentFilter.category === "all" || p.category === currentFilter.category;
    const tempMatch = currentFilter.temp === "all" || p.temp === currentFilter.temp;
    return catMatch && tempMatch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <i class="fas fa-coffee"></i>
        <h3>No drinks found</h3>
        <p>Try a different category or filter</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map((p) => `
    <div class="product-card" onclick="viewProduct(${p.id})">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        <span class="product-temp-icon ${p.temp}">
          <i class="fas fa-${p.temp === "hot" ? "fire" : "snowflake"}"></i>
        </span>
      </div>
      <div class="product-info">
        <h3 class="product-name">${p.name}</h3>
        <p class="product-category">${formatCategory(p.category)} &middot; ${p.temp === "hot" ? "Hot" : "Cold"}</p>
        <p class="product-desc">${p.description.substring(0, 80)}...</p>
        <div class="product-footer">
          <span class="product-price">$${p.price.toFixed(2)}</span>
          <div class="product-actions">
            <button class="view-btn" onclick="event.stopPropagation(); viewProduct(${p.id})" title="View Details">
              <i class="fas fa-eye"></i>
            </button>
            <button class="quick-add-btn" onclick="event.stopPropagation(); addToCart(${p.id})" title="Add to Bag">
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

function formatCategory(cat) {
  const map = {
    espresso: "Espresso",
    latte: "Latte",
    cappuccino: "Cappuccino",
    mocha: "Mocha",
    macchiato: "Macchiato",
    frappuccino: "Frappuccino",
    "cold-brew": "Cold Brew",
    iced: "Iced",
  };
  return map[cat] || cat;
}

// ========== FILTERS ==========
function filterCategory(category, btn) {
  currentFilter.category = category;
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  showSection("menu");
}

function filterByTemp(temp) {
  currentFilter.temp = temp;
  currentFilter.category = "all";

  // Reset category tabs
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  const allTab = document.querySelector(".tab-btn");
  if (allTab) allTab.classList.add("active");

  // Update temp buttons
  document.querySelectorAll(".temp-btn").forEach((b) => b.classList.remove("active"));
  const tempBtn = document.getElementById(`temp${temp.charAt(0).toUpperCase() + temp.slice(1)}`);
  if (tempBtn) tempBtn.classList.add("active");

  showSection("menu");
}

// ========== PRODUCT MODAL ==========
function viewProduct(id) {
  modalProduct = PRODUCTS.find((p) => p.id === id);
  modalQty = 1;
  if (!modalProduct) return;

  document.getElementById("modalImage").src = modalProduct.image;
  document.getElementById("modalImage").alt = modalProduct.name;
  document.getElementById("modalName").textContent = modalProduct.name;
  document.getElementById("modalCategory").textContent = formatCategory(modalProduct.category);
  document.getElementById("modalTemp").textContent = modalProduct.temp === "hot" ? "Hot" : "Cold";
  document.getElementById("modalTemp").className = `modal-temp ${modalProduct.temp}`;
  document.getElementById("modalDescription").textContent = modalProduct.description;
  document.getElementById("modalSizes").textContent = modalProduct.sizes;
  document.getElementById("modalCalories").textContent = modalProduct.calories;
  document.getElementById("modalIngredients").textContent = modalProduct.ingredients;
  document.getElementById("modalPrice").textContent = `$${modalProduct.price.toFixed(2)}`;
  document.getElementById("modalQty").textContent = modalQty;

  const badge = document.getElementById("modalBadge");
  if (modalProduct.badge) {
    badge.textContent = modalProduct.badge;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }

  document.getElementById("productModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("productModal").classList.add("hidden");
  document.body.style.overflow = "";
  modalProduct = null;
  modalQty = 1;
}

function changeModalQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  document.getElementById("modalQty").textContent = modalQty;
}

function addFromModal() {
  if (!modalProduct) return;
  for (let i = 0; i < modalQty; i++) {
    addToCartSilent(modalProduct.id);
  }
  showToast(`${modalQty}x ${modalProduct.name} added to bag`);
  updateCartUI();
  closeModal();
}

// ========== CART ==========
function addToCart(id) {
  addToCartSilent(id);
  const product = PRODUCTS.find((p) => p.id === id);
  showToast(`${product.name} added to bag`);
  updateCartUI();
}

function addToCartSilent(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function updateCartQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== id);
  }
  saveCart();
  updateCartUI();
  renderCartItems();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  renderCartItems();
  showToast("Bag cleared");
}

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartCount").style.display = count > 0 ? "flex" : "none";

  const subtotal = getSubtotal();
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;

  document.getElementById("cartSubtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("cartTax").textContent = `$${tax.toFixed(2)}`;
  document.getElementById("cartTotal").textContent = `$${total.toFixed(2)}`;

  document.getElementById("cartFooter").style.display = cart.length > 0 ? "block" : "none";
}

function getSubtotal() {
  return cart.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function renderCartItems() {
  const container = document.getElementById("cartItems");
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-bag"></i>
        <p>Your bag is empty</p>
        <button onclick="toggleCart(); showSection('menu')">Browse Menu</button>
      </div>`;
    return;
  }

  container.innerHTML = cart.map((item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    if (!product) return "";
    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}" />
        <div class="cart-item-info">
          <h4>${product.name}</h4>
          <p class="cart-item-meta">${product.temp === "hot" ? "Hot" : "Cold"} &middot; ${formatCategory(product.category)}</p>
          <span class="cart-item-price">$${(product.price * item.qty).toFixed(2)}</span>
        </div>
        <div class="cart-item-controls">
          <div class="qty-controls">
            <button onclick="updateCartQty(${item.id}, -1)"><i class="fas fa-minus"></i></button>
            <span>${item.qty}</span>
            <button onclick="updateCartQty(${item.id}, 1)"><i class="fas fa-plus"></i></button>
          </div>
          <button class="cart-remove-btn" onclick="removeFromCart(${item.id})">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>`;
  }).join("");
}

function toggleCart() {
  const sidebar = document.getElementById("cartSidebar");
  const overlay = document.getElementById("cartOverlay");
  const isOpen = sidebar.classList.contains("open");

  if (isOpen) {
    sidebar.classList.remove("open");
    overlay.classList.add("hidden");
    document.body.style.overflow = "";
  } else {
    renderCartItems();
    sidebar.classList.add("open");
    overlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
}

function checkout() {
  if (cart.length === 0) return;
  const total = document.getElementById("cartTotal").textContent;
  showToast(`Order placed! Total: ${total}`);
  cart = [];
  saveCart();
  updateCartUI();
  renderCartItems();
  setTimeout(() => toggleCart(), 1500);
}

// ========== PERSISTENCE ==========
function saveCart() {
  localStorage.setItem("starbucks_cart", JSON.stringify(cart));
}

function loadCart() {
  try {
    const saved = localStorage.getItem("starbucks_cart");
    if (saved) cart = JSON.parse(saved);
  } catch (e) {
    cart = [];
  }
}

// ========== MOBILE MENU ==========
function toggleMobileMenu() {
  document.getElementById("mobileMenu").classList.toggle("open");
}

function closeMobileMenu() {
  document.getElementById("mobileMenu").classList.remove("open");
}

// ========== TOAST ==========
function showToast(msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toastMsg").textContent = msg;
  toast.classList.remove("hidden");
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
    toast.classList.add("hidden");
  }, 2500);
}

// ========== MODAL CLOSE ON OVERLAY CLICK ==========
document.getElementById("productModal").addEventListener("click", (e) => {
  if (e.target === document.getElementById("productModal")) {
    closeModal();
  }
});

// ========== NAVBAR SCROLL EFFECT ==========
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
