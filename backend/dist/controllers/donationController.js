"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});

var _this = this;

var _servicesDonationServiceJs = require("../services/donationService.js");

// Generate OTP
var generateOtp = function generateOtp(req, res) {
  var phone, response;
  return regeneratorRuntime.async(function generateOtp$(context$1$0) {
    while (1) switch (context$1$0.prev = context$1$0.next) {
      case 0:
        context$1$0.prev = 0;
        phone = req.params.phone;

        console.log(phone, "phone number");

        context$1$0.next = 5;
        return regeneratorRuntime.awrap((0, _servicesDonationServiceJs.callGenerateOtp)(phone));

      case 5:
        response = context$1$0.sent;

        console.log(response, "response from service");
        res.json(response);
        context$1$0.next = 13;
        break;

      case 10:
        context$1$0.prev = 10;
        context$1$0.t0 = context$1$0["catch"](0);

        res.status(500).json({ error: context$1$0.t0.message });

      case 13:
      case "end":
        return context$1$0.stop();
    }
  }, null, _this, [[0, 10]]);
};

exports.generateOtp = generateOtp;
// Verify OTP
var verifyOtp = function verifyOtp(req, res) {
  var _req$params, phone, otp, response;

  return regeneratorRuntime.async(function verifyOtp$(context$1$0) {
    while (1) switch (context$1$0.prev = context$1$0.next) {
      case 0:
        context$1$0.prev = 0;
        _req$params = req.params;
        phone = _req$params.phone;
        otp = _req$params.otp;

        console.log(phone, otp, "phone number and otp");
        context$1$0.next = 7;
        return regeneratorRuntime.awrap((0, _servicesDonationServiceJs.callVerifyOtp)(phone, otp));

      case 7:
        response = context$1$0.sent;

        console.log(response, "response from service");
        res.json(response);
        context$1$0.next = 15;
        break;

      case 12:
        context$1$0.prev = 12;
        context$1$0.t0 = context$1$0["catch"](0);

        res.status(500).json({ error: context$1$0.t0.message });

      case 15:
      case "end":
        return context$1$0.stop();
    }
  }, null, _this, [[0, 12]]);
};

exports.verifyOtp = verifyOtp;
// Donation Data
var getDonationData = function getDonationData(req, res) {
  var apikey, response;
  return regeneratorRuntime.async(function getDonationData$(context$1$0) {
    while (1) switch (context$1$0.prev = context$1$0.next) {
      case 0:
        context$1$0.prev = 0;
        apikey = req.params.apikey;
        context$1$0.next = 4;
        return regeneratorRuntime.awrap((0, _servicesDonationServiceJs.callDonationData)(apikey));

      case 4:
        response = context$1$0.sent;

        res.json(response);
        context$1$0.next = 11;
        break;

      case 8:
        context$1$0.prev = 8;
        context$1$0.t0 = context$1$0["catch"](0);

        res.status(500).json({ error: context$1$0.t0.message });

      case 11:
      case "end":
        return context$1$0.stop();
    }
  }, null, _this, [[0, 8]]);
};

exports.getDonationData = getDonationData;
// Correct Individual Data
var correctIndividualData = function correctIndividualData(req, res) {
  var _req$body, apikey, icsid, a1, a2, a3, city, state, ctry, pin, pan, response;

  return regeneratorRuntime.async(function correctIndividualData$(context$1$0) {
    while (1) switch (context$1$0.prev = context$1$0.next) {
      case 0:
        context$1$0.prev = 0;
        _req$body = req.body;
        apikey = _req$body.apikey;
        icsid = _req$body.icsid;
        a1 = _req$body.a1;
        a2 = _req$body.a2;
        a3 = _req$body.a3;
        city = _req$body.city;
        state = _req$body.state;
        ctry = _req$body.ctry;
        pin = _req$body.pin;
        pan = _req$body.pan;
        context$1$0.next = 14;
        return regeneratorRuntime.awrap((0, _servicesDonationServiceJs.callCorrectData)(apikey, icsid, a1, a2, a3, city, state, ctry, pin, pan));

      case 14:
        response = context$1$0.sent;

        res.json(response);
        context$1$0.next = 21;
        break;

      case 18:
        context$1$0.prev = 18;
        context$1$0.t0 = context$1$0["catch"](0);

        res.status(500).json({ error: context$1$0.t0.message });

      case 21:
      case "end":
        return context$1$0.stop();
    }
  }, null, _this, [[0, 18]]);
};

exports.correctIndividualData = correctIndividualData;
// Create Donation
var createDonation = function createDonation(req, res) {
  var response;
  return regeneratorRuntime.async(function createDonation$(context$1$0) {
    while (1) switch (context$1$0.prev = context$1$0.next) {
      case 0:
        context$1$0.prev = 0;
        context$1$0.next = 3;
        return regeneratorRuntime.awrap((0, _servicesDonationServiceJs.callCreateDonation)(req.body));

      case 3:
        response = context$1$0.sent;

        res.json(response);
        context$1$0.next = 10;
        break;

      case 7:
        context$1$0.prev = 7;
        context$1$0.t0 = context$1$0["catch"](0);

        res.status(500).json({ error: context$1$0.t0.message });

      case 10:
      case "end":
        return context$1$0.stop();
    }
  }, null, _this, [[0, 7]]);
};
exports.createDonation = createDonation;