# TechZone Full Project

This folder contains your existing TechZone backend and the React frontend built to use its current API routes. Backend source files are kept unchanged. The private backend `.env` file is not included; create your own from `.env.example`.

## Requirements
- Node.js (LTS recommended)
- MongoDB running locally, or a MongoDB connection URI

## 1. Configure backend
Open a terminal in `backend`:

```powershell
copy .env.example .env
npm install
npm run dev
```

Edit `backend/.env` and set your own `MONGODB_URI` and a long random `JWT_SECRET`. Keep `.env` private and do not upload it to GitHub.

Backend runs on `http://localhost:5000` by default.

## 2. Run frontend
Open a second terminal in `frontend`:

```powershell
copy .env.example .env
npm install
npm run dev
```

Frontend runs at `http://localhost:5173` by default. Its API URL is configured in `frontend/.env` as `VITE_API_URL=http://localhost:5000/api`.

## Existing backend API used by frontend
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products` (admin)
- `PUT /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)
- `POST /api/orders` (authenticated user)
- `GET /api/orders/my` (authenticated user)

The checkout submits `{ items: [{ product, quantity }], totalPrice }`, matching the current backend order schema.

## Notes
- The backend does not currently expose an endpoint to list all customers' orders or update order status, so the frontend admin page manages products only.
- The backend registration route creates regular users. To use the admin dashboard, an account must already have `role: "admin"` in MongoDB.
- Product images are supplied as image URLs because the current backend model stores an `image` string and does not implement file uploads.
