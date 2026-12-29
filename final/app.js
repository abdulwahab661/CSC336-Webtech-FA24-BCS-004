require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static assets (CSS, images, framework files) from public/
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', productRoutes);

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
