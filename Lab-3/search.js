// Live product search
const products = [
  "Wireless Earbuds",
  "Smart Watch",
  "Bluetooth Speaker",
  "Power Bank 10000mAh",
  "Mechanical Keyboard",
  "Gaming Mouse",
  "HD Webcam",
  "USB-C Hub",
  "Laptop Stand",
  "Phone Charger"
];

const searchBox = document.getElementById("search-box");
const list = document.getElementById("product-list");

function showList() {
  const text = searchBox.value.trim().toLowerCase();
  const matches = products.filter(name => name.toLowerCase().includes(text));

  list.innerHTML = "";

  // No match found
  if (matches.length === 0) {
    const li = document.createElement("li");
    li.className = "list-group-item text-danger";
    li.textContent = "No products found";
    list.append(li);
    return;
  }

  // Render matching items
  matches.forEach(function (name) {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = name;
    list.append(li);
  });
}

searchBox.addEventListener("input", showList);
showList();
