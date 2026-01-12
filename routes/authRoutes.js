const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");

router.post("/login", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 🔒 Block unapproved users (VERY IMPORTANT)
    if (user.status !== "approved") {
      return res
        .status(403)
        .json({ message: "User not approved by admin" });
    }

    
    if (!user.role) {
      return res
        .status(400)
        .json({ message: "User role not assigned" });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role   
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      role: user.role,
      token
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
