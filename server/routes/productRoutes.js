const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

router.post("/add-product", async (req, res) => {
  try {
    const { name, price, image } = req.body;

    const product = new Product({ name, price, image });
    await product.save();

    res.status(201).json({ message: "Product added", product });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/all", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
