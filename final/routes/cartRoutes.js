const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Product = require('../models/Product');

// Q = (N mod 5) + 3 = (4 mod 5) + 3 = 7 (FA24-BCS-004)
const MAX_CART_QTY = 7;

// POST /cart/add/:id - Add a product to the server-side session cart
router.post('/cart/add/:id', async (req, res, next) => {
  const redirectBack = req.get('Referer') || '/';

  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      req.flash('error', 'Product not found.');
      return res.redirect(redirectBack);
    }

    const product = await Product.findById(id);
    if (!product) {
      req.flash('error', 'Product not found.');
      return res.redirect(redirectBack);
    }

    if (product.stock <= 0) {
      req.flash('error', `${product.name} is currently out of stock.`);
      return res.redirect(redirectBack);
    }

    // Parse quantity (defaults to 1 when added from home page cards)
    const rawQty = req.body.qty;
    const addQty = rawQty === undefined || rawQty === '' ? 1 : parseInt(rawQty, 10);

    if (Number.isNaN(addQty) || addQty < 1) {
      req.flash('error', 'Quantity must be at least 1.');
      return res.redirect(redirectBack);
    }

    if (!Array.isArray(req.session.cart)) {
      req.session.cart = [];
    }

    const existingItem = req.session.cart.find(
      (item) => item.productId === product._id.toString()
    );
    const currentQty = existingItem ? existingItem.qty : 0;
    const maxAllowed = Math.min(MAX_CART_QTY, product.stock);

    if (currentQty + addQty > maxAllowed) {
      const limitReason =
        product.stock < MAX_CART_QTY
          ? `available stock limit of ${product.stock}`
          : `maximum cart limit of ${MAX_CART_QTY} per product`;
      req.flash(
        'error',
        `Cannot add ${addQty} of ${product.name}. You can have at most ${maxAllowed} in your cart (${limitReason}).`
      );
      return res.redirect(redirectBack);
    }

    if (existingItem) {
      existingItem.qty += addQty;
    } else {
      req.session.cart.push({
        productId: product._id.toString(),
        qty: addQty,
      });
    }

    req.flash('success', `${product.name} added to cart`);
    return res.redirect(redirectBack);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
