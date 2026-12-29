# Shophive E-Commerce — Web Technologies Lab Final

- **Student Name:** Abdul Wahab
- **Roll Number:** FA24-BCS-004
- **Course:** CSC336 — Web Technologies (Lab Final)
- **Instructor:** Muhammad Usman Akram
- **Campus:** COMSATS University Islamabad, Lahore Campus

## Personal Numbers (Derived from Roll Number `FA24-BCS-004`)
- **N** = `04` = **4** (last two digits of roll number)
- **P** = `(N mod 5) + 8` = `(4 mod 5) + 8` = **12** (number of products seeded into MongoDB)
- **Q** = `(N mod 5) + 3` = `(4 mod 5) + 3` = **7** (maximum quantity of one product allowed in cart)
- **T** = `N × 100` = `4 × 100` = **Rs. 400** (minimum subtotal for free shipping)

## How to Run
1. Open a terminal and navigate into the `final/` directory:
   ```bash
   cd final
   ```
2. Copy `.env.example` to `.env` and set the required environment variables:
   - `PORT` — server port (optional, defaults to `3000`)
   - `MONGO_URI` — MongoDB connection string (required, e.g. `mongodb://127.0.0.1:27017/shophive_final`)
   - `SESSION_SECRET` — secret string used to sign session cookies (required)
3. Install dependencies:
   ```bash
   npm install
   ```
4. Seed the database with exactly **12** products (safe to run multiple times; clears existing records first so no duplicates are created):
   ```bash
   npm run seed
   ```
5. Start the Express server:
   ```bash
   npm start
   ```
6. Open `http://localhost:3000` in your browser.

## Routes
- `GET /` — Reads all products via `Product.find()` and renders `views/index.ejs` (shows `"No products available"` when the collection is empty).
- `GET /products/:id` — Reads a single product via `Product.findById()` and renders `views/product.ejs` (returns styled HTTP `404` `"Product not found"` for invalid or missing IDs).
- `GET /cart` — Loads all cart products in one query using `$in`, auto-drops any deleted DB products with a flash error alert, computes subtotal, shipping (`Free` at `>= Rs. 400`, else `Rs. 200`), and grand total on the server using array methods, and renders `views/cart.ejs`.
- `POST /cart/add/:id` — Validates product existence, stock, and `Math.min(Q=7, stock)` limit; stores `{ productId, qty }` in `req.session.cart`, flashes `"<product name> added to cart"`, and redirects back (PRG).
- `POST /cart/update/:id` — Updates item quantity using the same `Q=7`/stock limits (quantity `<= 0` removes the item) and redirects to `/cart`.
- `POST /cart/remove/:id` — Removes a single item from `req.session.cart` and redirects to `/cart`.
- `POST /cart/clear` — Empties `req.session.cart` and redirects to `/cart`.
- `*` (unknown URL) — Catch-all `404` handler rendering styled `views/error.ejs`.

## Files Created / Modified
### Task 1 — Express Server & EJS Views
- `package.json` — Initialized npm project (`shophive-final`), added `start` (`node app.js`) and `seed` (`node seed.js`) scripts, installed `express`, `ejs`, `mongoose`, `dotenv`.
- `.gitignore` — Excludes `node_modules/` and `.env` from Git.
- `.env.example` — Placeholder environment variables (`PORT`, `MONGO_URI`, `SESSION_SECRET`).
- `public/style.css` & `public/images/` — Original Assignment 2 Shophive CSS and product/hero images served via `express.static`.
- `views/partials/header.ejs` — Shared head and Bootstrap navbar partial preserving original Shophive design.
- `views/partials/footer.ejs` — Shared footer and Bootstrap bundle JS partial.
- `views/index.ejs` — Converted from `index.html` to EJS using shared partials.
- `views/product.ejs` — Converted from `product.html` to EJS using shared partials.
- `routes/productRoutes.js` — Express Router for `GET /` and `GET /products/:id`.
- `app.js` — Express server entry point listening on `process.env.PORT || 3000`.

### Task 2 — Mongoose Model & Seed Script
- `models/Product.js` — Mongoose schema with `name` (required, trimmed), `price` (required, min `0`), `category` (required enum: `Audio`, `Wearables & Power`, `Computer Accessories`, `Peripherals`), `image`, `description`, `stock` (min `0`, default `10`), and `timestamps: true`.
- `seed.js` — Idempotent seed script calling `Product.deleteMany({})` and inserting exactly **12** realistic Shophive products (`P = 12`).
- `app.js` — Connects to MongoDB via `MONGO_URI`, prints `"Connected to MongoDB"` on success, and prints a clear error and exits on failure.

### Task 3 — Show Products from Database & Error Pages
- `routes/productRoutes.js` — Uses `Product.find()` and `Product.findById()` with `ObjectId.isValid` check returning styled `404` `"Product not found"` for invalid/missing IDs.
- `views/index.ejs` — Dynamic product card loop linking to `/products/:id` with two-decimal prices and `"No products available"` empty state.
- `views/product.ejs` — Displays `name`, `price` (two decimals), `category`, `description`, and `"In stock"` / `"Out of stock"` badge.
- `views/error.ejs` — Styled reusable `404`/`500` page using Shophive header/footer partials.
- `app.js` — Registered catch-all `404` handler and 4-parameter error-handling middleware `(err, req, res, next)` last.

### Task 4 — Sessions & Add to Cart
- `package.json` — Added `express-session` and `connect-flash`.
- `app.js` — Configured `express.urlencoded`, `express-session` (`httpOnly: true`, `sameSite: 'lax'`, `maxAge: 3600000`, secret from `.env`), and `connect-flash`.
- `routes/cartRoutes.js` — Added `POST /cart/add/:id` enforcing `Q = 7` and stock limits with flash messages and PRG redirect.
- `views/partials/header.ejs` — Shows cart count badge and escaped flash alerts.
- `views/index.ejs` & `views/product.ejs` — Converted "Add to Cart" buttons to HTML `POST /cart/add/:id` forms (product page also sends `qty`).

### Task 5 — Cart Page
- `routes/cartRoutes.js` — Added `GET /cart` using a single `$in` query and array methods (`.map()`, `.filter()`, `.reduce()`) to compute subtotal, shipping (`Rs. 200` or `"Free"` at `T = Rs. 400`), grand total, and remaining amount for free shipping.
- `views/cart.ejs` — Styled cart page with item table, Order Summary card, `"Add Rs. X more for free shipping"`, and `"Your cart is empty"` state with link back to `/`.

### Task 6 — Update & Remove
- `routes/cartRoutes.js` — Added `POST /cart/update/:id` (`<= 0` removes item, respects `Q = 7`/stock limits), `POST /cart/remove/:id`, `POST /cart/clear`, and deleted-product auto-drop with flash error message in `GET /cart`.
- `views/cart.ejs` — Added per-row quantity input + `"Update"` form, `"Remove"` form, and `"Clear cart"` button.

### Task 7 — Custom Middleware
- `middleware/requestLogger.js` — Custom request logger (without `morgan`) printing method, URL, response status code, and elapsed time in milliseconds once the response finishes.
- `middleware/cartLocals.js` — Custom middleware registered before routes setting `res.locals.cartCount` and `res.locals.flash` so the header partial displays the cart count badge and one-time flash messages on every page.
- `app.js` — Wired `requestLogger` first and `cartLocals` immediately after `flash()` before mounting routes.

## AI Tools Used
- Google Gemini (used to analyse the question paper and Assignment 2 code, implement tasks step by step, verify tests, and compile final documentation).
