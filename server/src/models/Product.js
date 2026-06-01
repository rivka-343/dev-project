const { db } = require('../config/db');

// Responsibility: SQLite Product helpers — wrap database operations with promises.

const Product = {
  findAll: () => {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM products ORDER BY id DESC', (err, rows) => {
        if (err) reject(err);
        resolve(rows || []);
      });
    });
  },

  findById: (id) => {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        resolve(row);
      });
    });
  },

  create: (name, price, category) => {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO products (name, price, category) VALUES (?, ?, ?)',
        [name, price, category || 'general'],
        function (err) {
          if (err) {
            reject(err);
            return;
          }
          Product.findById(this.lastID).then(resolve).catch(reject);
        }
      );
    });
  },

  update: (id, name, price, category) => {
    return new Promise((resolve, reject) => {
      db.run(
        'UPDATE products SET name = ?, price = ?, category = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
        [name, price, category || 'general', id],
        (err) => {
          if (err) {
            reject(err);
            return;
          }
          Product.findById(id).then(resolve).catch(reject);
        }
      );
    });
  },

  delete: (id) => {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM products WHERE id = ?', [id], function (err) {
        if (err) {
          reject(err);
          return;
        }
        resolve(this.changes > 0);
      });
    });
  }
};

module.exports = Product;