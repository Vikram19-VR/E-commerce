// ── APP INIT ───────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderProducts(products);
  updateCartUI();
});

// ── TOGGLE CART SIDEBAR ────────────────────────────────────
function toggleCart() {
  const sidebar = document.getElementById("cartSidebar");
  const overlay = document.getElementById("cartOverlay");
  sidebar.classList.toggle("open");
  overlay.classList.toggle("active");
}
