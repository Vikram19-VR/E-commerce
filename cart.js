// ── CART STATE ─────────────────────────────────────────────
let cart = []; // Array of { product, quantity }

const GST_RATE = 0.18;

// ── ADD TO CART ────────────────────────────────────────────
function addToCart(productId) {
  const product  = products.find(p => p.id === productId);
  const qtyInput = document.getElementById(`qty-${productId}`);
  const qty      = parseInt(qtyInput.value) || 1;

  const existing = cart.find(item => item.product.id === productId);

  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({ product, quantity: qty });
  }

  qtyInput.value = 1; // Reset input
  updateCartUI();
  showToast(`${product.emoji} ${product.name} added to cart!`);
}

// ── REMOVE FROM CART ───────────────────────────────────────
function removeFromCart(productId) {
  cart = cart.filter(item => item.product.id !== productId);
  updateCartUI();
}

// ── UPDATE QUANTITY IN CART ────────────────────────────────
function updateCartQty(productId, delta) {
  const item = cart.find(i => i.product.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    updateCartUI();
  }
}

// ── CLEAR CART ─────────────────────────────────────────────
function clearCart() {
  cart = [];
  updateCartUI();
}

// ── CALCULATE TOTALS ───────────────────────────────────────
function getCartTotals() {
  const subtotal  = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const gst       = subtotal * GST_RATE;
  const total     = subtotal + gst;
  return { subtotal, gst, total };
}

// ── UPDATE CART UI ─────────────────────────────────────────
function updateCartUI() {
  const cartItemsEl  = document.getElementById("cartItems");
  const cartCountEl  = document.getElementById("cartCount");
  const subtotalEl   = document.getElementById("cartSubtotal");
  const gstEl        = document.getElementById("cartGST");
  const totalEl      = document.getElementById("cartTotal");

  // Update badge
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountEl.textContent = totalItems;
  cartCountEl.style.display = totalItems > 0 ? "flex" : "none";

  // Render cart items
  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="text-center text-muted mt-4"><i class="fas fa-shopping-cart fa-2x mb-2 d-block"></i>Your cart is empty</p>';
  } else {
    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-emoji">${item.product.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.product.name}</div>
          <div class="cart-item-price">Rs. ${item.product.price} each</div>
          <div class="cart-item-price fw-bold">Rs. ${(item.product.price * item.quantity).toFixed(2)}</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateCartQty(${item.product.id}, -1)">−</button>
          <span class="fw-bold">${item.quantity}</span>
          <button class="qty-btn" onclick="updateCartQty(${item.product.id}, 1)">+</button>
          <button class="qty-btn text-danger" onclick="removeFromCart(${item.product.id})">
            <i class="fas fa-trash" style="font-size:0.7rem"></i>
          </button>
        </div>
      </div>
    `).join("");
  }

  // Update totals
  const { subtotal, gst, total } = getCartTotals();
  subtotalEl.textContent = `Rs. ${subtotal.toFixed(2)}`;
  gstEl.textContent      = `Rs. ${gst.toFixed(2)}`;
  totalEl.textContent    = `Rs. ${total.toFixed(2)}`;
}

// ── CHECKOUT ───────────────────────────────────────────────
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const { subtotal, gst, total } = getCartTotals();

  // Build order summary
  const orderSummary = document.getElementById("orderSummary");
  orderSummary.innerHTML = `
    <h6 class="fw-bold mb-2">Order Summary</h6>
    ${cart.map(item => `
      <div class="d-flex justify-content-between small">
        <span>${item.product.emoji} ${item.product.name} x${item.quantity}</span>
        <span>Rs. ${(item.product.price * item.quantity).toFixed(2)}</span>
      </div>
    `).join("")}
    <hr/>
    <div class="d-flex justify-content-between small"><span>Subtotal</span><span>Rs. ${subtotal.toFixed(2)}</span></div>
    <div class="d-flex justify-content-between small"><span>GST (18%)</span><span>Rs. ${gst.toFixed(2)}</span></div>
    <div class="d-flex justify-content-between fw-bold"><span>Total</span><span>Rs. ${total.toFixed(2)}</span></div>
  `;

  // Close cart, show modal
  toggleCart();
  const modal = new bootstrap.Modal(document.getElementById("checkoutModal"));
  modal.show();
}

// ── TOAST NOTIFICATION ─────────────────────────────────────
function showToast(message) {
  const existing = document.getElementById("toast-msg");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.id = "toast-msg";
  toast.style.cssText = `
    position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
    background: #1a73e8; color: white; padding: 10px 20px;
    border-radius: 20px; z-index: 9999; font-size: 0.9rem;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    animation: fadeInUp 0.3s ease;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}
