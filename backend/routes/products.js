const express = require("express");
const db = require("../db");

const router = express.Router();

// Get all products
router.get("/", (req, res) => {
  const { category, roast_level, search } = req.query;
  let query = "SELECT * FROM products WHERE in_stock = 1";
  const params = [];

  if (category && category !== "All") {
    query += " AND category = ?";
    params.push(category);
  }
  if (roast_level && roast_level !== "All") {
    query += " AND roast_level = ?";
    params.push(roast_level);
  }
  if (search) {
    query += " AND (name LIKE ? OR description LIKE ? OR origin LIKE ?)";
    const term = `%${search}%`;
    params.push(term, term, term);
  }

  query += " ORDER BY created_at DESC";
  const products = db.prepare(query).all(...params);
  res.json(products);
});

// Get single product
router.get("/:id", (req, res) => {
  const product = db.prepare("SELECT * FROM products WHERE id = ?").get(req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(product);
});

// Get categories
router.get("/meta/categories", (req, res) => {
  const categories = db.prepare("SELECT DISTINCT category FROM products WHERE in_stock = 1").all();
  res.json(categories.map((c) => c.category));
});

module.exports = router;
