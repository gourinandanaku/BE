const express = require("express");
const multer = require("multer");
const Product = require("../models/product");

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// Create Product
router.post("/", upload.single("image"), async (req, res) => {
    const { title, description, category, price, sellerId } = req.body;
    const imageUrl = req.file ? req.file.path : "";
    try {
        const product = new Product({ title, description, category, price, sellerId, imageUrl });
        await product.save();
        res.json({ message: "Product added successfully" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get All Products
router.get("/", async (req, res) => {
    const products = await Product.find().populate("sellerId", "name email phone");
    res.json(products);
});

module.exports = router;
