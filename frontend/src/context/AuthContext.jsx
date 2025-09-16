// AuthContext.jsx
import React, { createContext, useState, useEffect } from "react";

/**
 * AuthContext
 *
 * Exposes:
 * - user: { name?, mobile?, email?, icsid?, apikey? }
 * - isLoggedIn: boolean
 * - sendOtp(contact) -> { ok, message }
 * - verifyOtp(contact, otp) -> { ok, message }
 * - logout()
 * - refreshDonorData() -> refetches DONDATA for current apikey (best-effort)
 *
 * Notes:
 * - contact can be a phone number string (or email if you support that)
 * - apikey returned by VEROTP is kept in localStorage with expiry (30 minutes)
 * - DONDATA is called to fetch donor details if available
 * - You can adapt DONDATA mapping as per provider response
 */

export const AuthContext = createContext();

const PROVIDER_BASE = "https://srv.konsoftech.in/ics/api/ah";

function providerUrl(params) {
  return PROVIDER_BASE + "?" + new URLSearchParams(params).toString();
}

async function callProvider(params) {
  const url = providerUrl(params);
  const res = await fetch(url);
  if (!res.ok) throw new Error("Network error");
  const json = await res.json();
  return json;
}

// DONDATA helper — fetch donor list/details by apikey
async function fetchDondata(apikey) {
  const json = await callProvider({ oper: "DONDATA", apikey });
  // expecting { status: "OK", data: [...] }
  if (json.status !== "OK") throw new Error(json.message || "DONDATA failed");
  return json.data || [];
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { name, mobile, email, icsid, apikey, apikeyExpiry }
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);

  // restore from localStorage on mount (if apikey still valid)
  useEffect(() => {
    try {
      const raw = localStorage.getItem("iskcon_auth");
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.apikey || !parsed.apikeyExpiry) return;

      // expiry check
      if (Date.now() > parsed.apikeyExpiry) {
        localStorage.removeItem("iskcon_auth");
        return;
      }

      setUser(parsed);
      setIsLoggedIn(true);
    } catch (e) {
      console.warn("Auth restore error", e);
    }
  }, []);

  // send OTP to phone/email
  const sendOtp = async (contact) => {
    if (!contact) return { ok: false, message: "Contact required" };
    try {
      setLoading(true);
      const json = await callProvider({ oper: "GENOTP", phone: contact }); // provider allows phone||email param name; doc shows phone
      if (json.status === "OK") {
        return { ok: true, message: json.message || "OTP sent" };
      } else {
        return { ok: false, message: json.message || "Failed to send OTP" };
      }
    } catch (err) {
      return { ok: false, message: err.message || "Network error" };
    } finally {
      setLoading(false);
    }
  };

  // verify OTP and set user (stores apikey with 30min expiry)
  const verifyOtp = async (contact, otp) => {
    if (!contact || !otp) return { ok: false, message: "Contact and OTP required" };
    try {
      setLoading(true);
      // call VEROTP
      const json = await callProvider({ oper: "VEROTP", phone: contact, otp });

      if (json.status !== "OK" || !json.apikey) {
        return { ok: false, message: json.message || "OTP verification failed" };
      }

      const apikey = json.apikey;
      // apikey valid for ~30 minutes per doc; set expiry accordingly
      const apikeyExpiry = Date.now() + 30 * 60 * 1000;

      // try to fetch donor data (best-effort)
      let donor = null;
      try {
        const donors = await fetchDondata(apikey);
        if (Array.isArray(donors) && donors.length) {
          // attempt to find an exact contact match (provider shapes vary)
          donor =
            donors.find((d) => {
              const p = (d.donorContact || d.phone || d.contact || "").toString();
              return p && contact && (p === contact.toString() || p.endsWith(contact.toString()));
            }) || donors[0];
        }
      } catch (e) {
        // DONDATA may still fail — we proceed with apikey and minimal user object
        console.warn("DONDATA fetch failed after VEROTP:", e.message || e);
      }

      // build user object
      const userObj = {
        apikey,
        apikeyExpiry,
        mobile: contact,
        name: (donor && (donor.legalName || donor.donorName || donor.name)) || null,
        email: (donor && (donor.email || donor.donorEmail)) || null,
        icsid: (donor && (donor.icsid || donor.id)) || null,
      };

      // persist to localStorage
      localStorage.setItem("iskcon_auth", JSON.stringify(userObj));
      setUser(userObj);
      setIsLoggedIn(true);
      return { ok: true, message: json.message || "Verified", user: userObj };
    } catch (err) {
      return { ok: false, message: err.message || "Verification failed" };
    } finally {
      setLoading(false);
    }
  };

  // refresh donor data for current apikey (if present)
  const refreshDonorData = async () => {
    if (!user || !user.apikey) return null;
    try {
      const donors = await fetchDondata(user.apikey);
      if (Array.isArray(donors) && donors.length) {
        const donor = donors[0];
        // update local user details & storage
        const updated = {
          ...user,
          name: donor.legalName || donor.donorName || donor.name || user.name,
          email: donor.email || donor.donorEmail || user.email,
          icsid: donor.icsid || donor.id || user.icsid,
        };
        setUser(updated);
        localStorage.setItem("iskcon_auth", JSON.stringify(updated));
        return updated;
      }
      return null;
    } catch (err) {
      console.warn("refreshDonorData failed", err);
      return null;
    }
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem("iskcon_auth");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        loading,
        sendOtp,
        verifyOtp,
        refreshDonorData,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
