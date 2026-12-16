// Drill 2: live search - filters the list while the user types

// The hardcoded list of 10 product names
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
  // what the user typed (small letters, so "WATCH" and "watch" both work)
  const text = searchBox.value.trim().toLowerCase();

  // keep only the names that contain the typed text (filter)
  const matches = products.filter(name => name.toLowerCase().includes(text));

  list.innerHTML = ""; // clear the old list

  // nothing found
  if (matches.length === 0) {
    const li = document.createElement("li");
    li.className = "list-group-item text-danger";
    li.textContent = "No products found";
    list.append(li);
    return;
  }

  // one <li> for every match
  matches.forEach(function (name) {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = name;
    list.append(li);
  });
}

// "input" event = runs on every key the user types
searchBox.addEventListener("input", showList);

showList(); // show all 10 names when the page opens
