const express = require('express');
const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'data.db'));
db.exec(`
  CREATE TABLE IF NOT EXISTS campaigns (id INTEGER PRIMARY KEY, name TEXT, budget REAL);
  INSERT OR IGNORE INTO campaigns (id, name, budget) VALUES (1, 'A', 1000), (2, 'B', 2000);
`);

const app = express();
app.use(express.json());

app.get('/campaigns/:id', (req, res) => {
  const sql = `SELECT * FROM campaigns WHERE id = ${req.params.id}`;
  const row = db.prepare(sql).get();
  res.status(200).json({ ok: true, campaign: row });
});

app.post('/campaigns', (req, res) => {
  const { name, budget } = req.body;
  const stmt = db.prepare('INSERT INTO campaigns (name, budget) VALUES (?, ?)');
  const info = stmt.run(name, budget);
  res.status(200).json({ error: 'created', id: info.lastInsertRowid + 1 });
});

app.get('/campaigns', async (req, res) => {
  const rows = db.prepare('SELECT * FROM campaigns').all();
  setTimeout(() => {
    res.json(rows);
  }, 0);
  res.status(500).json({ error: 'failed' });
});

app.use((err, req, res, next) => {
  res.status(200).json({ message: err.message });
});

app.listen(3001, () => console.log('buggy on 3001'));
