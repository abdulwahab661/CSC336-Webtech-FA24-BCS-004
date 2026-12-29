# Shophive E-Commerce — Web Technologies Lab Final

- **Student Name:** Abdul Wahab
- **Roll Number:** FA24-BCS-004
- **Course:** CSC336 — Web Technologies (Lab Final)

## Personal Numbers (Derived from Roll Number `FA24-BCS-004`)
- **N** = `04` = **4** (last two digits of roll number)
- **P** = `(N mod 5) + 8` = `(4 mod 5) + 8` = **12** (products to seed in MongoDB)
- **Q** = `(N mod 5) + 3` = `(4 mod 5) + 3` = **7** (maximum quantity per product in cart)
- **T** = `N × 100` = `4 × 100` = **Rs. 400** (order amount for free shipping)

## How to Run
1. Navigate to `final/`
2. Copy `.env.example` to `.env` and fill in your values:
   - `PORT` (optional, defaults to `3000`)
   - `MONGO_URI` (required, e.g. `mongodb://127.0.0.1:27017/shophive_final`)
   - `SESSION_SECRET` (required from Task 4 onward)
3. Install dependencies:
   ```bash
   npm install
   ```
4. Seed the database (safe to run multiple times — clears and inserts 12 products):
   ```bash
   npm run seed
   ```
5. Start the server:
   ```bash
   npm start
   ```

## Routes
- `GET /` — Reads all products via `Product.find()` and renders `views/index.ejs` (shows `"No products available"` if empty).
- `GET /products/:id` — Reads a single product via `Product.findById()` and renders `views/product.ejs` (invalid or missing ID returns styled `404` `"Product not found"`).
- `*` (unknown URL) — Catch-all `404` handler rendering styled `views/error.ejs`.

## Files Created / Modified
### Task 1 — Express Server & EJS Views
- `package.json` — Initialized npm project, installed `express`, `ejs`, `mongoose` (`8.x`), and `dotenv`; added `start` and `seed` scripts.
- `.gitignore` — Excludes `node_modules/` and `.env` from Git.
- `.env.example` — Placeholder environment variables (`PORT`, `MONGO_URI`, `SESSION_SECRET`).
- `app.js` — Express server serving `public/`, configured with EJS view engine and mounted `productRoutes` on `PORT` (default `3000`).
- `routes/productRoutes.js` — Express Router handling `GET /` and `GET /products/:id`.
- `views/partials/header.ejs` — Shared navbar/head partial (preserves Assignment 2 Bootstrap styling and Shophive design).
- `views/partials/footer.ejs` — Shared footer and Bootstrap JS partial.
- `views/index.ejs` — Converted from `index.html`, includes header/footer partials and links product cards to `/products/:id`.
- `views/product.ejs` — Converted from `product.html`, includes header/footer partials.
- `public/style.css` — Moved from `style.css` unchanged.
- `public/images/` — Moved from `images/` unchanged.
- `README.md` — Maintained project documentation.

### Task 2 — Mongoose Model & Seed Script
- `models/Product.js` — Mongoose schema with `name`, `price`, `category` enum, `image`, `description`, `stock` (default `10`), and `timestamps: true`.
- `seed.js` — Idempotent seed script inserting **12** realistic Shophive products (`P = 12`).
- `app.js` — Added `MONGO_URI` connection printing `"Connected to MongoDB"` or exiting on failure.

### Task 3 — Show Products from Database & Error Pages
- `routes/productRoutes.js` — Queries `Product.find()` for `/` and `Product.findById()` for `/products/:id`; checks `ObjectId.isValid` and missing docs to render styled `404` `"Product not found"`.
- `views/index.ejs` — Replaced hard-coded cards with dynamic loop, two-decimal prices, `/products/:id` links, and `"No products available"` empty state.
- `views/product.ejs` — Displays `name`, `price` (two decimals), `category`, `description`, and `"In stock"` / `"Out of stock"` badge.
- `views/error.ejs` — Styled reusable `404` / `500` page preserving Shophive header, footer, and Bootstrap styling.
- `app.js` — Added catch-all `404` handler and 4-parameter `500` error-handling middleware registered last.

## AI Tools Used
- Google Gemini (used to analyse the question paper and Assignment 2 code, implement tasks step by step, verify tests, and maintain documentation).