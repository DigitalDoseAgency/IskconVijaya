import React, { useState, useEffect } from "react";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import thirdbg from "./../assets/bg.webp";
import RamnavamiBanner from "./../assets/RamNavamiBanner.jpeg";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import AccountDetails from "../Components/AccountDetails";
import AutoImageSlider from "../Components/AutoImageSlider";
import AnnadanImg from "./../assets/AnnadanSeva/Annadan.jpeg";
import AnnadanImg1 from "./../assets/AnnadanSeva/Annadan1.jpeg";
import AnnadanImg2 from "./../assets/AnnadanSeva/Annadan2.jpeg";
import AnnadanImg3 from "./../assets/AnnadanSeva/Annadan3.jpeg";
import AnnadanImg4 from "./../assets/AnnadanSeva/Annadan4.jpeg";
import AnnadanImg5 from "./../assets/AnnadanSeva/Annadan5.jpeg";
function RamNavami() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    annaDaanSeva: false,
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
    selectedAnnaDaanAmount: null,
    customAnnaDaanAmount: null,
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
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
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
      if (section === "annaDaan") {
        const newAmount =
          prevData.selectedAnnaDaanAmount === amount ? null : amount;
        return {
          ...prevData,
          selectedAnnaDaanAmount: newAmount,
          customAnnaDaanAmount: "",
        };
      }
      return prevData;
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
    const annaAmount =
      formData.selectedAnnaDaanAmount ||
      parseFloat(formData.customAnnaDaanAmount) ||
      0;

    return annaAmount;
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
        },
      );

      const order = response.data;
      let sevaDescription = "Donation Payment";

      // Determine the seva description
      if (formData.annaDaanSeva) {
        sevaDescription = "Anna Daan Seva";
      }

      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: totalAmount * 100,
        currency: "INR",
        name: "ISKCON RamNavami",
        description: sevaDescription,
        order_id: order.id,
        notes: {
          donorName: formData.donorName,
          donorPhoneNumber: formData.mobile,
          donorEmail: formData.email,
          sevaDate: formData.sevaDate,
          honoureeName: formData.honoureeName,
          relationship: formData.relationship,
          ...(formData.receive80G && { panNumber: formData.panNumber }),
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
              },
            );
            if (verificationResponse.data.success) {
              alert("Payment Successful!");

              await storeFormData("Payment Successful");
              isFormDataStored = true;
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
    // const sheetDbURL = "https://sheetdb.io/api/v1/8y5xejo71udvy";
    const totalDonationAmount = formData.selectedAnnaDaanAmount || 0;

    const dataToStore = {
      paymentStatus, // New column
      annaDaanSeva: formData.annaDaanSeva ? "Yes" : "",
      selectedAnnaDaanAmount: formData.selectedAnnaDaanAmount || 0,
      totalDonationAmount,
      sevaDate: formData.sevaDate,
      honoureeName: formData.honoureeName,
      relationship: formData.relationship,
      donorName: formData.donorName,
      email: formData.email,
      mobile: formData.mobile,
      dob: formData.dob,
      receive80G: formData.receive80G,
      panNumber: formData.panNumber,
      receiveMahaPrasadam: formData.receiveMahaPrasadam,
      ...(formData.receiveMahaPrasadam && {
        mahaPrasadamDetails: formData.mahaPrasadamDetails,
      }),
    };
    const formBody = new URLSearchParams(dataToStore).toString();

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbwRgAxd_rpVQ69fkHy0YTHPFN9-zaXvsm7_gPat7YY3jWNYnFDAuSOYPvK-SrGyRJgZ/exec",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: formBody,
        },
      );

      if (response.ok) {
        console.log("Data stored successfully.");
      } else {
        alert("Error storing donor data.");
      }
    } catch (error) {
      console.error("Error storing data: ", error);
      alert("An error occurred while storing details. Please try again.");
    }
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

  return (
    <>
      <Helmet>
        <title>
          Ram Navami Celebrations at iskcon vijayawada – Honor the Birth of Lord
          Rama
        </title>
        <meta
          name="description"
          content="Celebrate the divine appearance of Lord Rama during Ram Navami at ISKCON Vijayawada with bhajans, abhishekam, drama, and spiritual celebrations."
        />
        <meta
          name="keywords"
          content="Ram Navami ISKCON vijayawada, Lord Rama festival in iskcon vijayawada, Rama Jayanti, Rama abhishekam Vijayawada"
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="ISKCON Vijayawada" />
        <meta
          property="og:title"
          content="Ram Navami Celebrations at iskcon vijayawada – Honor the Birth of Lord Rama"
        />
        <meta
          property="og:description"
          content="Celebrate the divine appearance of Lord Rama during Ram Navami at ISKCON Vijayawada with bhajans, abhishekam, drama, and spiritual celebrations."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.iskconvijayawada.org/RamNavami"
        />
        <meta
          property="og:image"
          content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Ram Navami Celebrations at iskcon vijayawada – Honor the Birth of Lord Rama"
        />
        <meta
          name="twitter:description"
          content="Celebrate the divine appearance of Lord Rama during Ram Navami at ISKCON Vijayawada with bhajans, abhishekam, drama, and spiritual celebrations."
        />
        <meta
          name="twitter:image"
          content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png"
        />

        {/* Canonical URL */}
        <link
          rel="canonical"
          href="https://www.iskconvijayawada.org/RamNavami"
        />
      </Helmet>

      <Header />
      <div className="font-['Open_Sans',_sans-serif]">
        {/* Section 1 – Hero Image */}
        <div className="w-full">
          <img
            loading="lazy"
            src={RamnavamiBanner}
            alt="ISKCON Vijayawada RamNavami"
            className="w-full mt-12"
          />
        </div>
        <div
          className="bg-cover bg-center sm:-mt-4 sm:pt-8 md:-mt-12 md:pt-8 -mt-12 pt-8"
          style={{ backgroundImage: `url(${thirdbg})` }}
        >
          {/* Section 2 – Intro Text */}
          <div className="w-full px-4 sm:px-8 md:px-12 py-8 bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
            <div className="max-w-6xl mx-auto">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 border-2 border-[#C61D21]/20">
                <div className="text-center space-y-6">
                  <p className="text-[#C61D21] font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl">
                    Ram Navami – The Appearance Day of Lord Rama
                  </p>
                  <p className="text-[#C61D21] font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl">
                    Sri Rama Navami Mahotsavam 2026
                  </p>
                  <div className="w-16 h-1 bg-gradient-to-r from-transparent via-[#C61D21] to-transparent mx-auto"></div>

                  <p className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
                    Lord Sri Rama, the embodiment of dharma, compassion, and
                    righteousness, taught by His life that true devotion lies in
                    serving others with humility and love. One of the most
                    cherished forms of service in Vedic culture is Annadaan, the
                    offering of food which is considered the highest charity as
                    it sustains life itself. During the sacred occasion of Sri
                    Rama Navami, engaging in Annadaan becomes even more
                    auspicious, as it reflects Lord Rama's values of caring for
                    all beings without discrimination. By feeding the needy, we
                    not only relieve hunger but also express gratitude and
                    devotion to the Lord, receiving His divine blessings while
                    contributing to a more compassionate and harmonious
                    society.{" "}
                  </p>
                  <p className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
                    Along with this sacred service, you also have a divine
                    opportunity to be part of the Sita Rama Kalyanam Seva, the
                    celestial wedding celebration of Lord Rama and Mother Sita.
                    Participate in this auspicious ceremony and receive their
                    blessings for harmony, prosperity, and spiritual upliftment.
                    Register here to be a part of the Kalyanam Seva and
                    experience this divine occasion.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Section 3 – Auto Image Slider */}
          <button
            onClick={() => window.open("https://rzp.io/l/Yj1tnj2Uww", "_blank")}
            className=" bg-[#C61D21] text-white font-bold py-4 px-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 mx-auto block mb-6 text-lg"
          >
            REGISTER FOR KALYANAM SEVA
          </button>{" "}
          <AutoImageSlider
            images={[
              { id: 1, src: AnnadanImg },
              { id: 2, src: AnnadanImg1 },
              { id: 3, src: AnnadanImg2 },
              { id: 4, src: AnnadanImg3 },
              { id: 5, src: AnnadanImg4 },
              { id: 6, src: AnnadanImg5 },
            ]}
            speed={30}
          />
          <div className="pb-4 px-4 flex justify-center">
            <div className="bg-[#C61D21] py-10 px-6 rounded-3xl w-full max-w-[900px]">
              <form onSubmit={handleSubmit} className="text-white">
                <h2 className="text-center text-2xl xl:text-4xl font-bold">
                  Donation Details
                </h2>

                {/* Anna Daan Seva */}
                <div className="mt-6 flex flex-col gap-4">
                  <label className="bg-[#F9E7D0] text-black p-3 rounded-xl flex items-center gap-3 font-bold font-sans">
                    <input
                      type="checkbox"
                      name="annaDaanSeva"
                      checked={formData.annaDaanSeva}
                      onChange={handleInputChange}
                      style={{ accentColor: "blue" }}
                    />
                    Anna Daan Seva
                  </label>
                  {formData.annaDaanSeva && (
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { amount: 30000, text: "Feed 1000 members" },
                        { amount: 15000, text: "Feed 500 members" },
                        { amount: 7500, text: "Feed 250 members" },
                        { amount: 3000, text: "Feed 100 members" },
                        { amount: 1500, text: "Feed 50 members" },
                      ].map((item) => (
                        <button
                          className="col-span-1 font-semibold p-3 bg-[#F9E7D0] rounded-xl text-black text-sm"
                          type="button"
                          key={item.amount}
                          onClick={() =>
                            handleAmountSelect("annaDaan", item.amount)
                          }
                          style={{
                            backgroundColor:
                              formData.selectedAnnaDaanAmount === item.amount
                                ? "#fac785"
                                : "",
                          }}
                        >
                          {item.text} – ₹{item.amount.toLocaleString("en-IN")}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <input
                  type="number"
                  name="customAnnaDaanAmount"
                  placeholder="₹ Enter Amount"
                  value={formData.customAnnaDaanAmount}
                  onChange={(e) => {
                    setFormData((prev) => ({
                      ...prev,
                      customAnnaDaanAmount: e.target.value,
                      selectedAnnaDaanAmount: null,
                    }));
                  }}
                  className="col-span-2 p-3 w-full border rounded-xl text-black mt-3"
                />

                {/* Personal Details */}
                <div className="mt-6 flex flex-col gap-4">
                  <h3 className="text-center text-lg font-semibold">
                    Personal Details
                  </h3>
                  <input
                    type="text"
                    name="donorName"
                    value={formData.donorName}
                    onChange={handleInputChange}
                    placeholder="Donor Name"
                    className="w-full p-3 rounded-xl text-black font-sans"
                  />
                  {errors.donorName && (
                    <span className="text-yellow-300 text-xs -mt-2">
                      {errors.donorName}
                    </span>
                  )}
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email ID"
                    className="w-full p-3 rounded-xl text-black font-sans"
                  />
                  {errors.email && (
                    <span className="text-yellow-300 text-xs -mt-2">
                      {errors.email}
                    </span>
                  )}
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <input
                        type="tel"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleInputChange}
                        placeholder="Mobile Number"
                        className="w-full px-3 py-2.5 rounded-md text-black font-sans"
                      />
                      {errors.mobile && (
                        <span className="text-yellow-300 text-xs">
                          {errors.mobile}
                        </span>
                      )}
                    </div>
                    <div className="flex-1">
                      <input
                        type="text"
                        name="dob"
                        value={formData.dob}
                        onChange={handleInputChange}
                        placeholder="Date Of Birth"
                        className="w-full p-3 rounded-xl text-black font-sans"
                        onFocus={(e) => (e.target.type = "date")}
                        onBlur={(e) => (e.target.type = "text")}
                      />
                      {errors.dob && (
                        <span className="text-yellow-300 text-xs">
                          {errors.dob}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <p className="text-white text-xs mt-2">
                  (Sankalpa and Archana will be performed for you on your
                  birthday)
                </p>
                <p className="text-white text-xs mt-1">
                  By continuing, you are agreeing to{" "}
                  <a
                    href="/terms-and-privacy"
                    className="underline text-[#EEF9A3]"
                  >
                    Terms of Use and Privacy Policy
                  </a>
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <label className="text-white text-sm flex items-center gap-2 font-sans">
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
                    </div>
                  )}

                  <label className="text-white text-sm flex items-center gap-2 font-sans">
                    <input
                      type="checkbox"
                      name="receiveMahaPrasadam"
                      checked={formData.receiveMahaPrasadam}
                      onChange={handleMahaPrasadamCheckboxChange}
                      style={{ accentColor: "blue" }}
                    />
                    I would like to receive Maha Prasadam (Only within India)
                  </label>
                  {showMahaPrasadamDetails && (
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {[
                        "doorNumber",
                        "houseName",
                        "streetName",
                        "area",
                        "country",
                        "state",
                        "city",
                        "pincode",
                      ].map((field) => (
                        <input
                          key={field}
                          type="text"
                          placeholder={field
                            .replace(/([A-Z])/g, " $1")
                            .replace(/^./, (s) => s.toUpperCase())}
                          className="p-3 rounded-xl text-black font-sans"
                          value={formData.mahaPrasadamDetails[field]}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              mahaPrasadamDetails: {
                                ...prev.mahaPrasadamDetails,
                                [field]: e.target.value,
                              },
                            }))
                          }
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex justify-center mt-8">
                  <button
                    type="submit"
                    disabled={getTotalAmount() === 0}
                    className="bg-[#FAE29C] text-black px-12 py-3 rounded-2xl font-bold disabled:opacity-50 disabled:cursor-not-allowed"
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
          <AccountDetails donateLink={"https://rzp.io/rzp/H3NMKYC"} />
        </div>
      </div>

      <Footer />
    </>
  );
}

export default RamNavami;
