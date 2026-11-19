import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";

import banner01 from "../assets/Gita-JayantiBanner1.png";
import banner02 from "../assets/Gita-JayantiBanner2.jpeg";
import HeroSectionImageSlider from "../Components/HeroSectionImageSlider";

import { Helmet } from "react-helmet-async";

import AutoImageSlider from "../Components/AutoImageSlider";
import imageslider1 from "../assets/gita-daan/imageslider1.jpg";
import imageslider2 from "../assets/gita-daan/imageslider2.jpg";
import imageslider3 from "../assets/gita-daan/imageslider3.jpg";
import imageslider4 from "../assets/gita-daan/imageslider4.jpg";
import imageslider5 from "../assets/gita-daan/imageslider5.jpg";
import gitaImg from "../assets/BhagavadGita.jpeg";
import AccountDetails from "../Components/AccountDetails";
import GentleRequest from "../Components/GentleRequest";

const GitaDaan = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [showMore, setShowMore] = useState(false);
  const [currentBanner, setCurrentBanner] = useState(0);
  const contentRef = useRef(null);

  const banners = [banner01, banner02];

  // Auto-slide 4s
  useEffect(() => {
    const interval = setInterval(() => {
      nextBanner();
    }, 4000);

    return () => clearInterval(interval);
  }, [currentBanner]);

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

  const handleReadMoreToggle = () => {
    if (showMore) {
      contentRef.current.scrollIntoView({ behavior: "smooth" });
    }
    setShowMore(!showMore);
  };

  // --- Gita Daan Seva State & Handlers ---
  const [donations, setDonations] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [customAmount, setCustomAmount] = useState("");
  const [payLoading, setPayLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    email: "",
    address: "",
  });

  // --- Gita Daan Campaign Goal (Total: 12,000 | Already Completed: 1,100) ---
  const TOTAL_GOAL = 12000;
  const BASE_COMPLETED = 1100;

  const [persistedCompleted, setPersistedCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem("gita_daan_completed_count");
      const parsed = parseInt(saved, 10);
      return !isNaN(parsed) && parsed > 0 ? parsed : 0;
    } catch (e) {
      return 0;
    }
  });

  // Calculate new donating count from current selections
  const sevaGitasCount = donations.reduce((sum, d) => {
    const match = d.label.match(/(\d+)\s+Bhagavad Gita/i);
    if (match) {
      return sum + parseInt(match[1], 10);
    }
    if (d.label === "Donate as You Wish") {
      return sum + Math.max(1, Math.floor((d.price || 0) / 240));
    }
    const anyNum = d.label.match(/\d+/);
    return sum + (anyNum ? parseInt(anyNum[0], 10) : 1);
  }, 0);

  const currentNewDonating = sevaGitasCount;
  const completedBase = BASE_COMPLETED + persistedCompleted;
  const totalCompleted = completedBase + currentNewDonating;
  const progressPercent = Math.min(
    100,
    parseFloat(((totalCompleted / TOTAL_GOAL) * 100).toFixed(1)),
  );

  const gitaSevaOptions = [
    { label: "1 Bhagavad Gita", title: "1 Bhagavad Gita", price: 240 },
    { label: "5 Bhagavad Gitas", title: "5 Bhagavad Gitas", price: 1200 },
    { label: "11 Bhagavad Gitas", title: "11 Bhagavad Gitas", price: 2640 },
    { label: "21 Bhagavad Gitas", title: "21 Bhagavad Gitas", price: 5040 },
    { label: "51 Bhagavad Gitas", title: "51 Bhagavad Gitas", price: 12240 },
  ];

  const toggleDonation = (label, price, img) => {
    setDonations((prev) =>
      prev.find((d) => d.label === label)
        ? prev.filter((d) => d.label !== label)
        : [...prev, { label, price, img }],
    );
  };

  const handleCustomDonation = () => {
    const amount = parseInt(customAmount);
    if (!amount || amount < 1) {
      alert("Please enter a valid amount");
      return;
    }
    const label = "Donate as You Wish";
    setDonations((prev) => [
      ...prev.filter((d) => d.label !== label),
      { label, price: amount, img: gitaImg },
    ]);
    setCustomAmount("");
  };

  // Gita Daan donations list
  const allDonations = donations;

  // Unified total collected from all
  const totalAmount = allDonations.reduce((sum, d) => sum + d.price, 0);

  const firstLabel = allDonations[0]?.label || "";
  const extraCount = allDonations.length - 1;
  const displayLabel =
    allDonations.length === 0
      ? ""
      : extraCount > 0
        ? `${firstLabel} + ${extraCount} more`
        : firstLabel;

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone" && !/^\d*$/.test(value)) return;
    if (name === "phone" && value.length > 10) return;
    setForm({ ...form, [name]: value });
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleContinueToPay = async () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.phone) newErrors.phone = "Mobile Number is required.";
    else if (form.phone.length !== 10)
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    if (!form.city.trim()) newErrors.city = "City is required.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email address.";
    if (!form.address.trim()) newErrors.address = "Postal address is required.";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setPayLoading(true);
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/payment/create-order`,
        { amount: totalAmount, currency: "INR" },
      );

      const order = res.data;

      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: totalAmount * 100,
        currency: "INR",
        name: "ISKCON Vijayawada Gita Daan",
        description: allDonations.map((d) => d.label).join(", "),
        order_id: order.id,

        handler: async function (response) {
          try {
            const verifyRes = await axios.post(
              `${process.env.REACT_APP_API_URL}/api/payment/verify-payment`,
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                donationDetails: {
                  amount: totalAmount,
                  donor: form,
                  items: allDonations.map((d) => ({
                    label: d.label,
                    price: d.price,
                  })),
                },
              },
            );

            if (verifyRes.data.success) {
              await storeSevaFormData("Success", response);
              alert(
                "Payment successful! Thank you for your Gita Daan donation.",
              );
              if (currentNewDonating > 0) {
                const updatedPersisted =
                  persistedCompleted + currentNewDonating;
                setPersistedCompleted(updatedPersisted);
                try {
                  localStorage.setItem(
                    "gita_daan_completed_count",
                    updatedPersisted.toString(),
                  );
                } catch (e) {
                  console.error(e);
                }
              }
              setShowModal(false);
              setDonations([]);
              setForm({
                name: "",
                phone: "",
                city: "",
                email: "",
                address: "",
              });
            }
          } catch (err) {
            console.error(err);
            await storeSevaFormData("Payment Failed", response);
            alert("Payment verification failed. Please contact support.");
          }
        },
        prefill: {
          name: form.name,
          email: form.email || "",
          contact: `+91${form.phone}`,
        },
        theme: { color: "#C61D21" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
      rzp.on("payment.failed", async function (response) {
        alert("Payment Failed: " + response.error.description);
        await storeSevaFormData("Payment Failed", response);
      });
    } catch (err) {
      alert("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setPayLoading(false);
    }
  };

  const storeSevaFormData = async (paymentStatus, paymentResponse = {}) => {
    const storingFormData = {
      PaymentStatus: paymentStatus,
      PaymentId: paymentResponse.razorpay_payment_id || "N/A",
      Name: form.name,
      Email: form.email || "N/A",
      Number: form.phone,
      City: form.city,
      Address: form.address,
      Seva: allDonations
        .map((d) => `${d.label} (₹${d.price.toLocaleString("en-IN")})`)
        .join("\n"),
      Items: JSON.stringify(
        allDonations.map((d) => ({
          seva: d.label,
          amount: d.price,
        })),
      ),
      Amount: totalAmount,
      Date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };
    const formBody = new URLSearchParams(storingFormData).toString();

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbweDrrViP3kGugxaHabWuMda2wdZW9TTKG-MOVtt0eogjaJqVbb-gtUDFF1FBE9A6cM5Q/exec",
        {
          method: "POST",
          body: formBody,
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        },
      );
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);
  const slides = [
    {
      id: 1,

      image: imageslider1,
    },
    {
      id: 2,

      image: imageslider2,
    },
    {
      id: 3,

      image: imageslider3,
    },
    {
      id: 4,

      image: imageslider4,
    },
    {
      id: 5,

      image: imageslider5,
    },
  ];

  return (
    <div>
      {/* ⭐ SEO + Social Meta */}
      <Helmet>
        <title>
          Gita Daan – Sponsor Bhagavad Gita Distribution | ISKCON Vijayawada
        </title>

        <meta
          name="description"
          content="Participate in Gita Daan and help distribute Bhagavad Gita to students, villages, schools, and families. Support ISKCON's mission to spread divine knowledge."
        />
        <meta
          name="keywords"
          content="Gita Daan, Bhagavad Gita donation, ISKCON Vijayawada, Gita distribution, sponsor Gita"
        />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Gita Daan – Sponsor Bhagavad Gita Distribution"
        />
        <meta
          property="og:description"
          content="Support Gita Daan and help deliver the wisdom of Bhagavad Gita to thousands. Join ISKCON in spreading spiritual knowledge."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.iskconvijayawada.org/gita-daan"
        />
        <meta
          property="og:image"
          content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Gita Daan – Sponsor Bhagavad Gita Distribution"
        />
        <meta
          name="twitter:description"
          content="Gift the timeless wisdom of Bhagavad Gita through Gita Daan."
        />
        <meta
          name="twitter:image"
          content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png"
        />

        {/* Canonical URL */}
        <link
          rel="canonical"
          href="https://www.iskconvijayawada.org/gita-daan"
        />

        {/* Google Tag Manager */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-17470820924"
        ></script>
        <script>
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17470820924');
          `}
        </script>
      </Helmet>

      <Header />

      <HeroSectionImageSlider
        slides={[
          {
            img: banner01,
          },
          {
            img: banner02,
          },
        ]}
      />

      {/*  Page Content */}
      <div
        ref={contentRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
      >
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-red font-dm-serif tracking-normal">
            Gita Jayanti Celebration
          </h1>
          <div className="w-20 sm:w-24 h-1 bg-orange mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="space-y-4 sm:space-y-5 text-gray-700 ">
          <p className="text-justify sm:text-left max-md:text-xs">
            Every year, ISKCON celebrates Gita Jayanti, the auspicious day when
            Lord Krishna imparted the timeless wisdom of the Bhagavad Gita to
            Arjuna on the battlefield of Kurukshetra. To commemorate this sacred
            occasion, ISKCON devotees around the world engage in the widespread
            distribution of the Bhagavad Gita, ensuring that its profound
            teachings reach as many people as possible. By sharing the Gita, we
            offer others the opportunity to deepen their devotion to Lord
            Krishna, live a life of purpose, and fulfill the true potential of
            this human form of life.
          </p>

          <p className="hidden sm:block text-justify sm:text-left ">
            This is the call to action - just as Lord Krishna imparted this
            eternal wisdom to Arjuna, we now have the opportunity to pass it on
            to the world, helping people realize their true potential through
            the teachings of the Bhagavad Gita. The Bhagavad Gita is not just a
            book; it is a spiritual guide that offers practical solutions for
            living a righteous and fulfilling life.
          </p>

          {showMore && (
            <div className="read-more-content space-y-4 sm:space-y-5 pt-1">
              <p className="block sm:hidden text-justify max-md:text-xs">
                This is the call to action-just as Lord Krishna imparted this
                eternal wisdom to Arjuna, we now have the opportunity to pass it
                on to the world, helping people realize their true potential
                through the teachings of the Bhagavad Gita. The Bhagavad Gita is
                not just a book; it is a spiritual guide that offers practical
                solutions for living a righteous and fulfilling life.
              </p>

              <p className="p-4 sm:p-5 rounded-xl bg-amber-50/80 border-l-4 border-orange shadow-sm text-gray-800   italic max-md:text-xs">
                Lord Krishna guaranteed in Bhagavad Gita 18.68-69: "For one who
                explains this supreme secret to the devotees, pure devotional
                service is guaranteed, and at the end, he will come back to Me,
                Lord Krishna. There is no one in this world more dear to Me
                (Lord Krishna) than he, nor will there ever be one more dear."
              </p>

              <p className="p-4 sm:p-5 rounded-xl bg-red/5 border-l-4 border-red shadow-sm text-gray-800 italic max-md:text-xs">
                Achievement in 59 years of Service - ISKCON has distributed
                60.25 Crores of Bhagavad Gita and Srimad Bhagavatam and other
                Vedic Literature all over the World Goal of December 2025 - To
                distribute 50 lakhs of Bhagavad Gita in schools, colleges,
                villages and jails.
              </p>

              <p className="text-justify sm:text-left max-md:text-xs">
                We invite everyone to join us in spreading the divine wisdom of
                the Bhagavad Gita & be a part of an inspiring mission to place
                the Bhagavad Gita in public libraries, schools, tribal areas,
                and communities across India, and beyond. Your donation will
                help us share this timeless scripture, empowering students,
                communities, and individuals with the wisdom and guidance to
                live a life of purpose, peace, and spiritual fulfillment.
              </p>
            </div>
          )}
        </div>

        <div className="flex justify-center mt-6 sm:mt-8">
          <button
            className="read-more-btn px-6 sm:px-8 py-2.5 sm:py-3 bg-red hover:bg-darkred text-white text-sm sm:text-base font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red/50 active:scale-95"
            onClick={handleReadMoreToggle}
          >
            {showMore ? "Read Less" : "Read More"}
          </button>
        </div>
      </div>

      <AutoImageSlider images={slides} />

      {/* Gita Daan Seva */}
      <div className="max-w-7xl mx-auto md:px-12 px-6 lg:px-8 py-6 sm:py-8">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-center text-red text-2xl sm:text-3xl lg:text-4xl font-bold font-dm-serif mb-2 pb-1">
            Bhagavad Gita Daan
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-orange mx-auto rounded-full"></div>
        </div>

        {/* Gita Daan Goal Progress Bar */}
        <div className="mb-6 sm:mb-8 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 border-2 border-orange/40 rounded-2xl p-4 sm:p-6 shadow-md shadow-orange-100/40">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 sm:mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-red to-orange text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-darkred font-dm-serif tracking-normal m-0">
                  Gita Daan Distribution Goal
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 font-medium m-0">
                  Target:{" "}
                  <strong className="text-gray-900 font-bold">
                    12,000 Bhagavad Gitas
                  </strong>{" "}
                  | <strong className="text-red font-bold">1,100</strong>{" "}
                  Already Completed
                </p>
              </div>
            </div>

            {/* Percentage Badge */}
            <div className="self-start sm:self-center flex items-center gap-2">
              <span className="bg-gradient-to-r from-orange to-red text-white text-xs sm:text-sm font-bold px-3 py-1.5 rounded-full shadow-sm">
                {progressPercent}% Completed
              </span>
            </div>
          </div>

          {/* Progress Track & Bar */}
          <div className="relative w-full bg-amber-100/80 rounded-full h-4 sm:h-5 p-0.5 overflow-hidden shadow-inner border border-orange/20">
            <div
              className="bg-gradient-to-r from-orange via-red to-darkred h-full rounded-full transition-all duration-700 ease-out shadow-sm"
              style={{
                width: `${Math.min(100, Math.max(2, progressPercent))}%`,
              }}
            />
          </div>

          {/* Stats Details Row */}
          <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm pt-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-gray-600 font-medium">Completed:</span>
              <span className="font-bold text-red text-sm sm:text-base font-mono">
                {totalCompleted.toLocaleString("en-IN")}
              </span>
              <span className="text-gray-500 font-medium">/ 12,000 Gitas</span>
              {currentNewDonating > 0 && (
                <span className="ml-1 text-[11px] sm:text-xs font-semibold text-orange bg-orange/10 border border-orange/30 px-2 py-0.5 rounded-full">
                  +{currentNewDonating} donating now (
                  {completedBase.toLocaleString("en-IN")} + {currentNewDonating}
                  )
                </span>
              )}
            </div>

            <div className="flex items-center gap-4 text-gray-700">
              <div>
                <span className="text-gray-600 font-medium">Target: </span>
                <span className="font-bold text-gray-900 font-mono">
                  {TOTAL_GOAL.toLocaleString("en-IN")}
                </span>
              </div>
              <div>
                <span className="text-gray-600 font-medium">Remaining: </span>
                <span className="font-bold text-darkred font-mono">
                  {Math.max(0, TOTAL_GOAL - totalCompleted).toLocaleString(
                    "en-IN",
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {gitaSevaOptions.map(({ label, title, price }) => {
            const added = donations.some((d) => d.label === label);
            const isSpecial = price >= 5040;
            return (
              <div
                key={label}
                className={`border rounded-lg p-3 sm:p-4 flex items-center justify-between gap-2.5 sm:gap-3 transition-shadow hover:shadow-sm ${
                  isSpecial
                    ? "bg-gradient-to-br from-amber-50/70 to-orange-50/40 border-amber-500/80 shadow-xs"
                    : "bg-gray-100 border-rose-700"
                }`}
              >
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <img
                    src={gitaImg}
                    alt={title}
                    className="w-12 h-12 sm:w-14 sm:h-14 xl:w-16 xl:h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-black font-semibold text-xs sm:text-sm truncate">
                      {title}
                    </p>
                    <p className="text-black font-medium text-xs sm:text-sm mt-0.5 sm:mt-1">
                      ₹{price.toLocaleString("en-IN")}
                    </p>
                    {isSpecial && (
                      <span className="text-[10px] font-bold text-red bg-red/10 border border-red/20 px-1.5 py-0.5 rounded mt-1 inline-block">
                        Maha Yagna
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => toggleDonation(label, price, gitaImg)}
                  className={`text-xs sm:text-sm px-2.5 sm:px-4 py-2 rounded transition-colors whitespace-nowrap flex-shrink-0 font-medium cursor-pointer ${
                    added
                      ? "bg-gray-400 text-white hover:bg-gray-500"
                      : "bg-red text-white hover:bg-darkred"
                  }`}
                >
                  {added ? "Remove" : "Add Donation"}
                </button>
              </div>
            );
          })}
        </div>

        {/* Donate as You Wish – Any Amount */}
        <div className="py-4 sm:py-6 mt-2">
          <div className="relative rounded-2xl overflow-hidden border border-rose-700 bg-gradient-to-r from-rose-50 to-orange-50">
            {/* Decorative top strip */}
            <div className="h-1.5 w-full bg-gradient-to-r from-rose-600 to-orange-400" />
            <div className="max-md:p-2 p-4 flex flex-col sm:flex-row items-center gap-3 md:gap-6">
              {/* Icon + Text */}
              <div className="flex flex-col items-center sm:items-start sm:w-56 flex-shrink-0 text-center sm:text-left">
                <p className="text-red font-semibold md:text-xl">
                  Donate as You Wish
                </p>
                <p className="text-gray-500 text-sm">Contribute any amount</p>
              </div>
              {/* Divider */}
              <div className="hidden sm:block w-px h-16 bg-rose-200" />
              {/* Input + Button */}
              <div className="flex flex-1 flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full">
                <div className="flex items-center bg-white border-2 border-rose-300 focus-within:border-rose-500 rounded-xl px-3 py-2 gap-2 flex-1 transition-colors">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={customAmount}
                    onChange={(e) => {
                      if (/^\d*$/.test(e.target.value))
                        setCustomAmount(e.target.value);
                    }}
                    placeholder="Enter your amount"
                    className="bg-transparent flex-1 text-gray-800 placeholder-gray-400 focus:outline-none font-medium"
                  />
                  {customAmount && (
                    <span className="text-xs text-gray-400 whitespace-nowrap">
                      ₹ {parseInt(customAmount).toLocaleString("en-IN")}
                    </span>
                  )}
                </div>
                <button
                  onClick={handleCustomDonation}
                  className="bg-red hover:bg-darkred text-white font-bold px-8 py-3 rounded-xl transition-colors text-sm whitespace-nowrap shadow-md cursor-pointer"
                >
                  + Add Donation
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Special Opportunity Highlight Banner */}
        <div className="mb-6 sm:mb-8 relative overflow-hidden rounded-2xl border-2 border-orange/80 bg-gradient-to-r from-amber-50 via-orange-50 to-rose-50 p-4 sm:p-6 shadow-md shadow-orange-100/50">
          <div className="flex flex-row items-start gap-3 sm:gap-4 text-left">
            <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-red to-orange text-white flex items-center justify-center flex-shrink-0 shadow-md">
              <span
                className="text-xl sm:text-3xl"
                role="img"
                aria-label="flame"
              >
                🔥
              </span>
            </div>
            <div className="flex-1 min-w-0 text-left">
              <div className="flex flex-wrap items-center justify-start gap-2 mb-1">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-red font-dm-serif tracking-normal m-0 text-left">
                  Special Opportunity
                </h3>
                <span className="bg-red/10 text-red text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-red/20">
                  Gita Jayanti 2026
                </span>
              </div>
              <p className="text-left text-sm sm:text-base md:text-lg text-gray-800 leading-relaxed font-medium m-0">
                Contribute towards{" "}
                <strong className="text-red font-bold">
                  21 or more Bhagavad Gitas
                </strong>{" "}
                and become a part of the{" "}
                <strong className="text-[#600E10] font-bold">Maha Yagna</strong>{" "}
                being performed on{" "}
                <strong className="text-gray-900 font-bold">
                  20th December 2026
                </strong>{" "}
                on the occasion of Gita Jayanti.
              </p>
            </div>
          </div>
        </div>
      </div>

      <AccountDetails />

      <GentleRequest />

      <Footer />

      {/* Spacing for mobile BottomNavigation and Sticky Donation Bar */}
      {allDonations.length > 0 && <div className="h-28 md:h-16" />}

      {/* Sticky Donation Bar */}
      {allDonations.length > 0 && (
        <div className="fixed bottom-[64px] md:bottom-0 left-0 right-0 z-[1040] bg-gray-200 md:bg-gray-300 text-slate-900 border-t border-gray-400 md:border-t-0 px-3.5 sm:px-8 py-2 sm:py-3 flex items-center justify-between gap-3 shadow-[0_-4px_25px_rgba(0,0,0,0.25)]">
          {/* Left: Donation info */}
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-[10px] sm:text-xs text-gray-600 font-semibold uppercase tracking-wider">
              Donating for
            </span>
            <span className="text-xs sm:text-sm font-bold text-gray-900 truncate underline">
              {displayLabel}
            </span>
            <span className="text-xs font-extrabold text-red sm:hidden mt-0.5">
              Total: ₹{totalAmount.toLocaleString("en-IN")}
            </span>
          </div>

          {/* Right: Amount & Pay Button */}
          <div className="flex items-center gap-2.5 sm:gap-6 flex-shrink-0">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-gray-700">Total Amount:</p>
              <p className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
                ₹{" "}
                {totalAmount.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                })}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="bg-red hover:bg-darkred text-white font-bold px-4 sm:px-8 py-2 sm:py-2.5 rounded-lg text-xs sm:text-base transition-all whitespace-nowrap cursor-pointer shadow-md active:scale-95"
            >
              Pay Now
            </button>
          </div>
        </div>
      )}

      {/* Pay Now Modal (as per KartikMass) */}
      {showModal && (
        <div className="fixed inset-0 z-[1100] bg-black/70 flex items-center justify-center p-4">
          <div className="bg-gray-200 rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 relative">
            {/* Close */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 hover:bg-gray-300 w-8 h-8 rounded flex items-center justify-center text-lg cursor-pointer"
            >
              ✕
            </button>

            {/* Title */}
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-7 bg-red inline-block rounded"></span>
              Donate with love
            </h2>

            <div className="flex flex-col md:flex-row gap-3">
              {/* Form */}
              <div className="flex-1 border bg-white rounded-xl py-4 px-4 flex flex-col gap-2.5">
                <p className="text-sm text-gray-600 font-medium">
                  Please fill required fields to continue
                </p>

                {/* Name */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700">
                    Name:
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleFormChange}
                    placeholder="Enter your name"
                    className={`bg-transparent border rounded-lg px-3.5 py-2 text-sm placeholder-gray-400 focus:outline-none ${errors.name ? "border-red" : "border-gray-300 focus:border-red"}`}
                  />
                  {errors.name && (
                    <p className="text-red text-xs px-1">{errors.name}</p>
                  )}
                </div>

                {/* Mobile Number */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700">
                    Mobile Number:
                  </label>
                  <div
                    className={`flex items-center border rounded-lg px-3.5 py-2 gap-2 ${errors.phone ? "border-red" : "border-gray-300 focus-within:border-red"}`}
                  >
                    <span className="text-base">🇮🇳</span>
                    <span className="text-sm font-medium text-gray-700">
                      +91
                    </span>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleFormChange}
                      placeholder="10-digit mobile number"
                      inputMode="numeric"
                      className="bg-transparent flex-1 text-sm placeholder-gray-400 focus:outline-none"
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-red text-xs px-1">{errors.phone}</p>
                  )}
                </div>

                {/* City */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700">
                    City:
                  </label>
                  <input
                    name="city"
                    value={form.city}
                    onChange={handleFormChange}
                    placeholder="Enter your city"
                    className={`bg-transparent border rounded-lg px-3.5 py-2 text-sm placeholder-gray-400 focus:outline-none ${errors.city ? "border-red" : "border-gray-300 focus:border-red"}`}
                  />
                  {errors.city && (
                    <p className="text-red text-xs px-1">{errors.city}</p>
                  )}
                </div>

                {/* Email ID (Optional) */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700">
                    Email ID (Optional):
                  </label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleFormChange}
                    placeholder="Enter your email ID (optional)"
                    className={`bg-transparent border rounded-lg px-3.5 py-2 text-sm placeholder-gray-400 focus:outline-none ${errors.email ? "border-red" : "border-gray-300 focus:border-red"}`}
                  />
                  {errors.email && (
                    <p className="text-red text-xs px-1">{errors.email}</p>
                  )}
                </div>

                {/* Postal Address */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700">
                    postal address:
                  </label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleFormChange}
                    placeholder="Enter your complete postal address"
                    rows={2}
                    className={`bg-transparent border rounded-lg px-3.5 py-2 text-sm placeholder-gray-400 focus:outline-none ${errors.address ? "border-red" : "border-gray-300 focus:border-red"}`}
                  />
                  {errors.address && (
                    <p className="text-red text-xs px-1">{errors.address}</p>
                  )}
                </div>
              </div>

              {/* Donation Details */}
              <div className="w-full md:w-1/2 border bg-white rounded-xl md:py-5 py-3 px-4 flex flex-col gap-3">
                <h3 className="font-bold text-base text-gray-900">
                  Donation Details
                </h3>
                <div className="flex flex-col gap-3 max-h-60 overflow-y-auto">
                  {allDonations.map((d, index) => (
                    <div
                      key={`${d.label}-${index}`}
                      className="flex items-center gap-3"
                    >
                      <img
                        src={d.img}
                        alt=""
                        className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-sm m-0 truncate">
                          {d.label}
                        </p>
                        <p className="text-red m-0 font-semibold text-xs">
                          ₹{d.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <hr className="border-gray-300" />
                <div className="flex justify-between font-bold text-base text-gray-900">
                  <span>Total</span>
                  <span className="text-red">
                    ₹ {totalAmount.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>

            {/* Continue to Pay */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleContinueToPay}
                disabled={payLoading}
                className="bg-red hover:bg-darkred text-white font-bold px-10 py-2.5 rounded-lg text-base transition-colors w-full disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shadow-md"
              >
                {payLoading ? "Processing..." : "Continue to Pay"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GitaDaan;
