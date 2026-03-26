const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    // Create users table
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT,
      dob TEXT,
      google_id TEXT,
      is_admin BOOLEAN DEFAULT 0
    )`, (err) => {
      if (err) {
        console.error('Error creating users table', err.message);
      } else {
        // Fallback for existing database: try adding is_admin column
        db.run(`ALTER TABLE users ADD COLUMN is_admin BOOLEAN DEFAULT 0`, (alterErr) => {
          // It's expected to fail if the column already exists
        });

        // Insert default admin user if not exists
        const bcrypt = require('bcrypt');
        bcrypt.hash('admin123', 10, (hashErr, hash) => {
          if (!hashErr && hash) {
            db.run(`INSERT OR IGNORE INTO users (name, email, password_hash, is_admin) VALUES ('Admin', 'admin@sahayog.com', ?, 1)`, [hash]);
          }
        });
      }
    });

    db.run(`CREATE TABLE IF NOT EXISTS donations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      address TEXT NOT NULL,
      amount TEXT NOT NULL,
      currency TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
      if (err) {
        console.error('Error creating donations table', err.message);
      }
    });

    db.run(`CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )`, (err) => {
      if (err) {
        console.error('Error creating site_settings table', err.message);
      } else {
        const defaultSettings = [
          ['lives_reached', '12,500+'],
          ['total_raised', '$245,000'],
          ['active_volunteers', '340'],
          ['projects_completed', '42']
        ];
        defaultSettings.forEach(([k, v]) => {
          db.run(`INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)`, [k, v]);
        });
      }
    });
  }
});

module.exports = db;
