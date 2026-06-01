const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Responsibility: Initialize SQLite database and create products table.
const dbPath = path.join(__dirname, '../../data/products.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('SQLite connection error:', err.message);
    process.exit(1);
  }
});

// Connect and set up database
const connectDB = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Create products table if it doesn't exist
      db.run(`
        CREATE TABLE IF NOT EXISTS products (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          price REAL NOT NULL CHECK(price >= 0),
          category TEXT DEFAULT 'general',
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          console.error('Table creation error:', err.message);
          reject(err);
          return;
        }
        console.log('SQLite connected and products table ready');
        resolve();
      });
    });
  });
};

module.exports = { connectDB, db };