# 5 Stars Express Mart — Premium 3D E-Commerce Platform

A full-stack, modern, responsive 3D grocery & cafeteria shopping website built for **5 Stars Express Mart** (Johar Town, Lahore), preserving the authentic storefront photograph and deep emerald / fresh green / bright yellow / white brand identity.

## Project Structure

```
5 STAR EXPRESS MART/
├── client/                  # React 18 + Vite + Tailwind + Three.js / R3F + Framer Motion
│   ├── public/images/       # Real storefront crop + category & cafeteria imagery
│   └── src/
│       ├── components/
│       │   ├── 3d/          # LoadingScene, HeroScene3D, ProductShowcase3D
│       │   ├── layout/      # Navbar, Footer, MobileBottomNav, CartDrawer, ScrollToTop
│       │   └── ui/          # BrandLogo, TiltCard3D, CategoryCard3D, ProductCard
│       ├── context/         # CartContext, AuthContext, ToastContext
│       ├── data/            # products.js, categories.js, cafeteriaMenu.js
│       └── pages/           # All 12 required views (Home, Products, Details, Categories,
│                            # Cafeteria, Cart, Checkout, Order Confirmation, About, Contact, Account)
└── server/                  # Node.js + Express + MongoDB (Mongoose) + JWT Auth
    ├── config/db.js
    ├── middleware/auth.js
    ├── models/              # User, Product, Order, ContactMessage
    ├── seed/seedData.js
    ├── server.js
    └── .env.example
```

## Quick Start

### 1. Run the Frontend (works immediately out of the box)
```bash
cd client
npm install
npm run dev
```
Open **http://localhost:5173** in your browser.

### 2. Run the Backend API (optional — connects live to MongoDB)
```bash
cd server
npm install
cp .env.example .env       # Set MONGO_URI and JWT_SECRET
npm run seed               # Seed initial product catalog into MongoDB
npm run dev                # Starts API on http://localhost:5000
```

> **Note:** The frontend includes graceful local persistence for Cart, Orders, and User Account so every page, filter, add-to-cart control, checkout flow, and order confirmation works smoothly even when MongoDB is not running locally. When the Express backend is started, auth, orders, and contact forms automatically connect to the live API.

## Pages Included
1. 3D Animated Loading / Intro Screen (with Skip button)
2. Home Page (Real Storefront 3D Hero + Categories + Cafeteria Spotlight + Trending Grid)
3. Products Page (Search, Category Filter, Sort)
4. Product Details Page (3D Stage, Quantity, Highlights, Related Products)
5. Categories Page
6. Cafeteria Page (Menu Filters, 3D Food Cards, Live Ordering)
7. Shopping Cart Page + Slide-Over Cart Drawer
8. Checkout Page (Cash on Delivery, Card, JazzCash/EasyPaisa)
9. Order Confirmation Page
10. About Us Page (Real Storefront Story & Metrics)
11. Contact Page (Store Info & Working Form)
12. User Account Page (Login/Register, Loyalty Points, Order History)
