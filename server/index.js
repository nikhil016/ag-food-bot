const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let nextId = 11;
const products = [
  { id: 1,  name: 'Margherita Pizza', price: 299, image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400' },
  { id: 2,  name: 'Veg Burger',       price: 149, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
  { id: 3,  name: 'Paneer Tikka',     price: 249, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400' },
  { id: 4,  name: 'Chicken Biryani',  price: 329, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400' },
  { id: 5,  name: 'Masala Dosa',      price: 129, image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400' },
  { id: 6,  name: 'Pasta Alfredo',    price: 279, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400' },
  { id: 7,  name: 'Chocolate Cake',   price: 199, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400' },
  { id: 8,  name: 'Cold Coffee',      price: 99,  image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400' },
  { id: 9,  name: 'French Fries',     price: 119, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400' },
  { id: 10, name: 'Veg Thali',        price: 229, image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400' },
];

app.get('/api/products', (_req, res) => res.json(products));

app.post('/api/products', (req, res) => {
  const { name, price, image } = req.body ?? {};
  if (!name || typeof price !== 'number' || !image) {
    return res.status(400).json({ error: 'name, price (number), image required' });
  }
  const product = { id: nextId++, name, price, image };
  products.push(product);
  res.status(201).json(product);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`API ready -> http://localhost:${PORT}/api/products`));
