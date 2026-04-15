# MERN eCommerce

A simple full-stack eCommerce app built with MongoDB, Express, React (Vite), and Node.js.

---

## Project Structure

```
mern-ecommerce/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── productController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Product.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── productRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── axios.js
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   └── ProductCard.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── SignupPage.jsx
    │   │   ├── HomePage.jsx
    │   │   ├── AdminDashboard.jsx
    │   │   ├── AddProductPage.jsx
    │   │   └── EditProductPage.jsx
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/try/download/community) running locally on port 27017

---

## Setup & Run

### 1. Backend

```bash
cd mern-ecommerce/backend
npm install
npm run dev
```

The backend runs on **http://localhost:5000**

### 2. Frontend

Open a second terminal:

```bash
cd mern-ecommerce/frontend
npm install
npm run dev
```

The frontend runs on **http://localhost:3000**

---

## API Routes

| Method | Route                   | Access     | Description          |
|--------|-------------------------|------------|----------------------|
| POST   | /api/auth/signup        | Public     | Register user/admin  |
| POST   | /api/auth/login         | Public     | Login                |
| GET    | /api/products           | Public     | Get all products     |
| POST   | /api/products           | Admin only | Add a product        |
| PUT    | /api/products/:id       | Admin only | Update a product     |
| DELETE | /api/products/:id       | Admin only | Delete a product     |

---

## How to Use

1. Go to **http://localhost:3000**
2. Click **Sign Up** and register as a **User** or **Admin**
3. **Admin** → lands on the Dashboard → can Add / Edit / Delete products
4. **User** → lands on the Home page → can browse all products

---

## Environment Variables (backend/.env)

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/mern-ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

Change `JWT_SECRET` to a long random string before deploying.
