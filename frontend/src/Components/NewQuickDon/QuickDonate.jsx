// QuickDonate.jsx — patched with receipt persistence + navigation state
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDonationState, useDonationDispatch } from "../../context/DonationContext";
import { DONATION_OPTIONS } from "../../data/donationOptions";
import FoorForLife from "./assests/foodForLife.webp";
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
// import cow from "./assests/cow.webp";
// import bhojan from "./assests/bhojan.webp";

import style from "./Q.module.css";
const API = process.env.NODE_ENV === "development"
  ? "http://localhost:5000"
  : "https://www.iskconvijayawada.org";

const PROVIDER_APIKEY = process.env.REACT_APP_PROVIDER_APIKEY || "";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

async function loadRazorpaySDK() {
  if (window.Razorpay) return window.Razorpay;
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.async = true;
    s.onload = () => {
      if (window.Razorpay) resolve(window.Razorpay);
      else reject(new Error("Razorpay loaded but window.Razorpay missing"));
    };
    s.onerror = () => reject(new Error("Failed to load Razorpay SDK"));
    document.body.appendChild(s);
  });
}

function formatDDMMYYYY(d = new Date()) {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

async function createDonationProviderWithApiKey(apikey, params) {
  const base = "https://srv.konsoftech.in/ics/api/ah";
  const payload = { oper: "CREATEDON", apikey, ...params };
  const url = base + "?" + new URLSearchParams(payload).toString();
  console.log("[ICS] CREATEDON URL:", url);

  const res = await fetch(url, { method: "GET" });
  let json;
  try {
    json = await res.json();
  } catch (e) {
    const txt = await res.text().catch(() => "");
    throw new Error("CREATEDON invalid JSON response: " + txt);
  }

  if (!res.ok) {
    throw new Error("CREATEDON HTTP error: " + res.status + " - " + JSON.stringify(json));
  }
  if (json.status !== "OK") {
    throw new Error("CREATEDON failed: " + (json.message || JSON.stringify(json)));
  }
  return json; // expected { status: "OK", data: { rbno, rno, receiptURL } }
}

export default function QuickDonate() {
  const state = useDonationState();
  const dispatch = useDonationDispatch();
  const query = useQuery();
  const navigate = useNavigate();

  const [selectedId, setSelectedId] = useState("");
  const [amount, setAmount] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pan, setPan] = useState("");
  const [address, setAddress] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    loadRazorpaySDK().catch((e) => {
      if (mounted) console.warn("Razorpay preload failed:", e);
    });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    const opt = query.get("opt");
    const amt = query.get("amt");
    if (opt) {
      setSelectedId(opt);
      const o = DONATION_OPTIONS.find((x) => x.id === opt);
      setAmount(o?.amount ?? (amt ?? ""));
      try {
        dispatch({ type: "SET_SELECTION", payload: { id: opt, amount: o?.amount ?? (amt ? Number(amt) : null) } });
      } catch (e) { }
    } else if (state?.selectedOptionId) {
      setSelectedId(state.selectedOptionId);
      setAmount(state.amount ?? "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onSelectChange(e) {
    const id = e.target.value;
    setSelectedId(id);
    const o = DONATION_OPTIONS.find((x) => x.id === id);
    setAmount(o?.amount ?? "");
    try { dispatch({ type: "SET_SELECTION", payload: { id, amount: o?.amount ?? null } }); } catch (e) { }
  }

  function onAmountChange(e) {
    const val = e.target.value.replace(/[^\d]/g, "");
    setAmount(val);
    try { dispatch({ type: "SET_AMOUNT", payload: Number(val) || null }); } catch (e) { }
  }

  async function createOrderOnServer(payload) {
    const url = `${API}/api/payment/create-order`;
    console.info("[QuickDonate] create-order URL:", url, "payload:", payload);
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const text = await res.text().catch(() => "");
    let json;
    try { json = text ? JSON.parse(text) : {}; } catch (e) { throw new Error("create-order invalid JSON: " + text); }
    if (!res.ok) {
      const err = json?.error || json?.message || `HTTP ${res.status}`;
      throw new Error("Create order failed: " + err);
    }
    return json;
  }

    async function verifyPaymentOnServer(payload) {
      const url = `${API}/api/payment/verify-payment`;
      console.info("[QuickDonate] verify-payment URL:", url, "payload:", payload);
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => null);
    if (!res.ok) {
      const err = json?.error || json?.message || `HTTP ${res.status}`;
      throw new Error("Verify payment failed: " + err);
    }
    return json;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    if (!name || !phone) {
      alert("Please enter your name and phone");
      return;
    }
    setProcessing(true);

    try {
      const createResp = await createOrderOnServer({ amount: Number(amount), currency: "INR" });
      console.log("[QuickDonate] createResp raw:", createResp);

      let order = (createResp && (createResp.order || createResp || (createResp.data && createResp.data.order))) || {};
      const orderId = order?.id || order?.order_id || (order?.data && order.data.id) || createResp?.id || createResp?.order_id || (createResp?.data && createResp.data.id);
      if (!orderId) {
        console.error("[QuickDonate] create-order didn't return order id. createResp:", createResp);
        throw new Error("Order creation did not return an order id. Check backend logs/response shape.");
      }
      order.id = order.id || order.order_id || createResp?.id || createResp?.order_id || (createResp?.data && createResp.data.id);

      await loadRazorpaySDK();
      console.log("[QuickDonate] Razorpay SDK loaded");

      const rzpOptions = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: (order.amount) || Number(amount) * 100,
        currency: (order.currency) || "INR",
        name: "ISKCON Vijayawada",
        description: DONATION_OPTIONS.find((d) => d.id === selectedId)?.label || "Donation",
        order_id: order.id,
        prefill: { name, email, contact: phone },
        notes: { donation_for: selectedId },
        handler: async function (resp) {
          console.log("[QuickDonate] Razorpay handler success:", resp);
          try {
            const donationDetails = { amount: Number(amount), donation_for: selectedId, donor: { name, email, phone, pan, address } };
            const verifyResp = await verifyPaymentOnServer({
              razorpay_order_id: resp.razorpay_order_id,
              razorpay_payment_id: resp.razorpay_payment_id,
              razorpay_signature: resp.razorpay_signature,
              donationDetails,
            });
            console.log("[QuickDonate] verifyResp:", verifyResp);

            if (verifyResp && verifyResp.success) {
              try { dispatch({ type: "SET_LAST_ORDER", payload: { orderId: resp.razorpay_order_id, paymentId: resp.razorpay_payment_id } }); } catch (e) { }

              // Call ICS CREATEDON (frontend) — returns receiptURL
              let receiptRecord = {
                receiptURL: null,
                rbno: null,
                rno: null,
                amount: Number(amount),
                donor: { name, email, phone },
                time: Date.now()
              };

              try {
                const totalAmount = Number(amount);
                const providerParams = {
                  donorName: name || "",
                  donorEmail: email || "",
                  donorContact: phone || "",
                  donorPAN: pan || "",
                  donorCity: "",
                  donorState: "",
                  donorCountry: "India",
                  donorAddress: address || "",
                  donorPin: "",
                  amount: String(totalAmount),
                  scheme: DONATION_OPTIONS.find(d => d.id === selectedId)?.label || selectedId || "General",
                  mode: "online",
                  intrumentNo: resp.razorpay_payment_id || "",
                  instrumentDate: formatDDMMYYYY(new Date()),
                  bankName: "Razorpay",
                  bankBranch: ""
                };

                if (!PROVIDER_APIKEY) {
                  console.warn("[QuickDonate] PROVIDER_APIKEY missing in env; skipping CREATEDON call.");
                } else {
                  const icsJson = await createDonationProviderWithApiKey(PROVIDER_APIKEY, providerParams);
                  console.log("[QuickDonate] ICS CREATEDON response:", icsJson);

                  const receiptURL = icsJson?.data?.receiptURL || icsJson?.data?.ReceiptURL || null;
                  const rbno = icsJson?.data?.rbno || null;
                  const rno = icsJson?.data?.rno || null;

                  receiptRecord = {
                    receiptURL,
                    rbno,
                    rno,
                    amount: totalAmount,
                    donor: { name, email, phone },
                    time: Date.now()
                  };

                  // persist to localStorage
                  try {
                    localStorage.setItem("lastDonationReceipt", JSON.stringify(receiptRecord));
                  } catch (err) {
                    console.warn("Failed to save receipt to localStorage", err);
                  }

                  if (receiptURL) {
                    const openNow = window.confirm("Donation recorded. Open receipt now? OK = Open, Cancel = Copy link");
                    if (openNow) {
                      window.open(receiptURL, "_blank");
                    } else {
                      try {
                        await navigator.clipboard.writeText(receiptURL);
                        alert("Receipt URL copied to clipboard");
                      } catch (err) {
                        alert("Receipt: " + receiptURL);
                      }
                    }
                  } else {
                    alert("Donation recorded successfully. (No receipt URL returned by provider.)");
                  }
                }
              } catch (icsErr) {
                console.error("[QuickDonate] CREATEDON error:", icsErr);
                // persist partial record so support can reconcile
                try {
                  localStorage.setItem("lastDonationReceipt", JSON.stringify(receiptRecord));
                } catch (err) { }
                alert("Payment verified but saving donation to provider failed. Support will follow up.");
              }

              // navigate to thank-you and pass receiptRecord in router state
              // try {
              //   navigate("/thank-you", { state: receiptRecord });
              // } catch (navErr) {
              //   console.warn("navigate failed:", navErr);
              // }
            } else {
              console.error("verifyResp failed:", verifyResp);
              alert("Verification failed on server — check server logs.");
            }
          } catch (verifyErr) {
            console.error("Error verifying payment on server:", verifyErr);
            alert("Server verification failed: " + (verifyErr.message || verifyErr));
          } finally {
            setProcessing(false);
          }
        },
        modal: {
          ondismiss: function () {
            console.log("Razorpay modal dismissed by user");
            setProcessing(false);
          }
        }
      };

      const rzp = new window.Razorpay(rzpOptions);

      rzp.on && rzp.on("payment.failed", function (resp) {
        console.error("Razorpay payment.failed:", resp);
        alert("Payment failed: " + (resp.error?.description || JSON.stringify(resp.error)));
        setProcessing(false);
      });

      console.log("[QuickDonate] Opening Razorpay checkout with options:", { rzpOptions });
      rzp.open();
    } catch (err) {
      console.error("[QuickDonate] checkout error:", err);
      alert("Checkout error: " + (err.message || err));
      setProcessing(false);
    }
  }

  return (
    <>
      <Header />
      <div className={style.container}>
        <h2 className={style.heading}>QUICK DONATE</h2>

        <p className={style.subText}>
          If you would like to make a donation towards a particular area of activity, please select an option from below. ISKCON relies entirely on voluntary donations and so every donation counts. Please note that donation is processed on a secure site.
        </p>

        <div className={style.separator} />

        <div className={style.grid}>
          {/* Left Column */}
          <div className={style.leftCol}>
            <div className={style.imageBox}>
              {/* Replace path if you have a specific image; keep require for bundlers */}
              <img src={FoorForLife} alt="Donation" className={style.image} />
            </div>

            <div className={style.note}>
              <strong>Please Note:</strong> Complete Address with PIN-Code and PAN is mandatory for an 80G Receipt.
            </div>
          </div>

          {/* Right Column - Form */}
          <div className={style.rightCol}>
            <form onSubmit={handleSubmit} className={style.formGrid}>
              <div>
                <label className={style.label}>Donation For</label>
                <select className={style.select} value={selectedId} onChange={onSelectChange}>
                  <option value="">Select</option>
                  {DONATION_OPTIONS.map((o) => (
                    <option key={o.id} value={o.id}>{o.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={style.label}>Amount</label>
                <input className={style.input} value={amount} onChange={onAmountChange} placeholder="Amount" />
              </div>

              <div>
                <label className={style.label}>Mobile Number</label>
                <input className={style.input} value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ""))} placeholder="Phone Number" />
              </div>

              <div>
                <label className={style.label}>Email</label>
                <input className={style.input} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
              </div>

              <div>
                <label className={style.label}>Name</label>
                <input className={style.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
              </div>

              <div>
                <label className={style.label}>PAN (Optional)</label>
                <input className={style.input} value={pan} onChange={(e) => setPan(e.target.value)} placeholder="PAN" />
              </div>

              <div className={style.fullRow}>
                <label className={style.label}>Address (Optional)</label>
                <textarea className={style.textarea} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address with PIN Code"></textarea>
              </div>

              <div className={style.fullRow}>
                <label className={style.checkboxLabel}>
                  <input type="checkbox" className={style.checkbox} /> This Donation is in the memory/honor of someone or performed on a specific occasion
                </label>
              </div>

              <div className={style.fullRow}>
                <button className={style.primaryBtn} type="submit" disabled={processing}>
                  {processing ? "Processing..." : `Donate ₹${amount || 0}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
