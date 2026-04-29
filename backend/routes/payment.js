const express = require("express");
const db = require("../db");

const router = express.Router();

// Initialize Stripe only if key is available
let stripe = null;
if (process.env.STRIPE_SECRET_KEY) {
  stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
}

// Create payment intent
router.post("/create-intent", async (req, res) => {
  const { items } = req.body;

  if (!items?.length) {
    return res.status(400).json({ error: "No items provided" });
  }

  // Calculate total from items
  let total = 0;
  for (const item of items) {
    const product = db.prepare("SELECT * FROM products WHERE id = ?").get(item.productId);
    if (!product) {
      return res.status(404).json({ error: `Product ${item.productId} not found` });
    }
    total += product.price * item.quantity;
  }

  const tax = Math.round(total * 0.08 * 100) / 100;
  const shipping = total >= 50 ? 0 : 5.99;
  const grandTotal = Math.round((total + tax + shipping) * 100) / 100;
  const amountInCents = Math.round(grandTotal * 100);

  // If Stripe is configured, create a real payment intent
  if (stripe) {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amountInCents,
        currency: "usd",
        automatic_payment_methods: { enabled: true },
      });

      return res.json({
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
        subtotal: total,
        tax,
        shipping,
        total: grandTotal,
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  // Demo mode: simulate payment without Stripe
  const demoPaymentId = `demo_pi_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  res.json({
    demoMode: true,
    paymentIntentId: demoPaymentId,
    subtotal: Math.round(total * 100) / 100,
    tax,
    shipping,
    total: grandTotal,
  });
});

// Confirm demo payment
router.post("/confirm-demo", (req, res) => {
  const { paymentIntentId } = req.body;
  if (!paymentIntentId) {
    return res.status(400).json({ error: "Missing payment intent ID" });
  }
  res.json({ status: "succeeded", paymentIntentId });
});

// Get Stripe public key
router.get("/config", (req, res) => {
  res.json({
    publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || null,
    demoMode: !process.env.STRIPE_SECRET_KEY,
  });
});

module.exports = router;
