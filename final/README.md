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
2. Copy `.env.example` to `.env` and fill in the required environment variables:
   - `PORT` (optional, defaults to `3000`)
   - `MONGO_URI` (required, e.g. `mongodb://127.0.0.1:27017/shophive_final`)
   - `SESSION_SECRET` (required, any strong secret string)
3. Install dependencies:
   ```bash
   npm install
   ```
4. Seed the database (safe to run multiple times — clears old records and inserts 12 products):
   ```bash
   npm run seed
   ```
5. Start the server:
   ```bash
   npm start
   ```

## Routes
- `GET /` — Reads all products via `Product.find()` and renders `views/index.ejs` (shows `"No products available"` if empty).
- `GET /products/:id` — Reads a single product via `Product.findById()` and renders `views/product.ejs` (invalid or missing ID → styled `404` `"Product not found"`).
- `GET /cart` — Loads all cart products in a single `$in` query, auto-drops deleted DB products with a flash message, calculates subtotal/shipping/grand total on the server, and renders `views/cart.ejs`.
- `POST /cart/add/:id` — Validates product existence, stock, and `Q = 7` / stock limit; adds `{ productId, qty }` to `req.session.cart`, sets flash message, and redirects back (PRG).
- `POST /cart/update/:id` — Updates item quantity (same `Q = 7` / stock limits; quantity `<= 0` removes item) and redirects to `/cart`.
- `POST /cart/remove/:id` — Removes a single item from `req.session.cart` and redirects to `/cart`.
- `POST /cart/clear` — Empties `req.session.cart` and redirects to `/cart`.
- `*` (unknown URL) — Catch-all `404` handler rendering styled `views/error.ejs`.

## Files Created / Modified
### Task 1 — Express Server & EJS Views
- `package.json`, `.gitignore`, `.env.example`, `app.js`, `routes/productRoutes.js`, `views/partials/header.ejs`, `views/partials/footer.ejs`, `views/index.ejs`, `views/product.ejs`, `public/style.css`, `public/images/`, `README.md`.

### Task 2 — Mongoose Model & Seed Script
- `models/Product.js` — Product schema (`name`, `price`, `category` enum, `image`, `description`, `stock` default `10`, `timestamps: true`).
- `seed.js` — Idempotent seed script inserting **12** realistic Shophive products (`P = 12`).
- `app.js` — Mongoose connection using `MONGO_URI`.

### Task 3 — Show Products from Database & Error Pages
- `routes/productRoutes.js`, `views/index.ejs`, `views/product.ejs`, `views/error.ejs`, `app.js`.

### Task 4 — Sessions & Add to Cart
- `package.json` — Added `express-session` and `connect-flash`.
- `app.js` — Session cookie (`httpOnly: true`, `sameSite: 'lax'`, `maxAge: 3600000`) and flash setup.
- `routes/cartRoutes.js` — `POST /cart/add/:id` with `Q = 7` / stock limits and PRG flash messages.
- `views/partials/header.ejs`, `views/index.ejs`, `views/product.ejs`.

### Task 5 — Cart Page
- `routes/cartRoutes.js` — `GET /cart` with single `$in` query and array-method calculations (`T = Rs. 400`).
- `views/cart.ejs` — Cart table, Order Summary, `"Add Rs. X more for free shipping"`, and empty cart state.

### Task 6 — Update & Remove
- `routes/cartRoutes.js` — `POST /cart/update/:id`, `POST /cart/remove/:id`, `POST /cart/clear`, and deleted-product auto-drop with flash alert.
- `views/cart.ejs` — Inline Update/Remove forms and Clear cart button.

### Task 7 — Custom Middleware
- `middleware/requestLogger.js` — Custom logger (no `morgan`) printing method, URL, status code, and duration in ms when the response finishes.
- `middleware/cartLocals.js` — Custom middleware registered before routes setting `res.locals.cartCount` and `res.locals.flash` so the header partial displays badge & one-time flash messages on every page.
- `app.js` — Wired `requestLogger` and `cartLocals` cleanly before routes.

## AI Tools Used
- Google Gemini (used to analyse the question paper and Assignment 2 code, implement tasks step by step, verify tests, and maintain documentation).