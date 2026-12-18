const express = require("express");
const Product = require("../models/Product");
const router = express.Router();

// GET /api/products
router.get("/", async (req, res, next) => {
  try {
    const products = await Product.find().sort({ id: 1 }).select("-_id -__v");
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:id
router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "Product id must be a number." });
    }
    const product = await Product.findOne({ id }).select("-_id -__v");
    if (!product) {
      return res.status(404).json({ error: "Product not found." });
    }
    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
