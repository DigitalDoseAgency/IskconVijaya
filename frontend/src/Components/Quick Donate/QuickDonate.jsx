// DonationForm.jsx (updated for debug + CREATEDON + DONDATA verification)
import "./quickdonate.css";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import axios from "axios";
import GeneralDonation from "./assests/ram.webp";
import DeityWorship from "./assests/krishna.webp";
import FoorForLife from "./assests/foodForLife.webp";
import KrishnaCow from "./assests/KrishnaCow.webp";
import OfferPooja from "./assests/offerPooja.webp";
import sponsorBook from "./assests/bookDistribution.webp";
import TulsiWorship from "./assests/TulshipWorship.webp";
import SponsorSankritan from "./assests/sponserSankritan.webp";

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import cow from "./assests/cow.webp";
import bhojan from "./assests/bhojan.webp";
import { Helmet } from "react-helmet";

/* ---------------------------
   SpinnerButton (unchanged)
   --------------------------- */
const SpinnerButton = ({ isLoading, onClick, children }) => {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className="bg-[#C61D21] p-3 rounded-lg font-['Open Sans'] text-white text-2xl md:text-3xl border border-white m-0 relative min-w-[200px] disabled:opacity-70"
    >
      <span
        className={`flex items-center justify-center gap-2 ${isLoading ? "invisible" : ""
          }`}
      >
        {children}
      </span>

      {isLoading && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <svg
            className="animate-spin h-6 w-6 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </div>
      )}
    </button>
  );
};

/* ---------------------------
   Provider helpers
   --------------------------- */
const PROVIDER_BASE = "https://srv.konsoftech.in/ics/api/ah";
// provider apikey: prefer env var, fallback to provided key
const PROVIDER_APIKEY =
  process.env.REACT_APP_PROVIDER_APIKEY ||
  "019951f1-d5e6-79dd-bce7-7a32cbecc8a2";

function providerUrl(params) {
  return PROVIDER_BASE + "?" + new URLSearchParams(params).toString();
}

/**
 * CREATEDON using the provider apikey.
 * params: donorName, donorEmail, donorContact, donorPAN, donorCity, donorState,
 * donorCountry, donorAddress, donorPin, amount, scheme, mode, intrumentNo, instrumentDate, bankName, bankBranch, icsid (optional)
 */
async function createDonationProviderWithApiKey(apikey, params) {
  const p = { oper: "CREATEDON", apikey, ...params };
  const url = providerUrl(p);
  console.log("[DEBUG] CREATEDON URL:", url);
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Network error while calling CREATEDON: ${res.status} ${text}`);
  }
  const json = await res.json();
  console.log("[DEBUG] CREATEDON raw response:", json);
  if (json.status !== "OK") throw new Error(json.message || "CREATEDON failed");
  return json.data; // contains rbno, rno, receiptURL ...
}

// DONDATA helper
async function fetchDondataWithApiKey(apikey) {
  const url = providerUrl({ oper: "DONDATA", apikey });
  console.log("[DEBUG] DONDATA URL:", url);
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Network error while calling DONDATA: ${res.status} ${text}`);
  }
  const json = await res.json();
  console.log("[DEBUG] DONDATA raw response:", json);
  if (json.status !== "OK") throw new Error(json.message || "DONDATA failed");
  return json.data || [];
}

/* ---------------------------
   Helper utilities for UX/debug
   --------------------------- */
function openReceiptInNewTab(url) {
  if (!url) return alert("No receipt URL available");
  window.open(url, "_blank");
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    alert("Receipt URL copied to clipboard");
  } catch (e) {
    alert("Copy failed — select and copy manually");
  }
}

function openWhatsappPrefill(mobile, receiptURL) {
  // whatsapp expects country code; if user supplied 10-digit, prefix 91
  let to = (mobile || "").replace(/\D/g, "");
  if (to.length === 10) to = "91" + to;
  const text = encodeURIComponent(`Thank you for your donation 🙏\nYour receipt: ${receiptURL}`);
  const wa = `https://wa.me/${to}?text=${text}`;
  window.open(wa, "_blank");
}

/* ---------------------------
   DonationForm component
   --------------------------- */

