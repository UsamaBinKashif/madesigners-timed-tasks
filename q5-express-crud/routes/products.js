const express = require('express');
const router = express.Router();

let seq = 1;
const store = new Map();

router.get('/', (req, res) => {
  res.json([...store.values()]);
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const row = store.get(id);
  if (!row) return res.status(404).json({ error: 'not found' });
  res.json(row);
});

router.post('/', (req, res) => {
  const { name, price } = req.body;
  if (typeof name !== 'string' || typeof price !== 'number') {
    return res.status(400).json({ error: 'name string and price number required' });
  }
  const id = seq++;
  const row = { id, name, price };
  store.set(id, row);
  res.status(201).json(row);
});

router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const prev = store.get(id);
  if (!prev) return res.status(404).json({ error: 'not found' });
  const { name, price } = req.body;
  const next = {
    id,
    name: typeof name === 'string' ? name : prev.name,
    price: typeof price === 'number' ? price : prev.price,
  };
  store.set(id, next);
  res.json(next);
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!store.has(id)) return res.status(404).json({ error: 'not found' });
  store.delete(id);
  res.status(204).end();
});

module.exports = router;
