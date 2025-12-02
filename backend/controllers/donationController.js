const donationService = require("../services/donationService");
const {
  callGenerateOtp,
  callVerifyOtp,
  callDonationData,
  callCorrectData,
  callCreateDonation,
  callUserDetails,
  callAddRelative,
  callAddRelativeWithUser,
  callDeleteRelative,
  callEditRelative
} = donationService;

// Generate OTP
const generateOtp = async (req, res) => {
  try {
    const { phone } = req.params;
    console.log(phone, "phone number");

    const response = await callGenerateOtp(phone);
    console.log(response, "response from service");
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Verify OTP
const verifyOtp = async (req, res) => {
  try {
    const { phone, otp } = req.params;
    console.log(phone, otp, "phone number and otp");
    const response = await callVerifyOtp(phone, otp);
    console.log(response, "response from service");
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Donation Data
const getDonationData = async (req, res) => {
  try {
    const { apikey } = req.params;
    const response = await callDonationData(apikey);
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Correct Individual Data
const correctIndividualData = async (req, res) => {
  try {
    const { apikey, icsid, a1, a2, a3, city, state, ctry, pin, pan } = req.body;
    const response = await callCorrectData(apikey, icsid, a1, a2, a3, city, state, ctry, pin, pan);
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create Donation
const createDonation = async (req, res) => {
  try {
    const response = await callCreateDonation(req.body);
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getUserDetails = async (req, res) => {
  try {
    console.log(req.query, "query params in controller");
    console.log(req.params, "type of phone");
    const response = await callUserDetails(req.query);
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const addRelative = async (req, res) => {
  try {
    const response = await callAddRelative(req.query);
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const addRelativeWithUser = async (req, res) => {
  try {
    const response = await callAddRelativeWithUser(req.query);
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteRelative = async (req, res) => {
  try {
    const response = await callDeleteRelative(req.query);
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const editRelative = async (req, res) => {
  try {
    const response = await callEditRelative(req.query);
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  generateOtp,
  verifyOtp,
  getDonationData,
  correctIndividualData,
  createDonation,
  getUserDetails,
  addRelative,
  addRelativeWithUser,
  deleteRelative,
  editRelative
};
