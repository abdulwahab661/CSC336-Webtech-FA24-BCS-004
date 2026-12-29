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
- `GET /cart` — Loads all cart products in one `$in` query, auto-drops deleted DB products with a flash message, and renders `views/cart.ejs`.
- `POST /cart/add/:id` — Validates product, stock, and `Q = 7` limit; updates session cart and redirects back (PRG).
- `POST /cart/update/:id` — Updates item quantity (same `Q = 7` / stock limits; `<= 0` removes item).
- `POST /cart/remove/:id` — Removes an item from the session cart.
- `POST /cart/clear` — Empties the entire session cart.
- `*` (unknown URL) — Catch-all `404` handler rendering styled `views/error.ejs`.

## Files Created / Modified
### Tasks 1–5
- `package.json`, `.gitignore`, `.env.example`, `app.js`, `models/Product.js`, `seed.js`, `routes/productRoutes.js`, `routes/cartRoutes.js`, `views/partials/header.ejs`, `views/partials/footer.ejs`, `views/index.ejs`, `views/product.ejs`, `views/cart.ejs`, `views/error.ejs`, `public/style.css`, `public/images/`, `README.md`.

### Task 6 — Update & Remove
- `routes/cartRoutes.js` — Added `POST /cart/update/:id`, `POST /cart/remove/:id`, `POST /cart/clear`, and deleted-product detection/auto-drop in `GET /cart` with flash message.
- `views/cart.ejs` — Added quantity input + `"Update"` form, `"Remove"` form per row, and `"Clear cart"` button.

## AI Tools Used
- Google Gemini (used to analyse the question paper and Assignment 2 code, implement tasks step by step, verify tests, and maintain documentation).