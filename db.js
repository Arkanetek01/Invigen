const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, 'inventory.db');
let db;

function init() {
  db = new sqlite3.Database(dbPath);
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL
    )`);
  });
}

function getItems() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM items', (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

function addItem(item) {
  return new Promise((resolve, reject) => {
    const stmt = db.prepare('INSERT INTO items (name, quantity, price) VALUES (?, ?, ?)');
    stmt.run(item.name, item.quantity, item.price, function(err) {
      if (err) reject(err);
      else resolve({ id: this.lastID });
    });
  });
}

function updateItem(item) {
  return new Promise((resolve, reject) => {
    const stmt = db.prepare('UPDATE items SET name=?, quantity=?, price=? WHERE id=?');
    stmt.run(item.name, item.quantity, item.price, item.id, function(err) {
      if (err) reject(err);
      else resolve(true);
    });
  });
}

function deleteItem(id) {
  return new Promise((resolve, reject) => {
    const stmt = db.prepare('DELETE FROM items WHERE id=?');
    stmt.run(id, function(err) {
      if (err) reject(err);
      else resolve(true);
    });
  });
}

module.exports = { init, getItems, addItem, updateItem, deleteItem };