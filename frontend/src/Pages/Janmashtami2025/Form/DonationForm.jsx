import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import style from './JForm.module.css'

const DonationForm = () => {


  const [formData, setFormData] = useState({
    annadaanSeva: false,
    isFullPlateChecked: false,
    isDonneCupChecked: false,
    selectedFullPlateAmount: null,
    customFullPlateAmount: "",
    selectedDonneCupAmount: null,
    customDonneCupAmount: "",
    vastraAlankarSeva: false,
    chappanBhogSeva: false,
    pushpaMalaSeva: false,
    yejnaSeva: false,
    pushpanjaliSeva: false,
    // mandirAlnkarnaSeva: false,
    donateByWish: false,

    sevaDate: "",
    honoureeName: "",
    relationship: "",
    donorName: "",
    email: "",
    mobile: "",
    dob: "",
    receive80G: false,
    panNumber: "",
    receiveMahaPrasadam: false,

    selectedAnnadaanAmount: false,
    selectedvastraAlankarAmount: false,
    selectedChappanBhogAmount: false,
    selectedPushpaMalaAmount: false,
    selectedYejnaAmount: false,
    selectedPushpanjaliSevaAmount: false,
    // selectedMandirAlnkarnaAmount: false,
    selectedDonationAmount: null,

    customAnnadaanAmount: "",
    customvastraAlankarAmount: "",
    customChappanBhogAmount: "",
    customPushpaMalaAmount: "",
    customYejnaAmount: "",
    customPushpanjaliSevaAmount: "",
    // customMandirAlnkarnaAmount: "",
    customDonationAmount: "",

    mahaPrasadamDetails: {
      doorNumber: "",
      houseName: "",
      streetName: "",
      area: "",
      country: "",
      state: "",
      city: "",
      pincode: "",
    },
  });

  const [errors, setErrors] = useState({});
  const [show80GDetails, setShow80GDetails] = useState(false);
  const [showMahaPrasadamDetails, setShowMahaPrasadamDetails] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prevData) => {
      const updatedData = {
        ...prevData,
        [name]: type === "checkbox" ? checked : value,
      };

      if (name === "customAnnadaanAmount" && value) {
        updatedData.selectedAnnadaanAmount = parseFloat(value);
      } else if (name === "customvastraAlankarAmount" && value) {
        updatedData.selectedvastraAlankarAmount = parseFloat(value);
      } else if (name === "customChappanBhogAmount" && value) {
        updatedData.selectedChappanBhogAmount = parseFloat(value);
      } else if (name === "customPushpaMalaAmount" && value) {
        updatedData.selectedPushpaMalaAmount = parseFloat(value);
      } else if (name === "customYejnaAmount" && value) {
        updatedData.selectedYejnaAmount = parseFloat(value);
      } else if (name === "customPushpanjaliSevaAmount" && value) {
        updatedData.selectedPushpanjaliSevaAmount = parseFloat(value);
      } else if (name === "customDonationAmount" && value) {
        updatedData.selectedDonationAmount = parseFloat(value);
      }

      return updatedData;
    });
  };

  const handle80GCheckboxChange = (e) => {
    setShow80GDetails(e.target.checked);
    handleInputChange(e);
  };

  const handleMahaPrasadamCheckboxChange = (e) => {
    setShowMahaPrasadamDetails(e.target.checked);
    handleInputChange(e);
  };
  const handleAmountSelect = (section, amount) => {
    setFormData((prevData) => {
      switch (section) {
        case "annadaan":
          return {
            ...prevData,
            selectedAnnadaanAmount:
              prevData.selectedAnnadaanAmount === amount ? null : amount,
            customAnnadaanAmount: "",
            selectedFullPlateAmount: null,
            customFullPlateAmount: "",
            selectedDonneCupAmount: null,
            customDonneCupAmount: "",
          };
        case "fullPlate":
          return {
            ...prevData,
            selectedFullPlateAmount:
              prevData.selectedFullPlateAmount === amount ? null : amount,
            customFullPlateAmount: "",
            selectedAnnadaanAmount: null,
            customAnnadaanAmount: "",
          };
        case "donneCup":
          return {
            ...prevData,
            selectedDonneCupAmount:
              prevData.selectedDonneCupAmount === amount ? null : amount,
            customDonneCupAmount: "",
            selectedAnnadaanAmount: null,
            customAnnadaanAmount: "",
          };
        case "vastraAlankar":
          return {
            ...prevData,
            selectedvastraAlankarAmount:
              prevData.selectedvastraAlankarAmount === amount ? null : amount,
            customvastraAlankarAmount: "",
          };
        case "chappanBhog":
          return {
            ...prevData,
            selectedChappanBhogAmount:
              prevData.selectedChappanBhogAmount === amount ? null : amount,
            customChappanBhogAmount: "",
          };
        case "pushpaMala":
          return {
            ...prevData,
            selectedPushpaMalaAmount:
              prevData.selectedPushpaMalaAmount === amount ? null : amount,
            customPushpaMalaAmount: "",
          };
        case "yejna":
          return {
            ...prevData,
            selectedYejnaAmount:
              prevData.selectedYejnaAmount === amount ? null : amount,
            customYejnaAmount: "",
          };
        case "pushpanjaliSeva":
          return {
            ...prevData,
            selectedPushpanjaliSevaAmount:
              prevData.selectedPushpanjaliSevaAmount === amount ? null : amount,
            customPushpanjaliSevaAmount: "",
          };

        default:
          return prevData;
      }
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.donorName) newErrors.donorName = "Donor name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.mobile) newErrors.mobile = "Mobile number is required";
    if (!formData.dob) newErrors.dob = "Date of birth is required";
    if (formData.receive80G && !formData.panNumber)
      newErrors.panNumber = "PAN number is required for 80G certificate";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getTotalAmount = () => {
    const annadaanAmount =
      formData.selectedAnnadaanAmount ||
      parseFloat(formData.customAnnadaanAmount) ||
      0;
    const fullPlateAmount =
      formData.selectedFullPlateAmount ||
      parseFloat(formData.customFullPlateAmount) ||
      0;
    const donneCupAmount =
      formData.selectedDonneCupAmount ||
      parseFloat(formData.customDonneCupAmount) ||
      0;
    const vastraAlankarAmount =
      formData.selectedvastraAlankarAmount ||
      parseFloat(formData.customvastraAlankarAmount) ||
      0;
    const chappanBhogAmount =
      formData.selectedChappanBhogAmount ||
      parseFloat(formData.customChappanBhogAmount) ||
      0;
    const pushpaMalaAmount =
      formData.selectedPushpaMalaAmount ||
      parseFloat(formData.customPushpaMalaAmount) ||
      0;
    const yejnaAmount =
      formData.selectedYejnaAmount ||
      parseFloat(formData.customYejnaAmount) ||
      0;
    const PushpanjaliSevaAmount =
      formData.selectedPushpanjaliSevaAmount ||
      parseFloat(formData.customPushpanjaliSevaAmount) ||
      0;

    const donationByWishAmount =
      formData.selectedDonationAmount ||
      parseFloat(formData.customDonationAmount) ||
      0;

    return (
      annadaanAmount +
      fullPlateAmount +
      donneCupAmount +
      vastraAlankarAmount +
      chappanBhogAmount +
      pushpaMalaAmount +
      yejnaAmount +
      PushpanjaliSevaAmount +
      donationByWishAmount
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const totalAmount = getTotalAmount();
    let isFormDataStored = false;

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/payment/create-order`,
        {
          amount: totalAmount,
          currency: "INR",
        }
      );

      const order = response.data;
      let sevaDescription = "Donation Payment";

      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: totalAmount * 100,
        currency: "INR",
        name: "ISKCON Janmashtami Donation",
        description: sevaDescription,
        order_id: order.id,
        notes: {
          donorName: formData.donorName,
          donorPhoneNumber: formData.mobile,
          donorEmail: formData.email,
        },
        handler: async function (response) {
          try {
            const verificationResponse = await axios.post(
              `${process.env.REACT_APP_API_URL}/api/payment/verify-payment`,
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                donationDetails: { ...formData, amount: totalAmount },
              }
            );

            if (verificationResponse.data.success) {
              alert("Payment Successful!");
              if (!isFormDataStored) {
                await storeFormData("Payment Successful");
                isFormDataStored = true;
              }
            }
          } catch (err) {
            console.error(err);
            alert("Payment verification failed");
            if (!isFormDataStored) {
              await storeFormData("Payment Failed");
              isFormDataStored = true;
            }
          }
        },
        prefill: {
          name: formData.donorName,
          email: formData.email,
          contact: formData.mobile,
        },
        theme: { color: "#C61D21" },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

      paymentObject.on("payment.failed", async function (response) {
        alert("Payment Failed: " + response.error.description);
        if (!isFormDataStored) {
          await storeFormData("Payment Failed");
          isFormDataStored = true;
        }
      });
    } catch (error) {
      console.error("Error initiating payment:", error);
      alert("Failed to initiate payment. Please try again.");
      if (!isFormDataStored) {
        await storeFormData("Payment Failed");
        isFormDataStored = true;
      }
    }
  };

  const storeFormData = async (paymentStatus) => {
    const totalDonationAmount = getTotalAmount();

    // Prepare data in the format expected by your Apps Script
    const formDataToSend = new URLSearchParams();

    // Add all fields to the form data
    formDataToSend.append("paymentStatus", paymentStatus);

    formDataToSend.append("annadaanSeva", formData.annadaanSeva ? "Yes" : "No");
    formDataToSend.append(
      "fullPlateAmount",
      formData.selectedFullPlateAmount || formData.customFullPlateAmount || 0
    );
    formDataToSend.append(
      "donneCupAmount",
      formData.selectedDonneCupAmount || formData.customDonneCupAmount || 0
    );
    formDataToSend.append(
      "vastraAlankarSeva",
      formData.vastraAlankarSeva ? "Yes" : "No"
    );
    formDataToSend.append(
      "vastraAlankarAmount",
      formData.selectedvastraAlankarAmount ||
      formData.customvastraAlankarAmount ||
      0
    );
    formDataToSend.append(
      "chappanBhogSeva",
      formData.chappanBhogSeva ? "Yes" : "No"
    );
    formDataToSend.append(
      "chappanBhogAmount",
      formData.selectedChappanBhogAmount ||
      formData.customChappanBhogAmount ||
      0
    );
    formDataToSend.append(
      "pushpaMalaSeva",
      formData.pushpaMalaSeva ? "Yes" : "No"
    );
    formDataToSend.append(
      "AbhishekaSeva",
      formData.selectedPushpaMalaAmount || formData.customPushpaMalaAmount || 0
    );
    formDataToSend.append("yejnaSeva", formData.yejnaSeva ? "Yes" : "No");
    formDataToSend.append(
      "GausevaAmount",
      formData.selectedYejnaAmount || formData.customYejnaAmount || 0
    );
    formDataToSend.append("pushpanjaliSeva", formData.pushpanjaliSeva ? "Yes" : "No");
    formDataToSend.append(
      "PushpanjaliSevaAmount",
      formData.selectedPushpanjaliSevaAmount || formData.customPushpanjaliSevaAmount || 0
    );

    formDataToSend.append("donateByWish", formData.donateByWish ? "Yes" : "No");
    formDataToSend.append(
      "donationByWishAmount",
      formData.selectedDonationAmount || formData.customDonationAmount || 0
    );

    formDataToSend.append("totalDonationAmount", totalDonationAmount);
    formDataToSend.append("sevaDate", formData.sevaDate || "");
    formDataToSend.append("honoureeName", formData.honoureeName || "");
    formDataToSend.append("relationship", formData.relationship || "");
    formDataToSend.append("donorName", formData.donorName);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("mobile", formData.mobile);
    formDataToSend.append("dob", formData.dob);
    formDataToSend.append("receive80G", formData.receive80G ? "Yes" : "No");
    formDataToSend.append(
      "panNumber",
      formData.receive80G ? formData.panNumber : ""
    );
    formDataToSend.append(
      "receiveMahaPrasadam",
      formData.receiveMahaPrasadam ? "Yes" : "No"
    );
    formDataToSend.append(
      "doorNumber",
      formData.mahaPrasadamDetails.doorNumber || ""
    );
    formDataToSend.append(
      "houseName",
      formData.mahaPrasadamDetails.houseName || ""
    );
    formDataToSend.append(
      "streetName",
      formData.mahaPrasadamDetails.streetName || ""
    );
    formDataToSend.append("area", formData.mahaPrasadamDetails.area || "");
    formDataToSend.append(
      "country",
      formData.mahaPrasadamDetails.country || ""
    );
    formDataToSend.append("state", formData.mahaPrasadamDetails.state || "");
    formDataToSend.append("city", formData.mahaPrasadamDetails.city || "");
    formDataToSend.append(
      "pincode",
      formData.mahaPrasadamDetails.pincode || ""
    );

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbwC1GYzmhRiDqg_6ftg4gEK_eKS0xyICnZvn-juqZqe4RNmKW6iIMoK3akgNymcLKhh/exec",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: formDataToSend.toString(),
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      console.log("Data stored successfully in Google Sheets");
      return true;
    } catch (error) {
      console.error("Error storing data:", error);
      alert(
        "An error occurred while storing your donation details. Please try again."
      );
      return false;
    }
  };
  return (
    <div className="JForm">
      {/* Donation Form - Right Side */}
      <div className=" xl:flex xl:justify-center xl:pt-[3.5rem] mb-8 md:mt-4 mt-8 ">
        <div className="donationDetail bg-[#C61D21] py-10 px-2 rounded-3xl xl:h-full xl:p-8 xl:max-w-[800px] w-full">
          <form onSubmit={handleSubmit} className="text-white">
            <h2 className="text-center text-2xl xl:text-4xl">
              Donation Details
            </h2>

            <div className="innerForm sevaContainer">
              <div>
                <label className="block">
                  <input
                    type="checkbox"
                    name="annadaanSeva"
                    checked={formData.annadaanSeva}
                    onChange={handleInputChange}
                    style={{ accentColor: "blue" }}
                  />
                  ANNDAAN SEVA
                </label>
                {formData.annadaanSeva && (
                  <div className="flex flex-col gap-2 mt-3 ml-4">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="isFullPlateChecked"
                        checked={formData.isFullPlateChecked}
                        onChange={handleInputChange}
                        style={{ accentColor: "blue" }}
                      />
                      <button
                        className="font-semibold py-0 px-3 bg-[#F9E7D0] rounded-md text-black text-left w-full "
                        type="button"
                        onClick={() =>
                          handleInputChange({
                            target: {
                              name: "isFullPlateChecked",
                              value: !formData.isFullPlateChecked,
                            },
                          })
                        }
                      >
                        FULL PLATE PRASADAM VITARANA SEVA
                      </button>
                    </label>

                    {formData.isFullPlateChecked && (
                      <div className="grid grid-cols-2 gap-2 mt-1">
                        {[
                          {
                            text: "1000 plates ₹ 60,000/-",
                            amount: 60000,
                          },
                          {
                            text: "500 plates ₹ 30,000/-",
                            amount: 30000,
                          },
                          {
                            text: "250 plates ₹ 15,000/-",
                            amount: 15000,
                          },
                          { text: "100 plates ₹ 6,000/-", amount: 6000 },
                          { text: "50 plates ₹ 3,000/-", amount: 3000 },
                        ].map((item) => (
                          <button
                            className="col-span-1 font-semibold p-3 bg-[#F9E7D0] rounded-xl text-gray-600"
                            type="button"
                            key={`full-plate-${item.amount}`}
                            onClick={() =>
                              handleAmountSelect("fullPlate", item.amount)
                            }
                            style={{
                              backgroundColor:
                                formData.selectedFullPlateAmount ===
                                  item.amount
                                  ? "#fac785"
                                  : "",
                            }}
                          >
                            {item.text}
                          </button>
                        ))}
                        <input
                          type="number"
                          name="customFullPlateAmount"
                          placeholder="₹ Donate as you wish"
                          value={formData.customFullPlateAmount || ""}
                          onChange={handleInputChange}
                          className="col-span-2 p-3 border rounded-xl my-1 mx-1 text-black"
                        />
                      </div>
                    )}

                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="isDonneCupChecked"
                        checked={formData.isDonneCupChecked}
                        onChange={handleInputChange}
                        style={{ accentColor: "blue" }}
                      />
                      <button
                        className="font-semibold py-0 px-3 bg-[#F9E7D0] rounded-md text-black text-left w-full"
                        type="button"
                        onClick={() =>
                          handleInputChange({
                            target: {
                              name: "isDonneCupChecked",
                              value: !formData.isDonneCupChecked,
                            },
                          })
                        }
                      >
                        DONNE/CUP PRASADAM VITARANA SEVA
                      </button>
                    </label>

                    {formData.isDonneCupChecked && (
                      <div className="grid grid-cols-2 gap-2 mt-1">
                        {[
                          { text: "2000 cups ₹ 40,000/-", amount: 40000 },
                          { text: "1000 cups ₹ 20,000/-", amount: 20000 },
                          { text: "500 cups ₹ 10,00/-", amount: 10000 },
                          { text: "300 cups ₹ 6,000/-", amount: 6000 },
                          { text: "100 cups ₹ 2,000/-", amount: 2000 },
                        ].map((item) => (
                          <button
                            className="col-span-1 font-semibold p-3 bg-[#F9E7D0] rounded-xl text-gray-600"
                            type="button"
                            key={`donne-cup-${item.amount}`}
                            onClick={() =>
                              handleAmountSelect("donneCup", item.amount)
                            }
                            style={{
                              backgroundColor:
                                formData.selectedDonneCupAmount ===
                                  item.amount
                                  ? "#fac785"
                                  : "",
                            }}
                          >
                            {item.text}
                          </button>
                        ))}
                        <input
                          type="number"
                          name="customDonneCupAmount"
                          placeholder="₹ Donate as you wish"
                          value={formData.customDonneCupAmount || ""}
                          onChange={handleInputChange}
                          className="col-span-2 p-3 border rounded-xl my-1 mx-1 text-black"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
              <label>
                <input
                  type="checkbox"
                  name="vastraAlankarSeva"
                  checked={formData.vastraAlankarSeva}
                  onChange={handleInputChange}
                  style={{ accentColor: "blue" }}
                />
                Vastra Alankar Seva
              </label>
              {formData.vastraAlankarSeva && (
                <div className="grid grid-cols-2 -mt-4">
                  {[30000, 20000, 15000, 5000].map((amount) => (
                    <button
                      className="col-span-1 font-semibold p-3 bg-[#F9E7D0] rounded-xl text-gray-600"
                      type="button"
                      key={amount}
                      onClick={() =>
                        handleAmountSelect("vastraAlankar", amount)
                      }
                      style={{
                        backgroundColor:
                          formData.selectedvastraAlankarAmount === amount
                            ? "#fac785"
                            : "",
                        margin: "5px",
                      }}
                    >
                      ₹ {amount.toLocaleString("en-IN")}/-
                    </button>
                  ))}
                  <input
                    type="number"
                    name="customvastraAlankarAmount"
                    placeholder="₹ Donate as you wish"
                    value={formData.customvastraAlankarAmount || ""}
                    onChange={handleInputChange}
                    className="col-span-2 p-3 border rounded-xl my-1 mx-1 customAmount text-black"
                  />
                </div>
              )}

              <label>
                <input
                  type="checkbox"
                  name="chappanBhogSeva"
                  checked={formData.chappanBhogSeva}
                  onChange={handleInputChange}
                  style={{ accentColor: "blue" }}
                />
                Maha Nivedana Seva (Chappan Bhog)
              </label>
              {formData.chappanBhogSeva && (
                <div className="grid grid-cols-2 -mt-4">
                  {[15000, 10000, 50000].map((amount) => (
                    <button
                      className="col-span-1 font-semibold p-3 bg-[#F9E7D0] rounded-xl text-gray-600"
                      type="button"
                      key={amount}
                      onClick={() =>
                        handleAmountSelect("chappanBhog", amount)
                      }
                      style={{
                        backgroundColor:
                          formData.selectedChappanBhogAmount === amount
                            ? "#fac785"
                            : "",
                        margin: "5px",
                      }}
                    >
                      ₹ {amount.toLocaleString("en-IN")}/- day
                    </button>
                  ))}
                  <input
                    type="number"
                    name="customChappanBhogAmount"
                    placeholder="₹ Donate as you wish"
                    value={formData.customChappanBhogAmount || ""}
                    onChange={handleInputChange}
                    className="col-span-2 p-3 border rounded-xl my-1 mx-1 customAmount text-black"
                  />
                </div>
              )}

              <label>
                <input
                  type="checkbox"
                  name="pushpaMalaSeva"
                  checked={formData.pushpaMalaSeva}
                  onChange={handleInputChange}
                  style={{ accentColor: "blue" }}
                />
                Maha Shanka Abhisheka
              </label>
              {formData.pushpaMalaSeva && (
                <div className="grid grid-cols-2 -mt-4">
                  {[5000, 3000, 1000, 500].map((amount) => (
                    <button
                      className="col-span-1 font-semibold p-3 bg-[#F9E7D0] rounded-xl text-gray-600"
                      type="button"
                      key={amount}
                      onClick={() =>
                        handleAmountSelect("pushpaMala", amount)
                      }
                      style={{
                        backgroundColor:
                          formData.selectedPushpaMalaAmount === amount
                            ? "#fac785"
                            : "",
                        margin: "5px",
                      }}
                    >
                      ₹ {amount.toLocaleString("en-IN")} /- day
                    </button>
                  ))}
                  <input
                    type="number"
                    name="customPushpaMalaAmount"
                    placeholder="₹ Donate as you wish"
                    value={formData.customPushpaMalaAmount || ""}
                    onChange={handleInputChange}
                    className="col-span-2 p-3 border rounded-xl my-1 mx-1 customAmount text-black"
                  />
                </div>
              )}

              <label>
                <input
                  type="checkbox"
                  name="yejnaSeva"
                  checked={formData.yejnaSeva}
                  onChange={handleInputChange}
                  style={{ accentColor: "blue" }}
                />
                Gau Seva
              </label>
              {formData.yejnaSeva && (
                <div className="grid grid-cols-2 -mt-4">
                  {[5000, 3000, 1000, 500].map((amount) => (
                    <button
                      className="col-span-1 font-semibold p-3 bg-[#F9E7D0] rounded-xl text-gray-600"
                      type="button"
                      key={amount}
                      onClick={() => handleAmountSelect("yejna", amount)}
                      style={{
                        backgroundColor:
                          formData.selectedYejnaAmount === amount
                            ? "#fac785"
                            : "",
                        margin: "5px",
                      }}
                    >
                      ₹ {amount.toLocaleString("en-IN")} /-
                    </button>
                  ))}

                  <input
                    type="number"
                    name="customMandirAlnkarnaAmount"
                    placeholder="₹ Donate as you wish"
                    value={formData.customMandirAlnkarnaAmount || ""}
                    onChange={handleInputChange}
                    className="col-span-2 p-3 border rounded-xl my-1 mx-1 customAmount text-black"
                  />
                </div>
              )}
              <label>
                <input
                  type="checkbox"
                  name="pushpanjaliSeva"
                  checked={formData.pushpanjaliSeva}
                  onChange={handleInputChange}
                  style={{ accentColor: "blue" }}
                />
                Pushpanjali Seva
              </label>
              {formData.pushpanjaliSeva && (
                <div className="grid grid-cols-2 -mt-4">
                  {[5000, 3000, 1000, 500].map((amount) => (
                    <button
                      className="col-span-1 font-semibold p-3 bg-[#F9E7D0] rounded-xl text-gray-600"
                      type="button"
                      key={amount}
                      onClick={() => handleAmountSelect("pushpanjaliSeva", amount)}
                      style={{
                        backgroundColor:
                          formData.selectedPushpanjaliSevaAmount === amount
                            ? "#fac785"
                            : "",
                        margin: "5px",
                      }}
                    >
                      ₹ {amount.toLocaleString("en-IN")} /-
                    </button>
                  ))}

                  <input
                    type="number"
                    name="customPushpanjaliSevaAmount"
                    placeholder="₹ Donate as you wish"
                    value={formData.customPushpanjaliSevaAmount || ""}
                    onChange={handleInputChange}
                    className="col-span-2 p-3 border rounded-xl my-1 mx-1 customAmount text-black"
                  />
                </div>
              )}
              <label>
                <input
                  type="checkbox"
                  name="donateByWish"
                  checked={formData.donateByWish}
                  onChange={handleInputChange}
                  style={{ accentColor: "blue" }}
                />
                Donate as you wish
              </label>
              {formData.donateByWish && (
                <div>
                  <input
                    type="number"
                    name="customDonationAmount"
                    placeholder="₹ Donate by your wish"
                    value={formData.customDonationAmount || ""}
                    onChange={handleInputChange}
                    className="w-full p-3 border rounded-xl my-1 text-black"
                  />
                </div>
              )}
            </div>

            <div className="innerForm">
              <h3 className="text-center">Personal Details</h3>
              <label className="xl:w-full">
                <input
                  type="text"
                  name="donorName"
                  value={formData.donorName}
                  onChange={handleInputChange}
                  placeholder="Donor Name"
                  className="mt-2"
                />
                {errors.donorName && (
                  <span className="block -mt-2 ml-2">
                    {errors.donorName}
                  </span>
                )}
              </label>
              <label className="xl:w-full">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email ID"
                />
                {errors.email && (
                  <span className="block -mt-2 ml-2">{errors.email}</span>
                )}
              </label>
              <div className="flex gap-2">
                <label className="flex-1">
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    placeholder="Mobile Number"
                    className="p-[10px] md:w-full"
                  />
                  {errors.mobile && (
                    <span className="block mt-1 ml-2">{errors.mobile}</span>
                  )}
                </label>
                <label className="flex-1">
                  <input
                    type="text"
                    name="dob"
                    value={formData.dob}
                    onChange={handleInputChange}
                    className="text-[#909192] p-2 border rounded-md"
                    placeholder="Date Of Birth"
                    onFocus={(e) => (e.target.type = "date")}
                    onBlur={(e) => (e.target.type = "text")}
                  />
                  {errors.dob && (
                    <span className="block -mt-2 ml-2">{errors.dob}</span>
                  )}
                </label>
              </div>
            </div>
            <p className="text-white mt-2 text-[10px]">
              (Sankalpa and Archana will be performed for you on your
              birthday)
            </p>

            <p className="text-white -mt-2 text-xs">
              By continuing, you are agreeing to{" "}
              <a className="underline text-[#EEF9A3]">
                Terms of Use and Privacy Policy
              </a>
            </p>

            <div className="px-3 tandd mt-8">
              <label>
                <input
                  type="checkbox"
                  name="receive80G"
                  checked={formData.receive80G}
                  onChange={handle80GCheckboxChange}
                  style={{ accentColor: "blue" }}
                />
                I would like to receive 80(G) Certificate
              </label>
              {show80GDetails && (
                <div className="mb-3">
                  <p className="text-white text-[10px] text-left ml-2">
                    Finance Act 2021 mandates uploading donation details for
                    80(G) deductions. Ensure PAN and address details are
                    provided.
                  </p>
                  <input
                    type="text"
                    name="panNumber"
                    value={formData.panNumber}
                    onChange={handleInputChange}
                    placeholder="Pan Number *"
                    className="w-full bg-white text-black px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-yellow-400"
                    required
                  />
                  <input
                    type="text"
                    name="doorNumber"
                    placeholder="Door Number"
                    className="text-black"
                    value={formData.mahaPrasadamDetails.doorNumber}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          doorNumber: e.target.value,
                        },
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="text-black"
                    name="houseName"
                    placeholder="House / Apartment / Building Name"
                    value={formData.mahaPrasadamDetails.houseName}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          houseName: e.target.value,
                        },
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="text-black"
                    name="streetName"
                    placeholder="Street Name"
                    value={formData.mahaPrasadamDetails.streetName}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          streetName: e.target.value,
                        },
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="text-black"
                    name="area"
                    placeholder="Location / Area"
                    value={formData.mahaPrasadamDetails.area}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          area: e.target.value,
                        },
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="text-black"
                    name="country"
                    placeholder="Country"
                    value={formData.mahaPrasadamDetails.country}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          country: e.target.value,
                        },
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="text-black"
                    name="state"
                    placeholder="State"
                    value={formData.mahaPrasadamDetails.state}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          state: e.target.value,
                        },
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="text-black"
                    name="city"
                    placeholder="City"
                    value={formData.mahaPrasadamDetails.city}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          city: e.target.value,
                        },
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="text-black"
                    name="pincode"
                    placeholder="Pincode"
                    value={formData.mahaPrasadamDetails.pincode}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          pincode: e.target.value,
                        },
                      }))
                    }
                  />
                </div>
              )}

              <label>
                <input
                  type="checkbox"
                  name="receiveMahaPrasadam"
                  checked={formData.receiveMahaPrasadam}
                  onChange={handleMahaPrasadamCheckboxChange}
                  style={{ accentColor: "blue" }}
                />
                I would like to receive Maha prasadam (Only within India)
              </label>
              {showMahaPrasadamDetails && (
                <div className="mt-3">
                  <input
                    type="text"
                    name="doorNumber"
                    placeholder="Door Number"
                    className="text-black"
                    value={formData.mahaPrasadamDetails.doorNumber}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          doorNumber: e.target.value,
                        },
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="text-black"
                    name="houseName"
                    placeholder="House / Apartment / Building Name"
                    value={formData.mahaPrasadamDetails.houseName}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          houseName: e.target.value,
                        },
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="text-black"
                    name="streetName"
                    placeholder="Street Name"
                    value={formData.mahaPrasadamDetails.streetName}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          streetName: e.target.value,
                        },
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="text-black"
                    name="area"
                    placeholder="Location / Area"
                    value={formData.mahaPrasadamDetails.area}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          area: e.target.value,
                        },
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="text-black"
                    name="country"
                    placeholder="Country"
                    value={formData.mahaPrasadamDetails.country}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          country: e.target.value,
                        },
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="text-black"
                    name="state"
                    placeholder="State"
                    value={formData.mahaPrasadamDetails.state}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          state: e.target.value,
                        },
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="text-black"
                    name="city"
                    placeholder="City"
                    value={formData.mahaPrasadamDetails.city}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          city: e.target.value,
                        },
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="text-black"
                    name="pincode"
                    placeholder="Pincode"
                    value={formData.mahaPrasadamDetails.pincode}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        mahaPrasadamDetails: {
                          ...prev.mahaPrasadamDetails,
                          pincode: e.target.value,
                        },
                      }))
                    }
                  />
                </div>
              )}
            </div>

            <div className="flex justify-center mt-8">
              <button
                type="submit"
                className="bg-[#FAE29C] text-black px-12 py-3 rounded-2xl font-bold"
              >
                Donate{" "}
                {getTotalAmount() > 0
                  ? "₹ " + getTotalAmount().toLocaleString("en-IN")
                  : ""}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default DonationForm
