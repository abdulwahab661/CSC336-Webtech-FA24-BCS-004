# How to Run (Assignment 4 Server)

**Database expected:** MongoDB (`shophive` database).
- **Option A — Local MongoDB:** Install MongoDB Community Server running on `mongodb://127.0.0.1:27017/shophive`. (MongoDB Compass is optional — it is only a GUI viewer to inspect collections.)
- **Option B — MongoDB Atlas (no local install needed):** Create a free cluster, copy its connection string, and paste it into `MONGO_URI` inside `.env`.

## Steps
1. Open a terminal inside `server/`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and set `MONGO_URI` and `SESSION_SECRET`.
4. Seed the 8 products into MongoDB (run once):
   ```bash
   npm run seed
   ```
5. Start the server:
   ```bash
   npm start
   ```
6. Open `http://localhost:3000` in your browser (Express serves the `frontend/` folder automatically — do not use Live Server).

## API Endpoints
| Method | Endpoint | Auth Required | Success | Errors |
|---|---|---|---|---|
| GET | `/api/products` | No | 200 | 500 |
| GET | `/api/products/:id` | No | 200 | 400, 404 |
| POST | `/api/auth/register` | No | 201 | 400, 409 |
| POST | `/api/auth/login` | No | 200 | 400, 401 |
| POST | `/api/auth/logout` | No | 200 | — |
| GET | `/api/auth/me` | No | 200 | — |
| POST | `/api/orders` | Yes | 201 | 400, 401 |
| GET | `/api/orders` | Yes | 200 | 401 |
