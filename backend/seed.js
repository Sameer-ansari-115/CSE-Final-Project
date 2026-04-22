// Seed script — run with: node seed.js
// Adds sample products to the database
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
  {
    name: 'Apple AirPods Pro',
    price: 249.99,
    description: 'Active noise cancellation, transparency mode, and spatial audio for an immersive listening experience.',
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80',
  },
  {
    name: 'Sony WH-1000XM5 Headphones',
    price: 349.99,
    description: 'Industry-leading noise canceling with Auto NC Optimizer and crystal clear hands-free calling.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
  },
  {
    name: 'Apple Watch Series 9',
    price: 399.99,
    description: 'Advanced health sensors, crash detection, and the brightest Apple Watch display ever.',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80',
  },
  {
    name: 'Samsung 4K Smart TV 55"',
    price: 799.99,
    description: 'Crystal UHD 4K processor, HDR, and built-in streaming apps for the ultimate home theater.',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&q=80',
  },
  {
    name: 'MacBook Air M2',
    price: 1099.99,
    description: 'Supercharged by M2 chip, 18-hour battery life, and a stunning Liquid Retina display.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
  },
  {
    name: 'iPad Pro 12.9"',
    price: 1099.99,
    description: 'M2 chip, Liquid Retina XDR display, and Apple Pencil support for creative professionals.',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80',
  },
  {
    name: 'Canon EOS R50 Camera',
    price: 679.99,
    description: 'Compact mirrorless camera with 24.2MP sensor, 4K video, and intelligent autofocus.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80',
  },
  {
    name: 'Nike Air Max 270',
    price: 149.99,
    description: 'Inspired by Air Max icons, featuring the largest heel Air unit yet for all-day comfort.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    await Product.insertMany(products);
    console.log(`🌱 Seeded ${products.length} products successfully`);

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

seed();
