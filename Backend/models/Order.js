const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  retailerId: String,
  productId: String,
  quantity: Number,
  status: { type: String, default: "Placed" }
});

module.exports = mongoose.model("Order", orderSchema);
