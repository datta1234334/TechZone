# TechZone Frontend (React)

This React frontend is prepared to work with the uploaded TechZone Express/MongoDB backend. It uses the existing API routes and field names; it does not replace the backend.

## Requirements
- Node.js installed
- The existing TechZone backend running on port 5000
- MongoDB connected by the backend

## Setup
1. Extract this folder beside your existing `techzone-backend` folder (or copy it into your project workspace).
2. Open a terminal inside `techzone-frontend`.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create `.env` by copying `.env.example`:
   ```powershell
   copy .env.example .env
   ```
   Default API URL is `http://localhost:5000/api`.
5. Start the frontend:
   ```bash
   npm run dev
   ```
6. Open the URL printed by Vite, usually `http://localhost:5173`.

## Start the backend separately
In a second terminal, open the existing backend folder and run:
```bash
npm run dev
```
The backend should be available at `http://localhost:5000`.

## Included pages
- Home and featured products
- Product listing, search, sorting and product details
- Register and login using `/api/auth/register` and `/api/auth/login`
- Cart (saved in browser localStorage)
- Checkout using `POST /api/orders`
- My orders using `GET /api/orders/my`
- Admin product create, edit and delete using existing product endpoints

## Backend contract used
- `GET /api/products` and `GET /api/products/:id`
- `POST /api/auth/register` and `POST /api/auth/login`
- `POST /api/orders` and `GET /api/orders/my`
- Admin-only `POST`, `PUT` and `DELETE /api/products`

Product fields used: `name`, `brand`, `price`, `stock`, `description`, `image`.
Order payload: `{ items: [{ product, quantity }], totalPrice }`.
Auth responses are expected in `response.data.data` with `_id`, `name`, `email`, `role`, and `token`.

## Important notes
- Registration creates a normal `user`, not an admin. To use the Admin page, an existing account must have `role: "admin"` in MongoDB. Do not expose admin credentials in frontend code.
- The current backend order API records an order and status; it does not provide a payment gateway or shipping-address fields. The checkout page therefore only submits the supported order payload.
- The backend archive included a `.env` file. Never share `.env` files or commit them to GitHub. Rotate the MongoDB database user's password and replace the JWT secret because credentials were included in the uploaded archive. Update the backend `.env` locally with the new values.
