const express = require('express');
const db = require('../db');
const router = express.Router();

router.get('/', (req, res) => {
  const sql = `SELECT * FROM donations ORDER BY created_at DESC LIMIT 10`;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json({ donations: rows });
  });
});

router.post('/', (req, res) => {
  const { name, address, amount, currency } = req.body;

  if (!name || !address || !amount || !currency) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const sql = `INSERT INTO donations (name, address, amount, currency) VALUES (?, ?, ?, ?)`;
  db.run(sql, [name, address, amount, currency], function (err) {
    if (err) return res.status(500).json({ error: 'Failed to save donation' });
    res.status(201).json({ message: 'Donation saved successfully', id: this.lastID });
  });
});

module.exports = router;
