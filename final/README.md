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
   - `MONGO_URI` (required from Task 2 onward)
   - `SESSION_SECRET` (required from Task 4 onward)
3. Install dependencies:
   ```bash
   npm install
   ```
4. Seed the database (from Task 2 onward):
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

## AI Tools Used
- Google Gemini (used to analyse the question paper and Assignment 2 code, implement tasks step by step, verify tests, and maintain documentation).