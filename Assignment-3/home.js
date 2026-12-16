// home.js  -  only for index.html
// Loads products.json and builds the product cards.

const grid = document.getElementById("product-grid");
let products = []; // will be filled from products.json

// Step 1: Load the data with fetch
async function loadProducts() {
  try {
    const response = await fetch("products.json");
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    products = await response.json();
    showProducts();
  } catch (error) {
    grid.innerHTML = `<p class="text-danger">Could not load products (${error.message}). Please open this page with Live Server. Do not double-click the file.</p>`;
  }
}

// Step 2: Turn every product into a card and put them in the grid
function showProducts() {
  grid.innerHTML = products
    .map(
      (p) => `
      <div class="col-12 col-md-6 col-lg-3">
        <div class="card product-card h-100">
          <a href="product.html?id=${p.id}">
            <img src="${p.image}" class="card-img-top" alt="${p.name}" />
          </a>
          <div class="card-body">
            <h5 class="card-title">
              <a href="product.html?id=${p.id}" class="text-dark text-decoration-none">${p.name}</a>
            </h5>
            <p class="fw-bold">${formatPrice(p.price)}</p>
            <button class="btn btn-warning add-btn" data-id="${p.id}">Add to Cart</button>
          </div>
        </div>
      </div>`,
    )
    .join("");
}

// Step 3: One Click Listener on the Grid
grid.addEventListener("click", function (event) {
  if (event.target.classList.contains("add-btn")) {
    const id = Number(event.target.dataset.id); // which product?
    const product = products.find((p) => p.id === id);
    addToCart(product, 1);
  }
});

loadProducts();
