const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Product = require("./models/Product");
const app = express();

app.use(cors());
app.use(express.json());

/* 🔥 MongoDB Local Connection */
mongoose.connect("mongodb://127.0.0.1:27017/ecommerce")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

/* Test Route */
app.get("/", (req, res) => {
  res.send("Backend + DB Working 🚀");
});

/* Start Server */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

// ✅ Route import
const productRoutes = require("./routes/productRoutes");
app.use("/api", productRoutes);
