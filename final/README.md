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
- `GET /` — Renders the Shophive home page (`views/index.ejs`).
- `GET /products/:id` — Renders the product details page (`views/product.ejs`).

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
- `README.md` — Updated with personal numbers, run instructions, routes, changed files, and AI tool disclosure.

### Task 2 — Mongoose Model & Seed Script
- `models/Product.js` — Mongoose schema with `name` (required, trimmed), `price` (required, min 0), `category` (required enum: `Audio`, `Wearables & Power`, `Computer Accessories`, `Peripherals`), `image`, `description`, `stock` (min 0, default 10), and `timestamps: true`.
- `seed.js` — Idempotent seed script that clears existing products and inserts exactly **12** realistic Shophive products (`P = 12`).
- `app.js` — Connects to MongoDB via `MONGO_URI`, logs `"Connected to MongoDB"` on success, logs a clear error and exits on failure.
- `README.md` — Documented Task 2 files.

## AI Tools Used
- Google Gemini (used to analyse the question paper and Assignment 2 code, implement tasks step by step, verify tests, and maintain documentation).