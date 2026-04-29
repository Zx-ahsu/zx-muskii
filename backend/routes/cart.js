const express = require("express");
const db = require("../db");

const router = express.Router();

// In-memory cart store (keyed by session ID)
const carts = new Map();

function getCart(sessionId) {
  if (!carts.has(sessionId)) {
    carts.set(sessionId, []);
  }
  return carts.get(sessionId);
}

// Get cart
router.get("/:sessionId", (req, res) => {
  const cart = getCart(req.params.sessionId);
  const enriched = cart.map((item) => {
    const product = db.prepare("SELECT * FROM products WHERE id = ?").get(item.productId);
    return {
      ...item,
      product,
    };
  });
  const subtotal = enriched.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  res.json({ items: enriched, subtotal: Math.round(subtotal * 100) / 100 });
});

// Add to cart
router.post("/:sessionId/add", (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const cart = getCart(req.params.sessionId);
  const product = db.prepare("SELECT * FROM products WHERE id = ?").get(productId);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const existing = cart.find((item) => item.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }

  res.json({ message: "Added to cart", cartSize: cart.reduce((s, i) => s + i.quantity, 0) });
});

// Update quantity
router.put("/:sessionId/update", (req, res) => {
  const { productId, quantity } = req.body;
  const cart = getCart(req.params.sessionId);
  const index = cart.findIndex((item) => item.productId === productId);

  if (index === -1) {
    return res.status(404).json({ error: "Item not in cart" });
  }

  if (quantity <= 0) {
    cart.splice(index, 1);
  } else {
    cart[index].quantity = quantity;
  }

  res.json({ message: "Cart updated", cartSize: cart.reduce((s, i) => s + i.quantity, 0) });
});

// Remove from cart
router.delete("/:sessionId/remove/:productId", (req, res) => {
  const cart = getCart(req.params.sessionId);
  const productId = parseInt(req.params.productId);
  const index = cart.findIndex((item) => item.productId === productId);

  if (index !== -1) {
    cart.splice(index, 1);
  }

  res.json({ message: "Removed from cart", cartSize: cart.reduce((s, i) => s + i.quantity, 0) });
});

// Clear cart
router.delete("/:sessionId/clear", (req, res) => {
  carts.set(req.params.sessionId, []);
  res.json({ message: "Cart cleared", cartSize: 0 });
});

module.exports = router;
