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
2. Copy `.env.example` to `.env` and fill in `PORT`, `MONGO_URI`, and `SESSION_SECRET`.
3. `npm install`
4. `npm run seed`
5. `npm start`

## Routes
- `GET /` — Reads all products via `Product.find()` and renders `views/index.ejs`.
- `GET /products/:id` — Reads a single product via `Product.findById()` and renders `views/product.ejs` (invalid/missing ID → styled `404` `"Product not found"`).
- `GET /cart` — Loads all cart products in a single `$in` query and renders `views/cart.ejs` with subtotal, shipping (`Free` if `>= Rs. 400`, else `Rs. 200`), and grand total.
- `POST /cart/add/:id` — Validates product, stock, and `Q = 7` limit; updates session cart and redirects back (PRG).
- `*` (unknown URL) — Catch-all `404` handler rendering styled `views/error.ejs`.

## Files Created / Modified
### Task 1 — Express Server & EJS Views
- `package.json`, `.gitignore`, `.env.example`, `app.js`, `routes/productRoutes.js`, `views/partials/header.ejs`, `views/partials/footer.ejs`, `views/index.ejs`, `views/product.ejs`, `public/style.css`, `public/images/`, `README.md`.

### Task 2 — Mongoose Model & Seed Script
- `models/Product.js`, `seed.js`, `app.js`.

### Task 3 — Show Products from Database & Error Pages
- `routes/productRoutes.js`, `views/index.ejs`, `views/product.ejs`, `views/error.ejs`, `app.js`.

### Task 4 — Sessions & Add to Cart
- `package.json`, `app.js`, `routes/cartRoutes.js`, `views/partials/header.ejs`, `views/index.ejs`, `views/product.ejs`.

### Task 5 — Cart Page
- `routes/cartRoutes.js` — Added `GET /cart` using single `Product.find({ _id: { $in: validIds } })` query and `.map()` / `.reduce()` to calculate subtotal, shipping (`Rs. 200` or `"Free"` at `T = 400`), grand total, and free-shipping gap.
- `views/cart.ejs` — Cart table (image, name, price, qty, line total), Order Summary card, `"Add Rs. X more for free shipping"`, and `"Your cart is empty"` state with link back to `/`.

## AI Tools Used
- Google Gemini (used to analyse the question paper and Assignment 2 code, implement tasks step by step, verify tests, and maintain documentation).