import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import {
  Sparkles,
  User,
  Users,
  Trophy,
  CheckSquare,
  Check,
  Loader2,
  Phone,
  Info,
  Calendar,
  AlertCircle,
  CreditCard,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycby2Mm7DZ9rurPpYjdDvwyNop_WkOH1UvDZHU00NmXq02B6WnYzjeHTL9y0YJZ4MeAWrqg/exec";

const WHATSAPP_COMMUNITY_LINK =
  "https://chat.whatsapp.com/BA20QUqEixG2GXP8L3Ttgb";

const REGISTRATION_FEE = 150;

const loadRazorpaySDK = () => {
  if (window.Razorpay) return Promise.resolve(window.Razorpay);
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => {
      if (window.Razorpay) resolve(window.Razorpay);
      else
        reject(
          new Error("Razorpay SDK loaded but window.Razorpay is unavailable."),
        );
    };
    script.onerror = () =>
      reject(new Error("Failed to load Razorpay payment SDK."));
    document.body.appendChild(script);
  });
};

const postPaymentApi = async (endpoint, payload) => {
  const rawApi =
    process.env.REACT_APP_API_URL || "https://www.iskconvijayawada.org/api";
  const apiBase = rawApi.replace(/\/+$/, "");

  try {
    return await axios.post(`${apiBase}/api/payment/${endpoint}`, payload);
  } catch (err) {
    if (err?.response?.status === 404 && apiBase.endsWith("/api")) {
      return await axios.post(`${apiBase}/payment/${endpoint}`, payload);
    }
    throw err;
  }
};

const calculateAgeFromDob = (dobString) => {
  if (!dobString) return "";
  const parts = dobString.split("-");
  if (parts.length !== 3) return "";
  const birthYear = parseInt(parts[0], 10);
  const birthMonth = parseInt(parts[1], 10);
  const birthDay = parseInt(parts[2], 10);
  if (isNaN(birthYear) || isNaN(birthMonth) || isNaN(birthDay)) return "";

  const today = new Date();
  let age = today.getFullYear() - birthYear;
  const currentMonth = today.getMonth() + 1;
  const currentDay = today.getDate();

  if (
    currentMonth < birthMonth ||
    (currentMonth === birthMonth && currentDay < birthDay)
  ) {
    age--;
  }

  return age >= 0 ? String(age) : "";
};

const initialFormState = {
  fullName: "",
  dob: "",
  age: "",
  classGrade: "",
  schoolCollege: "",
  guardianName: "",
  guardianMobile: "",
  whatsApp: "",
  email: "",
  city: "",
  declaration: false,
};

