const axios = require("axios");
const callWithBasicAuth = require("../utils/callWithBasicAuth");

const BASE_URL =
  process.env.ICS_BASE_URL || "https://server.iskconapp.com/ics/api/ah";

// Generate OTP
const callGenerateOtp = async (phone) => {
  console.log(" 1 genrate otp");
  console.log(phone);
  const { data } = await axios.get(`${BASE_URL}?oper=GENOTP&phone=${phone}`);
  console.log(data);
  return data;
};

// Verify OTP
const callVerifyOtp = async (phone, otp) => {
  console.log(phone, "2 data from verify otp");
  try {
    // const res = await axios.get(`${BASE_URL}?oper=VEROTP&phone=${phone}&otp=${otp}`);
    const res = await axios.get(
      `${BASE_URL}?oper=VEROTP&phone=${phone}&otp=${otp}`,
    );
    console.log(res, "data from verify otp");
    return res.data;
  } catch (error) {
    console.error("Error verifying OTP:", error);
    return { error: "Something went wrong" };
  }
};

// Get Donation Data
const callDonationData = async (apikey) => {
  const { data } = await axios.get(`${BASE_URL}?oper=DONDATA&apikey=${apikey}`);
  return data;
};

// Correct Individual Data
const callCorrectData = async (
  apikey,
  icsid,
  a1,
  a2,
  a3,
  city,
  state,
  ctry,
  pin,
  pan,
) => {
  const { data } = await axios.get(
    `${BASE_URL}?oper=INDDATACORR&apikey=${apikey}&icsid=${icsid}&a1=${a1}&a2=${a2}&a3=${a3}&city=${city}&state=${state}&ctry=${ctry}&pin=${pin}&pan=${pan}`,
  );
  return data;
};

// Create Donation
const callCreateDonation = async (payload) => {
  const {
    icsid,
    donorName,
    donorEmail,
    donorContact,
    donorPAN,
    donorCity,
    donorState,
    donorCountry,
    donorAddress,
    donorPin,
    amount,
    schemeName,
    modeName,
    instrumentNo,
    instrumentDate,
    bankName,
    bankBranch,
  } = payload;

  const { data } = await axios.get(
    `${BASE_URL}?oper=CREATEDON&apikey=${process.env.ICS_USERNAME}&icsid=${icsid}&donorName=${donorName}&donorEmail=${donorEmail}&donorContact=${donorContact}&donorPAN=${donorPAN}&donorCity=${donorCity}&donorState=${donorState}&donorCountry=${donorCountry}&donorAddress=${donorAddress}&donorPin=${donorPin}&amount=${amount}&schemeName=${schemeName}&modeName=${modeName}&instrumentNo=${instrumentNo}&instrumentDate=${instrumentDate}&bankName=${bankName}&bankBranch=${bankBranch}&uniquePhone=true&skipNameCheck=true`,
  );
  return data;
};

const callUserDetails = async (query) => {
  query.generate = "true";
  const data = await callWithBasicAuth("donation", "getICSids", query);
  return data;
};

const callAddRelative = async (query) => {
  const data = await callWithBasicAuth(
    "individual",
    "createIndividualQuick",
    query,
  );
  return data;
};

const callAddRelativeWithUser = async (query) => {
  const data = await callWithBasicAuth(
    "relationship",
    "jq_edit_relationship",
    query,
  );
  return data;
};

const callDeleteRelative = async (query) => {
  const data = await callWithBasicAuth(
    "relationship",
    "jq_edit_relationship",
    query,
  );
  return data;
};

const callEditRelative = async (query) => {
  const data = await callWithBasicAuth(
    "relationship",
    "jq_edit_relationship",
    query,
  );
  return data;
};

module.exports = {
  callGenerateOtp,
  callVerifyOtp,
  callDonationData,
  callCorrectData,
  callCreateDonation,
  callUserDetails,
  callAddRelative,
  callAddRelativeWithUser,
  callDeleteRelative,
  callEditRelative,
};
