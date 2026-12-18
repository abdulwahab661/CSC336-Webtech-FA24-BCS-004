// Cart table rendering and checkout submission

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const emptyMessage = document.getElementById("empty-message");
const cartSection = document.getElementById("cart-section");
const checkoutSection = document.getElementById("checkout-section");
const successMessage = document.getElementById("success-message");

// Render cart items and total

function showCart() {
  if (cart.length === 0) {
    emptyMessage.classList.remove("d-none");
    cartSection.classList.add("d-none");
    checkoutSection.classList.add("d-none");
  } else {
    emptyMessage.classList.add("d-none");
    cartSection.classList.remove("d-none");
    checkoutSection.classList.remove("d-none");
  }

  // Render table rows
  cartItems.innerHTML = cart
    .map(
      (item) => `
      <tr>
        <td><img src="${item.image}" class="cart-img me-2" alt="${item.name}" />${item.name}</td>
        <td>${formatPrice(item.price)}</td>
        <td>
          <button class="btn btn-sm btn-outline-dark minus-btn" data-id="${item.id}">-</button>
          <span class="mx-2">${item.qty}</span>
          <button class="btn btn-sm btn-outline-dark plus-btn" data-id="${item.id}">+</button>
        </td>
        <td>${formatPrice(item.price * item.qty)}</td>
        <td><button class="btn btn-sm btn-danger remove-btn" data-id="${item.id}">Remove</button></td>
      </tr>`,
    )
    .join("");

  // Calculate total
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartTotal.textContent = formatPrice(total);
}

// Event delegation for +, -, Remove
cartItems.addEventListener("click", function (event) {
  const button = event.target;
  const id = Number(button.dataset.id);

  if (button.classList.contains("plus-btn")) {
    changeQty(id, 1);
  } else if (button.classList.contains("minus-btn")) {
    changeQty(id, -1);
  } else if (button.classList.contains("remove-btn")) {
    removeFromCart(id);
  } else {
    return;
  }

  showCart();
});

// Checkout form validation

const form = document.getElementById("checkout-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const addressInput = document.getElementById("address");

// Validation patterns
const namePattern = /^[A-Za-z ]{2,50}$/;
const emailPattern = /^[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}$/;
const phonePattern = /^03\d{2}-?\d{7}$/;

function checkName(value) {
  if (!namePattern.test(value)) {
    return "Enter your name (letters and spaces only, at least 2 letters).";
  }
  return "";
}

function checkEmail(value) {
  if (!emailPattern.test(value)) {
    return "Enter a valid email, like name@example.com";
  }
  return "";
}

function checkPhone(value) {
  if (!phonePattern.test(value)) {
    return "Enter a valid phone number, like 0300-1234567";
  }
  return "";
}

function checkAddress(value) {
  if (value.length < 10) {
    return "Enter your full address (at least 10 characters).";
  }
  return "";
}

function showError(input, message) {
  document.getElementById(input.id + "-error").textContent = message;
  if (message === "") {
    input.classList.remove("is-invalid");
  } else {
    input.classList.add("is-invalid");
  }
}

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const nameError = checkName(nameInput.value.trim());
  const emailError = checkEmail(emailInput.value.trim());
  const phoneError = checkPhone(phoneInput.value.trim());
  const addressError = checkAddress(addressInput.value.trim());

  showError(nameInput, nameError);
  showError(emailInput, emailError);
  showError(phoneInput, phoneError);
  showError(addressInput, addressError);

  if (nameError || emailError || phoneError || addressError) {
    return;
  }

  const customerName = nameInput.value.trim();
  const orderError = document.getElementById("order-error");
  orderError.classList.add("d-none");

  // Send only customer details and item IDs/quantities
  const order = {
    customer: {
      name: customerName,
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      address: addressInput.value.trim(),
    },
    items: cart.map((item) => ({ id: item.id, qty: item.qty })),
  };

  try {
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });

    if (response.status === 401) {
      window.location.href = "login.html";
      return;
    }
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error);
    }

    clearCart();
    form.reset();
    showCart();
    emptyMessage.classList.add("d-none");
    successMessage.textContent =
      "Thank you, " + customerName + "! Your order has been placed. Order ID: " + data.order._id;
    successMessage.classList.remove("d-none");
  } catch (error) {
    orderError.textContent = "Could not place order: " + error.message;
    orderError.classList.remove("d-none");
  }
});

showCart();
