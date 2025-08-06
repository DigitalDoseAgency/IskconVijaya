import React, { useState, useEffect } from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import BannerImgDesk from "./assets/NARASHIMA.jpg";
import thirdbg from "./assets/bg3.webp";
import "./Narasimha.css";
import axios from "axios";
import img1 from "./assets/img1.jpg";
import img2 from "./assets/img2.jpg";
import img3 from "./assets/MahaKirtan.jpg";
import img4 from "./assets/kathaimg3.jpg";
import img5 from "./assets/img4.jpg";
import { Helmet } from "react-helmet-async";
import barcode1 from "./assets/barcode1.webp";
import barcode2 from "./assets/barcode2.webp";

function Narasimha() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    annadaanSeva: false,
    mahaYaganSeva: false,
    mahaNivedanaSeva: false,
    garlandSingharaSeva: false,
    mahaSankhabhisekhamSeva: false,
    mandirAlnkarnaSeva: false,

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
    selectedMahaYaganAmount: false,
    selectedMahaNivedanaAmount: false,
    selectedGarlandSingharaAmount: false,
    selectedMahaSankhabhisekhamAmount: false,
    selectedMandirAlnkarnaAmount: false,

    customAnnadaanAmount: "",
    customMahaYaganAmount: "",
    customMahaNivedanaAmount: "",
    customGarlandSingharaAmount: "",
    customMahaSankhabhisekhamAmount: "",
    customMandirAlnkarnaAmount: "",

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
      } else if (name === "customMahaYaganAmount" && value) {
        updatedData.selectedMahaYaganAmount = parseFloat(value);
      } else if (name === "customMahaNivedanaAmount" && value) {
        updatedData.selectedMahaNivedanaAmount = parseFloat(value);
      } else if (name === "customGarlandSingharaAmount" && value) {
        updatedData.selectedGarlandSingharaAmount = parseFloat(value);
      } else if (name === "customMahaSankhabhisekhamAmount" && value) {
        updatedData.selectedMahaSankhabhisekhamAmount = parseFloat(value);
      } else if (name === "customMandirAlnkarnaAmount" && value) {
        updatedData.selectedMandirAlnkarnaAmount = parseFloat(value);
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
          };
        case "MahaYagan":
          return {
            ...prevData,
            selectedMahaYaganAmount:
              prevData.selectedMahaYaganAmount === amount ? null : amount,
            customMahaYaganAmount: "",
          };
        case "MahaNivedana":
          return {
            ...prevData,
            selectedMahaNivedanaAmount:
              prevData.selectedMahaNivedanaAmount === amount ? null : amount,
            customMahaNivedanaAmount: "",
          };
        case "GarlandSinghara":
          return {
            ...prevData,
            selectedGarlandSingharaAmount:
              prevData.selectedGarlandSingharaAmount === amount ? null : amount,
            customGarlandSingharaAmount: "",
          };
        case "MahaSankhabhisekham":
          return {
            ...prevData,
            selectedMahaSankhabhisekhamAmount:
              prevData.selectedMahaSankhabhisekhamAmount === amount
                ? null
                : amount,
            customMahaSankhabhisekhamAmount: "",
          };
        case "MandirAlnkarna":
          return {
            ...prevData,
            selectedMandirAlnkarnaAmount:
              prevData.selectedMandirAlnkarnaAmount === amount ? null : amount,
            customMandirAlnkarnaAmount: "",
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
    const mahaYaganAmount =
      formData.selectedMahaYaganAmount ||
      parseFloat(formData.customMahaYaganAmount) ||
      0;
    const mahaNivedanaAmount =
      formData.selectedMahaNivedanaAmount ||
      parseFloat(formData.customMahaNivedanaAmount) ||
      0;
    const garlandSingharaAmount =
      formData.selectedGarlandSingharaAmount ||
      parseFloat(formData.customGarlandSingharaAmount) ||
      0;
    const mahaSankhabhisekhamAmount =
      formData.selectedMahaSankhabhisekhamAmount ||
      parseFloat(formData.customMahaSankhabhisekhamAmount) ||
      0;
    const mandirAlnkarnaAmount =
      formData.selectedMandirAlnkarnaAmount ||
      parseFloat(formData.customMandirAlnkarnaAmount) ||
      0;

    return (
      annadaanAmount +
      mahaYaganAmount +
      mahaNivedanaAmount +
      garlandSingharaAmount +
      mahaSankhabhisekhamAmount +
      mandirAlnkarnaAmount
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
        name: "ISKCON Narasimha chaturdashi Donation",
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
      "annadaanAmount",
      formData.selectedAnnadaanAmount || formData.customAnnadaanAmount || 0
    );
    formDataToSend.append(
      "mahaYaganSeva",
      formData.mahaYaganSeva ? "Yes" : "No"
    );
    formDataToSend.append(
      "mahaYaganAmount",
      formData.selectedMahaYaganAmount || formData.customMahaYaganAmount || 0
    );
    formDataToSend.append(
      "mahaNivedanaSeva",
      formData.mahaNivedanaSeva ? "Yes" : "No"
    );
    formDataToSend.append(
      "mahaNivedanaAmount",
      formData.selectedMahaNivedanaAmount ||
        formData.customMahaNivedanaAmount ||
        0
    );
    formDataToSend.append(
      "garlandSingharaSeva",
      formData.garlandSingharaSeva ? "Yes" : "No"
    );
    formDataToSend.append(
      "garlandSingharaAmount",
      formData.selectedGarlandSingharaAmount ||
        formData.customGarlandSingharaAmount ||
        0
    );
    formDataToSend.append(
      "mahaSankhabhisekhamSeva",
      formData.mahaSankhabhisekhamSeva ? "Yes" : "No"
    );
    formDataToSend.append(
      "mahaSankhabhisekhamAmount",
      formData.selectedMahaSankhabhisekhamAmount ||
        formData.customMahaSankhabhisekhamAmount ||
        0
    );
    formDataToSend.append(
      "mandirAlnkarnaSeva",
      formData.mandirAlnkarnaSeva ? "Yes" : "No"
    );
    formDataToSend.append(
      "mandirAlnkarnaAmount",
      formData.selectedMandirAlnkarnaAmount ||
        formData.customMandirAlnkarnaAmount ||
        0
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
        "https://script.google.com/macros/s/AKfycbzFoA7Dg-Igqgd9GqEEqK-YB4k76MTJ8nUw0HuDuEVFKyMRkrQqH03FiDVPbKetm53SJQ/exec",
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
  const EventCard = ({ Image, title, fullWidth = false }) => (
    <div
      className={`bg-white  rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 ${
        fullWidth ? "md:col-span-2" : ""
      }`}
    >
      {/* Image container - full width with increased height */}
      <div className="w-full h-64 overflow-hidden">
        {" "}
        {/* Changed from h-48 to h-64 */}
        <img src={Image} alt="" className="w-full h-full object-cover" />
      </div>

      {/* Title with red background - reduced padding */}
      <div className="p-2 bg-[#C61D21] h-full">
        {" "}
        {/* Changed from p-4 to p-2 */}
        <h3 className="text-lg font-bold text-center text-white">{title}</h3>
      </div>
    </div>
  );

  const eventHighlights = [
    {
      Image: img1,
      title: "Sri Sudarshana Narasimha Maha Yajna",
    },
    {
      Image: img2,
      title: "Maha Shankha Abhishekam",
    },
    {
      Image: img3,
      title: "Maha Kirtan",
    },
    {
      Image: img4,
      title: "Narasimha Katha Pravachan",
    },
    {
      Image: img5,
      title: "Maha Annadaan",
      fullWidth: false,
    },
  ];

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);
  const [copiedText, setCopiedText] = useState(null);
  const copyToClipboard = async (text, id) => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        setCopiedText(id);
        setTimeout(() => setCopiedText(null), 2000);
      } else {
        alert("Copy functionality is not supported in this browser.");
      }
    } catch (error) {
      console.error("Failed to copy text: ", error);
      alert("Failed to copy. Please try again.");
    }
  };

  return (
    <>
      <Helmet>
        <title>
          Narasimha Chaturdashi 2025 – Significance, Puja, and Celebrations |
          ISKCON Vijayawada
        </title>
        <meta
          name="description"
          content="Celebrate Narasimha Chaturdashi 2025 with ISKCON Vijayawada! Discover the significance of Lord Narasimhadeva’s appearance, puja rituals, and how to participate in the festival."
        />
        <meta
          name="keywords"
          content="ISKCON Vijayawada Narasimha Chaturdashi, Narasimha Chaturdashi ISKCON Vijayawada, Narasimha Jayanti ISKCON, Narasimha Chaturdashi celebrations at ISKCON Vijayawada, Narasimha Chaturdashi pooja ISKCON Vijayawada, ISKCON Vijayawada festivals, Lord Narasimha festival ISKCON, Narasimha Chaturdashi 2025 ISKCON, Narasimha Jayanti 2025 Vijayawada, Narasimha Chaturdashi puja ISKCON Vijayawada, Lord Narasimha appearance day ISKCON, Narasimha Chaturdashi ritual Vijayawada, ISKCON spiritual events Vijayawada, Narasimha Chaturdashi significance ISKCON, Narasimha avatar celebration ISKCON"
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="ISKCON Vijayawada" />
        <meta
          property="og:title"
          content="Narasimha Chaturdashi 2025 – Significance, Puja, and Celebrations | ISKCON Vijayawada"
        />
        <meta
          property="og:description"
          content="Celebrate Narasimha Chaturdashi 2025 with ISKCON Vijayawada! Discover the significance of Lord Narasimhadeva’s appearance, puja rituals, and how to participate in the festival."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content=" https://www.iskconvijayawada.org/NarasimhaChaturdashi "
        />
        <meta
          property="og:image"
          content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Narasimha Chaturdashi 2025 – Significance, Puja, and Celebrations | ISKCON Vijayawada"
        />
        <meta
          name="twitter:description"
          content="Celebrate Narasimha Chaturdashi 2025 with ISKCON Vijayawada! Discover the significance of Lord Narasimhadeva’s appearance, puja rituals, and how to participate in the festival."
        />
        <meta
          name="twitter:image"
          content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png"
        />

        {/* Canonical URL */}
        <link
          rel="canonical"
          href="https://www.iskconvijayawada.org/NarasimhaChaturdashi"
        />
      </Helmet>

      <Header />
      <div className="ramnavami-container">
        <div className="ramnavami-banner">
          <img
            loading="lazy"
            src={BannerImgDesk}
            alt="main Img"
            className="ramnavami-banner-img md:mt-[45px]"
          />
        </div>
        <div
          className="ramnavami-content-bg"
          style={{ backgroundImage: `url(${thirdbg})` }}
        >
          <div className="ramnavami-content">
            <h2 className="ramnavami-headline">
              Sri Narasimha Chaturdashi, 2025
            </h2>

            <h2 className="ramnavami-subheadline text-center">
              Celebrate Narasimha Chaturdashi 2025 at ISKCON Vijayawada
            </h2>
            <div className="ramnavami-text-container mb-[60px]">
              <div className="ramnavami-text-content">
                <p>
                  Experience the divine blessings of Lord Narasimha during
                  Narasimha Chaturdashi 2025, a spiritually significant festival
                  celebrated with devotion, vibrant rituals, and cultural
                  richness at ISKCON Vijayawada <br />
                  <br />
                  <h3 className="text-[#c61d21]">
                    <b>What is Narasimha Chaturdashi?</b>
                  </h3>
                  Narasimha Chaturdashi, also known as Narasimha Jayanti,
                  commemorates the appearance of Lord Narasimha, the fierce
                  half-man, half-lion incarnation of Lord Vishnu. On this sacred
                  day, Lord Narasimha protected the young devotee Prahlada and
                  vanquished the demon Hiranyakashipu, symbolizing the victory
                  of faith and righteousness over arrogance and evil. <br />
                  <br />
                  <h3 className="text-[#c61d21]">
                    <b>Spiritual Significance of Narasimha Chaturdashi</b>
                  </h3>
                  This day is highly revered by Vaishnavas worldwide. Devotees
                  fast, chant Lord Narasimha’s holy names, engage in special
                  pujas, and seek His divine protection and blessings. It is a
                  powerful occasion for spiritual rejuvenation and devotion.{" "}
                  <br />
                  <br />
                  <h3 className="text-[#c61d21]">
                    <b>At ISKCON Vijayawada, the celebration is filled with:</b>{" "}
                  </h3>
                  Inspiring kirtans and bhajans <br />
                  Special discourses on the pastimes of Lord Narasimha <br />
                  A devotional environment that uplifts the heart and soul{" "}
                  <br />
                  <br />
                  <h3 className="text-[#c61d21]">
                    <b>
                      Event Highlights – Narasimha Chaturdashi 2025 at ISKCON
                      Vijayawada
                    </b>
                  </h3>
                  <b>
                    {" "}
                    Be part of a spiritually uplifting day filled with
                    devotional activities: <br />
                    ✅ Abhishekam – Divine bathing of Lord Narasimha <br />
                    ✅ Special Narasimha Puja & Homa <br />
                    ✅ Kirtans and Bhajans by expert devotees <br />
                    ✅ Dramas & Storytelling of Lord Narasimha’s pastimes <br />
                    ✅ Free Prasadam Feast for all attendees <br />
                    ✅ Spiritual Talks on Prahlada Maharaj and divine protection{" "}
                    <br />
                    <br />
                    🕉️ Date: Join Us on 11th May 2025 <br />
                    <br />
                  </b>
                  <h3 className="text-[#c61d21]">
                    <b>How to Participate in Narasimha Chaturdashi 2025</b>
                  </h3>
                  Everyone is welcome! You can: <br />
                  Attend in person at ISKCON Vijayawada, Sri Jagganath Mandir{" "}
                  <br />
                  Volunteer and be part of the divine service <br />
                  Sponsor pujas, homas, or prasadam in honor of Lord Narasimha{" "}
                  <br />
                  <br />
                  <b>
                    {" "}
                    📞 Contact us at: 80068 80038 <br />
                    🔗 Register or Sponsor Now <br />
                    <br />
                  </b>
                  <h3 className="text-[#c61d21]">
                    {" "}
                    <b>About ISKCON Vijayawada</b>
                  </h3>
                  ISKCON Vijayawada is a thriving spiritual hub committed to
                  spreading the message of Bhagavad-gita and Lord Krishna’s
                  teachings. We host year-round festivals, educational programs,
                  kirtans, and community outreach to help individuals grow in
                  devotional life. <br />
                  <br />
                  <h3 className="text-[#c61d21]">
                    <b>Frequently Asked Questions (FAQs)</b>
                  </h3>
                  <b>
                    Q1: What is the spiritual significance of donating for Sri
                    Sudarshana Narasimha Maha Yajna?
                  </b>
                  <br />
                  A: Donating for the Maha Yajna invites divine blessings for
                  protection, purification, and spiritual elevation. It's
                  believed to remove obstacles and bestow peace, prosperity, and
                  well-being to the donor and their family. <br />
                  <b>
                    Q2: How can I contribute to the Maha Annadaan (mass prasadam
                    distribution)?
                  </b>
                  <br />
                  A: You can sponsor meals for devotees and visitors by choosing
                  an Annadaan sponsorship package. Each contribution helps us
                  serve sanctified food (prasadam) to thousands on this
                  auspicious day. <br />
                  <b>
                    Q3: Will I receive any spiritual benefits or acknowledgment
                    for my donation?
                  </b>
                  <br />
                  A: Yes, all donors will receive blessings in the yajna
                  sankalpa (offering), along with a personalized seva
                  certificate. Special pujas and prayers will be offered on
                  behalf of major sponsors. <br />
                  <b>
                    Q4: Can I sponsor the events on behalf of someone else or
                    for a special intention?
                  </b>
                  <br />
                  A: Absolutely. You may dedicate your donation in memory of a
                  loved one, for a special wish (like health, success, or
                  marriage), or on behalf of your family. Just mention the
                  intention while making your donation. <br />
                  <b>
                    Q5: What are the different donation options and how do I
                    make the payment?
                  </b>
                  <br />
                  A: We offer various seva options such as Yajna Sponsorship,
                  Shankha Abhishekam Seva, Kirtan Seva, and Annadaan Seva.
                  Payments can be made online via UPI, bank transfer, or
                  credit/debit card through our secure donation portal. <br />
                  <br />
                  <h3 className="text-[#c61d21]">
                    <br />
                  </h3>
                  Celebrate Narasimha Jayanti 2025 with love, devotion, and
                  community at ISKCON Vijayawada. Immerse yourself in the divine
                  atmosphere and receive the powerful blessings of Lord
                  Narasimha. <br />
                  <br />
                  📍 Temple Address: ISKCON SRI JAGANNATH MANDIR SKEW BRIDGE,
                  Ramalingeswara Nagar, Vijayawada, Andhra Pradesh - 520013
                  [insert link to text : https://g.co/kgs/9UBEf4U] <br />
                  📞 Phone: 80068 80038
                  <br />
                  <br />
                </p>
              </div>
            </div>
          </div>

          <div className="xl:flex justify-between pb-4 px-4">
            {/* Event Highlights Cards - Left Side */}
            <div className="xl:w-[55%] mb-8 xl:mb-0">
              <h2 className="text-3xl font-bold text-center text-[#C61D21] mb-6">
                Festival Highlights
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {eventHighlights.map((event, index) => (
                  <EventCard
                    key={index}
                    Image={event.Image}
                    title={event.title}
                    fullWidth={event.fullWidth}
                  />
                ))}
              </div>
            </div>

            {/* Donation Form - Right Side */}
            <div className="xl:w-[42%] xl:flex xl:justify-center xl:pt-[3.5rem] ">
              <div className="donationDetail bg-[#C61D21] py-10 px-2 rounded-3xl xl:h-full xl:p-8 xl:max-w-[1400px] w-full">
                <form onSubmit={handleSubmit} className="text-white">
                  <h2 className="text-center text-2xl xl:text-4xl">
                    Donation Details
                  </h2>

                  <div className="innerForm sevaContainer">
                    <label>
                      <input
                        type="checkbox"
                        name="annadaanSeva"
                        checked={formData.annadaanSeva}
                        onChange={handleInputChange}
                        style={{ accentColor: "blue" }}
                      />
                      Annadaan Seva
                    </label>
                    {formData.annadaanSeva && (
                      <div className="grid grid-cols-2 -mt-4">
                        {[5000, 3500, 2000, 1000].map((amount) => (
                          <button
                            className="col-span-1 font-semibold p-3 bg-[#F9E7D0] rounded-xl text-black"
                            type="button"
                            key={amount}
                            onClick={() =>
                              handleAmountSelect("annadaan", amount)
                            }
                            style={{
                              backgroundColor:
                                formData.selectedAnnadaanAmount === amount
                                  ? "#fac785"
                                  : "",
                              margin: "5px",
                            }}
                          >
                            ₹ {amount.toLocaleString("en-IN")}
                          </button>
                        ))}
                        <input
                          type="number"
                          name="customAnnadaanAmount"
                          placeholder="₹ Enter Amount"
                          value={formData.customAnnadaanAmount || ""}
                          onChange={handleInputChange}
                          className="col-span-2 p-3 border rounded-xl my-1 mx-1 customAmount text-black"
                        />
                      </div>
                    )}

                    <label>
                      <input
                        type="checkbox"
                        name="mahaYaganSeva"
                        checked={formData.mahaYaganSeva}
                        onChange={handleInputChange}
                        style={{ accentColor: "blue" }}
                      />
                      Maha Yagan Seva
                    </label>
                    {formData.mahaYaganSeva && (
                      <div className="grid grid-cols-2 -mt-4">
                        {[15000, 10000, 5000, 2116].map((amount) => (
                          <button
                            className="col-span-1 font-semibold p-3 bg-[#F9E7D0] rounded-xl text-black"
                            type="button"
                            key={amount}
                            onClick={() =>
                              handleAmountSelect("MahaYagan", amount)
                            }
                            style={{
                              backgroundColor:
                                formData.selectedMahaYaganAmount === amount
                                  ? "#fac785"
                                  : "",
                              margin: "5px",
                            }}
                          >
                            ₹ {amount.toLocaleString("en-IN")}
                          </button>
                        ))}
                        <input
                          type="number"
                          name="customMahaYaganAmount"
                          placeholder="₹ Enter Amount"
                          value={formData.customMahaYaganAmount || ""}
                          onChange={handleInputChange}
                          className="col-span-2 p-3 border rounded-xl my-1 mx-1 customAmount text-black"
                        />
                      </div>
                    )}

                    <label>
                      <input
                        type="checkbox"
                        name="mahaNivedanaSeva"
                        checked={formData.mahaNivedanaSeva}
                        onChange={handleInputChange}
                        style={{ accentColor: "blue" }}
                      />
                      Maha Nivedana Seva
                    </label>
                    {formData.mahaNivedanaSeva && (
                      <div className="grid grid-cols-2 -mt-4">
                        {[8000, 4000, 2000, 1000].map((amount) => (
                          <button
                            className="col-span-1 font-semibold p-3 bg-[#F9E7D0] rounded-xl text-black"
                            type="button"
                            key={amount}
                            onClick={() =>
                              handleAmountSelect("MahaNivedana", amount)
                            }
                            style={{
                              backgroundColor:
                                formData.selectedMahaNivedanaAmount === amount
                                  ? "#fac785"
                                  : "",
                              margin: "5px",
                            }}
                          >
                            ₹ {amount.toLocaleString("en-IN")}
                          </button>
                        ))}
                        <input
                          type="number"
                          name="customMahaNivedanaAmount"
                          placeholder="₹ Enter Amount"
                          value={formData.customMahaNivedanaAmount || ""}
                          onChange={handleInputChange}
                          className="col-span-2 p-3 border rounded-xl my-1 mx-1 customAmount text-black"
                        />
                      </div>
                    )}

                    <label>
                      <input
                        type="checkbox"
                        name="garlandSingharaSeva"
                        checked={formData.garlandSingharaSeva}
                        onChange={handleInputChange}
                        style={{ accentColor: "blue" }}
                      />
                      Garland Singhara Seva
                    </label>
                    {formData.garlandSingharaSeva && (
                      <div className="grid grid-cols-2 -mt-4">
                        {[5000, 3000, 2000, 1000].map((amount) => (
                          <button
                            className="col-span-1 font-semibold p-3 bg-[#F9E7D0] rounded-xl text-black"
                            type="button"
                            key={amount}
                            onClick={() =>
                              handleAmountSelect("GarlandSinghara", amount)
                            }
                            style={{
                              backgroundColor:
                                formData.selectedGarlandSingharaAmount ===
                                amount
                                  ? "#fac785"
                                  : "",
                              margin: "5px",
                            }}
                          >
                            ₹ {amount.toLocaleString("en-IN")}
                          </button>
                        ))}
                        <input
                          type="number"
                          name="customGarlandSingharaAmount"
                          placeholder="₹ Enter Amount"
                          value={formData.customGarlandSingharaAmount || ""}
                          onChange={handleInputChange}
                          className="col-span-2 p-3 border rounded-xl my-1 mx-1 customAmount text-black"
                        />
                      </div>
                    )}

                    <label>
                      <input
                        type="checkbox"
                        name="mahaSankhabhisekhamSeva"
                        checked={formData.mahaSankhabhisekhamSeva}
                        onChange={handleInputChange}
                        style={{ accentColor: "blue" }}
                      />
                      Maha Sankhabhisekham Seva
                    </label>
                    {formData.mahaSankhabhisekhamSeva && (
                      <div className="grid grid-cols-2 -mt-4">
                        {[8000, 4000, 2000, 1000].map((amount) => (
                          <button
                            className="col-span-1 font-semibold p-3 bg-[#F9E7D0] rounded-xl text-black"
                            type="button"
                            key={amount}
                            onClick={() =>
                              handleAmountSelect("MahaSankhabhisekham", amount)
                            }
                            style={{
                              backgroundColor:
                                formData.selectedMahaSankhabhisekhamAmount ===
                                amount
                                  ? "#fac785"
                                  : "",
                              margin: "5px",
                            }}
                          >
                            ₹ {amount.toLocaleString("en-IN")}
                          </button>
                        ))}
                        <input
                          type="number"
                          name="customMahaSankhabhisekhamAmount"
                          placeholder="₹ Enter Amount"
                          value={formData.customMahaSankhabhisekhamAmount || ""}
                          onChange={handleInputChange}
                          className="col-span-2 p-3 border rounded-xl my-1 mx-1 customAmount text-black"
                        />
                      </div>
                    )}

                    <label>
                      <input
                        type="checkbox"
                        name="mandirAlnkarnaSeva"
                        checked={formData.mandirAlnkarnaSeva}
                        onChange={handleInputChange}
                        style={{ accentColor: "blue" }}
                      />
                      Mandir Alnkarna Seva
                    </label>

                    {formData.mandirAlnkarnaSeva && (
                      <div className="grid grid-cols-2 -mt-4">
                        {[5000, 3000, 2000, 1000].map((amount) => (
                          <button
                            className="col-span-1 font-semibold p-3 bg-[#F9E7D0] rounded-xl text-black"
                            type="button"
                            key={amount}
                            onClick={() =>
                              handleAmountSelect("MandirAlnkarna", amount)
                            }
                            style={{
                              backgroundColor:
                                formData.selectedMandirAlnkarnaAmount === amount
                                  ? "#fac785"
                                  : "",
                              margin: "5px",
                            }}
                          >
                            ₹ {amount.toLocaleString("en-IN")}
                          </button>
                        ))}
                        <input
                          type="number"
                          name="customMandirAlnkarnaAmount"
                          placeholder="₹ Enter Amount"
                          value={formData.customMandirAlnkarnaAmount || ""}
                          onChange={handleInputChange}
                          className="col-span-2 p-3 border rounded-xl my-1 mx-1 customAmount text-black"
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
                          <span className="block mt-1 ml-2">
                            {errors.mobile}
                          </span>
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
                          Finance Act 2021 mandates uploading donation details
                          for 80(G) deductions. Ensure PAN and address details
                          are provided.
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

          <div className="mx-2 mt-4 md:mt-0">
            <div className="text-left md:mx-44 pb-10">
              <h2 className="text-3xl  text-[#C61D21] text-left font-bold">
                Note:
              </h2>
              <p className="md:text-2xl  text-base text-black w-full text-justify font-semibold">
                Donors contributing <span className="text-red"> ₹2,116 </span>
                or more will be specially invited to sit in the sacred Sri
                Sudarshana Narasimha Maha Yajna — with options to participate
                both onsite at the temple or virtually from home
              </p>
            </div>
          </div>

          {/* donation Through Bank */}
          <div className="mx-2">
            <div className="md:mx-44  md:border-5 border-2 md:rounded-2xl rounded-lg border-[#C61D21] mt-1 justify-center items-center  overflow-hidden">
              <h2 className="md:py-4 py-3 bg-[#C61D21] text-white text-center md:text-3xl text-base">
                Donation Through Bank (NEFT/RTGS){" "}
              </h2>
              <div className="flex justify-center items-center">
                <ul className="flex flex-col justify-center items-center leading-4 space-y-4 list-none px-0 mx-0  my-2">
                  <li className="w-full md:text-2xl text-[15px]  leading-2 tracking-none font-bold text-black px-2 md:px-0 flex justify-between md:justify-normal">
                    <span className="md:text-2xl text-[15px] text-[#C61D21] ">
                      Bank Name:<span className="text-black"> HDFC Bank</span>
                    </span>{" "}
                    <button
                      class="bg-gray-200 md:text-xs text-[10px] px-2 md:py-0.5 border-1 border-[#C61D21] ml-2 rounded-full"
                      onClick={() => copyToClipboard("HDFC Bank", "bankName")}
                    >
                      {copiedText === "bankName" ? "Copied!" : "Copy"}
                    </button>
                  </li>

                  <li className="w-full md:text-2xl text-[15px]  leading-2 tracking-none font-bold text-black px-2 md:px-0 flex justify-between md:justify-normal">
                    <span className="md:text-2xl text-[15px] text-[#C61D21]">
                      Account Name:<span className="text-black"> ISKCON</span>
                    </span>{" "}
                    <button
                      class="bg-gray-200 md:text-xs text-[10px] px-2 md:py-0.5  border-1 border-[#C61D21] ml-2 rounded-full"
                      onClick={() => copyToClipboard("ISKCON", "accountName")}
                    >
                      {copiedText === "accountName" ? "Copied!" : "Copy"}
                    </button>
                  </li>
                  <li className="w-full md:text-2xl text-[15px]  leading-2 tracking-none font-bold text-black px-2 md:px-0 flex justify-between md:justify-normal">
                    <span className=" text-[#C61D21]">
                      Account Number:{" "}
                      <span className="text-black">50100436709020</span>
                    </span>{" "}
                    <button
                      class="bg-gray-200 md:text-xs text-[10px] px-2 md:py-0.5 border-1 border-[#C61D21] ml-2 rounded-full"
                      onClick={() =>
                        copyToClipboard("50100436709020", "accountNumber")
                      }
                    >
                      {copiedText === "accountNumber" ? "Copied!" : "Copy"}
                    </button>
                  </li>
                  <li className="w-full md:text-2xl text-[15px]  leading-2 tracking-none font-bold text-black px-2 md:px-0 flex justify-between md:justify-normal ">
                    <span className=" text-[#C61D21]">
                      IFSC Code: <span className="text-black">HDFC000568</span>
                    </span>
                    <button
                      class="bg-gray-200 md:text-xs text-[10px] px-2 md:py-0.5 border-1 border-[#C61D21] ml-2 rounded-full"
                      onClick={() => copyToClipboard("HDFC000568", "ifscCode")}
                    >
                      {copiedText === "ifscCode" ? "Copied!" : "Copy"}
                    </button>
                  </li>
                  <li className="w-full md:text-2xl text-[15px] leading-2 tracking-none font-bold text-black px-2 md:px-0 flex justify-between md:justify-normal">
                    <span className=" text-[#C61D21]">
                      Branch:{" "}
                      <span className="text-black">ONE TOWN VIJAYAWADA </span>
                    </span>{" "}
                    <button
                      class="bg-gray-200 md:text-xs text-[10px] px-2 md:py-0.5 border-1 border-[#C61D21] ml-2 rounded-full"
                      onClick={() =>
                        copyToClipboard("ONE TOWN VIJAYAWADA", "branch")
                      }
                    >
                      {copiedText === "branch" ? "Copied!" : "Copy"}
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* UPI Payment */}
          <div className="mx-2 ">
            <div className="md:mx-44  md:border-5 border-2 md:rounded-2xl rounded-lg border-[#C61D21] mt-10 overflow-hidden">
              <h2 className="md:py-4 py-2 bg-[#C61D21] text-white text-center md:text-3xl text-base">
                Donate Through UPI
              </h2>

              <div className="flex md:flex-row flex-col justify-around items-center pt-3 md:pb-3 pb-4 gap-4">
                <div className="md:block flex gap-2 px-1">
                  <h2 className="md:text-2xl text-sm text-[#C61D21]">
                    UPI ID:
                  </h2>
                  <p className="md:text-xl text-sm  text-black">
                    {" "}
                    ISCKONVIJAYAWADA@IDFCBANK
                  </p>
                </div>
                <img
                  loading="lazy"
                  src={barcode1}
                  alt=""
                  width="200px"
                  height="200px"
                />
                <span className="font-bold">OR</span>
                <img
                  loading="lazy"
                  src={barcode2}
                  alt=""
                  width="200px"
                  height="200px"
                />
              </div>
            </div>

            <div className="text-left md:mx-44 mt-5 pb-10">
              <h2 className="text-3xl  text-[#C61D21] text-left font-bold">
                After Donation:
              </h2>
              <p className="md:text-2xl mt-4 text-base text-black w-full text-justify font-semibold">
                Once you have donated, please share the transaction details or
                receipt via WhatsApp at{" "}
                <span className="text-red">+91 9955685568</span>. This helps us
                acknowledge your contribution and issue a receipt for tax
                exemption under Section 80G of the Income Tax Act.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Narasimha;
