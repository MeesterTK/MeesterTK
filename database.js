const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./backend/purchases.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS purchases (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      phone TEXT,
      tickets INTEGER,
      qr_code TEXT,
      paid INTEGER DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

module.exports = db;