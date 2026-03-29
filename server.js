const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
app.use(bodyParser.json());
app.use(express.static('public'));

// MongoDB connection
mongoose.connect('mongodb://mongo:27017/storeDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Schema
const Order = mongoose.model('Order', {
  name: String,
  product: String
});

// API to save order
app.post('/order', async (req, res) => {
  const { name, product } = req.body;
  const order = new Order({ name, product });
  await order.save();
  res.send("Order saved");
});

// API to get orders
app.get('/orders', async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

app.listen(5000, () => console.log("Server running on port 5000"));