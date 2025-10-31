const axios = require("axios");

const BASE_URL = process.env.ICS_BASE_URL || "https://server.iskconapp.com/ics/api/ah";

// Generate OTP
const callGenerateOtp = async (phone) => {
  const { data } = await axios.get(`${BASE_URL}?oper=GENOTP&phone=${phone}&centreName=Vijayawada`);
  return data;
};

// Verify OTP
const callVerifyOtp = async (phone, otp) => {
  const { data } = await axios.get(`${BASE_URL}?oper=VEROTP&phone=${phone}&otp=${otp}`);
  return data;
};

// Get Donation Data
const callDonationData = async (apikey) => {
  const { data } = await axios.get(`${BASE_URL}?oper=DONDATA&apikey=${apikey}`);
  return data;
};

// Correct Individual Data
const callCorrectData = async (apikey, icsid, a1, a2, a3, city, state, ctry, pin, pan) => {
  const { data } = await axios.get(
    `${BASE_URL}?oper=INDDATACORR&apikey=${apikey}&icsid=${icsid}&a1=${a1}&a2=${a2}&a3=${a3}&city=${city}&state=${state}&ctry=${ctry}&pin=${pin}&pan=${pan}`
  );
  return data;
};

// Create Donation
const callCreateDonation = async (payload) => {
  const {
    apikey, icsid, donorName, donorEmail, donorContact, donorPAN,
    donorCity, donorState, donorCountry, donorAddress, donorPin,
    amount, scheme, mode, instrumentNo, instrumentDate, bankName, bankBranch
  } = payload;

  const { data } = await axios.get(
    `${BASE_URL}?oper=CREATEDON&apikey=${apikey}&icsid=${icsid}&donorName=${donorName}&donorEmail=${donorEmail}&donorContact=${donorContact}&donorPAN=${donorPAN}&donorCity=${donorCity}&donorState=${donorState}&donorCountry=${donorCountry}&donorAddress=${donorAddress}&donorPin=${donorPin}&amount=${amount}&scheme=${scheme}&mode=${mode}&intrumentNo=${instrumentNo}&instrumentDate=${instrumentDate}&bankName=${bankName}&bankBranch=${bankBranch}`
  );

  return data;
};

module.exports = {
  callGenerateOtp,
  callVerifyOtp,
  callDonationData,
  callCorrectData,
  callCreateDonation
};
