let cart = loadCart();

// Load cart from localStorage
function loadCart() {
  const saved = localStorage.getItem("cart");
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Add product or increment qty
function addToCart(product, qty) {
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.qty = existing.qty + qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: qty,
    });
  }

  saveCart();
  updateCartCount();
}

// Update qty (min 1)
function changeQty(id, change) {
  const item = cart.find((item) => item.id === id);
  item.qty = item.qty + change;
  if (item.qty < 1) {
    item.qty = 1;
  }
  saveCart();
  updateCartCount();
}

// Remove item by id
function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  updateCartCount();
}

// Clear entire cart
function clearCart() {
  cart = [];
  saveCart();
  updateCartCount();
}

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = totalItems;
}

// Format price as PKR
function formatPrice(price) {
  return "Rs. " + price.toLocaleString("en-US");
}

updateCartCount();
