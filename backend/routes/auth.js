const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_key';

// 1. Signup Route
router.post('/signup', async (req, res) => {
  const { name, email, password, dob } = req.body;
  if (!name || !email || !password || !dob) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    const sql = `INSERT INTO users (name, email, password_hash, dob) VALUES (?, ?, ?, ?)`;
    db.run(sql, [name, email, password_hash, dob], function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ error: 'Email already exists.' });
        }
        return res.status(500).json({ error: 'Database error.' });
      }
      
      const token = jwt.sign({ id: this.lastID, email, isAdmin: 0 }, JWT_SECRET, { expiresIn: '24h' });
      res.status(201).json({ message: 'User created successfully', token, user: { id: this.lastID, name: name, email, isAdmin: 0 }});
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// 2. Login Route
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const sql = `SELECT * FROM users WHERE email = ?`;
  db.get(sql, [email], async (err, user) => {
    if (err) return res.status(500).json({ error: 'Database error.' });
    if (!user) return res.status(404).json({ error: 'No user found, Signup' });
    if (!user.password_hash) return res.status(400).json({ error: 'Please login using Google.' });

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) return res.status(400).json({ error: 'Invalid Password' });

    const token = jwt.sign({ id: user.id, email: user.email, isAdmin: user.is_admin || 0 }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ message: 'Logged in successfully', token, user: { id: user.id, name: user.name, email: user.email, isAdmin: user.is_admin || 0 }});
  });
});

// 3. Google Login Route
router.post('/google', (req, res) => {
  const { name, email, googleId } = req.body;
  
  if (!email || !googleId) {
    return res.status(400).json({ error: 'Missing required Google profile data.' });
  }

  const checkSql = `SELECT * FROM users WHERE email = ?`;
  db.get(checkSql, [email], (err, user) => {
    if (err) return res.status(500).json({ error: 'Database error.' });
    
    if (user) {
      if (!user.google_id) {
        db.run(`UPDATE users SET google_id = ? WHERE id = ?`, [googleId, user.id]);
      }
      const token = jwt.sign({ id: user.id, email: user.email, isAdmin: user.is_admin || 0 }, JWT_SECRET, { expiresIn: '24h' });
      return res.json({ message: 'Google login successful', token, user: { id: user.id, name: user.name, email: user.email, isAdmin: user.is_admin || 0 }});
    } else {
      const insertSql = `INSERT INTO users (name, email, google_id) VALUES (?, ?, ?)`;
      db.run(insertSql, [name, email, googleId], function(err) {
        if (err) return res.status(500).json({ error: 'Database error.' });
        
        const token = jwt.sign({ id: this.lastID, email, isAdmin: 0 }, JWT_SECRET, { expiresIn: '24h' });
        res.status(201).json({ message: 'Google signup successful', token, user: { id: this.lastID, name, email, isAdmin: 0 }});
      });
    }
  });
});

module.exports = router;
