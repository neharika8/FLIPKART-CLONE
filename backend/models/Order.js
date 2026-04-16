const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  items: [
    {
      name: {
        type: String,
        required: true
      },
      price: {
        type: Number,
        required: true
      },
      image: {
        type: String,
        required: true
      },
      qty: {
        type: Number,
        required: true
      }
    }
  ],
  total: {
    type: Number,
    required: true
  },
  address: {
    type: String,
    default: "Default Address"
  }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);