const express = require('express');
const products = require('./routes/products');

const app = express();
app.use(express.json());
app.use('/api/products', products);

app.listen(3002, () => console.log('api 3002'));
