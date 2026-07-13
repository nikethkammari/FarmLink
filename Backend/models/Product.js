const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  farmerId: String,
  name: String,
  category: String,
  price: Number,
  stock: Number
});

module.exports = mongoose.model("Product", productSchema);
