const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin.js");
const verifyToken = require("../middleware/authMiddleware.js");

const router = express.Router();

// Admin registration (use once, then comment out)
router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;
    const existing = await Admin.findOne({ username });
    if (existing) return res.status(400).json({ message: "Admin already exists" });

    const admin = new Admin({ username, password });
    await admin.save();
    res.status(201).json({ message: "Admin created successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username });

    if (!admin) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: admin._id, username: admin.username },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/create-admin", verifyToken, async (req, res) => {
  try {
    const { username, password } = req.body;
    const existing = await Admin.findOne({ username });
    if (existing) return res.status(400).json({ message: "Admin already exists" });
     
        const createdBy = req.admin.username;

    const newAdmin = new Admin({ username, password, createdBy });
    await newAdmin.save();

    res.status(201).json({ message: "New admin created successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all admins
router.get("/all", verifyToken, async (req, res) => {
  try {
    const admins = await Admin.find({}, "username _id createdBy createdAt");
    res.json(admins);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete an admin
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const deletedAdmin = await Admin.findByIdAndDelete(req.params.id);
    if (!deletedAdmin)
      return res.status(404).json({ message: "Admin not found" });
    res.json({ message: "Admin deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/verify-token", verifyToken, async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin.id).select("username createdAt createdBy");
    if (!admin) return res.status(404).json({ message: "Admin not found" });
    res.json(admin);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



module.exports = router;
