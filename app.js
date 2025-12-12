import express from "express";
import cors from "cors";

const app = express();
const port = 3000;


app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

app.use('/images', express.static('./'));

const products = [
  {
    id: 1,
    name: "keyboard",
    price: 1000,
    description: "Best Budget Office/Productivity Keyboard ",
    image: "keyboard.jpg"
  },
  {
    id: 2,
    name: "Headphones",
    price: 50,
    description: "Wireless headphones",
    image: "headphones.jpg"
  },
  {
    id: 3,
    name: "phone",
    price: 700,
    description: "gaming phone",
    image: "phone.jpg"
  },
  {
    id: 4,
    name: "mouse",
    price: 300,
    description: "computer mouse",
    image: "mouse.jpg"
  }
];

let total_number = 0;
let cart = []
let cart_products;

app.get('/api/products', (_, res) => {
  res.json(products);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

app.post('/api/submit-order', (req, res) => {
  cart_products = req.body;
  total_number = 0;
  cart = [];
  res.json({"message": "Your item will be delivered soon."});
});

app.post('/api/select-product', (req, res) => {
  const { id } = req.body;
  if (!id) {
    return res.status(400).json({ error: "Product ID required" });
  }
  
  const item = cart.find(p => p.id === id);
  if (item) {
    item.quantity++;
  } else {
    const product = products.find(p => p.id === id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      description: product.description,
      image: product.image,
      quantity: 1
    });
  }
  
  ++total_number;
  res.status(201).json({ message: `Product ${id} added to cart` });
});

app.get('/api/selected-product', (_, res) => {
  res.json(cart);
});

app.get('/api/selected-products-number', (_, res) => {
  res.json({number: total_number});
});
