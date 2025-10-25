const express = require("express");
const Event = require("../models/Event.js");
const multer = require("multer");
const verifyToken = require("../middleware/authMiddleware.js");

const router = express.Router();

// Multer setup for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// Create new event
router.post("/create", verifyToken, upload.single("image"), async (req, res) => {
  try {
    const { title, description } = req.body;
    const image = req.file ? req.file.filename : null;

    // Create and save in one step
    const newEvent = await Event.create({
      title,
      description,
      image,
    });
    res.status(201).json(newEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all events
router.get("/", async (req, res) => {
  const events = await Event.find().sort({ date: -1 });
  res.json(events);
});

// Update event
router.put("/:id", verifyToken, upload.single("image"), async (req, res) => {
  try {
    const { title, description } = req.body;
    const updateData = { title, description };
    if (req.file) updateData.image = `/uploads/${req.file.filename}`;
    const event = await Event.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete event
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
