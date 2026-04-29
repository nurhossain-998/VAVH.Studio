const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { adminAuth } = require('../middleware/auth');

// Get all products with filters
router.get('/', async (req, res) => {
  try {
    const { category, search, featured, sort = 'created_at', order = 'DESC', page = 1, limit = 12 } = req.query;
    let query = `SELECT p.*, c.name as category_name, c.slug as category_slug 
                 FROM products p LEFT JOIN categories c ON p.category_id = c.id 
                 WHERE p.is_active = 1`;
    const params = [];

    if (category) { query += ' AND c.slug = ?'; params.push(category); }
    if (featured) { query += ' AND p.is_featured = 1'; }
    if (search) { query += ' AND (p.name LIKE ? OR p.description LIKE ?)'; params.push(`%${search}%`, `%${search}%`); }

    const validSorts = { price_asc: 'p.price ASC', price_desc: 'p.price DESC', newest: 'p.created_at DESC', rating: 'p.rating DESC', name: 'p.name ASC' };
    query += ` ORDER BY ${validSorts[sort] || 'p.created_at DESC'}`;

    const offset = (parseInt(page) - 1) * parseInt(limit);
    query += ` LIMIT ${parseInt(limit)} OFFSET ${offset}`;

    const [products] = await pool.execute(query, params);
    res.json({ products, page: parseInt(page), limit: parseInt(limit) });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Get categories
router.get('/categories', async (req, res) => {
  try {
    const [categories] = await pool.execute('SELECT * FROM categories ORDER BY name');
    res.json({ categories });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// Get single product
router.get('/:slug', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM products p LEFT JOIN categories c ON p.category_id = c.id 
       WHERE p.slug = ? AND p.is_active = 1`, [req.params.slug]
    );
    if (!rows.length) return res.status(404).json({ error: 'Product not found' });

    const [reviews] = await pool.execute(
      `SELECT r.*, u.name as user_name FROM reviews r LEFT JOIN users u ON r.user_id = u.id 
       WHERE r.product_id = ? AND r.is_approved = 1 ORDER BY r.created_at DESC LIMIT 10`, [rows[0].id]
    );
    res.json({ product: rows[0], reviews });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Admin: Create product
router.post('/', adminAuth, async (req, res) => {
  try {
    const { name, description, price, original_price, category_id, image, stock, is_featured } = req.body;
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const [result] = await pool.execute(
      'INSERT INTO products (name, slug, description, price, original_price, category_id, image, stock, is_featured) VALUES (?,?,?,?,?,?,?,?,?)',
      [name, slug, description, price, original_price || null, category_id, image, stock || 0, is_featured || 0]
    );
    res.status(201).json({ message: 'Product created', id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// Admin: Update product
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const { name, description, price, original_price, category_id, image, stock, is_featured, is_active } = req.body;
    await pool.execute(
      'UPDATE products SET name=?, description=?, price=?, original_price=?, category_id=?, image=?, stock=?, is_featured=?, is_active=? WHERE id=?',
      [name, description, price, original_price || null, category_id, image, stock, is_featured || 0, is_active !== undefined ? is_active : 1, req.params.id]
    );
    res.json({ message: 'Product updated' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// Admin: Delete product
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    await pool.execute('UPDATE products SET is_active = 0 WHERE id = ?', [req.params.id]);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

module.exports = router;
