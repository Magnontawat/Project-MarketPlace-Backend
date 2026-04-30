// ==========================================
// database/seed.js — Shopter Seed Script
// ==========================================
// รัน: node database/seed.js

require('dotenv').config();
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');

const SALT_ROUNDS = 10;

const USERS = [
  { name: 'Demo User', email: 'demo@shopter.com', password: 'demo1234' },

  { name: 'Admin', email: 'admin@shopter.com', password: 'admin123' },
];

const PRODUCTS = [
  { id: 1, name: 'Aura Ambient Light', category: 'LIVING', price: 245.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-01T08:00:00Z', options: ['Standard', 'Large'], images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 2, name: 'Sonic Artistry Gen 2', category: 'AUDIO', price: 499.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-03T10:30:00Z', options: ['Matte Black', 'Lunar White', 'Midnight Blue'], images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 3, name: 'Vantage Focus II', category: 'CREATIVE', price: 120.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-05T14:00:00Z', options: [], images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 4, name: 'Lunar Ceramic Chrono', category: 'LUXURY', price: 345.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-07T09:00:00Z', options: [], images: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 5, name: 'Lunar Ceramic Timepiece', category: 'ACCESSORIES', price: 345.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-08T11:00:00Z', options: [], images: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 6, name: 'Sonic Studio Pro 4', category: 'AUDIO', price: 299.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-09T13:45:00Z', options: ['Matte Black', 'Lunar White', 'Midnight Blue'], images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 7, name: 'Retrospect 35mm Lens', category: 'OPTICS', price: 510.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-11T08:20:00Z', options: [], images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 8, name: 'Azure Eau de Parfum', category: 'FRAGRANCE', price: 125.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-12T16:00:00Z', options: [], images: ['https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 9, name: 'Velocity Elite X1', category: 'PERFORMANCE', price: 189.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: 'BEST SELLER', createdAt: '2024-06-10T07:00:00Z', options: ['US 7', 'US 8', 'US 9', 'US 10'], images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 10, name: 'Matte Black Tumbler', category: 'LIFESTYLE', price: 58.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-13T09:00:00Z', options: [], images: ['https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 11, name: 'Heritage Canvas Tote', category: 'FASHION', price: 89.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-14T11:30:00Z', options: ['US 7', 'US 8', 'US 9', 'US 10'], images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 12, name: 'Drift Wireless Speaker', category: 'AUDIO', price: 219.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-15T08:00:00Z', options: ['Matte Black', 'Lunar White', 'Midnight Blue'], images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 13, name: 'Obsidian Desk Lamp', category: 'LIVING', price: 175.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-16T10:00:00Z', options: ['Standard', 'Large'], images: ['https://images.unsplash.com/photo-1495433324511-bf8e92934d90?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 14, name: 'Alpine Snow Boots', category: 'FASHION', price: 320.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-17T07:30:00Z', options: ['US 7', 'US 8', 'US 9', 'US 10'], images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 15, name: 'Prism Glass Carafe', category: 'LIVING', price: 66.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-18T13:00:00Z', options: ['Standard', 'Large'], images: ['https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 16, name: 'Studio Monitor Pro', category: 'AUDIO', price: 780.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-19T15:00:00Z', options: ['Matte Black', 'Lunar White', 'Midnight Blue'], images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 17, name: 'Hammered Copper Mug', category: 'LIFESTYLE', price: 45.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-20T09:45:00Z', options: [], images: ['https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 18, name: 'Carbon Fibre Wallet', category: 'ACCESSORIES', price: 95.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-21T08:00:00Z', options: [], images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 19, name: 'Minimalist Desk Pad', category: 'WORKSPACE', price: 35.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-22T10:00:00Z', options: [], images: ['https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 20, name: 'Ergonomic Task Chair', category: 'FURNITURE', price: 450.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-23T09:00:00Z', options: ['Standard', 'Large'], images: ['https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 21, name: 'Smart Thermostat', category: 'HOME', price: 199.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-24T14:30:00Z', options: ['Standard', 'Large'], images: ['https://images.unsplash.com/photo-1563298723-dcfebaa392e3?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 22, name: 'Mechanical Keyboard', category: 'ELECTRONICS', price: 150.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-25T11:15:00Z', options: ['Matte Black', 'Lunar White', 'Midnight Blue'], images: ['https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 23, name: 'Wireless Charging Pad', category: 'ACCESSORIES', price: 45.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-26T16:45:00Z', options: [], images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 24, name: 'Premium Yoga Mat', category: 'WELLNESS', price: 85.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-27T08:20:00Z', options: [], images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 25, name: 'Ceramic Pour-Over Set', category: 'KITCHEN', price: 65.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-28T07:10:00Z', options: [], images: ['https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 26, name: 'Noise-Cancelling Earbuds', category: 'AUDIO', price: 249.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-29T13:00:00Z', options: ['Matte Black', 'Lunar White', 'Midnight Blue'], images: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 27, name: 'Linen Throw Blanket', category: 'HOME', price: 110.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-06-30T10:00:00Z', options: ['Standard', 'Large'], images: ['https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 28, name: 'Portable Power Bank', category: 'ACCESSORIES', price: 55.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-07-01T09:30:00Z', options: [], images: ['https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 29, name: 'Smart Watch', category: 'ELECTRONICS', price: 320.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-07-02T15:45:00Z', options: ['Matte Black', 'Lunar White', 'Midnight Blue'], images: ['https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
  { id: 30, name: 'Leather Messenger Bag', category: 'FASHION', price: 210.00, description: 'Designed for the modern sanctuary, this piece combines sculptural precision with unparalleled comfort.', badge: null, createdAt: '2024-07-03T11:20:00Z', options: ['US 7', 'US 8', 'US 9', 'US 10'], images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80'] },
];

async function seed() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 3306,
    database: process.env.DB_NAME || 'shopter_db',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
  });

  try {
    console.log('🌱 Starting seed...\n');

    // --- Users ---
    console.log('👤 Seeding users...');
    await conn.query('DELETE FROM users');
    for (const u of USERS) {
      const hash = await bcrypt.hash(u.password, SALT_ROUNDS);
      await conn.query(
        'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
        [u.name, u.email, hash]
      );
      console.log(`   ✅ ${u.email}`);
    }

    // --- Products ---
    console.log('\n📦 Seeding products...');
    await conn.query('SET FOREIGN_KEY_CHECKS = 0');
    await conn.query('TRUNCATE TABLE product_options');
    await conn.query('TRUNCATE TABLE product_images');
    await conn.query('TRUNCATE TABLE products');
    await conn.query('SET FOREIGN_KEY_CHECKS = 1');

    for (const p of PRODUCTS) {
      await conn.query(
        `INSERT INTO products (id, name, category, price, description, badge, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [p.id, p.name, p.category, p.price, p.description, p.badge, new Date(p.createdAt)]
      );

      // Images
      for (let i = 0; i < p.images.length; i++) {
        await conn.query(
          'INSERT INTO product_images (product_id, url, sort_order) VALUES (?, ?, ?)',
          [p.id, p.images[i], i]
        );
      }

      // Options
      for (let i = 0; i < p.options.length; i++) {
        await conn.query(
          'INSERT INTO product_options (product_id, option_value, sort_order) VALUES (?, ?, ?)',
          [p.id, p.options[i], i]
        );
      }

      console.log(`   ✅ [${p.id}] ${p.name}`);
    }

    console.log('\n🎉 Seed completed successfully!');
    console.log('   Demo login: demo@shopter.com / demo1234');
    console.log('   Admin login: admin@shopter.com / admin123');
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  } finally {
    await conn.end();
  }
}

seed();
