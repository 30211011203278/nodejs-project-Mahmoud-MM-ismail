const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: Number,
  description: String,
});

// Index for search
productSchema.index({ name: "text" });

module.exports = mongoose.model("Product", productSchema);
