const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Product = require('../models/Product');

// Personal numbers derived from FA24-BCS-004 (N = 4)
const MAX_CART_QTY = 7; // Q = (N mod 5) + 3 = 7
const FREE_SHIPPING_THRESHOLD = 400; // T = N * 100 = Rs. 400
const SHIPPING_FEE = 200; // Rs. 200 flat shipping below T

// GET /cart - Load cart products in ONE query ($in) and render cart page
router.get('/cart', async (req, res, next) => {
  try {
    const cart = Array.isArray(req.session.cart) ? req.session.cart : [];

    if (cart.length === 0) {
      return res.render('cart', {
        items: [],
        subtotal: 0,
        shipping: 0,
        shippingLabel: 'Free',
        grandTotal: 0,
        amountForFreeShipping: 0,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      });
    }

    const validIds = cart
      .map((item) => item.productId)
      .filter((id) => mongoose.Types.ObjectId.isValid(id));

    const products = await Product.find({ _id: { $in: validIds } });
    const productMap = new Map(products.map((p) => [p._id.toString(), p]));

    const items = cart
      .filter((item) => productMap.has(item.productId))
      .map((item) => {
        const product = productMap.get(item.productId);
        const lineTotal = product.price * item.qty;
        return {
          product,
          qty: item.qty,
          lineTotal,
        };
      });

    const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
    const shipping = items.length > 0 && !qualifiesForFreeShipping ? SHIPPING_FEE : 0;
    const shippingLabel = shipping === 0 ? 'Free' : `Rs. ${shipping.toFixed(2)}`;
    const grandTotal = subtotal + shipping;
    const amountForFreeShipping =
      items.length > 0 && !qualifiesForFreeShipping
        ? FREE_SHIPPING_THRESHOLD - subtotal
        : 0;

    return res.render('cart', {
      items,
      subtotal,
      shipping,
      shippingLabel,
      grandTotal,
      amountForFreeShipping,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    });
  } catch (err) {
    next(err);
  }
});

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
