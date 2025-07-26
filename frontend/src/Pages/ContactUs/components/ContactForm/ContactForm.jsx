import React, { useState } from "react";
import style from "./contactForm.module.css";
import dummyLogo from "./assets/logo.png";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch("https://script.google.com/macros/s/AKfycbzoY2yoyMJYIuB1r6hvRJc0u-Xl6_mZwaqkhNzFoSp61tL2PEL5os_gCImcYz_Fok42/exec", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSuccess(true);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          message: "",
        });
      }
    } catch (error) {
      console.error("Error!", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && (
        <div className={style["contactForm-loaderOverlay"]}>
          <div className={style["contactForm-spinner"]}></div>
        </div>
      )}

      <div className={style["contactForm-section"]}>
        <div className={style["contactForm-container"]}>
          {/* Left Side */}
          <div className={style["contactForm-left"]}>
            <img
              src={dummyLogo}
              alt="Logo"
              className={style["contactForm-logo"]}
            />
            <h3 className={style["contactForm-leftTitle"]}>
              SRI RADHA SHYAM SUNDAR MANDIR
            </h3>
            <h3 className={style["contactForm-leftTitle"]}>
              ISKCON SRI JAGANNATH MANDIR
            </h3>
            <p className={style["contactForm-leftText"]}>ISKCON Vijayawada</p>
            <p className={style["contactForm-leftText"]}>
              Phone: <b>+91-8006880038</b>
            </p>
            <p className={style["contactForm-leftText"]}>
              Email: <b>seva@iskconvijayawada.org</b>
            </p>
          </div>

          {/* Right Side - Form */}
          <form
            className={style["contactForm-box"]}
            onSubmit={handleSubmit}
          >
            <h2 className={style["contactForm-title"]}>
              <span style={{ color: "orange" }}>CONTACT</span> FORM
            </h2>

            <div className={style["contactForm-row"]}>
              <input
                className={style["contactForm-input"]}
                type="text"
                name="firstName"
                placeholder="First Name *"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              <input
                className={style["contactForm-input"]}
                type="text"
                name="lastName"
                placeholder="Last Name *"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <div className={style["contactForm-row"]}>
              <input
                className={style["contactForm-input"]}
                type="email"
                name="email"
                placeholder="Email *"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                className={style["contactForm-input"]}
                type="text"
                name="phone"
                placeholder="Phone *"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <textarea
              className={style["contactForm-textarea"]}
              name="message"
              placeholder="Your Message *"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button
              className={style["contactForm-button"]}
              type="submit"
            >
              SUBMIT
            </button>

            {success && (
              <p className={style["contactForm-success"]}>
                Form submitted successfully!
              </p>
            )}
          </form>
        </div>
      </div>
    </>
  );
};

export default ContactForm;
