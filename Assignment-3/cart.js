let cart = loadCart();

// Read the saved cart from the browser (or start with an empty one)
function loadCart() {
  const saved = localStorage.getItem("cart");
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved); //
}

// Save the cart in the browser
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart)); // array -> text
}

// Add a product to the cart
function addToCart(product, qty) {
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.qty = existing.qty + qty; // yes: just increase the quantity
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

// Change the quantity by +1 or -1 (never below 1)
function changeQty(id, change) {
  const item = cart.find((item) => item.id === id);
  item.qty = item.qty + change;
  if (item.qty < 1) {
    item.qty = 1;
  }
  saveCart();
  updateCartCount();
}

// Remove one product from the cart
function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id); // keep everything except this id
  saveCart();
  updateCartCount();
}

// Empty the whole cart (used after the order is placed)
function clearCart() {
  cart = [];
  saveCart();
  updateCartCount();
}

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = totalItems;
}

// Turn 4999 into "Rs. 4,999"
function formatPrice(price) {
  return "Rs. " + price.toLocaleString("en-US");
}

updateCartCount();
