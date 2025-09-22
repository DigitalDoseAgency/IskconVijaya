import express from "express";
import {
  generateOtp,
  verifyOtp,
  getDonationData,
  correctIndividualData,
  createDonation
} from "../controllers/donationController.js";

const router = express.Router();

// OTP
router.get("/gen-otp/:phone", generateOtp);
router.get("/ver-otp/:phone/:otp", verifyOtp);

// Donation Data
router.get("/data/:apikey", getDonationData);

// Individual Data Correction
router.post("/correct", correctIndividualData);

// Create Donation
router.post("/create", createDonation);

export default router;
