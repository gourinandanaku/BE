// routes/userRoutes.js
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");

const router = express.Router();
// router.get("/", authMiddleware, async (req, res) => {   
//     const users = await User.find().select("-password"); 
//     res.json(users);
// });

router.post("/register", authMiddleware, adminMiddleware, async (req, res) => {
    const { name, email, password, phone, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    try {
        const user = new User({
            name,
            email,
            password: hashedPassword,
            phone,
            role: role || "student"
        });
        await user.save();
        res.json({ message: "User registered successfully" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Login (for admin or student)
// Login
router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
    
    res.json({ token, role: user.role }); // Send role to frontend
});


module.exports = router;
