const express = require('express');
const router = express.Router();

// GET / - Home page (data from MongoDB will be wired in Task 3)
router.get('/', (req, res) => {
  res.render('index');
});

// GET /products/:id - Product details page (data from MongoDB will be wired in Task 3)
router.get('/products/:id', (req, res) => {
  res.render('product');
});

module.exports = router;
