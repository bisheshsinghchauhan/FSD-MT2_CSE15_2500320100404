
const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/ecommerce");

// MODULE 1: PRODUCT MANAGEMENT
const Product = mongoose.model("Product", {
    productName: String, category: String, price: Number,
    stock: Number, description: String,
    createdAt: { type: Date, default: Date.now }
});

app.post("/products", async (req, res) =>
    res.status(201).send(await Product.create(req.body)));

app.get("/products", async (req, res) =>
    res.send(await Product.find()));

app.put("/products/:id", async (req, res) =>
    res.send(await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })));

app.delete("/products/:id", async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

// MODULE 2: SHOPPING CART
const Cart = mongoose.model("Cart", {
    username: String, productId: String, quantity: Number,
    addedAt: { type: Date, default: Date.now }
});

app.post("/cart", async (req, res) =>
    res.status(201).send(await Cart.create(req.body)));

app.get("/cart", async (req, res) =>
    res.send(await Cart.find()));

app.put("/cart/:id", async (req, res) =>
    res.send(await Cart.findByIdAndUpdate(req.params.id, req.body, { new: true })));

app.delete("/cart/:id", async (req, res) => {
    await Cart.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

// MODULE 3: ORDER MANAGEMENT
const Order = mongoose.model("Order", {
    username: String, products: [String], totalAmount: Number,
    orderStatus: String, orderDate: { type: Date, default: Date.now }
});

app.post("/orders", async (req, res) =>
    res.status(201).send(await Order.create(req.body)));

app.get("/orders", async (req, res) =>
    res.send(await Order.find()));

app.put("/orders/:id", async (req, res) =>
    res.send(await Order.findByIdAndUpdate(req.params.id, req.body, { new: true })));

// MODULE 4: API QUALITY AND TESTING
app.get("/test200", (req, res) => res.status(200).send("OK"));
app.post("/test201", (req, res) => res.status(201).send("Created"));
app.get("/test400", (req, res) => res.status(400).send("Bad Request"));
app.get("/test404", (req, res) => res.status(404).send("Not Found"));

app.get("/test500", (req, res) => res.status(500).send("Server Error"));

app.use((err, req, res, next) =>
    res.status(500).send("Internal Server Error"));

app.listen(3000, () => console.log("Server running"));
