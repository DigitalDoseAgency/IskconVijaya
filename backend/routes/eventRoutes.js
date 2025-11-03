const express = require("express");
const Event = require("../models/Event.js");
const multer = require("multer");
const verifyToken = require("../middleware/authMiddleware.js");
const cloudinary = require("../cloudinary.js")
const router = express.Router();
const fs = require("fs");


// Multer setup for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// Create new event
router.post("/create", verifyToken, upload.single("image"), async (req, res) => {
  try {
    const { title, shortDescription, fullDescription } = req.body;
    let imageUrl = "";

    if (req.file) {
      const uploadResult = await cloudinary.uploader.upload(req.file.path, {
        folder: "events",
      });
      imageUrl = uploadResult.secure_url;
      fs.unlinkSync(req.file.path); // remove temporary file
    }

    // Create and save in one step
    const newEvent = await Event.create({
      title,
      shortDescription,
      fullDescription,
      image: imageUrl,
      createdBy: req.admin.username, // comes from token
      createdAt: new Date(),
    });
    res.status(201).json(newEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Get single event by ID
router.get("/:id", async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Get all events
router.get("/", verifyToken, async (req, res) => {
  const events = await Event.find().sort({ date: -1 });
  res.json(events);
});

// Update event
router.put("/:id", verifyToken, upload.single("image"), async (req, res) => {
  try {
    const { title, shortDescription, fullDescription } = req.body;
    const updateData = { title, shortDescription, fullDescription };

    // If a new image is uploaded
    if (req.file) {
      const uploadResult = await cloudinary.uploader.upload(req.file.path, {
        folder: "events",
      });
      updateData.image = uploadResult.secure_url;
      fs.unlinkSync(req.file.path); // remove temp file
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedEvent) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.json(updatedEvent);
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
