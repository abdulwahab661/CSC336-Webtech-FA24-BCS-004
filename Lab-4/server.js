const express = require("express");
const app = express();
const PORT = 3000;

// Serve files from the public folder (our HTML page)
app.use(express.static("public"));

// Hardcoded data
const products = [
  { id: 1, name: "Wireless Mouse", price: 1850, category: "Accessories" },
  { id: 2, name: "Mechanical Keyboard", price: 7500, category: "Accessories" },
  { id: 3, name: "Bluetooth Headphones", price: 6200, category: "Audio" },
  { id: 4, name: "Smart Watch", price: 9999, category: "Wearables" },
  { id: 5, name: "Power Bank 10000mAh", price: 4500, category: "Mobile" },
];

// The one API route
app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
