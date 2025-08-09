const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    title: String,
    description: String,
    category: String,
    price: Number,
    imageUrl: String,
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    status: { type: String, default: "available" },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Product", productSchema);
