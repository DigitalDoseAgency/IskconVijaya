// LoginModal.jsx (updated)
import React, { useState, useContext, useEffect } from "react";
import styles from "./login.module.css";
import loginImg from "./assets/img1.png";
import { AuthContext } from "../../context/AuthContext";

const LoginModal = ({ show, onClose }) => {
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [timer, setTimer] = useState(30);
  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [loadingSend, setLoadingSend] = useState(false);
  const [loadingVerify, setLoadingVerify] = useState(false);
  const [resendAllowed, setResendAllowed] = useState(false);

  const { sendOtp, verifyOtp, isLoggedIn, user } = useContext(AuthContext);

  useEffect(() => {
    let interval;
    if (otpSent && timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    } else if (timer === 0 && otpSent) {
      setResendAllowed(true);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [otpSent, timer]);

  useEffect(() => {
    if (!show) {
      // reset when modal closed
      setMobile("");
      setOtp("");
      setOtpSent(false);
      setTimer(30);
      setShowMessage(false);
      setMessage("");
      setLoadingSend(false);
      setLoadingVerify(false);
      setResendAllowed(false);
    }
  }, [show]);

  if (!show) return null;

  const mobilePattern = /^[0-9]{10}$/;

  const showTempMessage = (msg, ms = 2500) => {
    setMessage(msg);
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), ms);
  };

  const handleGetOtp = async () => {
    if (!mobilePattern.test(mobile)) {
      showTempMessage("Please enter a valid 10-digit mobile number");
      return;
    }

    try {
      setLoadingSend(true);
      const res = await sendOtp(mobile);
      if (res.ok) {
        setOtpSent(true);
        setTimer(30);
        setResendAllowed(false);
        showTempMessage("OTP sent successfully 📲");
      } else {
        showTempMessage("Failed to send OTP: " + (res.message || "Try again"));
      }
    } catch (err) {
      showTempMessage("Network error while sending OTP");
      console.error("sendOtp error", err);
    } finally {
      setLoadingSend(false);
    }
  };

  const handleResend = async () => {
    if (!resendAllowed) return;
    setOtp("");
    await handleGetOtp();
  };

  const handleLogin = async () => {
    if (!mobilePattern.test(mobile)) {
      showTempMessage("Please enter a valid 10-digit mobile number");
      return;
    }
    if (!otp || otp.trim().length === 0) {
      showTempMessage("Please enter OTP");
      return;
    }

    try {
      setLoadingVerify(true);
      const res = await verifyOtp(mobile, otp);
      if (res.ok) {
        showTempMessage("Login Successful 🎉");
        // small delay so user sees message, then close
        setTimeout(() => {
          onClose();
        }, 900);
      } else {
        showTempMessage("OTP verification failed: " + (res.message || ""));
      }
    } catch (err) {
      console.error("verifyOtp error", err);
      showTempMessage("Network error while verifying OTP");
    } finally {
      setLoadingVerify(false);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>
          &times;
        </button>

        <div className={styles.left}>
          <h2 className={styles.title}>LOGIN</h2>
          <p className={styles.desc}>
            Log-in to save your details, view donation history and{" "}
            <span className={styles.red}>download 80G certificate</span>.
          </p>
          <img src={loginImg} alt="Login Visual" className={styles.img1} />
        </div>

        <div className={styles.right}>
          <h2 className={styles.rightTitle}>LOGIN</h2>
          <div className={styles.underline}></div>
          <p className={styles.rightDesc}>
            We will send you an OTP on this mobile number and your registered
            mail id.
          </p>

          {!isLoggedIn ? (
            <>
              <input
                type="text"
                className={styles.input}
                placeholder="Enter Mobile Number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                disabled={otpSent}
                maxLength={10}
              />

              {!otpSent ? (
                <button
                  className={styles.otpBtn}
                  onClick={handleGetOtp}
                  disabled={loadingSend}
                >
                  {loadingSend ? "Sending..." : "GET OTP"}
                </button>
              ) : (
                <>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    maxLength={6}
                  />
                  <p>Time remaining: {timer}s</p>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      className={styles.otpBtn}
                      onClick={handleLogin}
                      disabled={loadingVerify || otp.length === 0 || timer === 0}
                    >
                      {loadingVerify ? "Verifying..." : "LOGIN"}
                    </button>

                    <button
                      className={styles.otpBtn}
                      onClick={handleResend}
                      disabled={!resendAllowed || loadingSend}
                      title={!resendAllowed ? "Please wait until timer ends to resend" : ""}
                    >
                      {loadingSend ? "Resending..." : "RESEND"}
                    </button>
                  </div>
                </>
              )}
            </>
          ) : (
            <div>
              <p style={{ marginBottom: 8 }}>
                You are already logged in as <strong>{user?.name || user?.mobile}</strong>
              </p>
              <button
                className={styles.otpBtn}
                onClick={() => {
                  // simply close modal; logout handled elsewhere
                  onClose();
                }}
              >
                CONTINUE
              </button>
            </div>
          )}

          {showMessage && <div className={styles.messagePopup}>{message}</div>}
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
