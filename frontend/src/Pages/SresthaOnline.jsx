import React, { useEffect, useState } from "react";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import srilaPrabhupadaImg from "./Founder/assets/images/footer_img2.jpeg";
import {
  Sparkles,
  User,
  MapPin,
  Trophy,
  BookOpen,
  GraduationCap,
  Compass,
  CheckSquare,
  Check,
  Loader2,
  AlertCircle,
  CreditCard,
  Users,
  ShieldCheck,
  Copy,
  ArrowDown,
  MessageCircle,
  IndianRupee,
  ClipboardCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

import {
  SRESTHA_GENERAL_FEE,
  SRESTHA_WHATSAPP_LINK,
  SRESTHA_WHATSAPP_NUMBER,
  submitSresthaRegistrationToSheet,
} from "../utils/sresthaRegistration";

const REGISTRATION_FEE = SRESTHA_GENERAL_FEE;
const WHATSAPP_NUMBER = SRESTHA_WHATSAPP_NUMBER;
const WHATSAPP_LINK = SRESTHA_WHATSAPP_LINK;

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

const initialFormState = {
  fullName: "",
  dob: "",
  whatsApp: "",
  guardianName: "",
  contactNumber: "",
  email: "",
  doorNumber: "",
  streetName: "",
  areaLocality: "",
  city: "",
  state: "",
  pinCode: "",
  declaration: false,
};

const participantBenefits = [
  {
    icon: Trophy,
    title: "Prizes worth ₹2,00,000",
    description: "Exciting prizes with a total stated value of ₹2 lakh.",
    badge: "₹2 Lakh Pool",
  },
  {
    icon: BookOpen,
    title: "Free home delivery of Srila Prabhupada’s biography",
    description:
      "A complimentary copy of the biography delivered to the participant’s doorstep.",
    badge: "Complimentary Copy",
  },
  {
    icon: GraduationCap,
    title: "Special learning classes",
    description:
      "Special classes to help participants understand the subject and prepare for the contest.",
    badge: "Guided Sessions",
  },
  {
    icon: Compass,
    title: "Opportunity to learn and grow",
    description:
      "Explore leadership, determination, character and values through the life and teachings of Srila Prabhupada.",
    badge: "Values & Leadership",
  },
];

const registrationSteps = [
  {
    step: "01",
    title: "Fill Registration Form",
    description:
      "Enter participant details and your full postal address for free biography delivery.",
  },
  {
    step: "02",
    title: `Pay ₹${REGISTRATION_FEE} via Razorpay`,
    description:
      "Complete the ₹200 registration fee securely via UPI, Cards, or NetBanking.",
  },
  {
    step: "03",
    title: "Share on WhatsApp",
    description: `Send your registration and payment confirmation to ${WHATSAPP_NUMBER} for next steps.`,
  },
];

const SresthaOnline = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    loadRazorpaySDK().catch((err) =>
      console.warn("Razorpay SDK preload warning:", err),
    );
  }, []);

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [confirmedDetails, setConfirmedDetails] = useState(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const todayStr = new Date().toISOString().split("T")[0];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "whatsApp" || name === "contactNumber") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({
        ...prev,
        [name]: digitsOnly,
      }));
      setErrors((prev) => ({ ...prev, [name]: "" }));
      return;
    }

    if (name === "pinCode") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 6);
      setFormData((prev) => ({
        ...prev,
        pinCode: digitsOnly,
      }));
      setErrors((prev) => ({ ...prev, pinCode: "" }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSameAsWhatsApp = () => {
    if (!formData.whatsApp) return;
    setFormData((prev) => ({
      ...prev,
      contactNumber: prev.whatsApp,
    }));
    setErrors((prev) => ({ ...prev, contactNumber: "" }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Participant full name is required.";
    }

    if (!formData.dob) {
      newErrors.dob = "Date of birth is required.";
    } else if (formData.dob > todayStr) {
      newErrors.dob = "Date of birth cannot be in the future.";
    }

    if (!formData.whatsApp) {
      newErrors.whatsApp = "WhatsApp number is required.";
    } else if (!/^[0-9]{10}$/.test(formData.whatsApp)) {
      newErrors.whatsApp = "Enter a valid 10-digit WhatsApp number.";
    }

    if (!formData.contactNumber) {
      newErrors.contactNumber = "Contact number is required.";
    } else if (!/^[0-9]{10}$/.test(formData.contactNumber)) {
      newErrors.contactNumber = "Enter a valid 10-digit contact number.";
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.doorNumber.trim()) {
      newErrors.doorNumber = "Door / House number is required.";
    }

    if (!formData.streetName.trim()) {
      newErrors.streetName = "Street name is required.";
    }

    if (!formData.areaLocality.trim()) {
      newErrors.areaLocality = "Area / Locality is required.";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required.";
    }

    if (!formData.state.trim()) {
      newErrors.state = "State is required.";
    }

    if (!formData.pinCode) {
      newErrors.pinCode = "PIN code is required.";
    } else if (!/^[0-9]{6}$/.test(formData.pinCode)) {
      newErrors.pinCode = "Enter a valid 6-digit PIN code.";
    }

    if (!formData.declaration) {
      newErrors.declaration =
        "Please accept the declaration confirming your details are accurate and consent to be contacted.";
    }

    return newErrors;
  };

  const buildWhatsAppConfirmationMessage = (details) => {
    if (!details) return "";
    const lines = [
      "Hare Krishna! I have completed my SRESTHA Contest 2026 (General Public) registration & payment.",
      "",
      `*Participant Name:* ${details.fullName}`,
      `*Date of Birth:* ${details.dob}`,
      `*WhatsApp Number:* +91 ${details.whatsApp}`,
      `*Contact Number:* +91 ${details.contactNumber}`,
    ];

    if (details.guardianName) {
      lines.push(`*Parent / Guardian Name:* ${details.guardianName}`);
    }
    if (details.email) {
      lines.push(`*Email:* ${details.email}`);
    }

    lines.push(
      `*Address:* ${details.doorNumber}, ${details.streetName}, ${details.areaLocality}, ${details.city}, ${details.state} - ${details.pinCode}`,
      "",
      `*Registration Fee Paid:* ₹${REGISTRATION_FEE}`,
      `*Payment ID:* ${details.paymentId}`,
      `*Order ID:* ${details.orderId}`,
      "*Organiser:* ISKCON Vijayawada",
    );

    return lines.join("\n");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPaymentError("");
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

    const registrationSnapshot = {
      submittedAt: new Date().toLocaleString("en-IN"),
      fullName: formData.fullName.trim(),
      dob: formData.dob,
      whatsApp: formData.whatsApp,
      guardianName: formData.guardianName.trim(),
      contactNumber: formData.contactNumber,
      email: formData.email.trim(),
      doorNumber: formData.doorNumber.trim(),
      streetName: formData.streetName.trim(),
      areaLocality: formData.areaLocality.trim(),
      city: formData.city.trim(),
      state: formData.state.trim(),
      pinCode: formData.pinCode,
    };

    const declarationAccepted = formData.declaration;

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
        description:
          "SRESTHA Contest 2026 (General Public) - Registration Fee",
        order_id: order.id,
        prefill: {
          name: registrationSnapshot.fullName,
          email: registrationSnapshot.email || "",
          contact: `+91${registrationSnapshot.contactNumber || registrationSnapshot.whatsApp}`,
        },
        notes: {
          eventName: "SRESTHA Contest 2026 - General Public",
          organiser: "ISKCON Vijayawada",
          participantName: registrationSnapshot.fullName.slice(0, 250),
          dob: registrationSnapshot.dob,
          whatsApp: registrationSnapshot.whatsApp,
          contactNumber: registrationSnapshot.contactNumber,
          guardianName: (
            registrationSnapshot.guardianName || "N/A"
          ).slice(0, 250),
          email: (registrationSnapshot.email || "N/A").slice(0, 250),
          address: `${registrationSnapshot.doorNumber}, ${registrationSnapshot.streetName}, ${registrationSnapshot.areaLocality}`.slice(
            0,
            250,
          ),
          cityStatePin:
            `${registrationSnapshot.city}, ${registrationSnapshot.state} - ${registrationSnapshot.pinCode}`.slice(
              0,
              250,
            ),
        },
        handler: async function (response) {
          try {
            setLoading(true);
            const verifyRes = await postPaymentApi("verify-payment", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              donationDetails: {
                eventName: "SRESTHA Contest 2026 - General Public",
                organiser: "ISKCON Vijayawada",
                amount: REGISTRATION_FEE,
                ...registrationSnapshot,
              },
            });

            if (verifyRes?.data?.success) {
              try {
                await submitSresthaRegistrationToSheet({
                  details: registrationSnapshot,
                  registrationMode: "Online",
                  paymentStatus: "Payment Successful",
                  paymentMode: "Razorpay (Online)",
                  paymentId: response.razorpay_payment_id || "N/A",
                  orderId: response.razorpay_order_id || "N/A",
                  declaration: declarationAccepted,
                });
              } catch (sheetErr) {
                console.error("Error storing registration data:", sheetErr);
                setPaymentError(
                  `Payment succeeded (Payment ID: ${response.razorpay_payment_id || "N/A"}), but saving to the registration sheet encountered an error. Please share your details below on WhatsApp (${WHATSAPP_NUMBER}).`,
                );
              }

              setConfirmedDetails({
                ...registrationSnapshot,
                paymentId: response.razorpay_payment_id || "",
                orderId: response.razorpay_order_id || "",
              });
              setShowSuccessModal(true);
              setFormData(initialFormState);
              setErrors({});
            } else {
              setPaymentError(
                `Payment verification failed. Please contact the registration team on WhatsApp (${WHATSAPP_NUMBER}) with Payment ID: ${response.razorpay_payment_id || "N/A"}.`,
              );
            }
          } catch (err) {
            console.error("Payment verification error:", err);
            setPaymentError(
              `Payment verification could not be completed. Please contact the registration team on WhatsApp (${WHATSAPP_NUMBER}) with Payment ID: ${response.razorpay_payment_id || "N/A"}.`,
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
        setPaymentError(
          "Payment Failed: " +
            (response?.error?.description ||
              "Transaction could not be completed. Please try again."),
        );
      });
      rzp.open();
    } catch (err) {
      console.error("Error initiating payment:", err);
      setPaymentError(
        err?.response?.data?.error ||
          err?.message ||
          "Unable to initiate Razorpay payment. Please try again.",
      );
      setLoading(false);
    }
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    setConfirmedDetails(null);
    setCopiedSummary(false);
  };

  const handleCopySummary = async () => {
    if (!confirmedDetails) return;
    const message = buildWhatsAppConfirmationMessage(confirmedDetails);
    try {
      await navigator.clipboard.writeText(message);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const getInputClass = (hasError, isRoundedRight = false) => {
    const radiusClass = isRoundedRight ? "rounded-r-xl flex-1" : "rounded-xl";
    const borderClass = hasError
      ? "border-red ring-2 ring-red/15"
      : "border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20";
    return `block w-full min-w-0 max-w-full min-h-[46px] bg-[#FAF9F6] !border ${radiusClass} !px-3.5 sm:!px-4 !py-3 text-sm sm:text-base text-gray-800 placeholder:text-gray-400 outline-none transition-all ${borderClass}`;
  };

  return (
    <>
      <Helmet>
        <title>
          SRESTHA Contest 2026 – General Public Registration | ISKCON Vijayawada
        </title>
        <meta
          name="description"
          content="Register for SRESTHA Contest 2026 organised by ISKCON Vijayawada. Open to the general public with prizes worth ₹2,00,000, free home delivery of Srila Prabhupada's biography, and special learning classes. Registration fee ₹200."
        />
      </Helmet>

      <Header />

      <div className="bg-[#FAF7F0] min-h-screen flex flex-col font-open-sans overflow-x-hidden pb-10 sm:pb-12">
        {/* Hero Banner (uses div to avoid global Footer.css section rules) */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#4D0A0C] via-[#9E161A] to-[#DE7D0D] text-white pt-12 pb-20 sm:pt-16 md:pt-24 sm:pb-28 !px-4 sm:!px-6 lg:!px-8 text-center shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12)_0%,transparent_65%)] pointer-events-none" />

          {/* Rotating Traditional Mandala Backdrop */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.07] select-none pointer-events-none w-[620px] h-[620px] animate-[spin_180s_linear_infinite]">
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

          <div className="max-w-5xl mx-auto relative z-10 space-y-5 sm:space-y-6">
            {/* Organiser & Category Badges */}
            <div className="flex flex-wrap items-center justify-center !gap-2 sm:!gap-2.5">
              <span className="inline-flex items-center justify-center !gap-2 !px-3.5 sm:!px-4 !py-1.5 rounded-full bg-white/15 backdrop-blur-md !border border-white/25 text-[11px] sm:text-sm font-semibold tracking-wider uppercase shadow-inner text-white text-center">
                <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse shrink-0" />
                <span>ISKCON Vijayawada • SRESTHA Contest 2026</span>
              </span>
              <span className="inline-flex items-center !gap-1.5 px-3.5 !py-1.5 rounded-full bg-amber-300/20 !border border-amber-300/40 text-yellow-200 text-[11px] sm:text-sm font-bold tracking-wide uppercase">
                General Public
              </span>
            </div>

            {/* Hero Headline */}
            <div className="space-y-3">
              <p className="text-[11px] sm:text-sm uppercase tracking-[0.18em] sm:tracking-[0.22em] text-yellow-200 font-bold text-center m-0">
                Registration Landing Page – General Public
              </p>
              <h1 className="font-dm-serif text-[28px] sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-white drop-shadow-md m-0">
                SRESTHA Contest 2026{" "}
                <span className="block text-yellow-300 mt-1">
                  Unleash Your Leadership Potential
                </span>
              </h1>
            </div>

            <p className="text-white/95 text-sm sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-normal text-center m-0">
              An opportunity for everyone to explore the character, vision,
              determination and leadership qualities of{" "}
              <strong className="text-yellow-200 font-semibold">
                His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada
              </strong>
              .
            </p>

            {/* Hero Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection("registration-form")}
                className="w-full sm:w-auto inline-flex items-center justify-center !gap-2 bg-gradient-to-r from-amber-300 to-yellow-400 hover:from-yellow-300 hover:to-amber-300 text-darkred font-extrabold text-base sm:text-lg px-6 sm:px-8 py-3.5 rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-0.5 !border-0 cursor-pointer"
              >
                <CreditCard className="w-5 h-5 shrink-0" />
                <span>Register Now • ₹{REGISTRATION_FEE}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("about-srestha")}
                className="w-full sm:w-auto inline-flex items-center justify-center !gap-2 bg-white/15 hover:bg-white/25 text-white !border border-white/30 font-semibold text-sm sm:text-base px-6 py-3.5 rounded-2xl transition-all cursor-pointer backdrop-blur-sm"
              >
                <span>Explore Contest Details</span>
                <ArrowDown className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Overlapping 3-Card Key Highlights Strip */}
        <div className="max-w-4xl mx-auto w-full !px-4 sm:!px-6 -mt-10 sm:-mt-14 relative z-20">
          <div className="grid grid-cols-1 sm:grid-cols-3 !gap-3 sm:!gap-4">
            <div className="bg-white rounded-2xl !p-4 sm:!p-5 shadow-xl shadow-amber-900/10 !border border-amber-200/80 flex items-center !gap-3.5 sm:!gap-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-red/10 text-red flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div className="text-left min-w-0">
                <div className="text-base sm:text-xl font-extrabold text-darkred tracking-wide leading-tight">
                  OPEN TO ALL
                </div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium mt-0.5">
                  No school-only restriction
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl !p-4 sm:!p-5 shadow-xl shadow-amber-900/10 !border border-amber-200/80 flex items-center !gap-3.5 sm:!gap-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-amber-500/15 text-orange flex items-center justify-center flex-shrink-0">
                <Trophy className="w-6 h-6" />
              </div>
              <div className="text-left min-w-0">
                <div className="text-base sm:text-xl font-extrabold text-darkred tracking-wide leading-tight">
                  ₹2 LAKH
                </div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium mt-0.5">
                  Worth of prizes
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl !p-4 sm:!p-5 shadow-xl shadow-amber-900/10 !border border-amber-200/80 flex items-center !gap-3.5 sm:!gap-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-emerald-500/10 text-emerald-700 flex items-center justify-center flex-shrink-0">
                <IndianRupee className="w-6 h-6" />
              </div>
              <div className="text-left min-w-0">
                <div className="text-base sm:text-xl font-extrabold text-darkred tracking-wide leading-tight">
                  ₹{REGISTRATION_FEE}
                </div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium mt-0.5">
                  Registration fee
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Container */}
        <div className="max-w-6xl mx-auto !px-4 sm:!px-6 lg:!px-8 py-8 sm:py-14 flex-grow w-full space-y-10 sm:space-y-16">
          {/* About Srestha & Who Can Participate */}
          <div
            id="about-srestha"
            className="scroll-mt-24 bg-white rounded-3xl shadow-xl shadow-amber-900/5 !border border-amber-200/70 !p-5 sm:!p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red via-orange to-yellow-500" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* Portrait Card */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="relative w-full max-w-sm rounded-2xl overflow-hidden shadow-xl !border-2 border-amber-200 bg-darkred">
                  <img
                    src={srilaPrabhupadaImg}
                    alt="His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada"
                    className="w-full h-64 sm:h-80 object-cover object-top block"
                  />
                  <div className="bg-gradient-to-t from-darkred via-darkred/95 to-darkred/85 !px-4 py-3.5 text-center text-white">
                    <p className="text-[11px] uppercase tracking-widest text-yellow-300 font-semibold text-center m-0">
                      His Divine Grace
                    </p>
                    <p className="font-dm-serif text-sm sm:text-base font-bold text-center mb-0 mt-0.5 text-white">
                      A. C. Bhaktivedanta Swami Srila Prabhupada
                    </p>
                  </div>
                </div>
              </div>

              {/* About + Eligibility Text */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left min-w-0">
                <div className="space-y-3">
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-orange bg-orange/10 px-3.5 !py-1 rounded-full">
                    Organiser: ISKCON Vijayawada
                  </span>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-darkred font-dm-serif text-left m-0">
                    About SRESTHA
                  </h2>
                  <p className="text-gray-700 text-sm sm:text-lg leading-relaxed text-left m-0">
                    SRESTHA is an opportunity for the general public to learn
                    about and reflect on the life, character, vision,
                    determination and leadership qualities of Srila Prabhupada.
                    Participants can take part in the contest, learn through
                    guided sessions and discover practical lessons in values,
                    confidence and leadership.
                  </p>
                </div>

                {/* Who Can Participate */}
                <div className="bg-gradient-to-r from-amber-50 via-orange-50/70 to-rose-50/60 !border border-orange/30 rounded-2xl !p-4 sm:!p-6 shadow-sm">
                  <div className="flex items-start !gap-3 sm:!gap-3.5">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-red to-orange text-white flex items-center justify-center flex-shrink-0 shadow">
                      <Users className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5 text-left min-w-0 flex-1">
                      <h3 className="text-lg sm:text-xl font-bold text-darkred text-left m-0 font-dm-serif">
                        Who Can Participate?
                      </h3>
                      <p className="text-gray-800 text-sm sm:text-base leading-relaxed text-left m-0">
                        The contest is open to the{" "}
                        <strong className="text-red font-bold">
                          general public
                        </strong>
                        . It is{" "}
                        <strong className="text-darkred">
                          not restricted to school students
                        </strong>
                        . Anyone interested in participating and learning is
                        welcome to register.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* What Participants Receive */}
          <div className="space-y-6 sm:space-y-8">
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-red bg-red/10 px-3.5 !py-1 rounded-full">
                Contest Benefits
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-darkred font-dm-serif text-center m-0">
                What Participants Receive
              </h2>
              <p className="text-gray-600 text-sm sm:text-base text-center m-0">
                Every participant enjoys complimentary study resources, guided
                sessions, and a chance to win grand prizes.
              </p>
              <div className="w-20 h-1.5 bg-gradient-to-r from-red to-orange mx-auto rounded-full !mt-2" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 !gap-4 sm:!gap-5">
              {participantBenefits.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group bg-white rounded-2xl !p-5 sm:!p-6 shadow-md hover:shadow-xl !border border-amber-200/70 hover:border-orange/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 relative overflow-hidden text-left"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red to-orange opacity-85" />
                    <div className="space-y-3.5 sm:space-y-4">
                      <div className="flex items-center justify-between !gap-2">
                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-red/10 to-orange/15 text-red flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-orange bg-orange/10 px-2.5 !py-1 rounded-full text-right leading-tight">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-darkred font-dm-serif leading-snug text-left m-0">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed text-left m-0">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* How Registration Works Strip */}
          <div className="bg-white rounded-3xl shadow-md !border border-amber-200/70 !p-5 sm:!p-8">
            <div className="flex items-center justify-center !gap-2 !mb-5 sm:!mb-6 text-center">
              <ClipboardCheck className="w-5 h-5 text-orange shrink-0" />
              <h3 className="text-lg sm:text-xl font-bold text-darkred font-dm-serif m-0">
                Simple 3-Step Registration Process
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 !gap-3.5 sm:!gap-5">
              {registrationSteps.map((s) => (
                <div
                  key={s.step}
                  className="bg-[#FAF9F6] rounded-2xl !p-4 sm:!p-5 !border border-amber-200/60 flex items-start gap-3.5 text-left"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red to-orange text-white font-extrabold text-sm flex items-center justify-center flex-shrink-0 shadow-sm">
                    {s.step}
                  </div>
                  <div className="space-y-1 text-left min-w-0 flex-1">
                    <h4 className="text-base font-bold text-darkred text-left m-0">
                      {s.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-left m-0">
                      {s.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Registration Form Container */}
          <div id="registration-form" className="scroll-mt-24 max-w-4xl mx-auto">
            <div className="text-center mb-6 sm:mb-8">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-orange bg-orange/10 px-3.5 !py-1 rounded-full !mb-2">
                Online Registration • ₹{REGISTRATION_FEE} Fee
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-darkred font-dm-serif text-center m-0">
                General Public Registration Form
              </h2>
              <p className="text-gray-600 text-sm sm:text-base !mt-2 max-w-xl mx-auto text-center m-0">
                Fill in your participant and delivery address details below and
                complete your ₹{REGISTRATION_FEE} registration securely via
                Razorpay.
              </p>
              <div className="w-24 h-1.5 bg-gradient-to-r from-red to-orange mx-auto !mt-3 rounded-full" />
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="bg-white rounded-3xl shadow-xl shadow-amber-900/10 !border border-amber-200/70 overflow-hidden">
                {/* Form Header Bar */}
                <div className="bg-gradient-to-r from-darkred via-red to-orange !px-5 sm:!px-10 !py-4 text-white flex flex-wrap items-center justify-between !gap-3">
                  <div className="text-left min-w-0">
                    <p className="text-[11px] uppercase tracking-widest text-yellow-200 font-bold text-left m-0">
                      ISKCON Vijayawada
                    </p>
                    <p className="text-base sm:text-lg font-bold text-white font-dm-serif text-left m-0">
                      SRESTHA Contest 2026 – Registration Details
                    </p>
                  </div>
                  <span className="inline-flex items-center !gap-1.5 bg-white/15 !border border-white/25 px-3.5 !py-1.5 rounded-full text-xs sm:text-sm font-bold text-yellow-200 shrink-0">
                    Fee: ₹{REGISTRATION_FEE}
                  </span>
                </div>

                <div className="!p-5 sm:!p-10 text-left">
                  {/* Part 1: Participant Information */}
                  <div className="flex items-center !gap-3 !mb-5 sm:!mb-6">
                    <div className="!p-2.5 sm:!p-3 bg-orange/10 rounded-xl text-orange shrink-0">
                      <User className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div className="text-left min-w-0 flex-1">
                      <h3 className="text-lg sm:text-2xl font-bold text-darkred text-left m-0 font-dm-serif">
                        Participant Information
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 text-left m-0">
                        Open to the general public • All age groups welcome
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 !gap-4 sm:!gap-6">
                    {/* Participant Full Name */}
                    <div className="space-y-1.5 text-left min-w-0">
                      <label className="text-sm font-bold text-gray-700 block text-left !mb-1">
                        Participant Full Name{" "}
                        <span className="text-red">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className={getInputClass(errors.fullName)}
                        placeholder="Enter participant full name"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 text-left m-0">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Date of Birth */}
                    <div className="space-y-1.5 text-left min-w-0">
                      <label className="text-sm font-bold text-gray-700 block text-left !mb-1">
                        Date of Birth <span className="text-red">*</span>
                      </label>
                      <input
                        type="date"
                        name="dob"
                        value={formData.dob}
                        max={todayStr}
                        onChange={handleInputChange}
                        className={getInputClass(errors.dob)}
                      />
                      {errors.dob && (
                        <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 text-left m-0">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          {errors.dob}
                        </p>
                      )}
                    </div>

                    {/* WhatsApp Number */}
                    <div className="space-y-1.5 text-left min-w-0">
                      <label className="text-sm font-bold text-gray-700 block text-left !mb-1">
                        WhatsApp Number <span className="text-red">*</span>
                      </label>
                      <div className="flex w-full">
                        <span className="inline-flex items-center !px-3 sm:!px-4 rounded-l-xl !border !border-r-0 border-gray-200 bg-gray-100 text-gray-700 font-semibold text-sm shrink-0">
                          +91
                        </span>
                        <input
                          type="tel"
                          name="whatsApp"
                          inputMode="numeric"
                          value={formData.whatsApp}
                          onChange={handleInputChange}
                          className={getInputClass(errors.whatsApp, true)}
                          placeholder="10-digit WhatsApp number"
                        />
                      </div>
                      {errors.whatsApp && (
                        <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 text-left m-0">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          {errors.whatsApp}
                        </p>
                      )}
                    </div>

                    {/* Contact Number */}
                    <div className="space-y-1.5 text-left min-w-0">
                      <div className="flex flex-wrap items-center justify-between !gap-2 !mb-1">
                        <label className="text-sm font-bold text-gray-700 block text-left m-0">
                          Contact Number <span className="text-red">*</span>
                        </label>
                        {formData.whatsApp &&
                          formData.contactNumber !== formData.whatsApp && (
                            <button
                              type="button"
                              onClick={handleSameAsWhatsApp}
                              className="text-xs font-semibold text-orange hover:text-red underline bg-transparent !border-0 !p-0 cursor-pointer"
                            >
                              Same as WhatsApp
                            </button>
                          )}
                      </div>
                      <div className="flex w-full">
                        <span className="inline-flex items-center !px-3 sm:!px-4 rounded-l-xl !border !border-r-0 border-gray-200 bg-gray-100 text-gray-700 font-semibold text-sm shrink-0">
                          +91
                        </span>
                        <input
                          type="tel"
                          name="contactNumber"
                          inputMode="numeric"
                          value={formData.contactNumber}
                          onChange={handleInputChange}
                          className={getInputClass(errors.contactNumber, true)}
                          placeholder="10-digit mobile number"
                        />
                      </div>
                      {errors.contactNumber && (
                        <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 text-left m-0">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          {errors.contactNumber}
                        </p>
                      )}
                    </div>

                    {/* Parent / Guardian Name (if applicable) */}
                    <div className="space-y-1.5 text-left min-w-0">
                      <label className="text-sm font-bold text-gray-700 block text-left !mb-1">
                        Parent / Guardian Name (if applicable){" "}
                        <span className="text-xs font-normal text-gray-500">
                          (Optional)
                        </span>
                      </label>
                      <input
                        type="text"
                        name="guardianName"
                        value={formData.guardianName}
                        onChange={handleInputChange}
                        className={getInputClass(false)}
                        placeholder="Enter parent / guardian name (if applicable)"
                      />
                    </div>

                    {/* Email Address */}
                    <div className="space-y-1.5 text-left min-w-0">
                      <label className="text-sm font-bold text-gray-700 block text-left !mb-1">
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
                        className={getInputClass(errors.email)}
                        placeholder="your.email@example.com"
                      />
                      {errors.email && (
                        <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 text-left m-0">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Part 2: Delivery Address */}
                  <div className="flex items-center !gap-3 !py-5 sm:!py-6 border-t border-gray-100 mt-7 sm:mt-8">
                    <div className="!p-2.5 sm:!p-3 bg-orange/10 rounded-xl text-orange shrink-0">
                      <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div className="text-left min-w-0 flex-1">
                      <h3 className="text-lg sm:text-2xl font-bold text-darkred text-left m-0 font-dm-serif">
                        Address for Biography Delivery
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 text-left m-0">
                        Required for complimentary home delivery of Srila
                        Prabhupada’s biography
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 !gap-4 sm:!gap-6">
                    {/* Door / House Number */}
                    <div className="space-y-1.5 text-left min-w-0">
                      <label className="text-sm font-bold text-gray-700 block text-left !mb-1">
                        Door / House Number <span className="text-red">*</span>
                      </label>
                      <input
                        type="text"
                        name="doorNumber"
                        value={formData.doorNumber}
                        onChange={handleInputChange}
                        className={getInputClass(errors.doorNumber)}
                        placeholder="E.g., D.No. 12-4-56, Flat 201"
                      />
                      {errors.doorNumber && (
                        <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 text-left m-0">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          {errors.doorNumber}
                        </p>
                      )}
                    </div>

                    {/* Street Name */}
                    <div className="space-y-1.5 text-left min-w-0">
                      <label className="text-sm font-bold text-gray-700 block text-left !mb-1">
                        Street Name <span className="text-red">*</span>
                      </label>
                      <input
                        type="text"
                        name="streetName"
                        value={formData.streetName}
                        onChange={handleInputChange}
                        className={getInputClass(errors.streetName)}
                        placeholder="Enter street or colony road name"
                      />
                      {errors.streetName && (
                        <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 text-left m-0">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          {errors.streetName}
                        </p>
                      )}
                    </div>

                    {/* Area / Locality */}
                    <div className="space-y-1.5 text-left min-w-0">
                      <label className="text-sm font-bold text-gray-700 block text-left !mb-1">
                        Area / Locality <span className="text-red">*</span>
                      </label>
                      <input
                        type="text"
                        name="areaLocality"
                        value={formData.areaLocality}
                        onChange={handleInputChange}
                        className={getInputClass(errors.areaLocality)}
                        placeholder="Enter area, locality, or landmark"
                      />
                      {errors.areaLocality && (
                        <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 text-left m-0">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          {errors.areaLocality}
                        </p>
                      )}
                    </div>

                    {/* City */}
                    <div className="space-y-1.5 text-left min-w-0">
                      <label className="text-sm font-bold text-gray-700 block text-left !mb-1">
                        City <span className="text-red">*</span>
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className={getInputClass(errors.city)}
                        placeholder="E.g., Vijayawada"
                      />
                      {errors.city && (
                        <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 text-left m-0">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          {errors.city}
                        </p>
                      )}
                    </div>

                    {/* State */}
                    <div className="space-y-1.5 text-left min-w-0">
                      <label className="text-sm font-bold text-gray-700 block text-left !mb-1">
                        State <span className="text-red">*</span>
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className={getInputClass(errors.state)}
                        placeholder="E.g., Andhra Pradesh"
                      />
                      {errors.state && (
                        <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 text-left m-0">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          {errors.state}
                        </p>
                      )}
                    </div>

                    {/* PIN Code */}
                    <div className="space-y-1.5 text-left min-w-0">
                      <label className="text-sm font-bold text-gray-700 block text-left !mb-1">
                        PIN Code <span className="text-red">*</span>
                      </label>
                      <input
                        type="text"
                        name="pinCode"
                        inputMode="numeric"
                        maxLength={6}
                        value={formData.pinCode}
                        onChange={handleInputChange}
                        className={getInputClass(errors.pinCode)}
                        placeholder="6-digit PIN code"
                      />
                      {errors.pinCode && (
                        <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 text-left m-0">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          {errors.pinCode}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Registration Fee & Payment Summary Box */}
                  <div className="mt-7 sm:mt-8 bg-gradient-to-r from-amber-50 to-orange-50/75 !border border-orange/30 rounded-2xl !p-4 sm:!p-6 space-y-2.5 text-left">
                    <div className="flex flex-wrap items-center justify-between !gap-2">
                      <div className="flex items-center !gap-2 min-w-0">
                        <ShieldCheck className="w-5 h-5 text-orange shrink-0" />
                        <span className="text-base sm:text-lg font-bold text-darkred">
                          Registration Fee &amp; Razorpay Checkout
                        </span>
                      </div>
                      <span className="text-base sm:text-xl font-extrabold text-red">
                        ₹{REGISTRATION_FEE} per participant
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed text-left m-0">
                      Clicking the button below opens the secure{" "}
                      <strong className="text-gray-900">Razorpay</strong>{" "}
                      payment gateway for ₹{REGISTRATION_FEE} (UPI, Cards,
                      NetBanking &amp; Wallets). After payment verification, you
                      can immediately share your confirmation on WhatsApp (
                      <strong className="text-gray-900">
                        {WHATSAPP_NUMBER}
                      </strong>
                      ).
                    </p>
                  </div>

                  {/* Part 3: Declaration / Consent */}
                  <div className="flex items-center !gap-3 pt-7 sm:pt-8 !pb-4">
                    <div className="!p-2.5 bg-orange text-white rounded-xl shadow-md shrink-0">
                      <CheckSquare className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-darkred text-left m-0 font-dm-serif">
                      Declaration / Consent <span className="text-red">*</span>
                    </h3>
                  </div>

                  <div className="mb-6 sm:mb-8 text-left">
                    <label className="flex items-start !gap-3 cursor-pointer group !p-3.5 sm:!p-4 rounded-xl bg-[#FAF9F6] !border border-gray-200 hover:border-orange/40 transition-colors text-left m-0">
                      <input
                        type="checkbox"
                        name="declaration"
                        checked={formData.declaration}
                        onChange={handleInputChange}
                        className="!mt-1 w-5 h-5 text-orange rounded border-orange/30 focus:ring-orange accent-orange cursor-pointer flex-shrink-0"
                      />
                      <span className="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-gray-900 leading-relaxed text-left">
                        I confirm that all the details provided above are
                        accurate and consent to be contacted by the ISKCON
                        Vijayawada registration team regarding SRESTHA Contest
                        2026, learning classes, and biography delivery.
                      </span>
                    </label>
                    {errors.declaration && (
                      <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-2 text-left m-0">
                        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        {errors.declaration}
                      </p>
                    )}
                  </div>

                  {paymentError && (
                    <div className="mb-6 bg-rose-50 !border border-red/30 text-darkred rounded-2xl !p-4 flex items-start !gap-3 text-left">
                      <AlertCircle className="w-5 h-5 text-red flex-shrink-0 mt-0.5" />
                      <div className="text-sm leading-relaxed flex-1 text-left min-w-0 break-words">
                        <p className="font-bold text-red text-left m-0">
                          Payment Notice
                        </p>
                        <p className="text-left mb-0 mt-0.5">{paymentError}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-center !pt-5 sm:!pt-6 border-t border-orange/20">
                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-gradient-to-r from-red to-orange hover:from-darkred hover:to-red text-white font-bold text-sm sm:text-lg !px-5 sm:!px-14 !py-3.5 sm:!py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-0.5 w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center !gap-2 sm:!gap-2.5 !border-0 cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin shrink-0" />
                          <span>Processing Payment...</span>
                        </>
                      ) : (
                        <>
                          <CreditCard className="w-5 h-5 shrink-0" />
                          <span>
                            Pay ₹{REGISTRATION_FEE} &amp; Complete Registration
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Fee, Payment & WhatsApp Assistance Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 !gap-5 sm:!gap-6">
            {/* Registration Fee and Payment */}
            <div className="bg-white rounded-3xl shadow-lg !border border-amber-200/70 !p-5 sm:!p-8 flex flex-col justify-between space-y-5 relative overflow-hidden text-left">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red to-orange" />
              <div className="space-y-4">
                <div className="flex items-center !gap-3">
                  <div className="w-11 h-11 rounded-xl bg-red/10 text-red flex items-center justify-center flex-shrink-0">
                    <IndianRupee className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg sm:text-2xl font-bold text-darkred font-dm-serif text-left m-0">
                    Registration Fee &amp; Payment
                  </h3>
                </div>

                <div className="bg-[#FAF9F6] !border border-orange/20 rounded-2xl !p-4 flex flex-wrap items-center justify-between !gap-2 sm:!gap-3">
                  <span className="text-sm font-semibold text-gray-700">
                    Registration Fee
                  </span>
                  <span className="text-lg sm:text-xl font-extrabold text-red">
                    ₹{REGISTRATION_FEE} per participant
                  </span>
                </div>

                <p className="text-sm sm:text-base text-gray-600 leading-relaxed text-left m-0">
                  Complete your ₹{REGISTRATION_FEE} registration online via
                  Razorpay in the form above. Payment instructions can also be
                  provided by the registration team if you need any assistance.
                </p>
              </div>

              <div className="!pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between !gap-2 text-xs sm:text-sm text-gray-600">
                <span className="font-semibold text-darkred">Organiser:</span>
                <span className="font-bold text-gray-900">
                  ISKCON Vijayawada
                </span>
              </div>
            </div>

            {/* WhatsApp Registration and Assistance */}
            <div className="bg-gradient-to-br from-emerald-50 via-white to-emerald-50/70 rounded-3xl shadow-lg !border border-emerald-200 !p-5 sm:!p-8 flex flex-col justify-between space-y-5 relative overflow-hidden text-left">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#25D366]" />
              <div className="space-y-3">
                <div className="flex items-center !gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#25D366]/15 text-[#128C7E] flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg sm:text-2xl font-bold text-emerald-950 font-dm-serif text-left m-0">
                    WhatsApp Registration &amp; Assistance
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-gray-700 leading-relaxed text-left m-0">
                  After completing the registration and payment, participants
                  can share their registration details and payment confirmation
                  through WhatsApp.
                </p>

                <p className="text-sm text-gray-600 leading-relaxed text-left m-0">
                  The registration team can assist with registration-related
                  queries and next steps.
                </p>
              </div>

              <div className="space-y-3 !pt-1">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center !gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] !text-white font-bold py-3.5 !px-4 sm:!px-6 rounded-2xl shadow-md hover:shadow-lg transition-all text-sm sm:text-base text-center !no-underline"
                >
                  <FaWhatsapp className="w-5 h-5 flex-shrink-0" />
                  <span>WhatsApp Support: {WHATSAPP_NUMBER}</span>
                </a>
                <p className="text-xs text-center text-gray-600 m-0">
                  Or call / message{" "}
                  <a
                    href={`tel:${WHATSAPP_NUMBER}`}
                    className="font-bold !text-emerald-800 hover:underline"
                  >
                    {WHATSAPP_NUMBER}
                  </a>{" "}
                  • ISKCON Vijayawada Registration Team
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* Success Confirmation Modal */}
      <AnimatePresence>
        {showSuccessModal && confirmedDetails && (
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

                <div className="space-y-1.5">
                  <h2 className="font-dm-serif text-2xl sm:text-3xl font-black text-darkred text-center m-0">
                    Registration Confirmed!
                  </h2>
                  <p className="text-sm text-gray-600 text-center m-0">
                    Hare Krishna! Your payment and registration for{" "}
                    <strong>
                      SRESTHA Contest 2026 – General Public (ISKCON Vijayawada)
                    </strong>{" "}
                    are confirmed.
                  </p>
                </div>

                <div className="bg-[#FAF9F6] !border border-orange/15 rounded-2xl !p-4 sm:!p-5 text-left space-y-3 shadow-inner">
                  <div className="border-b border-orange/10 pb-2.5 flex flex-wrap justify-between items-center !gap-2 text-sm font-bold text-darkred">
                    <span>Participant Summary</span>
                    <span className="text-xs text-orange bg-orange/10 px-2.5 py-0.5 rounded-md font-semibold">
                      General Public
                    </span>
                  </div>

                  <div className="space-y-1.5 text-sm text-gray-700 text-left break-words">
                    <p className="text-left m-0">
                      <strong className="text-gray-900">Full Name:</strong>{" "}
                      {confirmedDetails.fullName}
                    </p>
                    <p className="text-left m-0">
                      <strong className="text-gray-900">Date of Birth:</strong>{" "}
                      {confirmedDetails.dob}
                    </p>
                    <p className="text-left m-0">
                      <strong className="text-gray-900">WhatsApp:</strong> +91{" "}
                      {confirmedDetails.whatsApp}
                    </p>
                    <p className="text-left m-0">
                      <strong className="text-gray-900">Contact Number:</strong>{" "}
                      +91 {confirmedDetails.contactNumber}
                    </p>
                    {confirmedDetails.guardianName && (
                      <p className="text-left m-0">
                        <strong className="text-gray-900">
                          Parent / Guardian:
                        </strong>{" "}
                        {confirmedDetails.guardianName}
                      </p>
                    )}
                    {confirmedDetails.email && (
                      <p className="text-left m-0">
                        <strong className="text-gray-900">Email:</strong>{" "}
                        {confirmedDetails.email}
                      </p>
                    )}
                    <p className="text-left m-0">
                      <strong className="text-gray-900">
                        Delivery Address:
                      </strong>{" "}
                      {confirmedDetails.doorNumber},{" "}
                      {confirmedDetails.streetName},{" "}
                      {confirmedDetails.areaLocality}, {confirmedDetails.city},{" "}
                      {confirmedDetails.state} – {confirmedDetails.pinCode}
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
                    {confirmedDetails.paymentId && (
                      <div className="flex flex-wrap justify-between items-center text-gray-600 !gap-1.5 sm:!gap-2">
                        <span className="font-semibold">Payment ID:</span>
                        <code className="bg-gray-100 !px-2 py-0.5 rounded font-mono text-xs text-gray-800 break-all">
                          {confirmedDetails.paymentId}
                        </code>
                      </div>
                    )}
                    {confirmedDetails.orderId && (
                      <div className="flex flex-wrap justify-between items-center text-gray-600 !gap-1.5 sm:!gap-2">
                        <span className="font-semibold">Order ID:</span>
                        <code className="bg-gray-100 !px-2 py-0.5 rounded font-mono text-xs text-gray-800 break-all">
                          {confirmedDetails.orderId}
                        </code>
                      </div>
                    )}
                  </div>
                </div>

                {/* Share on WhatsApp CTA */}
                <div className="bg-emerald-50 !border border-emerald-200 rounded-2xl !p-4 space-y-3 text-center">
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-emerald-900 text-center m-0">
                      Share Confirmation on WhatsApp
                    </p>
                    <p className="text-xs text-emerald-700 text-center m-0">
                      Send your registration details and payment confirmation to
                      our registration team ({WHATSAPP_NUMBER}) for next steps
                      and biography delivery updates.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={`${WHATSAPP_LINK}?text=${encodeURIComponent(
                        buildWhatsAppConfirmationMessage(confirmedDetails),
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center !gap-2 bg-[#25D366] hover:bg-[#1ebe5d] !text-white font-bold !py-3 !px-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 text-sm !no-underline cursor-pointer"
                    >
                      <FaWhatsapp className="w-5 h-5 flex-shrink-0" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center !gap-1.5 bg-white hover:bg-emerald-100 text-emerald-900 !border border-emerald-300 font-semibold !py-3 !px-4 rounded-xl transition-all text-sm cursor-pointer"
                    >
                      <Copy className="w-4 h-4 shrink-0" />
                      <span>{copiedSummary ? "Copied!" : "Copy"}</span>
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleModalClose}
                  className="w-full bg-gradient-to-r from-red to-orange hover:from-darkred hover:to-orange text-white font-extrabold py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 text-sm uppercase tracking-wide !border-0 outline-none cursor-pointer"
                >
                  Hare Krishna! Done
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SresthaOnline;
