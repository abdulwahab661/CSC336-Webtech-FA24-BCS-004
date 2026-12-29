require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');

const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;
const SESSION_SECRET = process.env.SESSION_SECRET;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Body parser for HTML forms
app.use(express.urlencoded({ extended: true }));

// Serve static assets (CSS, images, framework files) from public/
app.use(express.static(path.join(__dirname, 'public')));

// Session and flash setup
app.use(
  session({
    secret: SESSION_SECRET || 'fallback-dev-secret-change-in-env',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 60 * 60 * 1000, // 1 hour
    },
  })
);
app.use(flash());

// Expose cart count and flash messages to all EJS templates
app.use((req, res, next) => {
  const cart = Array.isArray(req.session.cart) ? req.session.cart : [];
  res.locals.cartCount = cart.reduce((sum, item) => sum + (item.qty || 0), 0);
  res.locals.flash = {
    success: req.flash('success'),
    error: req.flash('error'),
  };
  next();
});

// Routes
app.use('/', productRoutes);
app.use('/', cartRoutes);

// Catch-all 404 handler for unknown URLs
app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Shophive - Page Not Found',
    statusCode: 404,
    heading: 'Page not found',
    message: 'The page you requested could not be found.',
  });
});

// Error-handling middleware (four parameters, registered last)
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).render('error', {
    title: 'Shophive - Server Error',
    statusCode: 500,
    heading: 'Something went wrong',
    message: 'An unexpected error occurred. Please try again later.',
  });
});

// Connect to MongoDB and start server
async function startServer() {
  if (!MONGO_URI) {
    console.error('Error: MONGO_URI is not defined in .env');
    process.exit(1);
  }
  if (!SESSION_SECRET) {
    console.error('Error: SESSION_SECRET is not defined in .env');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  }
}

startServer();
