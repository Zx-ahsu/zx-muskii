const express = require("express");
const { v4: uuidv4 } = require("uuid");
const db = require("../db");

const router = express.Router();

// Create order
router.post("/", (req, res) => {
  const {
    customer_name,
    customer_email,
    customer_phone,
    shipping_address,
    shipping_city,
    shipping_state,
    shipping_zip,
    shipping_country,
    items,
    payment_intent_id,
  } = req.body;

  if (!customer_name || !customer_email || !shipping_address || !shipping_city || !shipping_zip || !items?.length) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const orderId = uuidv4();

  // Calculate totals
  let subtotal = 0;
  const orderItems = items.map((item) => {
    const product = db.prepare("SELECT * FROM products WHERE id = ?").get(item.productId);
    if (!product) throw new Error(`Product ${item.productId} not found`);
    subtotal += product.price * item.quantity;
    return {
      order_id: orderId,
      product_id: product.id,
      product_name: product.name,
      quantity: item.quantity,
      price: product.price,
    };
  });

  subtotal = Math.round(subtotal * 100) / 100;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const shipping_cost = subtotal >= 50 ? 0 : 5.99;
  const total = Math.round((subtotal + tax + shipping_cost) * 100) / 100;

  const insertOrder = db.prepare(`
    INSERT INTO orders (id, customer_name, customer_email, customer_phone, shipping_address,
      shipping_city, shipping_state, shipping_zip, shipping_country, subtotal, tax,
      shipping_cost, total, payment_intent_id, payment_status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertItem = db.prepare(`
    INSERT INTO order_items (order_id, product_id, product_name, quantity, price)
    VALUES (?, ?, ?, ?, ?)
  `);

  const createOrder = db.transaction(() => {
    insertOrder.run(
      orderId, customer_name, customer_email, customer_phone || null,
      shipping_address, shipping_city, shipping_state || null,
      shipping_zip, shipping_country || "US",
      subtotal, tax, shipping_cost, total,
      payment_intent_id || null,
      payment_intent_id ? "paid" : "pending"
    );

    for (const item of orderItems) {
      insertItem.run(item.order_id, item.product_id, item.product_name, item.quantity, item.price);
    }
  });

  createOrder();

  res.status(201).json({
    orderId,
    subtotal,
    tax,
    shipping_cost,
    total,
    payment_status: payment_intent_id ? "paid" : "pending",
  });
});

// Get order by ID
router.get("/:id", (req, res) => {
  const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(req.params.id);
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }

  const items = db.prepare("SELECT * FROM order_items WHERE order_id = ?").all(order.id);
  res.json({ ...order, items });
});

module.exports = router;
