const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Product = require('../models/Product');

// GET / - Home page showing all products from MongoDB
router.get('/', async (req, res, next) => {
  try {
    const products = await Product.find();
    res.render('index', { products });
  } catch (err) {
    next(err);
  }
});

// GET /products/:id - Single product details page
router.get('/products/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).render('error', {
        title: 'Shophive - Product Not Found',
        statusCode: 404,
        heading: 'Product not found',
        message: 'The product you are looking for does not exist or the link is invalid.',
      });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).render('error', {
        title: 'Shophive - Product Not Found',
        statusCode: 404,
        heading: 'Product not found',
        message: 'The product you are looking for does not exist.',
      });
    }

    res.render('product', { product });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
