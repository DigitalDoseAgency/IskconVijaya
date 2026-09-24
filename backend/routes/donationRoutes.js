const express = require("express");
const {
  generateOtp,
  verifyOtp,
  getDonationData,
  correctIndividualData,
  createDonation,
  getUserDetails,
  addRelative,
  editRelative,
  addRelativeWithUser,
  deleteRelative,
} = require("../controllers/donationController.js");

const router = express.Router();
console.log("req");
// OTP
router.get("/gen-otp/:phone", generateOtp);
router.get("/ver-otp/:phone/:otp", verifyOtp);

// Donation Data
router.get("/data/:apikey", getDonationData);

// Individual Data Correction
router.post("/correct", correctIndividualData);

// Create Donation
router.post("/create", createDonation);
router.get("/get-user-details", getUserDetails);
router.get("/add-relative", addRelative);
router.get("/add-relative-with-user", addRelativeWithUser);
router.get("/delete-relative", deleteRelative);
router.get("/edit-relative", editRelative);

module.exports = router;
