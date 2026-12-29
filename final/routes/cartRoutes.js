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

    // Drop any items whose product was deleted from MongoDB
    const existingCartItems = cart.filter((item) => productMap.has(item.productId));
    const removedCount = cart.length - existingCartItems.length;

    if (removedCount > 0) {
      req.session.cart = existingCartItems;
      const totalRemainingQty = existingCartItems.reduce(
        (sum, item) => sum + (item.qty || 0),
        0
      );
      res.locals.cartCount = totalRemainingQty;
      const removedMsg =
        removedCount === 1
          ? '1 item in your cart was deleted from the store and has been removed.'
          : `${removedCount} items in your cart were deleted from the store and have been removed.`;
      if (!res.locals.flash) {
        res.locals.flash = { success: [], error: [] };
      }
      res.locals.flash.error.push(removedMsg);
    }

    const items = existingCartItems.map((item) => {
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

// POST /cart/update/:id - Update quantity of an item (<= 0 removes it)
router.post('/cart/update/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!Array.isArray(req.session.cart)) {
      req.session.cart = [];
    }

    const itemIndex = req.session.cart.findIndex((item) => item.productId === id);
    if (itemIndex === -1) {
      req.flash('error', 'Item not found in cart.');
      return res.redirect('/cart');
    }

    const newQty = parseInt(req.body.qty, 10);
    if (Number.isNaN(newQty)) {
      req.flash('error', 'Please enter a valid quantity.');
      return res.redirect('/cart');
    }

    if (newQty <= 0) {
      req.session.cart.splice(itemIndex, 1);
      req.flash('success', 'Item removed from cart.');
      return res.redirect('/cart');
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      req.session.cart.splice(itemIndex, 1);
      req.flash('error', 'That product is no longer available and was removed from your cart.');
      return res.redirect('/cart');
    }

    const product = await Product.findById(id);
    if (!product) {
      req.session.cart.splice(itemIndex, 1);
      req.flash('error', 'That product is no longer available and was removed from your cart.');
      return res.redirect('/cart');
    }

    if (product.stock <= 0) {
      req.session.cart.splice(itemIndex, 1);
      req.flash('error', `${product.name} is out of stock and was removed from your cart.`);
      return res.redirect('/cart');
    }

    const maxAllowed = Math.min(MAX_CART_QTY, product.stock);
    if (newQty > maxAllowed) {
      const limitReason =
        product.stock < MAX_CART_QTY
          ? `available stock limit of ${product.stock}`
          : `maximum cart limit of ${MAX_CART_QTY} per product`;
      req.flash(
        'error',
        `Cannot set quantity of ${product.name} to ${newQty}. Maximum allowed is ${maxAllowed} (${limitReason}).`
      );
      return res.redirect('/cart');
    }

    req.session.cart[itemIndex].qty = newQty;
    req.flash('success', `Updated quantity for ${product.name} to ${newQty}.`);
    return res.redirect('/cart');
  } catch (err) {
    next(err);
  }
});

// POST /cart/remove/:id - Remove a single item from the cart
router.post('/cart/remove/:id', (req, res) => {
  const { id } = req.params;
  if (Array.isArray(req.session.cart)) {
    req.session.cart = req.session.cart.filter((item) => item.productId !== id);
  }
  req.flash('success', 'Item removed from cart.');
  return res.redirect('/cart');
});

// POST /cart/clear - Empty the entire cart
router.post('/cart/clear', (req, res) => {
  req.session.cart = [];
  req.flash('success', 'Cart cleared.');
  return res.redirect('/cart');
});

module.exports = router;
