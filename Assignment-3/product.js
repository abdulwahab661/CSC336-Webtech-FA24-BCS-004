const details = document.getElementById("product-details");

async function loadProduct() {
  // 1. Read the ID
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 1;

  try {
    // 2. Load all Products and Find Desired one
    const response = await fetch("products.json");
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    const products = await response.json();
    const product = products.find((p) => p.id === id);

    if (!product) {
      details.innerHTML = "<p class='text-danger'>Product not found.</p>";
      return;
    }
    showProduct(product);
  } catch (error) {
    details.innerHTML = `<p class="text-danger">Could not load product (${error.message}). Please open this page with Live Server. Do not double-click the file.</p>`;
  }
}

// 3. Build the Page
function showProduct(product) {
  document.title = "Shophive - " + product.name;

  details.innerHTML = `
    <div class="col-12 col-md-6">
      <img src="${product.image}" class="img-fluid rounded" alt="${product.name}" />
    </div>
    <div class="col-12 col-md-6">
      <h1>${product.name}</h1>
      <p class="fs-3 fw-bold">${formatPrice(product.price)}</p>
      <p>${product.description}</p>

      <label for="qty" class="form-label">Quantity</label>
      <input type="number" id="qty" class="form-control w-25 mb-3" value="1" min="1" max="10" />

      <button id="add-btn" class="btn btn-warning btn-lg">Add to Cart</button>
      <div id="message" class="text-success"></div>
    </div>`;

  // 4. When "Add to Cart" is clicked
  document.getElementById("add-btn").addEventListener("click", function () {
    let qty = Number(document.getElementById("qty").value);
    if (qty < 1) {
      qty = 1;
    }
    if (qty > 10) {
      qty = 10;
    }
    addToCart(product, qty);
    const message = document.getElementById("message");
    message.textContent = qty + " item(s) added to your cart!";
    message.classList.add("mt-3");
  });
}

loadProduct();
