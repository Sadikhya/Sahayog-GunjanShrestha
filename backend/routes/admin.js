const express = require('express');
const db = require('../db');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(verifyToken, isAdmin);

// GET all users
router.get('/users', (req, res) => {
  const sql = `SELECT id, name, email, dob, google_id, is_admin FROM users`;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json({ users: rows });
  });
});

// UPDATE user
router.put('/users/:id', (req, res) => {
  const { id } = req.params;
  const { name, email, is_admin } = req.body;
  const sql = `UPDATE users SET name = ?, email = ?, is_admin = ? WHERE id = ?`;
  db.run(sql, [name, email, is_admin ? 1 : 0, id], function(err) {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (this.changes === 0) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User updated successfully' });
  });
});

// DELETE user
router.delete('/users/:id', (req, res) => {
  const { id } = req.params;
  const sql = `DELETE FROM users WHERE id = ?`;
  db.run(sql, [id], function(err) {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (this.changes === 0) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  });
});

// GET all donations
router.get('/donations', (req, res) => {
  const sql = `SELECT * FROM donations ORDER BY created_at DESC`;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json({ donations: rows });
  });
});

// UPDATE donation
router.put('/donations/:id', (req, res) => {
  const { id } = req.params;
  const { name, address } = req.body;
  const sql = `UPDATE donations SET name = ?, address = ? WHERE id = ?`;
  db.run(sql, [name, address, id], function(err) {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (this.changes === 0) return res.status(404).json({ error: 'Donation not found' });
    res.json({ message: 'Donation updated successfully' });
  });
});

// DELETE donation
router.delete('/donations/:id', (req, res) => {
  const { id } = req.params;
  const sql = `DELETE FROM donations WHERE id = ?`;
  db.run(sql, [id], function(err) {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (this.changes === 0) return res.status(404).json({ error: 'Donation not found' });
    res.json({ message: 'Donation deleted successfully' });
  });
});

// UPDATE site settings
router.put('/settings', (req, res) => {
  const settings = req.body;
  const keys = Object.keys(settings);
  if (keys.length === 0) return res.json({ message: 'No settings to update' });
  
  let completed = 0;
  keys.forEach(k => {
    db.run(`UPDATE site_settings SET value = ? WHERE key = ?`, [settings[k], k], (err) => {
      completed++;
      if (completed === keys.length) {
        res.json({ message: 'Settings updated successfully' });
      }
    });
  });
});

module.exports = router;
