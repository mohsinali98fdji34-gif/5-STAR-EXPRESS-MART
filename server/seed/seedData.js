import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Product from '../models/Product.js';

dotenv.config();

const sampleProducts = [
  {
    sku: '5SM-101',
    slug: 'organic-extra-virgin-olive-oil',
    name: 'Organic Extra Virgin Olive Oil',
    category: 'groceries',
    categoryName: 'Groceries',
    price: 1850,
    originalPrice: 2150,
    unit: '750 ml Bottle',
    rating: 4.9,
    reviews: 128,
    stock: 24,
    badge: 'Best Seller',
    image: '/images/cat-groceries.png',
    description: 'First cold-pressed Mediterranean extra virgin olive oil.',
    highlights: ['100% Cold Pressed', 'Rich in Antioxidants'],
  },
  {
    sku: '5SM-201',
    slug: 'kettle-cooked-sea-salt-crisps',
    name: 'Kettle Cooked Sea Salt Crisps',
    category: 'snacks-beverages',
    categoryName: 'Snacks & Beverages',
    price: 320,
    originalPrice: 360,
    unit: '165 g Sharing Bag',
    rating: 4.8,
    reviews: 152,
    stock: 60,
    badge: 'Trending',
    image: '/images/cat-snacks.png',
    description: 'Slow-cooked thick-cut potato crisps lightly dusted with sea salt.',
    highlights: ['Zero Artificial Colors', 'Resealable Pouch'],
  },
  {
    sku: '5SM-501',
    slug: 'french-butter-croissants-box',
    name: 'Golden French Butter Croissants',
    category: 'bakery',
    categoryName: 'Bakery',
    price: 680,
    originalPrice: 780,
    unit: 'Box of 4',
    rating: 4.9,
    reviews: 204,
    stock: 18,
    badge: 'Oven Fresh',
    image: '/images/cat-bakery.png',
    description: 'Twenty-seven flaky laminated layers baked fresh every morning.',
    highlights: ['Baked Daily', 'Cultured Butter'],
  },
  {
    sku: '5SM-601',
    slug: 'five-stars-double-smash-burger',
    name: '5 Stars Double Smash Burger',
    category: 'cafeteria',
    categoryName: 'Cafeteria',
    price: 890,
    originalPrice: 1050,
    unit: 'Freshly Grilled Combo',
    rating: 4.9,
    reviews: 276,
    stock: 30,
    badge: 'Hot & Ready',
    image: '/images/cat-cafeteria.png',
    description: 'Twin seared beef smash patties with double cheddar and herb sauce.',
    highlights: ['Made to Order', 'Includes Crispy Fries'],
    isCafeteria: true,
  },
];

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/five_stars_express_mart');
  await Product.deleteMany({});
  await Product.insertMany(sampleProducts);
  console.log(`✅ Seeded ${sampleProducts.length} products into MongoDB.`);
  process.exit(0);
};

run().catch((err) => {
  console.error('❌ Seed error:', err.message);
  process.exit(1);
});
