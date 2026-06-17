// ── PRODUCT DATA ──────────────────────────────────────────
const products = [
  { id: 1,  name: "Rice (1kg)",        price: 55,  category: "grocery",   emoji: "🌾", rating: 4.5, stock: 100 },
  { id: 2,  name: "Wheat Flour (1kg)", price: 42,  category: "grocery",   emoji: "🌽", rating: 4.2, stock: 80  },
  { id: 3,  name: "Sugar (1kg)",       price: 45,  category: "grocery",   emoji: "🍬", rating: 4.0, stock: 90  },
  { id: 4,  name: "Salt (500g)",       price: 20,  category: "grocery",   emoji: "🧂", rating: 4.3, stock: 120 },
  { id: 5,  name: "Cooking Oil (1L)",  price: 130, category: "grocery",   emoji: "🫙", rating: 4.1, stock: 50  },
  { id: 6,  name: "Milk (1L)",         price: 25,  category: "dairy",     emoji: "🥛", rating: 4.7, stock: 150 },
  { id: 7,  name: "Butter (100g)",     price: 55,  category: "dairy",     emoji: "🧈", rating: 4.4, stock: 60  },
  { id: 8,  name: "Curd (500g)",       price: 35,  category: "dairy",     emoji: "🍶", rating: 4.3, stock: 70  },
  { id: 9,  name: "Cheese (200g)",     price: 120, category: "dairy",     emoji: "🧀", rating: 4.5, stock: 40  },
  { id: 10, name: "Biscuits",          price: 30,  category: "snacks",    emoji: "🍪", rating: 4.2, stock: 90  },
  { id: 11, name: "Chips (100g)",      price: 20,  category: "snacks",    emoji: "🥔", rating: 4.0, stock: 100 },
  { id: 12, name: "Chocolate Bar",     price: 50,  category: "snacks",    emoji: "🍫", rating: 4.6, stock: 80  },
  { id: 13, name: "Tea (250g)",        price: 85,  category: "beverages", emoji: "🍵", rating: 4.4, stock: 40  },
  { id: 14, name: "Coffee (100g)",     price: 120, category: "beverages", emoji: "☕", rating: 4.5, stock: 35  },
  { id: 15, name: "Juice (1L)",        price: 90,  category: "beverages", emoji: "🧃", rating: 4.3, stock: 55  },
  { id: 16, name: "Mineral Water",     price: 20,  category: "beverages", emoji: "💧", rating: 4.1, stock: 200 },
];

// Render star rating HTML
function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  let stars = "";
  for (let i = 0; i < full; i++)  stars += '<i class="fas fa-star text-warning"></i>';
  if (half)                        stars += '<i class="fas fa-star-half-alt text-warning"></i>';
  return stars + ` <small class="text-muted">(${rating})</small>`;
}

// Build a single product card
function buildProductCard(product) {
  return `
    <div class="col-sm-6 col-md-4 col-lg-3 product-item" data-category="${product.category}" data-name="${product.name.toLowerCase()}">
      <div class="card product-card h-100">
        <div class="product-emoji">${product.emoji}</div>
        <div class="card-body d-flex flex-column">
          <span class="badge bg-secondary mb-1 align-self-start">${product.category}</span>
          <h6 class="card-title fw-bold">${product.name}</h6>
          <div class="mb-1">${renderStars(product.rating)}</div>
          <p class="price-tag mb-2">Rs. ${product.price}.00</p>
          <div class="mt-auto d-flex gap-2 align-items-center">
            <div class="input-group input-group-sm" style="width:100px">
              <button class="btn btn-outline-secondary" onclick="changeQty(${product.id}, -1)">-</button>
              <input type="number" class="form-control text-center" id="qty-${product.id}" value="1" min="1" max="${product.stock}"/>
              <button class="btn btn-outline-secondary" onclick="changeQty(${product.id}, 1)">+</button>
            </div>
            <button class="btn btn-primary btn-sm add-to-cart-btn flex-grow-1"
                    onclick="addToCart(${product.id})">
              <i class="fas fa-cart-plus me-1"></i>Add
            </button>
          </div>
        </div>
      </div>
    </div>`;
}

// Render all products
function renderProducts(list) {
  const grid = document.getElementById("productGrid");
  if (list.length === 0) {
    grid.innerHTML = '<p class="text-center text-muted col-12">No products found.</p>';
    return;
  }
  grid.innerHTML = list.map(buildProductCard).join("");
}

// Change quantity on product card
function changeQty(productId, delta) {
  const input = document.getElementById(`qty-${productId}`);
  const newVal = Math.max(1, parseInt(input.value) + delta);
  input.value = newVal;
}

// Filter by category
function filterCategory(category) {
  document.querySelectorAll(".category-btn").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");

  const items = document.querySelectorAll(".product-item");
  items.forEach(item => {
    item.style.display = (category === "all" || item.dataset.category === category)
      ? "block" : "none";
  });
}

// Search products
function searchProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  renderProducts(filtered);
}

// Allow Enter key to search
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("searchInput").addEventListener("keyup", e => {
    if (e.key === "Enter") searchProducts();
    if (e.target.value === "") renderProducts(products);
  });
});
