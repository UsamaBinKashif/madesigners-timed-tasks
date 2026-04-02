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
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'invalid id' });
  }
  const row = db.prepare('SELECT * FROM campaigns WHERE id = ?').get(id);
  if (!row) {
    return res.status(404).json({ error: 'not found' });
  }
  res.json({ ok: true, campaign: row });
});

app.post('/campaigns', (req, res) => {
  const { name, budget } = req.body;
  if (typeof name !== 'string' || typeof budget !== 'number') {
    return res.status(400).json({ error: 'invalid body' });
  }
  const info = db.prepare('INSERT INTO campaigns (name, budget) VALUES (?, ?)').run(name, budget);
  res.status(201).json({ id: info.lastInsertRowid, name, budget });
});

app.get('/campaigns', (req, res) => {
  const rows = db.prepare('SELECT * FROM campaigns').all();
  res.json(rows);
});

app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message });
});

app.listen(3001, () => console.log('fixed on 3001'));
