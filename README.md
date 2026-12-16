# Aba-Fly-Fishing

An online shop for handcrafted fishing flies. Visitors browse flies by category
(Nymphs, Bass, Dry); registered users keep a cart, place orders and see their
order history on their profile.

- `Client/`: React 18 + Vite, React Router, Zustand, Formik. Talks to the API with the native `fetch` (see `src/utils/api.js`).
- `Server/`: Express + Prisma + PostgreSQL, JWT in an httpOnly cookie.

## Run it locally

1. PostgreSQL must be running. Copy `Server/.env.example` to `Server/.env` and fill in `DATABASE_URL` and `JWT_SECRET`.
2. Server:
   ```
   cd Server
   npm install
   npm run db:migrate
   npm run dev
   ```
   API on http://localhost:8080
3. Client (new terminal). `Client/.env` holds `VITE_API_URL_BASE=http://localhost:8080`.
   ```
   cd Client
   npm install
   npm run dev
   ```
   Site on http://localhost:5173

## API

| Method | Path | Auth | What it does |
| --- | --- | --- | --- |
| POST | /api/users/register | | Create an account |
| POST | /api/users/login | | Log in, sets the session cookie |
| POST | /api/users/logout | | Clears the session cookie |
| GET | /api/users/me | | Current user, or `null` |
| GET | /api/cart | yes | Cart items |
| POST | /api/cart | yes | Add a fly (adds to quantity if already there) |
| PATCH | /api/cart/:itemId | yes | Set quantity |
| DELETE | /api/cart/:itemId | yes | Remove a fly |
| DELETE | /api/cart | yes | Empty the cart |
| GET | /api/orders | yes | Order history |
| POST | /api/orders | yes | Check out the cart, or buy `{ items: [...] }` directly |

Every response is `{ success, data }` or `{ success: false, message }`.

## Adding flies

Flies live in `Client/src/data/*.js`. Each needs a unique, stable `id`, plus
`name`, `description`, `price` and `image`. Register new data files in
`Client/src/data/catalogue.js` so cart and order pages can find them.
