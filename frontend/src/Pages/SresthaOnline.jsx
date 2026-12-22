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
  CheckSquare,
  Check,
  Loader2,
  AlertCircle,
  CreditCard,
  Users,
  Copy,
  ArrowDown,
  IndianRupee,
  ChevronDown,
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

const HOW_DID_YOU_KNOW_OPTIONS = [
  "WhatsApp Status",
  "Instagram",
  "Facebook",
  "YouTube",
  "Nataraja Gouranga Pr (Arjuna Yoga)",
  "Srikanth Narasimha Pr (Sankhya Yoga)",
  "Kesava Vraja Kishore Pr (Karma Yoga)",
  "Purna Sakti Pr (Jnana Yoga)",
  "Kalindhi Vallabhi Ma (Sannayasa Yoga)",
  "Sanatan Partha Sakha Pr (Dhyana Yoga)",
  "Krishna Radha Mohan Pr (Vijnana Yoga)",
  "Murali Vilas Krishna Pr (Akshara Yoga)",
  "Shyam Chaitanya Pr (Raja Vidya Yoga)",
  "Vani Ma Mandapeta (Vibhuti Yoga)",
  "Navina Tulasi Ma (Vishvarupa Yoga)",
  "Prasanna Rukmini Ma (Vishvarupa Yoga)",
  "Venkat Pr (Bhakti Yoga)",
  "Krishna Vraja Kanth Pr (Khetrajna Yoga)",
  "Dina Saran Gaur Pr (Gunatraya Yoga)",
  "Vinaya Nitai Dasa (Purushottama Yoga)",
  "Vrajdham Pr (Daivi Sampat Yoga)",
  "Charan Pr (Shraddha Yoga)",
  "Madhav Govinda Pr (Moksha Yoga)",
  "Others",
];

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
  howDidYouKnow: "",
  doorNumber: "",
  streetName: "",
  areaLocality: "",
  city: "",
  state: "",
  pinCode: "",
  declaration: false,
};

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

    if (!formData.howDidYouKnow) {
      newErrors.howDidYouKnow =
        "Please select how you got to know about this event.";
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
    if (details.howDidYouKnow) {
      lines.push(`*Known Through:* ${details.howDidYouKnow}`);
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
      howDidYouKnow: formData.howDidYouKnow,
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
        description: "SRESTHA Contest 2026 (General Public) - Registration Fee",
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
          guardianName: (registrationSnapshot.guardianName || "N/A").slice(
            0,
            250,
          ),
          email: (registrationSnapshot.email || "N/A").slice(0, 250),
          howDidYouKnow: registrationSnapshot.howDidYouKnow.slice(0, 250),
          address:
            `${registrationSnapshot.doorNumber}, ${registrationSnapshot.streetName}, ${registrationSnapshot.areaLocality}`.slice(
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
          "Unable to initiate payment. Please try again.",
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
      : "border-stone-300 focus:border-darkred focus:ring-2 focus:ring-darkred/15";
    return `block min-h-12 w-full min-w-0 max-w-full border-[1px] border-solid bg-white ${radiusClass} !px-3.5 !py-3 text-base text-stone-900 placeholder:text-stone-500 outline-none transition-[border-color,box-shadow] ${borderClass}`;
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

      <main className="flex min-h-screen flex-col overflow-x-clip bg-[#FAF7F0] !pb-12 sm:!pb-16">
        {/* Hero Banner (uses div to avoid global Footer.css section rules) */}
        <div className="relative isolate overflow-hidden bg-gradient-to-br from-[#450B0E] via-darkred to-[#8A2725] !px-4 !pb-16 !pt-12 text-center text-white sm:!px-6 sm:!pb-24 sm:!pt-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.16),transparent_60%)]" />

          {/* Traditional Mandala Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-40 h-[440px] w-[440px] select-none text-amber-100/10 md:h-[620px] md:w-[620px]"
          >
            <svg viewBox="0 0 100 100" className="h-full w-full fill-current">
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

          <div className="relative mx-auto flex max-w-4xl flex-col items-center !gap-5 sm:!gap-6">
            {/* Organiser & Category Badges */}
            <div className="flex flex-wrap items-center justify-center !gap-2 sm:!gap-2.5">
              <span className="inline-flex items-center justify-center !gap-2 rounded-full border-[1px] border-solid border-white/25 bg-white/10 !px-3.5 !py-1.5 text-center text-xs font-semibold leading-relaxed text-amber-50 sm:!px-4">
                <Sparkles
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-amber-200"
                />
                <span>ISKCON Vijayawada • SRESTHA Contest 2026</span>
              </span>
            </div>

            {/* Hero Headline */}
            <div>
              <h1 className="m-0 font-dm-serif text-4xl font-normal leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                SRESTHA Contest 2026{" "}
                <span className="block !mt-2 text-2xl leading-tight text-amber-200 sm:text-3xl lg:text-4xl">
                  Unleash Your Leadership Potential
                </span>
              </h1>
            </div>

            <p className="m-0 max-w-2xl text-center text-base font-normal leading-relaxed text-white/90 sm:text-lg">
              An opportunity for everyone to explore the character, vision,
              determination and leadership qualities of{" "}
              <strong className="font-semibold text-amber-100">
                His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada
              </strong>
              .
            </p>

            {/* Hero Actions */}
            <div className="flex w-full max-w-xs flex-col items-center justify-center !gap-3 !pt-1 sm:w-auto sm:max-w-none sm:flex-row">
              <button
                type="button"
                onClick={() => scrollToSection("registration-form")}
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center !gap-2 rounded-xl !border-0 bg-amber-200 !px-6 !py-3 text-sm font-bold text-darkred transition-colors hover:bg-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto sm:text-base"
              >
                <CreditCard className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>Register Now • ₹{REGISTRATION_FEE}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("about-srestha")}
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center !gap-2 rounded-xl border-[1px] border-solid border-white/40 bg-white/5 !px-6 !py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto sm:text-base"
              >
                <span>Explore Contest Details</span>
                <ArrowDown className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Key Highlights */}
        <div className="relative mx-auto -mt-7 w-full max-w-5xl !px-4 sm:-mt-10 sm:!px-6">
          <div className="grid grid-cols-1 divide-y divide-amber-100 rounded-2xl border-[1px] border-solid border-amber-200/80 bg-white shadow-sm shadow-amber-950/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex min-w-0 items-center !gap-3 !p-4 lg:!px-6 lg:!py-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-darkred">
                <Users className="w-5 h-5" />
              </div>
              <div className="text-left min-w-0">
                <div className="text-base sm:text-lg font-bold text-darkred tracking-tight leading-tight">
                  OPEN TO ALL
                </div>
                <div className="text-xs sm:text-[13px] text-gray-600 font-medium mt-0.5">
                  No school-only restriction
                </div>
              </div>
            </div>

            <div className="flex min-w-0 items-center !gap-3 !p-4 lg:!px-6 lg:!py-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-darkred">
                <Trophy className="w-5 h-5" />
              </div>
              <div className="text-left min-w-0">
                <div className="text-base sm:text-lg font-bold text-darkred tracking-tight leading-tight">
                  ₹2 LAKH
                </div>
                <div className="text-xs sm:text-[13px] text-gray-600 font-medium mt-0.5">
                  Worth of prizes
                </div>
              </div>
            </div>

            <div className="flex min-w-0 items-center !gap-3 !p-4 lg:!px-6 lg:!py-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-darkred">
                <IndianRupee className="w-5 h-5" />
              </div>
              <div className="text-left min-w-0">
                <div className="text-base sm:text-lg font-bold text-darkred tracking-tight leading-tight">
                  ₹{REGISTRATION_FEE}
                </div>
                <div className="text-xs sm:text-[13px] text-gray-600 font-medium mt-0.5">
                  Registration fee
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Container */}
        <div className="mx-auto flex w-full max-w-5xl flex-grow flex-col !gap-10 !px-4 !pt-8 sm:!gap-14 sm:!px-6 sm:!pt-12">
          {/* About Srestha */}
          <div
            id="about-srestha"
            className="scroll-mt-28 rounded-3xl border-[1px] border-solid border-amber-200/80 bg-white !p-5 text-left shadow-sm shadow-amber-950/10 sm:scroll-mt-36 sm:!p-8"
          >
            <div className="grid !gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-start md:!gap-8">
              <div className="flex flex-col items-start !gap-2.5">
                <span className="rounded-full bg-amber-50 !px-3 !py-1 text-xs font-semibold text-darkred">
                  Organiser: ISKCON Vijayawada
                </span>
                <h2 className="m-0 font-dm-serif text-2xl font-normal text-darkred sm:text-3xl">
                  About SRESTHA
                </h2>
              </div>
              <p className="m-0 text-left text-[15px] leading-relaxed text-stone-700 sm:text-base">
                SRESTHA is an opportunity for the general public to learn about
                and reflect on the life, character, vision, determination and
                leadership qualities of Srila Prabhupada. Participants can take
                part in the contest, learn through guided sessions and discover
                practical lessons in values, confidence and leadership.
              </p>
            </div>
          </div>

          {/* Registration Form Container */}
          <div
            id="registration-form"
            className="w-full scroll-mt-28 sm:scroll-mt-36"
          >
            <div className="flex flex-col items-center !gap-2.5 !pb-5 text-center sm:!pb-7">
              <span className="rounded-full bg-amber-100/70 !px-3 !py-1 text-xs font-semibold text-darkred">
                Online Registration • ₹{REGISTRATION_FEE} Fee
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-darkred font-dm-serif tracking-tight text-center m-0">
                General Public Registration Form
              </h2>
              <p className="m-0 max-w-xl text-center text-[15px] leading-relaxed text-stone-700 sm:text-base">
                Fill in your participant and delivery address details below and
                complete your ₹{REGISTRATION_FEE} registration securely.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="overflow-hidden rounded-3xl border-[1px] border-solid border-amber-200/80 bg-white shadow-sm shadow-amber-950/10">
                {/* Form Header Bar */}
                <div className="flex flex-wrap items-center justify-between !gap-3 border-b border-amber-200/80 bg-amber-50/70 !px-5 !py-4 sm:!px-8 sm:!py-5">
                  <div className="text-left min-w-0">
                    <p className="m-0 text-left text-xs font-semibold text-darkred">
                      ISKCON Vijayawada
                    </p>
                    <p className="!mb-0 !mt-0.5 text-left font-dm-serif text-lg font-normal leading-tight text-darkred sm:text-xl">
                      SRESTHA Contest 2026 – Registration Details
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border-[1px] border-solid border-amber-200 bg-white !px-3 !py-1.5 text-xs font-bold text-darkred sm:text-sm">
                    Fee: ₹{REGISTRATION_FEE}
                  </span>
                </div>

                <div className="!p-5 text-left sm:!p-8">
                  {/* Part 1: Participant Information */}
                  <div className="flex items-center !gap-3 !mb-5 sm:!mb-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-darkred">
                      <User className="w-5 h-5" />
                    </div>
                    <div className="text-left min-w-0 flex-1">
                      <h3 className="text-xl sm:text-2xl font-normal text-darkred text-left m-0 font-dm-serif tracking-tight">
                        Participant Information
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 text-left m-0">
                        Open to the general public • All age groups welcome
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 !gap-4 sm:!gap-5">
                    {/* Participant Full Name */}
                    <div className="space-y-1.5 text-left min-w-0">
                      <label className="text-[13px] sm:text-sm font-semibold text-gray-800 block text-left !mb-1">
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
                      <label className="text-[13px] sm:text-sm font-semibold text-gray-800 block text-left !mb-1">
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
                      <label className="text-[13px] sm:text-sm font-semibold text-gray-800 block text-left !mb-1">
                        WhatsApp Number <span className="text-red">*</span>
                      </label>
                      <div className="flex w-full">
                        <span className="inline-flex min-h-12 shrink-0 items-center rounded-l-xl border-[1px] border-r-0 border-solid border-stone-300 bg-stone-100 !px-3 text-sm font-semibold text-stone-700 sm:!px-3.5">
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
                        <label className="text-[13px] sm:text-sm font-semibold text-gray-800 block text-left m-0">
                          Contact Number <span className="text-red">*</span>
                        </label>
                        {formData.whatsApp &&
                          formData.contactNumber !== formData.whatsApp && (
                            <button
                              type="button"
                              onClick={handleSameAsWhatsApp}
                              className="cursor-pointer !border-0 bg-transparent !p-0 text-xs font-semibold text-darkred underline underline-offset-2 hover:text-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-darkred"
                            >
                              Same as WhatsApp
                            </button>
                          )}
                      </div>
                      <div className="flex w-full">
                        <span className="inline-flex min-h-12 shrink-0 items-center rounded-l-xl border-[1px] border-r-0 border-solid border-stone-300 bg-stone-100 !px-3 text-sm font-semibold text-stone-700 sm:!px-3.5">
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
                      <label className="text-[13px] sm:text-sm font-semibold text-gray-800 block text-left !mb-1">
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
                      <label className="text-[13px] sm:text-sm font-semibold text-gray-800 block text-left !mb-1">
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

                    {/* How, or through whom, did you get to know about this event? */}
                    <div className="space-y-1.5 text-left min-w-0 md:col-span-2">
                      <label
                        htmlFor="howDidYouKnow"
                        className="text-[13px] sm:text-sm font-semibold text-gray-800 block text-left !mb-1"
                      >
                        How, or through whom, did you get to know about this
                        event? <span className="text-red">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="howDidYouKnow"
                          name="howDidYouKnow"
                          value={formData.howDidYouKnow}
                          onChange={handleInputChange}
                          className={`${getInputClass(errors.howDidYouKnow)} cursor-pointer appearance-none !pr-10 ${
                            !formData.howDidYouKnow ? "!text-stone-500" : ""
                          }`}
                        >
                          <option value="" disabled>
                            Select an option
                          </option>
                          {HOW_DID_YOU_KNOW_OPTIONS.map((option) => (
                            <option
                              key={option}
                              value={option}
                              className="text-stone-900"
                            >
                              {option}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500"
                        />
                      </div>
                      {errors.howDidYouKnow && (
                        <p className="text-xs text-red font-medium flex items-center !gap-1 !mt-1 text-left m-0">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          {errors.howDidYouKnow}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Part 2: Delivery Address */}
                  <div className="!mt-7 flex items-center !gap-3 border-t border-amber-100 !py-5 sm:!mt-8 sm:!py-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-darkred">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="text-left min-w-0 flex-1">
                      <h3 className="text-xl sm:text-2xl font-normal text-darkred text-left m-0 font-dm-serif tracking-tight">
                        Address for Biography Delivery
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 text-left m-0">
                        Required for complimentary home delivery of Srila
                        Prabhupada’s biography
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 !gap-4 sm:!gap-5">
                    {/* Door / House Number */}
                    <div className="space-y-1.5 text-left min-w-0">
                      <label className="text-[13px] sm:text-sm font-semibold text-gray-800 block text-left !mb-1">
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
                      <label className="text-[13px] sm:text-sm font-semibold text-gray-800 block text-left !mb-1">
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
                      <label className="text-[13px] sm:text-sm font-semibold text-gray-800 block text-left !mb-1">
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
                      <label className="text-[13px] sm:text-sm font-semibold text-gray-800 block text-left !mb-1">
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
                      <label className="text-[13px] sm:text-sm font-semibold text-gray-800 block text-left !mb-1">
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
                      <label className="text-[13px] sm:text-sm font-semibold text-gray-800 block text-left !mb-1">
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

                  {/* Part 3: Declaration / Consent */}
                  <div className="!mt-7 flex items-center !gap-3 border-t border-amber-100 !pb-4 !pt-5 sm:!mt-8 sm:!pt-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-darkred">
                      <CheckSquare className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-normal text-darkred text-left m-0 font-dm-serif tracking-tight">
                      Declaration / Consent <span className="text-red">*</span>
                    </h3>
                  </div>

                  <div className="!mb-6 text-left sm:!mb-8">
                    <label className="group m-0 flex cursor-pointer items-start !gap-3 rounded-xl border-[1px] border-solid border-amber-200/80 bg-amber-50/60 !p-3.5 text-left transition-colors hover:bg-amber-50 focus-within:border-darkred sm:!p-4">
                      <input
                        type="checkbox"
                        name="declaration"
                        checked={formData.declaration}
                        onChange={handleInputChange}
                        className="!mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-darkred"
                      />
                      <span className="text-left text-sm font-normal leading-relaxed text-stone-700 group-hover:text-stone-900">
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
                    <div className="!mb-6 flex items-start !gap-3 rounded-2xl border-[1px] border-solid border-red/30 bg-rose-50 !p-4 text-left text-darkred">
                      <AlertCircle className="w-5 h-5 text-red flex-shrink-0 mt-0.5" />
                      <div className="text-sm leading-relaxed flex-1 text-left min-w-0 break-words">
                        <p className="font-bold text-red text-left m-0">
                          Payment Notice
                        </p>
                        <p className="text-left mb-0 mt-0.5">{paymentError}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end border-t border-amber-100 !pt-5 sm:!pt-6">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex min-h-12 w-full cursor-pointer items-center justify-center !gap-2 rounded-xl !border-0 bg-darkred !px-6 !py-3.5 text-center text-sm font-bold text-white transition-colors enabled:hover:bg-[#85191B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-darkred disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:text-base"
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
          <div className="w-full">
            {/* Registration Fee and Payment */}
            <div className="flex min-w-0 flex-col !gap-5 rounded-3xl border-[1px] border-solid border-amber-200/80 bg-white !p-5 text-left shadow-sm shadow-amber-950/10 sm:!p-8">
              <div className="flex items-center !gap-3 sm:!gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-darkred">
                  <IndianRupee aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="m-0 font-dm-serif text-xl font-normal leading-tight text-darkred sm:text-2xl">
                  Registration Fee &amp; Payment
                </h3>
              </div>

              <div className="flex flex-col !gap-4 md:flex-row md:items-center md:!gap-6">
                <div className="flex shrink-0 flex-col !gap-1 rounded-2xl border-[1px] border-solid border-amber-100 bg-amber-50/70 !px-4 !py-3 sm:!px-5 md:min-w-[240px]">
                  <span className="text-sm font-semibold text-amber-950">
                    Registration Fee
                  </span>
                  <span className="text-sm font-medium text-gray-700 sm:text-base">
                    <strong className="text-2xl font-bold leading-none text-darkred sm:text-3xl">
                      ₹{REGISTRATION_FEE}
                    </strong>{" "}
                    per participant
                  </span>
                </div>

                <p className="m-0 flex-1 text-left text-[15px] leading-relaxed text-stone-700 sm:text-base">
                  Complete your ₹{REGISTRATION_FEE} registration online in the
                  form above. Payment instructions can also be provided by the
                  registration team if you need any assistance.
                </p>
              </div>

              <p className="m-0 border-t !border-amber-100 !pt-4 text-left text-sm leading-relaxed text-stone-600">
                Any Inquiry call / message{" "}
                <a
                  href={`tel:${WHATSAPP_NUMBER}`}
                  className="whitespace-nowrap rounded-sm font-semibold !text-darkred !underline underline-offset-2 hover:!text-[#85191B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-darkred"
                >
                  {WHATSAPP_NUMBER}
                </a>{" "}
                • ISKCON Vijayawada Registration Team
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Success Confirmation Modal */}
      <AnimatePresence>
        {showSuccessModal && confirmedDetails && (
          <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-stone-950/65 !p-3 sm:!p-5">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative max-h-[90dvh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-3xl border-[1px] border-solid border-amber-200/80 bg-white shadow-2xl"
            >
              <div className="!p-5 sm:!p-8 text-center space-y-5 text-gray-800">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
                  <Check aria-hidden="true" className="h-6 w-6" />
                </div>

                <div className="space-y-1.5">
                  <h2 className="font-dm-serif text-2xl sm:text-3xl font-normal tracking-tight text-darkred text-center m-0">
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

                <div className="space-y-3 rounded-2xl border-[1px] border-solid border-amber-200/80 bg-amber-50/50 !p-4 text-left sm:!p-5">
                  <div className="border-b border-orange/10 pb-2.5 flex flex-wrap justify-between items-center !gap-2 text-sm font-bold text-darkred">
                    <span>Participant Summary</span>
                    <span className="rounded-md bg-amber-100 !px-2.5 !py-0.5 text-xs font-semibold text-darkred">
                      General Public
                    </span>
                  </div>

                  <div className="space-y-1.5 break-words text-left text-gray-700 [&_p]:!text-sm [&_p]:!leading-relaxed">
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
                    {confirmedDetails.howDidYouKnow && (
                      <p className="text-left m-0">
                        <strong className="text-gray-900">
                          Known Through:
                        </strong>{" "}
                        {confirmedDetails.howDidYouKnow}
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

                {/* Join WhatsApp Community CTA */}
                <div className="space-y-3 rounded-2xl border-[1px] border-solid border-emerald-200 bg-emerald-50 !p-4 text-center">
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-emerald-900 text-center m-0">
                      Join Our WhatsApp Community
                    </p>
                    <p className="text-xs text-emerald-700 text-center m-0">
                      Join the official SRESTHA Contest 2026 WhatsApp community
                      for next steps, special learning classes, and biography
                      delivery updates.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center !gap-2 rounded-xl bg-emerald-800 !px-4 !py-3 text-sm font-semibold !text-white !no-underline transition-colors hover:bg-emerald-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                    >
                      <FaWhatsapp
                        aria-hidden="true"
                        className="w-5 h-5 flex-shrink-0"
                      />
                      <span>Join Our WhatsApp Community</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-12 cursor-pointer items-center justify-center !gap-1.5 rounded-xl border-[1px] border-solid border-emerald-300 bg-white !px-4 !py-3 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                    >
                      <Copy aria-hidden="true" className="w-4 h-4 shrink-0" />
                      <span>{copiedSummary ? "Copied!" : "Copy Summary"}</span>
                    </button>
                  </div>
                  <p className="text-xs text-emerald-800 text-center break-all m-0">
                    WhatsApp Community Link:{" "}
                    <a
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm font-semibold !text-emerald-900 !underline underline-offset-2 hover:!text-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                    >
                      {WHATSAPP_LINK}
                    </a>
                  </p>
                </div>

                <p className="text-xs text-gray-500 leading-relaxed max-w-md mx-auto m-0">
                  For registration assistance, contact{" "}
                  <a
                    href={`tel:${WHATSAPP_NUMBER}`}
                    className="whitespace-nowrap rounded-sm font-semibold !text-gray-700 !underline underline-offset-2 hover:!text-darkred focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-darkred"
                  >
                    {WHATSAPP_NUMBER}
                  </a>{" "}
                  • ISKCON Vijayawada
                </p>

                <button
                  type="button"
                  onClick={handleModalClose}
                  className="min-h-12 w-full cursor-pointer rounded-xl !border-0 bg-darkred !px-4 !py-3 text-sm font-semibold text-white transition-colors hover:bg-[#85191B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-darkred"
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
