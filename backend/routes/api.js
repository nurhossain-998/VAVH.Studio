const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { auth, adminAuth } = require('../middleware/auth');

// === ORDERS ===
// Place order
router.post('/orders', auth, async (req, res) => {
  try {
    const { items, shipping_address, payment_method = 'cod', notes } = req.body;
    if (!items || !items.length) return res.status(400).json({ error: 'Cart is empty' });

    let subtotal = 0;
    for (const item of items) subtotal += item.price * item.quantity;
    const shipping = subtotal >= 3000 ? 0 : 120;
    const total = subtotal + shipping;
    const order_number = 'VAVH-' + Date.now();

    const [order] = await pool.execute(
      'INSERT INTO orders (user_id, order_number, subtotal, shipping, total, shipping_address, payment_method, notes) VALUES (?,?,?,?,?,?,?,?)',
      [req.user.id, order_number, subtotal, shipping, total, JSON.stringify(shipping_address), payment_method, notes || null]
    );

    for (const item of items) {
      await pool.execute(
        'INSERT INTO order_items (order_id, product_id, product_name, product_image, price, quantity, total) VALUES (?,?,?,?,?,?,?)',
        [order[0].insertId, item.product_id, item.name, item.image, item.price, item.quantity, item.price * item.quantity]
      );
    }
    res.status(201).json({ message: 'Order placed successfully', order_number, total });
  } catch (err) {
    res.status(500).json({ error: 'Failed to place order' });
  }
});

// Get user orders
router.get('/orders', auth, async (req, res) => {
  try {
    const [orders] = await pool.execute(
      'SELECT o.*, (SELECT JSON_ARRAYAGG(JSON_OBJECT("name",oi.product_name,"qty",oi.quantity,"price",oi.price,"image",oi.product_image)) FROM order_items oi WHERE oi.order_id = o.id) as items FROM orders o WHERE o.user_id = ? ORDER BY o.created_at DESC',
      [req.user.id]
    );
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// === WISHLIST ===
router.get('/wishlist', auth, async (req, res) => {
  try {
    const [items] = await pool.execute(
      'SELECT p.*, c.name as category_name FROM wishlists w JOIN products p ON w.product_id = p.id LEFT JOIN categories c ON p.category_id = c.id WHERE w.user_id = ?',
      [req.user.id]
    );
    res.json({ wishlist: items });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch wishlist' });
  }
});

router.post('/wishlist/:productId', auth, async (req, res) => {
  try {
    const [existing] = await pool.execute('SELECT id FROM wishlists WHERE user_id = ? AND product_id = ?', [req.user.id, req.params.productId]);
    if (existing.length) {
      await pool.execute('DELETE FROM wishlists WHERE user_id = ? AND product_id = ?', [req.user.id, req.params.productId]);
      return res.json({ message: 'Removed from wishlist', added: false });
    }
    await pool.execute('INSERT INTO wishlists (user_id, product_id) VALUES (?,?)', [req.user.id, req.params.productId]);
    res.json({ message: 'Added to wishlist', added: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update wishlist' });
  }
});

// === SERVICES ===
router.get('/services', async (req, res) => {
  try {
    const [services] = await pool.execute('SELECT * FROM services WHERE is_active = 1');
    res.json({ services });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

router.get('/services/:slug', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM services WHERE slug = ? AND is_active = 1', [req.params.slug]);
    if (!rows.length) return res.status(404).json({ error: 'Service not found' });
    res.json({ service: rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch service' });
  }
});

// === TESTIMONIALS ===
router.get('/testimonials', async (req, res) => {
  try {
    const [testimonials] = await pool.execute('SELECT * FROM testimonials WHERE is_approved = 1 ORDER BY created_at DESC');
    res.json({ testimonials });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

// === ADMIN ROUTES ===
router.get('/admin/stats', adminAuth, async (req, res) => {
  try {
    const [[{ total_orders }]] = await pool.execute('SELECT COUNT(*) as total_orders FROM orders');
    const [[{ total_users }]] = await pool.execute('SELECT COUNT(*) as total_users FROM users WHERE role = "user"');
    const [[{ total_products }]] = await pool.execute('SELECT COUNT(*) as total_products FROM products WHERE is_active = 1');
    const [[{ total_revenue }]] = await pool.execute('SELECT COALESCE(SUM(total),0) as total_revenue FROM orders WHERE status != "cancelled"');
    const [recent_orders] = await pool.execute('SELECT o.*, u.name as user_name FROM orders o LEFT JOIN users u ON o.user_id = u.id ORDER BY o.created_at DESC LIMIT 5');
    res.json({ stats: { total_orders, total_users, total_products, total_revenue }, recent_orders });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

router.get('/admin/orders', adminAuth, async (req, res) => {
  try {
    const [orders] = await pool.execute(
      'SELECT o.*, u.name as user_name, u.email as user_email FROM orders o LEFT JOIN users u ON o.user_id = u.id ORDER BY o.created_at DESC'
    );
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

router.put('/admin/orders/:id/status', adminAuth, async (req, res) => {
  try {
    const { status } = req.body;
    await pool.execute('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ message: 'Order status updated' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update order' });
  }
});

router.get('/admin/users', adminAuth, async (req, res) => {
  try {
    const [users] = await pool.execute('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC');
    res.json({ users });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

module.exports = router;
