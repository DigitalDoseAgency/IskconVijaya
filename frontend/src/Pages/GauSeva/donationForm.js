import React, { useState } from "react";
import "./DonationForm.css";
import axios from "axios";

const DonationForm = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [formData, setFormData] = useState({
    amount: "",
    name: "",
    email: "",
    mobile: "",
    dob: "",
    want80G: false,
    receivePrasad: false,
  });

  const donationOptions = [
    { amount: 1500, description: "Feed a cow for a week" },
    { amount: 2500, description: "Feed a cow for 2 weeks" },
    { amount: 5500, description: "Feed a cow for 3 weeks" },
    { amount: 7500, description: "Feed a cow for a month" },
    { amount: 7500, description: "Feed a cow for a month" },
  ];

  const handleOptionClick = (amount) => {
    setSelectedOption(amount);
    setFormData((prev) => ({
      ...prev,
      amount: amount.toString(),
    }));
  };

  const handleChange = (e) => {
    if (e.target.name === "amount") {
      setSelectedOption(null);
    }
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const modifiedFormData = {
      ...formData,
      want80G: formData.want80G ? "Yes" : "No",
      receivePrasad: formData.receivePrasad ? "Yes" : "No",
    };

    const formBody = new URLSearchParams(modifiedFormData).toString();

    console.log(formBody);

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbymQxdK6BXvU_m-5o-YObG9hnmTryVxsB7asYOaliuKLfo-9cA85qZrz_wnarEcYGAuPg/exec",
        {
          method: "POST",
          body: formBody,
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      if (response.ok) {
        setFormData({
          amount: "",
          name: "",
          email: "",
          mobile: "",
          dob: "",
          want80G: false,
          receivePrasad: false,
        });
      } else {
        throw new Error("Failed to submit the form.");
      }
    } catch (error) {
      // setMessage("An error occurred while submitting the form.");
      console.error(error);
    } finally {
      // setIsSubmitting(false);
      // setTimeout(() => setMessage(""), 2600);
    }
  };

  return (
    <div className="donation-container">
      <div className="donation-box">
        <h1 className="form-header">Offer Gau Poshana Seva</h1>

        <div className="donation-options">
          {donationOptions.map((option, index) => (
            <div
              key={index}
              className={`option cursor-pointer duration-200 ${
                selectedOption === option.amount
                  ? "bg-red border-orange-500"
                  : "bg-green-50"
              }`}
              onClick={() => handleOptionClick(option.amount)}
            >
              Rs {option.amount.toLocaleString()} <br /> ({option.description})
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col justify-center items-center md:block"
        >
          <label>
            Donation Amount<span className="required">*</span>
          </label>
          <input
            type="text"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="Donation Amount..."
            required
            className="dona"
            style={{
              padding: "2px 10px",
              marginBottom: "5px",
            }}
          />

          <div className="form-group">
            <div className="form-col">
              <label>
                Name<span className="required">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>
            <div className="form-col">
              <label>
                Email<span className="required">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <div className="form-col">
              <label>
                Mobile Number<span className="required">*</span>
              </label>
              <input
                type="text"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="10-digit number"
                required
              />
            </div>
            <div className="form-col hidden md:block">
              <label>
                Date Of Birth<span className="required">*</span>
              </label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="checkbox-section">
            <label>
              <input
                type="checkbox"
                name="want80G"
                checked={formData.want80G}
                onChange={handleChange}
              />
              <span className="checkbox-label">
                I would like to receive 80G Certificate
              </span>
            </label>
            <label>
              <input
                type="checkbox"
                name="receivePrasad"
                checked={formData.receivePrasad}
                onChange={handleChange}
              />
              <span className="checkbox-label">
                Please enter your address for receiving Prasadam (Only within
                India)
              </span>
            </label>
          </div>

          <button type="submit" className="donate-button">
            DONATE NOW
          </button>
        </form>

        <p>Avail 80G tax exemption to your donation</p>
      </div>
    </div>
  );
};

export default DonationForm;
