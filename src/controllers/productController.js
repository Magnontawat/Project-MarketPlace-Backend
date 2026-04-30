const pool = require('../config/db');

// ── Helper: attach images & options to a product row ───
async function attachDetails(product) {
  const [images] = await pool.query(
    'SELECT url FROM product_images WHERE product_id = ? ORDER BY sort_order ASC',
    [product.id]
  );
  const [options] = await pool.query(
    'SELECT option_value FROM product_options WHERE product_id = ? ORDER BY sort_order ASC',
    [product.id]
  );
  return {
    ...product,
    image:   images[0]?.url || null,
    images:  images.map(r => r.url),
    options: options.map(r => r.option_value),
  };
}

// ── GET /api/products ───────────────────────────────────
exports.getAllProducts = async (req, res, next) => {
  try {
    const { category, sort = 'newest', limit = 30, offset = 0 } = req.query;

    const validSorts = { newest: 'created_at DESC', price_asc: 'price ASC', price_desc: 'price DESC' };
    const orderBy = validSorts[sort] || 'created_at DESC';

    const conditions = [];
    const params     = [];
    if (category) { conditions.push('category = ?'); params.push(category); }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    const [products] = await pool.query(
      `SELECT * FROM products ${where} ORDER BY ${orderBy} LIMIT ? OFFSET ?`,
      [...params, parseInt(limit), parseInt(offset)]
    );

    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM products ${where}`, params
    );

    const data = await Promise.all(products.map(attachDetails));

    res.json({ success: true, total, limit: parseInt(limit), offset: parseInt(offset), products: data });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/products/new-arrivals ──────────────────────
exports.getNewArrivals = async (req, res, next) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 4, 20);
    const [products] = await pool.query(
      'SELECT * FROM products ORDER BY created_at DESC LIMIT ?', [limit]
    );
    const data = await Promise.all(products.map(attachDetails));
    res.json({ success: true, products: data });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/products/suggested ────────────────────────
exports.getSuggested = async (req, res, next) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 12, 30);
    const [products] = await pool.query(
      'SELECT * FROM products ORDER BY created_at DESC LIMIT ?', [limit]
    );
    const data = await Promise.all(products.map(attachDetails));
    res.json({ success: true, products: data });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/products/:id ───────────────────────────────
exports.getProductById = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    const product = await attachDetails(rows[0]);
    res.json({ success: true, product });
  } catch (err) {
    next(err);
  }
};
