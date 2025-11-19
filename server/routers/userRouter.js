const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const router = express.Router();
const NewUser = require("../models/userModel");
const query = require("../models/queryModel");

router.get("/", (req, res) => {
  res.status(200).json({
    status: 0,
    msg: "Hello Sir, It's me Hemant Vishwakarma",
  });
});

// Signup route
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const existingUser = await NewUser.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await NewUser.create({ name, email, password: hashedPassword, role });
    res.status(200).json({ message: "User registered successfully", user });
    console.log(user)
  } catch (error) {
    console.log("Signup error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
});

// Signin route
router.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await NewUser.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.KEY,
      { expiresIn: "3h" }
    );

    res.status(200).json({
      message: "Login successful",
      user: { name: user.name, email: user.email, role: user.role },
      token,
    });
  } catch (error) {
    console.log("Login error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
});

// Query route
router.post("/query", async (req, res) => {
  try {
    const data = req.body;
    const newMessage = await query.create(data);
    res.status(200).json(newMessage);
    console.log("Query is sent to the backend");
  } catch (error) {
    console.log("Error sending query:", error.message);
  }
});

module.exports = router;
