// backend_page/models/Product.js
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    category: {
      type: String,
      enum: ["Men", "Women", "Kids"],
      required: true
    },
    sizes: [
      {
        type: String,
        enum: ["S", "M", "L", "XL"],
        required: true
      }
    ],
    stock: { type: Number, default: 100 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
