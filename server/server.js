import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';
import ContactMessage from './models/ContactMessage.js';
import { protect, adminOnly } from './middleware/auth.js';

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key';

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));

const signToken = (id) => jwt.sign({ id }, JWT_SECRET, { expiresIn: '7d' });

// Health Check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: '5 Stars Express Mart API' });
});

// ---- AUTH ROUTES ----
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: 'Email already registered' });
    const user = await User.create({ name, email, phone, password });
    res.status(201).json({
      token: signToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        loyaltyPoints: user.loyaltyPoints,
        tier: user.tier,
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password || ''))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({
      token: signToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        loyaltyPoints: user.loyaltyPoints,
        tier: user.tier,
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
});

app.get('/api/auth/me', protect, (req, res) => {
  res.json({ user: req.user });
});

// ---- PRODUCT ROUTES ----
app.get('/api/products', async (req, res) => {
  try {
    const { category, search, cafeteria } = req.query;
    const filter = {};
    if (category && category !== 'all') filter.category = category;
    if (cafeteria === 'true') filter.isCafeteria = true;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    const items = await Product.find(filter).sort({ createdAt: -1 });
    res.json({ count: items.length, products: items });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load products', error: err.message });
  }
});

app.get('/api/products/:slug', async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load product', error: err.message });
  }
});

app.post('/api/products', protect, adminOnly, async (req, res) => {
  try {
    const created = await Product.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ message: 'Could not create product', error: err.message });
  }
});

// ---- ORDER ROUTES ----
app.post('/api/orders', async (req, res) => {
  try {
    const { customer, items, subtotal, deliveryFee, discount, total, paymentMethod } = req.body;
    if (!customer || !items || !items.length) {
      return res.status(400).json({ message: 'Customer details and cart items are required' });
    }
    const orderCode = `5SM-${Math.floor(100000 + Math.random() * 900000)}`;
    const order = await Order.create({
      orderCode,
      customer,
      items: items.map((i) => ({
        productId: i.id,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
        image: i.image,
      })),
      subtotal,
      deliveryFee,
      discount,
      total,
      paymentMethod,
    });
    res.status(201).json({ order });
  } catch (err) {
    res.status(500).json({ message: 'Order submission failed', error: err.message });
  }
});

app.get('/api/orders', protect, adminOnly, async (_req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ count: orders.length, orders });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch orders', error: err.message });
  }
});

// ---- CONTACT ROUTE ----
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email, and message are required' });
    }
    const saved = await ContactMessage.create({ name, email, phone, message });
    res.status(201).json({ message: 'Message received', id: saved._id });
  } catch (err) {
    res.status(500).json({ message: 'Failed to save message', error: err.message });
  }
});

// 404 Handler
app.use((_req, res) => {
  res.status(404).json({ message: 'API route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 5 Stars Express Mart API listening on http://localhost:${PORT}`);
});
