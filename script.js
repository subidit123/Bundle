const products = [
  { id: 1, name: "Tie-Dye Lounge Set", price: 150, img: "assets/product1.jpg" },
  { id: 2, name: "Sunburst Tracksuit", price: 150, img: "assets/product2.jpg" },
  { id: 3, name: "Retro Red Streetwear", price: 150, img: "assets/product3.jpg" },
  { id: 4, name: "Urban Sportwear Combo", price: 150, img: "assets/product4.jpg" },
  { id: 5, name: "Oversized Knit & Coat", price: 150, img: "assets/product5.jpg" },
  { id: 6, name: "Chic Monochrome Blazer", price: 150, img: "assets/product6.jpg" }
];

const grid = document.getElementById("productGrid");
const bundleItems = document.getElementById("bundleItems");
const progressFill = document.getElementById("progressFill");
const subtotalDisplay = document.getElementById("subtotal");
const discountDisplay = document.getElementById("discount");
const cartButton = document.getElementById("addToCartBtn");

let selected = [];

function renderProducts() {
  grid.innerHTML = "";

  products.forEach(product => {
    const isSelected = selected.find(p => p.id === product.id);

    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}" />
      <div class="product-info">
        <div>
          <div class="product-title">${product.name}</div>
          <div class="product-price">$${product.price.toFixed(2)}</div>
        </div>
        <button class="btn ${isSelected ? 'added' : ''}" data-id="${product.id}">
          <span class="btn-text">Add to Bundle</span>
          ${isSelected ? `<img class="tick-icon" src="assets/Check.svg" alt="✓" />` : `<span class="plus-icon">+</span>`}
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function updateSidebar() {
  bundleItems.innerHTML = "";

  selected.forEach(item => {
    const div = document.createElement("div");
    div.className = "bundle-item";
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}" />
      <div class="item-details">
        <div>${item.name}</div>
        <div>$${item.price.toFixed(2)}</div>
      </div>
      <div class="quantity-controls">
        <button data-action="decrease" data-id="${item.id}">-</button>
        <span>${item.qty}</span>
        <button data-action="increase" data-id="${item.id}">+</button>
      </div>
      <div class="remove-btn" data-id="${item.id}">
        <img src="assets/icon-trash.png" alt="Remove">
      </div>
    `;
    bundleItems.appendChild(div);
  });

  const progress = Math.min((selected.length / 3) * 100, 100);
  progressFill.style.width = `${progress}%`;

  const total = selected.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = selected.length >= 3 ? total * 0.3 : 0;
  const final = total - discount;

  discountDisplay.textContent = `- $${discount.toFixed(2)} (${discount ? "30%" : "0%"})`;
  subtotalDisplay.textContent = `$${final.toFixed(2)}`;

  if (selected.length >= 3) {
    cartButton.classList.remove("disabled");
    cartButton.textContent = "Added to Cart ✓";
    cartButton.disabled = false;
  } else {
    cartButton.classList.add("disabled");
    cartButton.textContent = "Add 3 Items to Proceed →";
    cartButton.disabled = true;
  }

  renderProducts();
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn || !btn.dataset.id) return;

  const id = parseInt(btn.dataset.id);
  const product = products.find(p => p.id === id);
  const existing = selected.find(p => p.id === id);

  if (existing) {
    selected = selected.filter(p => p.id !== id);
  } else {
    if (selected.length >= 3) {
      alert("You can only select up to 3 items in the bundle.");
      return;
    }
    selected.push({ ...product, qty: 1 });
  }

  updateSidebar();
});

bundleItems.addEventListener("click", (e) => {
  const id = parseInt(e.target.closest("[data-id]")?.dataset.id);
  if (!id) return;

  const item = selected.find(p => p.id === id);
  if (!item) return;

  if (e.target.closest(".remove-btn")) {
    selected = selected.filter(p => p.id !== id);
  } else if (e.target.dataset.action === "increase") {
    item.qty++;
  } else if (e.target.dataset.action === "decrease") {
    if (item.qty > 1) item.qty--;
  }

  updateSidebar();
});

cartButton.addEventListener("click", () => {
  if (selected.length >= 3) {
    console.log("Bundle:", selected);
    alert("Bundle added to cart:\n" + selected.map(p => p.name).join(", "));
  }
});

renderProducts();
