// QuickDonate.jsx — patched with receipt persistence + navigation state
import React, { useEffect, useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDonationState, useDonationDispatch } from "../../context/DonationContext";
import { DONATION_OPTIONS } from "../../data/donationOptions";
import FoorForLife from "./assests/foodForLife.webp";
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
// import cow from "./assests/cow.webp";
// import bhojan from "./assests/bhojan.webp";

import style from "./Q.module.css";
import axios from "axios";
import { DashboardContext } from "../../context/DashboardContext";

const PROVIDER_APIKEY = process.env.REACT_APP_PROVIDER_APIKEY || "";
// const API = process.env.REACT_APP_API_URL || (process.env.NODE_ENV === "development" ? "http://localhost:5000" : "");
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
  const { profile } = useContext(DashboardContext);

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
    console.log("check check 1", profile);
    const val = e.target.value.replace(/[^\d]/g, "");

    setAmount(val);
    try { dispatch({ type: "SET_AMOUNT", payload: Number(val) || null }); } catch (e) { }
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
      // 1. Create order on server
      const { data: order } = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/payment/create-order`,
        { amount: Number(amount), currency: "INR" } // amount in rupees
      );

      // 2. Razorpay checkout options
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "ISKCON Vijayawada",
        description: "Donation Payment",
        order_id: order.id,
        handler: async (response) => {
          const verifyRes = await axios.post(
            `${process.env.REACT_APP_API_URL}/api/payment/verify-payment`,
            response
          );
          if (verifyRes.data.success) {

            let apikey = null;
            if (!apikey) {
              const raw = localStorage.getItem("iskcon_auth");
              if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed?.apikey) apikey = parsed.apikey;
              }
            }
            if (!apikey) throw new Error("No apikey. Please login.");

            const body = {
              "oper": "CREATEDON",
              "apikey": apikey,
              "icsid": profile?.icsid || "0",
              "amount": amount,
              "scheme": selectedId,
              "mode": "online",
              "intrumentNo": "1234",
              "instrumentDate": "24-08-2022",
              "bankName": "Razorpay",
              "bankBranch": "web"
            }


            axios.post(
              `${API}/api/donations/create`, body,
            )
              .then((response) => {
                console.log(JSON.stringify(response.data));
              })
              .catch((error) => {
                console.log(error);
              });

            alert("Payment Successful!");
          } else {
            alert("Payment verification failed!");
          }
        },
        prefill: {
          name: "Varun Sutar",
          email: "varunsutar98@gmail.com",
          contact: "9999999999",
        },
        theme: {
          color: "#F37254",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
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