const SresthaRegistartion = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    loadRazorpaySDK().catch((err) =>
      console.warn("Razorpay SDK preload warning:", err),
    );
  }, []);

  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState({
    paymentId: "",
    orderId: "",
  });
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  const todayStr = new Date().toISOString().split("T")[0];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "dob") {
      const computedAge = calculateAgeFromDob(value);
      setFormData((prev) => ({
        ...prev,
        dob: value,
        age: computedAge,
      }));
      setErrors((prev) => {
        const next = { ...prev, dob: "", age: "" };
        if (computedAge !== "") {
          const numericAge = Number(computedAge);
          if (numericAge < 8 || numericAge > 16) {
            next.age =
              "Eligibility is open only to participants aged 8 to 16 years.";
          }
        }
        return next;
      });
      return;
    }

    if (name === "guardianMobile" || name === "whatsApp") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({
        ...prev,
        [name]: digitsOnly,
      }));
      setErrors((prev) => ({ ...prev, [name]: "" }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Student full name is required.";
    }

    if (!formData.dob) {
      newErrors.dob = "Date of birth is required.";
    }

    if (formData.age === "") {
      newErrors.age = "Age is auto-calculated from Date of Birth.";
    } else {
      const numericAge = Number(formData.age);
      if (isNaN(numericAge) || numericAge < 8 || numericAge > 16) {
        newErrors.age =
          "Eligibility is open only to participants aged 8 to 16 years.";
      }
    }

    if (!formData.schoolCollege.trim()) {
      newErrors.schoolCollege = "School name is required.";
    }

    if (!formData.guardianName.trim()) {
      newErrors.guardianName = "Parent / Guardian name is required.";
    }

    if (!formData.guardianMobile) {
      newErrors.guardianMobile = "Parent mobile number is required.";
    } else if (!/^[0-9]{10}$/.test(formData.guardianMobile)) {
      newErrors.guardianMobile = "Enter a valid 10-digit mobile number.";
    }

    if (!formData.whatsApp) {
      newErrors.whatsApp = "WhatsApp number is required.";
    } else if (!/^[0-9]{10}$/.test(formData.whatsApp)) {
      newErrors.whatsApp = "Enter a valid 10-digit WhatsApp number.";
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required.";
    }

    if (!formData.declaration) {
      newErrors.declaration =
        "Please accept the declaration confirming your information is accurate.";
    }

    return newErrors;
  };

  const storeFormData = async ({
    paymentStatus = "Payment Successful",
    paymentId = "N/A",
    orderId = "N/A",
  } = {}) => {
    const storingFormData = {
      eventName: "Srestha Contest 2026",
      organiser: "ISKCON Vijayawada",
      registrationFee: String(REGISTRATION_FEE),
      paymentStatus,
      paymentMode: "Razorpay (Online)",
      paymentId,
      orderId,
      fullName: formData.fullName.trim(),
      dob: formData.dob,
      age: formData.age,
      classGrade: formData.classGrade.trim() || "N/A",
      schoolCollege: formData.schoolCollege.trim(),
      guardianName: formData.guardianName.trim(),
      guardianMobile: formData.guardianMobile,
      whatsApp: formData.whatsApp,
      email: formData.email.trim() || "N/A",
      city: formData.city.trim(),
      declaration: formData.declaration ? "Accepted" : "No",
      submittedAt: new Date().toLocaleString("en-IN"),
    };

    const formBody = new URLSearchParams(storingFormData).toString();

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formBody,
      });

      return true;
    } catch (error) {
      console.error("Error storing registration data:", error);
      alert(
        `Payment succeeded (Payment ID: ${paymentId}), but an error occurred while saving your registration details. Please contact registration support (8247593788 | 9346157601).`,
      );
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const element = document.getElementsByName(firstErrorField)[0];
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    setLoading(true);
    try {
      await loadRazorpaySDK();

      const razorpayKey = process.env.REACT_APP_RAZORPAY_KEY_ID;
      if (!razorpayKey) {
        throw new Error("Razorpay key is not configured.");
      }

      const orderRes = await postPaymentApi("create-order", {
        amount: REGISTRATION_FEE,
        currency: "INR",
      });
      const order = orderRes?.data;
      if (!order?.id) {
        throw new Error("Could not create Razorpay order.");
      }

      const options = {
        key: razorpayKey,
        amount: order.amount || REGISTRATION_FEE * 100,
        currency: order.currency || "INR",
        name: "ISKCON Vijayawada",
        description: "Srestha Contest 2026 - Registration Fee",
        order_id: order.id,
        prefill: {
          name: (formData.guardianName || formData.fullName).trim(),
          email: formData.email.trim() || "",
          contact: `+91${formData.guardianMobile || formData.whatsApp}`,
        },
        notes: {
          eventName: "Srestha Contest 2026",
          studentName: formData.fullName.trim().slice(0, 250),
          dob: formData.dob,
          age: formData.age,
          school: formData.schoolCollege.trim().slice(0, 250),
          guardianName: formData.guardianName.trim().slice(0, 250),
          guardianMobile: formData.guardianMobile,
          whatsApp: formData.whatsApp,
          city: formData.city.trim().slice(0, 250),
        },
        handler: async function (response) {
          try {
            setLoading(true);
            const verifyRes = await postPaymentApi("verify-payment", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              donationDetails: {
                eventName: "Srestha Contest 2026",
                amount: REGISTRATION_FEE,
                studentName: formData.fullName.trim(),
                dob: formData.dob,
                age: formData.age,
                classGrade: formData.classGrade.trim() || "N/A",
                schoolCollege: formData.schoolCollege.trim(),
                guardianName: formData.guardianName.trim(),
                guardianMobile: formData.guardianMobile,
                whatsApp: formData.whatsApp,
                email: formData.email.trim() || "N/A",
                city: formData.city.trim(),
              },
            });

            if (verifyRes?.data?.success) {
              const stored = await storeFormData({
                paymentStatus: "Payment Successful",
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id,
              });
              if (stored) {
                setPaymentDetails({
                  paymentId: response.razorpay_payment_id || "",
                  orderId: response.razorpay_order_id || "",
                });
                setShowSuccessModal(true);
              }
            } else {
              alert(
                `Payment verification failed. Please contact registration support (8247593788 | 9346157601) with Payment ID: ${response.razorpay_payment_id || "N/A"}.`,
              );
            }
          } catch (err) {
            console.error("Payment verification error:", err);
            alert(
              `Payment verification failed. Please contact registration support (8247593788 | 9346157601) with Payment ID: ${response.razorpay_payment_id || "N/A"}.`,
            );
          } finally {
            setLoading(false);
          }
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
        theme: {
          color: "#C61D21",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (response) {
        setLoading(false);
        alert(
          "Payment Failed: " +
            (response?.error?.description ||
              "Transaction could not be completed. Please try again."),
        );
      });
      rzp.open();
    } catch (err) {
      console.error("Error initiating payment:", err);
      alert(
        err?.response?.data?.error ||
          err?.message ||
          "Unable to initiate Razorpay payment. Please try again.",
      );
      setLoading(false);
    }
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    setPaymentDetails({ paymentId: "", orderId: "" });
    setFormData(initialFormState);
    setErrors({});
  };

  return (
    <>
      <Header />
      <div className="bg-[#FAF7F0] min-h-screen flex flex-col font-open-sans overflow-x-hidden pb-6 sm:pb-10">
        {/* Hero Banner Section */}
        <div className="relative overflow-hidden bg-gradient-to-br from-darkred via-red to-orange text-white py-12 sm:py-16 md:py-24 !px-4 sm:!px-6 lg:!px-8 text-center shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_0%,transparent_60%)] pointer-events-none" />

          {/* Rotating Traditional Mandala Graphic */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06] select-none pointer-events-none w-[600px] h-[600px] animate-[spin_180s_linear_infinite]">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full text-white fill-current"
            >
              <path d="M50 0 A50 50 0 1 0 50 100 A50 50 0 1 0 50 0 M50 10 A40 40 0 1 1 50 90 A40 40 0 1 1 50 10" />
              <circle cx="50" cy="50" r="5" />
              {[...Array(12)].map((_, i) => (
                <path
                  key={i}
                  d="M50 20 L53 35 L47 35 Z"
                  transform={`rotate(${i * 30} 50 50)`}
                />
              ))}
              {[...Array(24)].map((_, i) => (
                <circle
                  key={i}
                  cx="50"
                  cy="15"
                  r="1.5"
                  transform={`rotate(${i * 15} 50 50)`}
                />
              ))}
            </svg>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-r from-orange via-yellow-400 to-orange opacity-40 blur-xs" />

          <div className="max-w-4xl mx-auto relative z-10 space-y-5 sm:space-y-6">
            {/* Top Organiser & Contest Badge */}
            <div className="inline-flex items-center justify-center !gap-2 !px-3.5 sm:!px-4 !py-1.5 rounded-full bg-white/15 backdrop-blur-md !border border-white/20 text-[11px] sm:text-sm tracking-wide uppercase shadow-inner text-center">
              <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse shrink-0" />
              <span>ISKCON VIJAYAWADA • SRESTHA CONTEST 2026</span>
            </div>

            {/* Heading */}
            <h1 className="font-dm-serif text-[28px] sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white drop-shadow-md m-0">
              Unleash Your Leadership Potential!{" "}
              <br className="hidden md:block" />
              <span className="text-yellow-300">Registration Form</span>
            </h1>

            {/* Eligibility & Prizes Highlight Pill */}
            <div className="inline-flex flex-wrap items-center justify-center !gap-2 sm:!gap-2.5 !px-4 sm:!px-6 !py-2.5 rounded-2xl bg-amber-500/25 !border border-amber-400/40 text-yellow-200 text-xs sm:text-sm md:text-base font-bold shadow-md">
              <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300 shrink-0" />
              <span>Ages 8 to 16 Years • Exciting Prizes!</span>
            </div>

            <p className="text-white/95 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed m-0">
              Study the character, vision, determination and leadership
              qualities of a WORLD-CLASS LEADER – Srila Prabhupada.
            </p>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="max-w-5xl mx-auto !px-4 sm:!px-6 lg:!px-8 py-8 sm:py-12 flex-grow w-full">
          {/* Contest Overview & Details Card */}
          <div className="bg-white rounded-3xl shadow-xl shadow-amber-900/5 !border border-amber-500/10 !p-5 sm:!p-10 relative overflow-hidden mb-8 sm:mb-10">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red via-orange to-yellow-500" />

            <div className="space-y-6 sm:space-y-8">
              <div className="text-center space-y-3">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-orange bg-orange/10 !px-3 !py-1 rounded-full">
                  Organised by ISKCON Vijayawada
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-darkred font-dm-serif m-0">
                  Hare Krishna! Welcome to Srestha Contest 2026
                </h2>
                <p className="text-gray-600 text-sm sm:text-lg leading-relaxed max-w-3xl mx-auto m-0">
                  Presented by{" "}
                  <strong className="text-darkred">ISKCON Vijayawada</strong>,
                  Srestha Contest 2026 invites young students to discover
                  timeless values, leadership principles, and devotional wisdom.
                </p>
              </div>

              {/* Who Can Participate & Exciting Prizes Highlight */}
              <div className="bg-gradient-to-r from-amber-50 via-orange-50/70 to-rose-50/60 !border-2 border-orange/30 rounded-2xl !p-4 sm:!p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between !gap-4 shadow-sm">
                <div className="flex items-start !gap-3 sm:!gap-3.5 min-w-0">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-red to-orange text-white flex items-center justify-center flex-shrink-0 shadow">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1 text-left">
                    <h3 className="text-lg sm:text-xl font-bold text-darkred m-0">
                      Who Can Participate?
                    </h3>
                    <p className="text-gray-800 font-medium text-sm sm:text-base !mt-1 !mb-0">
                      Anyone aged{" "}
                      <strong className="text-red font-bold">
                        8 to 16 years
                      </strong>{" "}
                      can participate.
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center !gap-2 bg-gradient-to-r from-red to-orange text-white font-bold text-sm !px-4 !py-2 rounded-xl shadow-md flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-yellow-200 shrink-0" />
                  <span>Exciting Prizes!</span>
                </div>
              </div>

              {/* Key Info Grid: Fee, Payment Note, Contact */}
              <div className="grid grid-cols-1 md:grid-cols-3 !gap-4 md:!gap-6 bg-orange/5 !p-4 md:!p-6 rounded-2xl !border border-orange/15">
                <div className="flex items-start !gap-3 min-w-0">
                  <div className="text-2xl leading-none mt-0.5 shrink-0">
                    💰
                  </div>
                  <div className="min-w-0 text-left">
                    <p className="font-bold text-gray-900 m-0">
                      Registration Fee
                    </p>
                    <p className="text-red font-bold text-base mt-0.5 mb-0">
                      ₹150 per participant
                    </p>
                  </div>
                </div>

                <div className="flex items-start !gap-3 min-w-0">
                  <div className="text-2xl leading-none mt-0.5 shrink-0">
                    📞
                  </div>
                  <div className="min-w-0 text-left">
                    <p className="font-bold text-gray-900 m-0">
                      Registration Assistance
                    </p>
                    <p className="text-gray-700 font-semibold text-sm mt-0.5 mb-0 flex flex-wrap items-center gap-x-1.5">
                      <a
                        href="tel:8247593788"
                        className="hover:text-red transition-colors !no-underline text-gray-800 whitespace-nowrap"
                      >
                        8247593788
                      </a>
                      <span>|</span>
                      <a
                        href="tel:9346157601"
                        className="hover:text-red transition-colors !no-underline text-gray-800 whitespace-nowrap"
                      >
                        9346157601
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start !gap-3 min-w-0">
                  <div className="text-2xl leading-none mt-0.5 shrink-0">
                    🏛️
                  </div>
                  <div className="min-w-0 text-left">
                    <p className="font-bold text-gray-900 m-0">Organised By</p>
                    <p className="text-gray-700 font-semibold text-sm mt-0.5 mb-0">
                      ISKCON Vijayawada
                    </p>
                  </div>
                </div>
              </div>

              {/* Payment Note Banner */}
              <div className="flex items-start !gap-3 bg-[#FAF9F6] !border border-orange/25 rounded-2xl !p-4 sm:!p-5">
                <Info className="w-5 h-5 text-orange flex-shrink-0 mt-0.5" />
                <div className="text-sm sm:text-base text-gray-700 min-w-0 flex-1 text-left">
                  <strong className="text-darkred">Online Payment:</strong>{" "}
                  Complete the ₹{REGISTRATION_FEE} registration fee securely via
                  Razorpay after filling in the form to confirm your
                  registration.
                </div>
              </div>
            </div>
          </div>

          {/* Registration Form Header */}
          <div className="text-center mb-6 sm:mb-8 mt-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-darkred font-dm-serif m-0">
              Online Registration Form
            </h2>
            <p className="text-gray-600 text-sm sm:text-base !mt-2 m-0">
              Open for students aged 8 to 16 years • ISKCON Vijayawada
            </p>
            <div className="w-24 h-1.5 bg-gradient-to-r from-red to-orange mx-auto !mt-3 rounded-full" />
          </div>

          {/* Registration Form */}
          <form className="space-y-8" onSubmit={handleSubmit} noValidate>
            <div className="bg-white rounded-3xl shadow-xl shadow-amber-900/5 !border border-amber-500/10 !p-5 sm:!p-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-red to-orange" />

              {/* Section 1: Student Details */}
              <div className="flex items-center !gap-3 !mb-5 sm:!mb-6">
                <div className="!p-2.5 sm:!p-3 bg-orange/10 rounded-xl text-orange shrink-0">
                  <User className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <h3 className="text-lg sm:text-2xl font-bold text-darkred m-0">
                    Student Information
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 m-0">
                    Eligibility: Participants aged 8 to 16 years
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 !gap-4 sm:!gap-6">
                {/* Student Full Name */}
                <div className="space-y-1.5 md:col-span-2 min-w-0 text-left">
                  <label className="text-sm font-bold text-gray-700 block">
                    Student Full Name <span className="text-red">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className={`block w-full min-w-0 max-w-full min-h-[46px] bg-[#FAF9F6] !border rounded-xl !px-3.5 sm:!px-4 !py-3 text-sm sm:text-base outline-none transition-all ${
                      errors.fullName
                        ? "border-red ring-2 ring-red/15"
                        : "border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20"
                    }`}
                    placeholder="Enter student full name"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 m-0">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Date of Birth */}
                <div className="space-y-1.5 min-w-0 text-left">
                  <label className="text-sm font-bold text-gray-700 block">
                    Date of Birth <span className="text-red">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      name="dob"
                      value={formData.dob}
                      max={todayStr}
                      onChange={handleInputChange}
                      className={`block w-full min-w-0 max-w-full min-h-[46px] bg-[#FAF9F6] !border rounded-xl !px-3.5 sm:!px-4 !py-3 text-sm sm:text-base outline-none text-gray-700 transition-all ${
                        errors.dob
                          ? "border-red ring-2 ring-red/15"
                          : "border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20"
                      }`}
                    />
                  </div>
                  {errors.dob && (
                    <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 m-0">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.dob}
                    </p>
                  )}
                </div>

                {/* Age (Auto-calculated 8-16 years) */}
                <div className="space-y-1.5 min-w-0 text-left">
                  <label className="text-sm font-bold text-gray-700 block">
                    Age (8–16 Years) <span className="text-red">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="age"
                      value={formData.age !== "" ? `${formData.age} Years` : ""}
                      readOnly
                      className={`block w-full min-w-0 max-w-full min-h-[46px] bg-gray-100 !border rounded-xl !pl-3.5 sm:!pl-4 !pr-10 !py-3 text-sm sm:text-base outline-none text-gray-800 font-semibold cursor-not-allowed ${
                        errors.age
                          ? "border-red ring-2 ring-red/15"
                          : "border-gray-200"
                      }`}
                      placeholder="Auto-calculated from Date of Birth"
                    />
                    <Calendar className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  {errors.age ? (
                    <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 m-0">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.age}
                    </p>
                  ) : (
                    <p className="text-xs text-gray-500 m-0">
                      Auto-calculated from Date of Birth (must be 8–16 years).
                    </p>
                  )}
                </div>

                {/* Class (Optional) */}
                <div className="space-y-1.5 min-w-0 text-left">
                  <label className="text-sm font-bold text-gray-700 block">
                    Class{" "}
                    <span className="text-xs font-normal text-gray-500">
                      (Optional)
                    </span>
                  </label>
                  <input
                    type="text"
                    name="classGrade"
                    value={formData.classGrade}
                    onChange={handleInputChange}
                    className="block w-full min-w-0 max-w-full min-h-[46px] bg-[#FAF9F6] !border border-gray-200 rounded-xl !px-3.5 sm:!px-4 !py-3 text-sm sm:text-base outline-none focus:border-orange focus:ring-2 focus:ring-orange/20"
                    placeholder="E.g., 6th Standard, 9th Class"
                  />
                </div>

                {/* School Name */}
                <div className="space-y-1.5 min-w-0 text-left">
                  <label className="text-sm font-bold text-gray-700 block">
                    School Name <span className="text-red">*</span>
                  </label>
                  <input
                    type="text"
                    name="schoolCollege"
                    value={formData.schoolCollege}
                    onChange={handleInputChange}
                    className={`block w-full min-w-0 max-w-full min-h-[46px] bg-[#FAF9F6] !border rounded-xl !px-3.5 sm:!px-4 !py-3 text-sm sm:text-base outline-none transition-all ${
                      errors.schoolCollege
                        ? "border-red ring-2 ring-red/15"
                        : "border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20"
                    }`}
                    placeholder="Enter school name"
                  />
                  {errors.schoolCollege && (
                    <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 m-0">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.schoolCollege}
                    </p>
                  )}
                </div>
              </div>

              {/* Section 2: Parent / Guardian & Contact Details */}
              <div className="flex items-center !gap-3 !py-5 sm:!py-6 border-t border-gray-100 mt-7 sm:mt-8">
                <div className="!p-2.5 sm:!p-3 bg-orange/10 rounded-xl text-orange shrink-0">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <h3 className="text-lg sm:text-2xl font-bold text-darkred m-0">
                    Parent / Guardian & Contact Details
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 m-0">
                    Used for contest updates and coordination
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 !gap-4 sm:!gap-6">
                {/* Parent / Guardian Name */}
                <div className="space-y-1.5 min-w-0 text-left">
                  <label className="text-sm font-bold text-gray-700 block">
                    Parent / Guardian Name <span className="text-red">*</span>
                  </label>
                  <input
                    type="text"
                    name="guardianName"
                    value={formData.guardianName}
                    onChange={handleInputChange}
                    className={`block w-full min-w-0 max-w-full min-h-[46px] bg-[#FAF9F6] !border rounded-xl !px-3.5 sm:!px-4 !py-3 text-sm sm:text-base outline-none transition-all ${
                      errors.guardianName
                        ? "border-red ring-2 ring-red/15"
                        : "border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20"
                    }`}
                    placeholder="Enter parent / guardian name"
                  />
                  {errors.guardianName && (
                    <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 m-0">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.guardianName}
                    </p>
                  )}
                </div>

                {/* Parent Mobile Number */}
                <div className="space-y-1.5 min-w-0 text-left">
                  <label className="text-sm font-bold text-gray-700 block">
                    Parent Mobile Number <span className="text-red">*</span>
                  </label>
                  <div className="flex w-full">
                    <span className="inline-flex items-center !px-3 sm:!px-4 rounded-l-xl !border !border-r-0 border-gray-200 bg-gray-50 text-gray-600 font-medium text-sm shrink-0">
                      +91
                    </span>
                    <input
                      type="tel"
                      name="guardianMobile"
                      inputMode="numeric"
                      value={formData.guardianMobile}
                      onChange={handleInputChange}
                      className={`block w-full min-w-0 flex-1 max-w-full min-h-[46px] bg-[#FAF9F6] !border rounded-r-xl !px-3.5 sm:!px-4 !py-3 text-sm sm:text-base outline-none transition-all ${
                        errors.guardianMobile
                          ? "border-red ring-2 ring-red/15"
                          : "border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20"
                      }`}
                      placeholder="10-digit mobile number"
                    />
                  </div>
                  {errors.guardianMobile && (
                    <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 m-0">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.guardianMobile}
                    </p>
                  )}
                </div>

                {/* WhatsApp Number */}
                <div className="space-y-1.5 min-w-0 text-left">
                  <label className="text-sm font-bold text-gray-700 block">
                    WhatsApp Number <span className="text-red">*</span>
                  </label>
                  <div className="flex w-full">
                    <span className="inline-flex items-center !px-3 sm:!px-4 rounded-l-xl !border !border-r-0 border-gray-200 bg-gray-50 text-gray-600 font-medium text-sm shrink-0">
                      +91
                    </span>
                    <input
                      type="tel"
                      name="whatsApp"
                      inputMode="numeric"
                      value={formData.whatsApp}
                      onChange={handleInputChange}
                      className={`block w-full min-w-0 flex-1 max-w-full min-h-[46px] bg-[#FAF9F6] !border rounded-r-xl !px-3.5 sm:!px-4 !py-3 text-sm sm:text-base outline-none transition-all ${
                        errors.whatsApp
                          ? "border-red ring-2 ring-red/15"
                          : "border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20"
                      }`}
                      placeholder="10-digit WhatsApp number"
                    />
                  </div>
                  {errors.whatsApp && (
                    <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 m-0">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.whatsApp}
                    </p>
                  )}
                </div>

                {/* Email Address (Optional) */}
                <div className="space-y-1.5 min-w-0 text-left">
                  <label className="text-sm font-bold text-gray-700 block">
                    Email Address{" "}
                    <span className="text-xs font-normal text-gray-500">
                      (Optional)
                    </span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`block w-full min-w-0 max-w-full min-h-[46px] bg-[#FAF9F6] !border rounded-xl !px-3.5 sm:!px-4 !py-3 text-sm sm:text-base outline-none transition-all ${
                      errors.email
                        ? "border-red ring-2 ring-red/15"
                        : "border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20"
                    }`}
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 m-0">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* City */}
                <div className="space-y-1.5 md:col-span-2 min-w-0 text-left">
                  <label className="text-sm font-bold text-gray-700 block">
                    City <span className="text-red">*</span>
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`block w-full min-w-0 max-w-full min-h-[46px] bg-[#FAF9F6] !border rounded-xl !px-3.5 sm:!px-4 !py-3 text-sm sm:text-base outline-none transition-all ${
                      errors.city
                        ? "border-red ring-2 ring-red/15"
                        : "border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20"
                    }`}
                    placeholder="E.g., Vijayawada"
                  />
                  {errors.city && (
                    <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 m-0">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.city}
                    </p>
                  )}
                </div>
              </div>

              {/* Registration Fee & Payment Note Box */}
              <div className="mt-7 sm:mt-8 bg-gradient-to-r from-amber-50 to-orange-50/70 !border border-orange/30 rounded-2xl !p-4 sm:!p-5 space-y-2 text-left">
                <div className="flex flex-wrap items-center justify-between !gap-2">
                  <span className="text-sm sm:text-base font-bold text-darkred">
                    Registration Fee
                  </span>
                  <span className="text-base sm:text-xl font-extrabold text-red">
                    ₹{REGISTRATION_FEE} per participant
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-700 m-0 leading-relaxed">
                  Clicking the button below will open the secure Razorpay
                  payment pop-up for ₹{REGISTRATION_FEE}. Your registration will
                  be saved automatically after successful payment.
                </p>
                <div className="!pt-1 flex items-start sm:items-center !gap-2 text-xs sm:text-sm text-gray-700 font-medium">
                  <Phone className="w-4 h-4 text-orange flex-shrink-0 mt-0.5 sm:mt-0" />
                  <span className="min-w-0">
                    For registration assistance:{" "}
                    <strong className="text-gray-900">
                      8247593788 | 9346157601
                    </strong>{" "}
                    (ISKCON Vijayawada)
                  </span>
                </div>
              </div>

              {/* Section 3: Declaration / Consent */}
              <div className="flex items-center !gap-3 pt-7 sm:pt-8 !pb-4">
                <div className="!p-2.5 bg-orange text-white rounded-xl shadow-md shrink-0">
                  <CheckSquare className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-darkred m-0">
                  Declaration / Consent <span className="text-red">*</span>
                </h3>
              </div>

              <div className="mb-6 sm:mb-8">
                <label className="flex items-start !gap-3 cursor-pointer group !p-3.5 sm:!p-4 rounded-xl bg-[#FAF9F6] !border border-gray-200 hover:border-orange/40 transition-colors m-0">
                  <input
                    type="checkbox"
                    name="declaration"
                    checked={formData.declaration}
                    onChange={handleInputChange}
                    className="!mt-1 w-5 h-5 text-orange rounded border-orange/30 focus:ring-orange accent-orange cursor-pointer shrink-0"
                  />
                  <span className="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-gray-900 leading-relaxed text-left">
                    I hereby confirm that all information provided in this
                    registration form is accurate and true, and the participant
                    meets the age eligibility of 8 to 16 years.
                  </span>
                </label>
                {errors.declaration && (
                  <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-2 m-0">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.declaration}
                  </p>
                )}
              </div>

              <div className="flex justify-center !pt-5 sm:!pt-6 border-t border-orange/20">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-gradient-to-r from-red to-orange hover:from-darkred hover:to-red text-white font-bold text-sm sm:text-lg !px-5 sm:!px-12 !py-3.5 sm:!py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-0.5 w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center !gap-2 !border-0 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin shrink-0" />
                      <span>Processing Payment...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5 shrink-0" />
                      <span>Pay ₹{REGISTRATION_FEE} & Submit Registration</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <Footer />

      {/* Success Modal Overlay */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-[1100] bg-black/65 backdrop-blur-sm flex items-center justify-center !p-3 sm:!p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="bg-white rounded-3xl w-full max-w-xl max-h-[90vh] overflow-y-auto overscroll-contain relative shadow-2xl !border border-amber-500/20"
            >
              <div className="h-2 bg-gradient-to-r from-red via-orange to-yellow-500 w-full" />

              <div className="!p-5 sm:!p-8 text-center space-y-5 text-gray-800">
                <div className="w-12 h-12 bg-orange/10 text-orange rounded-full flex items-center justify-center mx-auto shadow-inner relative">
                  <Check className="w-6 h-6 text-orange" />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 8,
                      ease: "linear",
                    }}
                    className="absolute inset-0 !border border-dashed border-orange rounded-full"
                  />
                </div>

                <div className="space-y-2">
                  <h2 className="font-dm-serif text-2xl sm:text-3xl font-black text-darkred m-0">
                    Registration Confirmed!
                  </h2>
                  <p className="text-sm text-gray-600 m-0">
                    Hare Krishna! Your payment and registration for{" "}
                    <strong>Srestha Contest 2026 (ISKCON Vijayawada)</strong>{" "}
                    are confirmed.
                  </p>
                </div>

                <div className="bg-[#FAF9F6] !border border-orange/15 rounded-2xl !p-4 sm:!p-5 text-left space-y-3 shadow-inner">
                  <div className="border-b border-orange/10 pb-2.5 flex flex-wrap justify-between items-center !gap-2 text-sm font-bold text-darkred">
                    <span>Student Registration Summary</span>
                    <span className="text-xs text-orange bg-orange/10 px-2.5 py-0.5 rounded-md font-semibold">
                      Age: {formData.age} Years
                    </span>
                  </div>

                  <div className="space-y-1.5 text-sm text-gray-700 break-words">
                    <p className="m-0">
                      <strong className="text-gray-900">Student Name:</strong>{" "}
                      {formData.fullName}
                    </p>
                    <p className="m-0">
                      <strong className="text-gray-900">Date of Birth:</strong>{" "}
                      {formData.dob}
                    </p>
                    {formData.classGrade.trim() && (
                      <p className="m-0">
                        <strong className="text-gray-900">Class:</strong>{" "}
                        {formData.classGrade}
                      </p>
                    )}
                    <p className="m-0">
                      <strong className="text-gray-900">School Name:</strong>{" "}
                      {formData.schoolCollege}
                    </p>
                    <p className="m-0">
                      <strong className="text-gray-900">
                        Parent / Guardian:
                      </strong>{" "}
                      {formData.guardianName}
                    </p>
                    <p className="m-0">
                      <strong className="text-gray-900">Parent Mobile:</strong>{" "}
                      +91 {formData.guardianMobile}
                    </p>
                    <p className="m-0">
                      <strong className="text-gray-900">WhatsApp:</strong> +91{" "}
                      {formData.whatsApp}
                    </p>
                    {formData.email.trim() && (
                      <p className="m-0">
                        <strong className="text-gray-900">Email:</strong>{" "}
                        {formData.email}
                      </p>
                    )}
                    <p className="m-0">
                      <strong className="text-gray-900">City:</strong>{" "}
                      {formData.city}
                    </p>
                  </div>

                  <div className="border-t border-orange/15 !pt-3 space-y-1.5 text-xs sm:text-sm">
                    <div className="flex flex-wrap justify-between items-center !gap-1.5 font-bold text-darkred">
                      <span>Registration Fee Paid:</span>
                      <span className="text-red">₹{REGISTRATION_FEE}</span>
                    </div>
                    <div className="flex flex-wrap justify-between items-center !gap-1.5 text-gray-700">
                      <span className="font-semibold">Payment Status:</span>
                      <span className="font-bold text-emerald-700">
                        Payment Successful
                      </span>
                    </div>
                    {paymentDetails.paymentId && (
                      <div className="flex flex-wrap justify-between items-center text-gray-600 !gap-1.5 sm:!gap-2">
                        <span className="font-semibold">Payment ID:</span>
                        <code className="bg-gray-100 !px-2 py-0.5 rounded font-mono text-xs text-gray-800 break-all">
                          {paymentDetails.paymentId}
                        </code>
                      </div>
                    )}
                  </div>
                </div>

                {/* Join WhatsApp Community Callout */}
                <div className="bg-emerald-50 !border border-emerald-200 rounded-2xl !p-4 space-y-3 text-center">
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-emerald-900 m-0">
                      Connect with Our WhatsApp Community
                    </p>
                    <p className="text-xs text-emerald-700 m-0">
                      Join the official Srestha Contest 2026 WhatsApp community
                      for updates, schedule, and instructions.
                    </p>
                  </div>
                  <a
                    href={WHATSAPP_COMMUNITY_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center !gap-2 bg-[#25D366] hover:bg-[#1ebe5d] !text-white font-bold !py-3 !px-4 sm:!px-5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 text-sm !no-underline cursor-pointer"
                  >
                    <FaWhatsapp className="w-5 h-5 flex-shrink-0" />
                    <span>Join WhatsApp Community</span>
                  </a>
                </div>

                <p className="text-xs text-gray-500 leading-relaxed max-w-md mx-auto m-0">
                  For registration assistance, contact{" "}
                  <strong className="text-gray-700">
                    8247593788 | 9346157601
                  </strong>
                  . <br />
                  ISKCON Vijayawada
                </p>

                <button
                  type="button"
                  onClick={handleModalClose}
                  className="w-full bg-gradient-to-r from-red to-orange hover:from-darkred hover:to-orange text-white font-extrabold py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 text-sm uppercase tracking-wide !border-0 outline-none cursor-pointer"
                >
                  Hare Krishna!
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SresthaRegistartion;
