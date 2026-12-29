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
   - `SESSION_SECRET` (required for `express-session`)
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
- `POST /cart/add/:id` — Validates product existence, stock, and `Q = 7` / stock limit; stores `{ productId, qty }` in `req.session.cart`, sets flash message, and redirects back (PRG).
- `*` (unknown URL) — Catch-all `404` handler rendering styled `views/error.ejs`.

## Files Created / Modified
### Task 1 — Express Server & EJS Views
- `package.json`, `.gitignore`, `.env.example`, `app.js`, `routes/productRoutes.js`, `views/partials/header.ejs`, `views/partials/footer.ejs`, `views/index.ejs`, `views/product.ejs`, `public/style.css`, `public/images/`, `README.md`.

### Task 2 — Mongoose Model & Seed Script
- `models/Product.js` — Schema with `name`, `price`, `category` enum, `image`, `description`, `stock` (default `10`), `timestamps: true`.
- `seed.js` — Idempotent seed script inserting **12** products (`P = 12`).
- `app.js` — MongoDB connection via `MONGO_URI`.

### Task 3 — Show Products from Database & Error Pages
- `routes/productRoutes.js`, `views/index.ejs`, `views/product.ejs`, `views/error.ejs`, `app.js`.

### Task 4 — Sessions & Add to Cart
- `package.json` — Installed `express-session` and `connect-flash`.
- `app.js` — Added `express.urlencoded`, `express-session` (`httpOnly: true`, `sameSite: 'lax'`, `maxAge: 3600000`, secret from `.env`), `connect-flash`, locals for `cartCount` and `flash`, and mounted `cartRoutes`.
- `routes/cartRoutes.js` — Handles `POST /cart/add/:id` with stock & `Q = 7` validation, flash messages, and PRG redirect.
- `views/partials/header.ejs` — Renders dynamic cart count badge and escaped success/error flash alerts.
- `views/index.ejs` & `views/product.ejs` — Converted "Add to Cart" buttons to HTML `POST /cart/add/:id` forms (product page also sends `qty`).

## AI Tools Used
- Google Gemini (used to analyse the question paper and Assignment 2 code, implement tasks step by step, verify tests, and maintain documentation).