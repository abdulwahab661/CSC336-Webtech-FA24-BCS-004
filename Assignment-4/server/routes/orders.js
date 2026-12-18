const express = require("express");
const Product = require("../models/Product");
const Order = require("../models/Order");
const requireLogin = require("../middleware/requireLogin");
const router = express.Router();

// POST /api/orders (protected)
router.post("/", requireLogin, async (req, res, next) => {
  try {
    const { customer, items } = req.body;

    if (!customer || !customer.name || !customer.email || !customer.phone || !customer.address) {
      return res.status(400).json({ error: "Customer name, email, phone and address are required." });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Cart is empty." });
    }
    for (const item of items) {
      if (!Number.isInteger(item.id) || !Number.isInteger(item.qty) || item.qty < 1 || item.qty > 10) {
        return res.status(400).json({ error: "Each item needs a valid id and a quantity from 1 to 10." });
      }
    }

    // Calculate prices from database records
    const ids = items.map((item) => item.id);
    const products = await Product.find({ id: { $in: ids } });

    const orderItems = [];
    let total = 0;
    for (const item of items) {
      const product = products.find((p) => p.id === item.id);
      if (!product) {
        return res.status(400).json({ error: "Product " + item.id + " does not exist." });
      }
      orderItems.push({ productId: product.id, name: product.name, price: product.price, qty: item.qty });
      total = total + product.price * item.qty;
    }

    const order = await Order.create({ user: req.session.userId, customer, items: orderItems, total });
    res.status(201).location("/api/orders/" + order._id).json({ message: "Order placed.", order });
  } catch (err) {
    next(err);
  }
});

// GET /api/orders (protected)
router.get("/", requireLogin, async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.session.userId }).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
