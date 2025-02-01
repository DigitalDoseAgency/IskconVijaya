import React, { useEffect, useState } from "react";
import Header from "../../Components/Header/Header";
import backgroundIng from "./assets/backgroundImg.webp";
import axios from "axios";
import { redirect, useParams } from "react-router-dom";

const DonationForm = () => {
  const { id } = useParams();
  console.log(id);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    dob: "",
    receivePrasadam: false,
    seva: id,
    address: {
      pan: "",
      doorNumber: "",
      building: "",
      street: "",
      location: "",
      country: "India",
      state: "",
      city: "",
      pincode: "",
    },
    needReceipt: false,
    message: "",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    setFormData((prev) => ({
      ...prev,
      sevas: {
        ...prev.sevas,
        id: true,
      },
    }));
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        [name]: value,
      },
    }));
  };

  const handleDonationSubmit = () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.mobile ||
      !formData.dob
    ) {
      alert("Please fill out all personal details.");
      return;
    }

    // Validate email format
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailPattern.test(formData.email)) {
      alert("Please enter a valid email address.");
      return; // Exit the function if email is invalid
    }

    // Validate phone number format (basic check for 10 digits)
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(formData.mobile)) {
      alert("Please enter a valid 10-digit mobile number.");
      return; // Exit the function if phone number is invalid
    }

    if (formData.receivePrasadam || formData.needReceipt) {
      if (
        !formData.address.pan ||
        !formData.address.doorNumber ||
        !formData.address.building ||
        !formData.address.street ||
        !formData.address.location ||
        !formData.address.country ||
        !formData.address.pincode
      ) {
        alert("Please fill out all address details and PAN.");
        return;
      }
    }

    handleFormUpload();
    const PaymentLinks = {
      annaDaan: "https://rzp.io/rzp/X3L0i52",
      flowerDecoration: "https://rzp.io/rzp/UWsHcBj",
      vaikuntaDwaram: "https://rzp.io/rzp/CA6hUtZN",
      gauSeva: "https://rzp.io/rzp/S0x8p7B",
    };
    const paymentLink = PaymentLinks[id];
    if (paymentLink) {
      window.location.href = paymentLink;
    } else {
      alert("Invalid seva selected");
    }

    setFormData({
      name: "",
      email: "",
      mobile: "",
      dob: "",
      receivePrasadam: false,
      seva: id,
      address: {
        pan: "",
        doorNumber: "",
        building: "",
        street: "",
        location: "",
        country: "India",
        state: "",
        city: "",
        pincode: "",
      },
      needReceipt: false,
      message: "",
    });
  };

  const handleFormUpload = async () => {
    const data = {
      Name: formData.name,
      Email: formData.email,
      Mobile: formData.mobile,
      Dob: formData.dob,
      ReceivePrasadam: formData.receivePrasadam ? "Yes" : "No",
      Seva: formData.seva ? formData.seva : "",
      Pan: formData.address.pan ? formData.address.pan : "",
      DoorNumber: formData.address.doorNumber
        ? formData.address.doorNumber
        : "",
      Building: formData.address.building ? formData.address.building : "",
      Street: formData.address.street ? formData.address.street : "",
      Location: formData.address.location ? formData.address.location : "",
      Country: formData.address.country ? formData.address.country : "",
      State: formData.address.state ? formData.address.state : "",
      Pincode: formData.address.pincode ? formData.address.pincode : "",
      NeedReceipt: formData.needReceipt ? "Yes" : "No",
      Message: formData.message ? formData.message : "",
    };

    axios
      .post(
        "https://api.sheetbest.com/sheets/635a7589-10dd-4b04-9497-5e7cd1ea4016",
        data
      )
      .then((res) => {
        console.log(res);
      });
  };

  const inputClasses =
    "w-full px-3 py-2 md:px-4 md:py-3 border border-black rounded-md text-base xl:text-lg 2xl:text-xl bg-transparent";

  return (
    <>
      <Header />
      <div
        className="min-h-screen pt-24 px-3 md:p-24 2xl:p-24 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${backgroundIng})`,
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          backgroundBlendMode: "overlay",
        }}
      >
        <div className="max-w-7xl mx-auto 2xl:max-w-8xl bg-opacity-90">
          <div className="text-center mb-8 2xl:mb-12">
            <h1 className="text-4xl md:text-5xl 2xl:text-6xl font-bold text-[#00044e] mb-2">
              Vaikunta Ekadashi
            </h1>
            <h2 className="text-xl md:text-2xl 2xl:text-3xl text-[#c61d20] font-medium">
              Experience the gateway to spiritual bliss
            </h2>
          </div>

          <div className="bg-transparent p-6 2xl:p-8">
            <h3 className="text-2xl 2xl:text-3xl font-semibold mb-6 2xl:mb-8">
              Personal Details
            </h3>

            <div className="grid md:grid-cols-2 gap-6 2xl:gap-8">
              <div>
                <label className="block mb-2 font-semibold text-base xl:text-lg 2xl:text-xl">
                  Name<span className="text-red">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Donor Name"
                  className={inputClasses}
                />
              </div>

              <div>
                <label className="block mb-2 text-base xl:text-lg 2xl:text-xl font-semibold">
                  Email ID<span className="text-red">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email"
                  className={inputClasses}
                />
              </div>

              <div>
                <label className="block mb-2 text-base xl:text-lg 2xl:text-xl font-semibold">
                  Mobile Number<span className="text-red">*</span>
                </label>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleInputChange}
                  placeholder="Mobile Number"
                  className={inputClasses}
                />
              </div>

              <div>
                <label className="block mb-2 text-base xl:text-lg 2xl:text-xl font-semibold">
                  Date of Birth<span className="text-red">*</span>
                </label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleInputChange}
                  placeholder="DOB"
                  className={inputClasses}
                />
              </div>
            </div>

            <div className="mt-6 2xl:mt-8">
              <p className="text-sm xl:text-base 2xl:text-lg font-semibold">
                By continuing, You are agreeing to{" "}
                <a href="#" className="underline text-inherit font-semibold">
                  Terms of Use and Privacy Policy
                </a>
              </p>
            </div>

            <div className="mt-4 2xl:mt-6">
              <label className="flex items-center gap-2 text-base xl:text-lg 2xl:text-xl">
                <input
                  type="checkbox"
                  checked={formData.receivePrasadam}
                  onChange={() =>
                    setFormData((prev) => ({
                      ...prev,
                      receivePrasadam: !prev.receivePrasadam,
                    }))
                  }
                  className="w-5 h-5 2xl:w-6 2xl:h-6 border-gray-300 rounded"
                />
                <span>
                  I would like to receive Maha Prasadam (only within India)
                </span>
              </label>
            </div>

            <div
              className={`${
                !formData.receivePrasadam || formData.needReceipt
                  ? "opacity-100 mt-4"
                  : "max-h-0 opacity-0"
              }`}
            >
              <label className="flex items-center gap-2 text-base xl:text-lg 2xl:text-xl">
                <input
                  type="checkbox"
                  checked={formData.needReceipt}
                  onChange={() =>
                    setFormData((prev) => ({
                      ...prev,
                      needReceipt: !prev.needReceipt,
                    }))
                  }
                  className="w-5 h-5 2xl:w-6 2xl:h-6 border-gray-300 rounded"
                />
                <span>
                  80G Receipt (Address, Pan Card, Pin Code are Mandatory)
                </span>
              </label>
            </div>

            <div
              className={`transition-all duration-500 ease-in-out overflow-hidden ${
                formData.receivePrasadam || formData.needReceipt
                  ? "max-h-[1000px] opacity-100 mt-6 2xl:mt-8"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="space-y-4 2xl:space-y-6">
                {[
                  "pan",
                  "doorNumber",
                  "building",
                  "street",
                  "location",
                  "country",
                  "city",
                  "pincode",
                  "state",
                ].map((field) => (
                  <input
                    key={field}
                    type="text"
                    name={field}
                    value={formData.address[field]}
                    onChange={handleAddressChange}
                    placeholder={`${
                      field.charAt(0).toUpperCase() + field.slice(1)
                    }*`}
                    className={inputClasses}
                    defaultValue={field === "country" ? "India" : ""}
                  />
                ))}

                <div
                  className={`mt-4 2xl:mt-6 ${
                    formData.receivePrasadam && !formData.needReceipt
                      ? "opacity-100 mt-4"
                      : "max-h-0 opacity-0 mt-0"
                  }`}
                >
                  <label className="flex items-center gap-2 text-base xl:text-lg 2xl:text-xl">
                    <input
                      type="checkbox"
                      checked={formData.needReceipt}
                      onChange={() =>
                        setFormData((prev) => ({
                          ...prev,
                          needReceipt: !prev.needReceipt,
                        }))
                      }
                      className="w-5 h-5 2xl:w-6 2xl:h-6 border-gray-300 rounded"
                    />
                    <span>
                      80G Receipt (Address, Pan Card, Pin Code are Mandatory)
                    </span>
                  </label>
                </div>

                <div className="mt-4 2xl:mt-6">
                  <label className="block mb-2 text-base xl:text-lg 2xl:text-xl font-semibold">
                    Message/Prayer/Remarks
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Address"
                    className={`${inputClasses} h-32 2xl:h-40`}
                  />
                </div>
              </div>
            </div>
            <div className="mt-8 2xl:mt-12 text-center">
              <button
                className="bg-red text-white px-8 py-3 2xl:px-12 2xl:py-4 rounded-md text-lg xl:text-xl 2xl:text-2xl font-semibold hover:bg-red-700 transition-colors"
                onClick={handleDonationSubmit}
              >
                DONATE NOW
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DonationForm;