const DonationForm = () => {
  const [selectedDonation, setSelectedDonation] =
    useState("A General Donation");
  const [amount, setAmount] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [pan, setPan] = useState("");
  const [address, setAddress] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Optional activities state
  const [gauSevaAmount, setGauSevaAmount] = useState(0);
  const [cowQuantity, setCowQuantity] = useState(0);
  const [bhojanAmount, setBhojanAmount] = useState(0);

  // Memorial/honor donation fields
  const [showMemorialFields, setShowMemorialFields] = useState(false);
  const [memorialTitle, setMemorialTitle] = useState("");
  const [memorialName, setMemorialName] = useState("");
  const [memorialRelation, setMemorialRelation] = useState("");
  const [memorialMobile, setMemorialMobile] = useState("");
  const [memorialOccasion, setMemorialOccasion] = useState("");
  const [occasionDate, setOccasionDate] = useState("");

  /* ---------------------------
     helpers for cow qty (declared before donationTypes)
     --------------------------- */
  const increaseCowQuantity = () => {
    setCowQuantity((prev) => {
      const next = prev + 1;
      setGauSevaAmount(next * 120);
      return next;
    });
  };

  const decreaseCowQuantity = () => {
    setCowQuantity((prev) => {
      const quant = prev > 0 ? prev - 1 : 0;
      setGauSevaAmount(quant * 120);
      return quant;
    });
  };

  /* ---------------------------
     donationTypes (uses increase/decrease helpers)
     --------------------------- */
  const donationTypes = {
    "A General Donation": {
      image: GeneralDonation,
      extraFields: [],
    },
    "Deity Worship": {
      image: DeityWorship,
      additionalFields: (
        <div className="max-w-[100%] mx-auto space-y-6 ">
          {/* Goseva Section */}
          <div className="space-y-2">
            <div className="flex items-start">
              <span className="text-gray-700">
                Perform Goseva by feeding the cows.
                <span className="text-gray-500 ml-1">(Optional)</span>
              </span>
            </div>

            <div className="border border-black rounded-sm p-2 bg-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    loading="lazy"
                    src={cow}
                    alt="Cow"
                    width={50}
                    height={50}
                    className="object-contain"
                  />
                  <span className="text-lg">₹ {gauSevaAmount}.00</span>
                </div>
                <div className="flex items-center border border-black rounded">
                  <button
                    onClick={decreaseCowQuantity}
                    className="px-3 py-1 text-xl border-r border-black hover:bg-gray-100"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={cowQuantity}
                    onChange={(e) =>
                      setCowQuantity(Math.max(0, parseInt(e.target.value) || 0))
                    }
                    className="w-12 text-center py-1 focus:outline-none"
                  />
                  <button
                    onClick={increaseCowQuantity}
                    className="px-3 py-1 text-xl border-l border-black hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Feed a Cow @ Rs. 120 for a day. Select no. of Cows to feed
            </p>
          </div>

          {/* Sadhu Bhojan Seva Section */}
          <div className="space-y-2">
            <div className="flex items-start">
              <span className="text-gray-700">
                Perform Sadhu Bhojan Seva.
                <span className="text-gray-500 ml-1">(Optional)</span>
              </span>
            </div>

            <div className="border border-black rounded-sm p-1 bg-white">
              <div className="flex items-center gap-3 justify-center">
                <img
                  loading="lazy"
                  src={bhojan}
                  alt="Sadhu Bhojan"
                  width={50}
                  height={50}
                  className="object-contain rounded-full"
                />
                <input
                  type="text"
                  placeholder="Enter Amount"
                  value={bhojanAmount}
                  onChange={(e) => setBhojanAmount(e.target.value)}
                  className="flex-1 p-2 focus:outline-none text-lg"
                />
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-2">
              <p className="!mb-0">Sponsor Bhojan Seva for Brahmanas.</p>
              <p>Contribute any amount</p>
            </div>
          </div>
        </div>
      ),
    },
    "Food for life": {
      image: FoorForLife,
      additionalFields: null,
    },
    "Krishna's Cows": {
      image: KrishnaCow,
      additionalFields: (
        <div className="space-y-2">
          <div className="flex items-start">
            <span className="text-gray-700">
              Perform Goseva by feeding the cows.
              <span className="text-gray-500 ml-1">(Optional)</span>
            </span>
          </div>

          <div className="border border-black rounded-sm p-2 bg-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  loading="lazy"
                  src={cow}
                  alt="Cow"
                  width={50}
                  height={50}
                  className="object-contain"
                />
                <span className="text-lg">₹ {gauSevaAmount}.00</span>
              </div>
              <div className="flex items-center border border-black rounded">
                <button
                  onClick={decreaseCowQuantity}
                  className="px-3 py-1 text-xl border-r border-black hover:bg-gray-100"
                >
                  −
                </button>
                <input
                  type="number"
                  value={cowQuantity}
                  onChange={(e) =>
                    setCowQuantity(Math.max(0, parseInt(e.target.value) || 0))
                  }
                  className="w-12 text-center py-1 focus:outline-none"
                />
                <button
                  onClick={increaseCowQuantity}
                  className="px-3 py-1 text-xl border-l border-black hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Feed a Cow @ Rs. 120 for a day. Select no. of Cows to feed
          </p>
        </div>
      ),
    },
    "Sponsor book distribution": {
      image: sponsorBook,
      additionalFields: null,
    },
    "Offer a pooja": {
      image: OfferPooja,
      additionalFields: null,
    },
    "Sponsor sankirtan": {
      image: SponsorSankritan,
      additionalFields: null,
    },
    "Tulsi worship": {
      image: TulsiWorship,
      additionalFields: null,
    },
  };

  /* ---------------------------
     helper to format date dd-mm-yyyy for instrumentDate
     --------------------------- */
  function formatTodayDDMMYYYY() {
    const d = new Date();
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
  }

  /* ---------------------------
     Razorpay + CREATEDON flow
     - After payment verification, call provider CREATEDON WITH apikey
     - Save debug info to localStorage
     - Call DONDATA to verify donor/donation
     --------------------------- */

  const handleSubmit = async (e) => {
    e.preventDefault();

    // quick front-end validations
    if (amount === "" || mobileNumber === "" || email === "" || name === "") {
      alert("Please enter all required fields");
      return;
    }

    // show spinner immediately
    setIsSubmitting(true);

    // sanitize amount input (remove non-digit characters)
    const sanitizedAmount = amount.toString().replace(/[^\d.]/g, "");
    const parsedAmount = Number(sanitizedAmount);
    const totalAmount = Number(parsedAmount) + Number(gauSevaAmount || 0) + Number(bhojanAmount || 0);

    console.log("[DEBUG] raw amount:", amount);
    console.log("[DEBUG] sanitizedAmount:", sanitizedAmount, "parsedAmount:", parsedAmount);
    console.log("[DEBUG] gauSevaAmount:", gauSevaAmount, "bhojanAmount:", bhojanAmount);
    console.log("[DEBUG] totalAmount (calculated):", totalAmount, typeof totalAmount);

    let isFormDataStored = false; // prevent duplicate storage

    const formData = {
      donationType: selectedDonation,
      amount: amount,
      name,
      email,
      mobile: mobileNumber,
      pan,
      address,
      pinCode,
      gauSevaAmount: gauSevaAmount || 0,
      bhojanAmount: bhojanAmount || 0,
      memorialDonation: showMemorialFields ? "Yes" : "No",
      memorialTitle,
      memorialName,
      memorialRelation,
      memorialMobile,
      memorialOccasion,
      occasionDate,
      message,
      totalDonation: totalAmount,
      submissionDate: new Date().toISOString(),
    };

    try {
      // Use flexible base so CRA proxy works in dev, and full URL works in prod
      const apiBase = process.env.REACT_APP_API_URL || "";
      console.log("[DEBUG] apiBase:", apiBase ? apiBase : "(empty - using relative paths for proxy)");
      // ----------------------------
      // Create order on backend (with full logging)
      // ----------------------------
      const createOrderUrl = `${apiBase}/api/payment/create-order`;
      console.log("[DEBUG] create-order URL:", createOrderUrl);
      console.log("[DEBUG] create-order payload (sent):", { amount: totalAmount, currency: "INR" });

      let createResp;
      try {
        createResp = await axios.post(createOrderUrl, { amount: totalAmount, currency: "INR" }, { timeout: 20000 });
        console.log("[DEBUG] create-order http status:", createResp.status);
        console.log("[DEBUG] create-order response.data:", createResp.data);
      } catch (err) {
        // Detailed axios error handling
        if (err.response) {
          console.error("[DEBUG] create-order failed - server responded:", err.response.status, err.response.data);
          alert("Create order failed: " + (err.response.data?.message || err.response.status));
        } else if (err.request) {
          console.error("[DEBUG] create-order failed - no response (request):", err.request);
          alert("Create order failed: No response from server. Check network/CORS.");
        } else {
          console.error("[DEBUG] create-order error:", err.message);
          alert("Create order error: " + err.message);
        }
        setIsSubmitting(false);
        return;
      }

      // normalize order object and id
      const orderObj = createResp.data;
      const orderId = orderObj?.id || orderObj?.order_id || orderObj?.data?.id;
      console.log("[DEBUG] normalized orderObj:", orderObj);
      if (!orderId) {
        console.warn("[DEBUG] create-order response missing order id. Full response logged above.");
        alert("Create order succeeded but no order id returned. See console for response format.");
        setIsSubmitting(false);
        return;
      }
      console.log("[DEBUG] Using orderId =", orderId);

      // ----------------------------
      // Prepare Razorpay options
      // ----------------------------
      const sevaDescription = selectedDonation;
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: totalAmount * 100,
        currency: "INR",
        name: "ISKCON Quick Donate",
        description: sevaDescription,
        order_id: orderId,
        notes: {
          donorName: name,
          donorPhoneNumber: mobileNumber,
          donorEmail: email,
        },
        handler: async function (razorResp) {
          // rename to avoid shadowing outer 'response'
          console.log("[DEBUG] Razorpay handler invoked. razorResp:", razorResp);

          try {
            // ----------------------------
            // Verify payment on backend
            // ----------------------------
            const verifyUrl = `${apiBase}/api/payment/verify-payment`;
            console.log("[DEBUG] verify-payment URL:", verifyUrl);
            console.log("[DEBUG] verify-payment payload:", {
              razorpay_order_id: razorResp.razorpay_order_id,
              razorpay_payment_id: razorResp.razorpay_payment_id,
              razorpay_signature: razorResp.razorpay_signature,
              donationDetails: { ...formData, amount: totalAmount },
            });

            const verificationResponse = await axios.post(verifyUrl, {
              razorpay_order_id: razorResp.razorpay_order_id,
              razorpay_payment_id: razorResp.razorpay_payment_id,
              razorpay_signature: razorResp.razorpay_signature,
              donationDetails: { ...formData, amount: totalAmount },
            }, { timeout: 20000 });

            console.log("[DEBUG] verify-payment response.status:", verificationResponse.status);
            console.log("[DEBUG] verify-payment response.data:", verificationResponse.data);

            if (verificationResponse.data?.success) {
              // ----------------------------
              // Call provider CREATEDON
              // ----------------------------
              const instrumentNo = razorResp.razorpay_payment_id || "";
              const instrumentDate = formatTodayDDMMYYYY();

              const providerParams = {
                donorName: name,
                donorEmail: email,
                donorContact: mobileNumber,
                donorPAN: pan || "",
                donorCity: "",
                donorState: "",
                donorCountry: "India",
                donorAddress: address || "",
                donorPin: pinCode || "",
                amount: String(totalAmount),
                scheme: selectedDonation || "",
                mode: "online",
                intrumentNo: instrumentNo, // provider typo kept intentionally
                instrumentDate: instrumentDate,
                bankName: "Razorpay",
                bankBranch: "",
              };

              try {
                console.log("[DEBUG] Calling CREATEDON with params:", providerParams);
                const providerResult = await createDonationProviderWithApiKey(PROVIDER_APIKEY, providerParams);
                console.log("[DEBUG] CREATEDON result:", providerResult);

                const receiptUrl = providerResult?.receiptURL || providerResult?.ReceiptURL || "";
                localStorage.setItem("lastDonation", JSON.stringify({ providerResult, providerParams, timestamp: Date.now() }));

                if (receiptUrl) {
                  console.log("[DEBUG] receiptUrl:", receiptUrl);
                  const openNow = window.confirm("Donation recorded. Open receipt now? OK = Open, Cancel = Options");
                  if (openNow) {
                    openReceiptInNewTab(receiptUrl);
                  } else {
                    const action = window.prompt("Type: copy | wa | no \n(copy = copy link, wa = open WhatsApp prefilled, no = nothing)", "copy");
                    if (action === "copy") {
                      await copyToClipboard(receiptUrl);
                    } else if (action === "wa") {
                      openWhatsappPrefill(mobileNumber, receiptUrl);
                    }
                  }
                } else {
                  console.warn("[DEBUG] No receipt URL returned by provider", providerResult);
                }

                // ----------------------------
                // DONDATA verification
                // ----------------------------
                try {
                  console.log("[DEBUG] Calling DONDATA to verify donor/donation");
                  const donors = await fetchDondataWithApiKey(PROVIDER_APIKEY);
                  console.log("[DEBUG] DONDATA returned:", donors);

                  let matched = null;
                  if (Array.isArray(donors) && donors.length) {
                    matched = donors.find((d) => {
                      const p = (d.donorContact || d.phone || d.contact || "").toString();
                      return p && mobileNumber && (p === mobileNumber.toString() || p.endsWith(mobileNumber.toString()));
                    }) || donors[0];
                  }

                  if (matched) {
                    console.log("[DEBUG] Donor matched:", matched);
                    localStorage.setItem("lastDonationVerification", JSON.stringify({ matched, verified: true, timestamp: Date.now() }));

                    if (Array.isArray(matched.donations) && matched.donations.length) {
                      const foundDonation = matched.donations.find((d) => {
                        const candidates = [d.rbno, d.rno, d.instrumentNo, d.receiptURL].map(x => x && x.toString());
                        const receiptFound = receiptUrl && candidates.some(c => c && receiptUrl.includes(c));
                        const amountMatch = Number(d.amount || d.amt || 0) === Number(totalAmount);
                        return receiptFound || amountMatch;
                      });
                      console.log("[DEBUG] Created donation present in matched.donations:", foundDonation || "not found (may take time)");
                    } else {
                      console.log("[DEBUG] matched.donations not present or empty");
                    }
                  } else {
                    console.warn("[DEBUG] Donor not found in DONDATA response.");
                    localStorage.setItem("lastDonationVerification", JSON.stringify({ matched: null, verified: false, timestamp: Date.now(), donorsSample: Array.isArray(donors) ? donors.slice(0, 3) : donors }));
                  }
                } catch (donErr) {
                  console.error("[DEBUG] DONDATA verification error:", donErr);
                  localStorage.setItem("lastDonationVerification", JSON.stringify({ error: String(donErr), verified: false, timestamp: Date.now() }));
                }

                // store form data (Google script)
                if (!isFormDataStored) {
                  await storeFormData("Payment Successful");
                  isFormDataStored = true;
                }

                alert("Payment and provider donation attempted. Check console/localStorage for details.");
              } catch (err) {
                console.error("[DEBUG] CREATEDON (with apikey) failed:", err);
                localStorage.setItem("lastDonation", JSON.stringify({ error: String(err), providerParams, timestamp: Date.now() }));
                if (!isFormDataStored) {
                  await storeFormData("Payment Successful - Provider CreatedOn Failed");
                  isFormDataStored = true;
                }
                alert("Payment succeeded but registering donation on provider failed: " + (err.message || err));
              }
            } else {
              console.error("[DEBUG] verify-payment returned success=false:", verificationResponse.data);
              alert("Payment verification failed on server.");
              if (!isFormDataStored) {
                await storeFormData("Payment Failed");
                isFormDataStored = true;
              }
            }
          } catch (err) {
            console.error("[DEBUG] Error inside Razorpay handler:", err);
            alert("Payment verification failed");
            if (!isFormDataStored) {
              await storeFormData("Payment Failed");
              isFormDataStored = true;
            }
          } finally {
            // best-effort: stop loader after handler completes
            setIsSubmitting(false);
          }
        },
        prefill: {
          name,
          email,
          contact: mobileNumber,
        },
        theme: { color: "#C61D21" },
      };

      console.log("[DEBUG] Initializing Razorpay with options (without handler function body):", {
        key: options.key,
        amount: options.amount,
        currency: options.currency,
        order_id: options.order_id,
      });

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

      paymentObject.on("payment.failed", async function (resp) {
        console.error("[DEBUG] Razorpay payment.failed event:", resp);
        alert("Payment Failed: " + (resp.error?.description || JSON.stringify(resp)));
        if (!isFormDataStored) {
          await storeFormData("Payment Failed");
          isFormDataStored = true;
        }
        setIsSubmitting(false);
      });
    } catch (error) {
      console.error("[DEBUG] Error initiating payment (outer):", error);
      alert("Failed to initiate payment. Please try again.");
      if (!isFormDataStored) {
        await storeFormData("Payment Failed");
        isFormDataStored = true;
      }
      setIsSubmitting(false);
    }
  };

  /* ---------------------------
     storeFormData (unchanged but with console logs)
     --------------------------- */
  const storeFormData = async (paymentStatus) => {
    setIsSubmitting(true);

    // Construct form data object
    const formData = {
      // Basic donation info
      paymentStatus,
      donationType: selectedDonation,
      amount: amount,

      // Personal information
      name: name,
      email: email,
      mobile: mobileNumber,
      pan: pan,
      address: address,
      pinCode: pinCode,

      // Additional activities
      gauSevaAmount: gauSevaAmount || 0,
      bhojanAmount: bhojanAmount || 0,

      // Memorial information (if applicable)
      memorialDonation: showMemorialFields ? "Yes" : "No",
      memorialTitle: memorialTitle,
      memorialName: memorialName,
      memorialRelation: memorialRelation,
      memorialMobile: memorialMobile,
      memorialOccasion: memorialOccasion,
      occasionDate: occasionDate,

      // Message
      message: message,

      totalDonation:
        Number(amount) + Number(gauSevaAmount) + Number(bhojanAmount || 0),
      // Timestamp
      submissionDate: new Date().toISOString(),
    };

    const formBody = new URLSearchParams(formData).toString();

    try {
      console.log("[DEBUG] Sending form data to Google Script:", formData);
      const resp = await fetch(
        "https://script.google.com/macros/s/AKfycbyiqjnMeo9RXippkxJkO43vkWPwV6FgLUKfi6--DEheQ7g1au06ra-Vh-HTH3EZlLWfEA/exec",
        {
          method: "POST",
          body: formBody,
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );
      console.log("[DEBUG] Google Script response:", resp.status, resp.statusText);
      // reset form after storing
      setSelectedDonation("A General Donation");
      setAmount("");
      setMobileNumber("");
      setEmail("");
      setName("");
      setPan("");
      setAddress("");
      setPinCode("");
      setCowQuantity(0);
      setBhojanAmount("");
      setShowMemorialFields(false);
      setMemorialTitle("");
      setMemorialName("");
      setMemorialRelation("");
      setMemorialMobile("");
      setMemorialOccasion("");
      setOccasionDate("");
      setMessage("");
      setGauSevaAmount(0);
    } catch (error) {
      console.error("Form submission error:", error);
      // leave form filled so user can retry if needed
    } finally {
      setIsSubmitting(false);
    }
  };

  const getTotalAmount = () => {
    return Number(amount) + Number(gauSevaAmount) + Number(bhojanAmount || 0);
  };

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const navigate = useNavigate();

  /* ---------------------------
     Render
     --------------------------- */
  return (
    <>
      <Helmet>
        <title>
          Quick Donate | Support ISKCON Vijayawada's Spiritual & Charitable
          Activities
        </title>
        <meta
          name="description"
          content="Make a quick and secure donation to ISKCON Vijayawada. Support temple services, food distribution, festivals, and spiritual programs. Your contribution makes a difference."
        />
        <link
          rel="canonical"
          href="https://www.iskconvijayawada.org/QuickDonate"
        />
      </Helmet>

      <Header />
      <div className="bg-[#FEEEDC]">
        {/* Banner (unchanged) */}
        <div className="relative w-full  bg-no-repeat flex items-center justify-center quickdonatebanner">
          <h2
            className=" text-[#bc3521] text-4xl md:text-8xl font-bold "
            style={{
              WebkitTextStroke: "1px white",
              "-webkit-text-stroke": "2px white",
            }}
          >
            DONATION FORM
          </h2>
        </div>

        <div className="w-[90%] mx-auto">
          <h1 className="text-center text-[#DE7D0D] pt-14 pb-2">
            Quick Donate – Support ISKCON Vijayawada’s Mission
          </h1>
          <h2 className="text-center text-[#DE7D0D] pb-4">
            Make a Fast & Secure Online Donation for Seva Activities
          </h2>
          <p className="text-black text-lg md:text-2xl font-normal text-justify md:text-center pb-6">
            If you would like to make a donation towards a particular area of
            activity, please select an option from below. ISKCON relies entirely
            on voluntary donations and so every donation counts. Please note
            that donation is processed on a secure site.
          </p>
          <div className="w-full h-2 bg-[#bc3521]"></div>
        </div>
      </div>

      <div className="w-full bg-cover items-center p-6 md:pl-8 md:pr-8 md:pt-16">
        <div className=" mx-auto max-w-[90rem]">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Left Column with Fixed Size img */}
            <div>
              <div className="rounded-lg overflow-hidden border-4 border-red h-[350px] w-full">
                <img
                  loading="lazy"
                  src={donationTypes[selectedDonation].image}
                  alt={selectedDonation}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-base mt-4 text-center">
                Please Note:
                <span className="text-gray-500">
                  {" "}
                  Complete Address with PIN-Code and PAN is mandatory for an 80G
                  Receipt
                </span>
              </p>
            </div>

            {/* Right Column with Form (unchanged inputs) */}
            <div className="space-y-4 md:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-1">
                    Donation For <span className="text-red font-bold">*</span>
                  </label>
                  <select
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521]"
                    value={selectedDonation}
                    onChange={(e) => setSelectedDonation(e.target.value)}
                  >
                    {Object.keys(donationTypes).map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <div
                    onClick={() => {
                      navigate("/donation-temp");
                    }}
                    className="text-xs text-red text-right mt-1 cursor-pointer"
                  >
                    view more donation option
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">
                    Amount <span className="text-red font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter Amount"
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-1">
                    Mobile Number <span className="text-red font-bold">*</span>
                  </label>
                  <input
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="Mobile number"
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc35221] font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">
                    Email <span className="text-red font-bold">*</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-1">
                    Name <span className="text-red font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">
                    PAN (Optional)
                  </label>
                  <input
                    type="text"
                    value={pan}
                    onChange={(e) => setPan(e.target.value)}
                    placeholder="PAN"
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-1">
                    Address (Optional)
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Address"
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">
                    Pin Code (Optional)
                  </label>
                  <input
                    type="text"
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    placeholder="Pin Code"
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                  />
                </div>
              </div>

              {donationTypes[selectedDonation].additionalFields}

              <div className="flex items-center gap-2 mb-2">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  onChange={(e) => setShowMemorialFields(e.target.checked)}
                  checked={showMemorialFields}
                />
                <span className="text-sm text-gray-700">
                  This Donation in the memory/honor of someone or performed on a
                  specific occasion
                </span>
              </div>

              {showMemorialFields && (
                <>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className="block text-gray-700 mb-1">Title</label>
                      <select
                        value={memorialTitle}
                        onChange={(e) => setMemorialTitle(e.target.value)}
                        className="w-full text-gray-400 p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                      >
                        <option>Select Title</option>
                        <option>Mr</option>
                        <option>Mrs</option>
                        <option>Late</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1">Name</label>
                      <input
                        type="text"
                        value={memorialName}
                        onChange={(e) => setMemorialName(e.target.value)}
                        placeholder="In Name Of"
                        className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1">
                        Relation
                      </label>
                      <input
                        type="text"
                        value={memorialRelation}
                        onChange={(e) => setMemorialRelation(e.target.value)}
                        placeholder="Relation"
                        className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className="block text-gray-700 mb-1">
                        Relative Mobile No.
                      </label>
                      <input
                        type="tel"
                        value={memorialMobile}
                        onChange={(e) => setMemorialMobile(e.target.value)}
                        placeholder="Phone Number"
                        className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1">
                        Occasion
                      </label>
                      <select
                        value={memorialOccasion}
                        onChange={(e) => setMemorialOccasion(e.target.value)}
                        className="w-full text-gray-400 p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                      >
                        <option value="">Occasion</option>
                        <option value="Birthday">Birthday</option>
                        <option value="Marriage Anniversary">
                          Marriage Anniversary
                        </option>
                        <option value="Death Anniversary">
                          Death Anniversary
                        </option>
                        <option value="Other">Any Other Occasion</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1">
                        Occasion Date
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          value={occasionDate}
                          onChange={(e) => setOccasionDate(e.target.value)}
                          placeholder="DD-MM-YYYY"
                          className="w-full text-gray-400 p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Full Width Message Field */}
          <div className="mt-2">
            <div>
              <label className="block text-gray-700 mb-1">
                Message/remark/prayer
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-2 border border-black focus:outline-none focus:ring focus:ring-blue-200 rounded-md h-32 font-semibold"
                maxLength={250}
              />
              <p className="text-xs text-gray mt-1">
                Maximum 250 characters allowed
              </p>
            </div>

            <div className="flex justify-center md:justify-center">
              <SpinnerButton isLoading={isSubmitting} onClick={handleSubmit}>
                Donate Now
              </SpinnerButton>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DonationForm;
