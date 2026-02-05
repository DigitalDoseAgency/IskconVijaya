import React, { useEffect, useState } from "react";
import Header from "../Components/Header/Header";
import { Helmet } from "react-helmet-async";
import Footer from "../Components/Footer/Footer";
import Hero from "../Components/Hero";
import chardhambanner from "../assets/chardhambanner.jpeg";
import AutoImageSlider from "../Components/AutoImageSlider";
import slider1 from "../assets/chardhamyatra.webp";
import slider2 from "../assets/gangotriTemple.jpeg";
import slider3 from "../assets/kedarnathBanner.webp";
import slider4 from "../assets/KedarnathTrek.webp";
import slider5 from "../assets/tracking.jpeg";
import slider6 from "../assets/TrekGaurikund.jpeg";
import axios from "axios";
const CharDham = () => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState(null);
  const [agreeRules, setAgreeRules] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("telugu");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getTotalAmount = () => {
    return formData?.travelers * 12000;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      age: e.target.age.value,
      gender: e.target.gender.value,
      travelers: e.target.travelers.value,
    };
    setFormData(data);
    setShowModal(true);
  };

  const handlePaymethod = async () => {
    const totalAmount = getTotalAmount();
    try {
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: totalAmount * 100,
        currency: "INR",
        name: "ISKCON CharDham Yatra ",
        notes: {
          donationType: "CharDham Yatra",
          amount: totalAmount,
        },
        handler: async function (response) {
          const jsonbody = {
            ...formData,
            payment: totalAmount,
          };

          await fetch(
            "https://script.google.com/macros/s/AKfycbz-DS0sUf7SK90_5X5LF4MGFQDC_rpZsVk6Hiul5RIHS5oJWj4uMqMcAKj8I7KiphVA/exec",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              mode: "no-cors",
              body: JSON.stringify(jsonbody),
            },
          ).then((response) => {
            if (response.status < 400) {
              alert("Registration Successfully");
              setShowModal(false);
              window.location.reload();
              //setFormData({});
            } else {
              alert("something wrong");
            }
          });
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

      paymentObject.on("payment.failed", function (response) {
        alert("Payment failed. Error: " + response.error.description);
      });
    } catch (error) {
      console.error("Error initiating payment:", error);
      alert("Failed to initiate payment. Please try again.");
    }
  };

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
  const silderImages = [
    {
      id: 1,
      title: "Temple",
      src: slider1,
    },
    {
      id: 2,
      title: "Temple",
      src: slider2,
    },
    {
      id: 3,
      title: "Temple",
      src: slider3,
    },
    {
      id: 4,
      title: "Temple",
      src: slider4,
    },
    {
      id: 5,
      title: "Temple",
      src: slider5,
    },
    {
      id: 6,
      title: "Temple",
      src: slider6,
    },
  ];
  return (
    <div>
      <Helmet>
        <title>CharDham Yatra</title>

        {/* Canonical URL */}
        <link
          rel="canonical"
          href="https://www.iskconvijayawada.org/chardhamYatra"
        />
      </Helmet>
      <Header />
      <Hero image={chardhambanner} />
      <AutoImageSlider images={silderImages} />
      {/* Registration form */}
      <div className="py-12 px-4 bg-gray-50">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-red text-center text-3xl font-bold mb-8">
            REGISTRATION FORM
          </h1>
          <form
            className="bg-white shadow-lg rounded-lg p-6 md:p-8 space-y-2"
            onSubmit={handleSubmit}
          >
            <div>
              <label
                htmlFor="name"
                className="block text-gray-700 text-sm font-bold mb-2"
              >
                Name [As Per Aadhar]
              </label>
              <input
                className="shadow-sm border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 "
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                autoComplete="off"
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="age"
                  className="block text-gray-700 text-sm font-bold mb-2"
                >
                  Age
                </label>
                <input
                  className="shadow-sm border border-gray-300 rounded-lg w-full px-3 py-2 text-gray-700"
                  id="age"
                  name="age"
                  type="number"
                  placeholder="Age"
                  min="1"
                  max="120"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="gender"
                  className="block text-gray-700 text-sm font-bold mb-2"
                >
                  Gender
                </label>
                <select
                  className="shadow-sm border border-gray-300 rounded-lg w-full px-3 py-2.5 text-gray-700 "
                  id="gender"
                  name="gender"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-gray-700 text-sm font-bold mb-2"
              >
                Email
              </label>
              <input
                className="shadow-sm border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 "
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                autoComplete="off"
                required
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-gray-700 text-sm font-bold mb-2"
              >
                Phone Number
              </label>
              <input
                className="shadow-sm border border-gray-300 rounded-lg w-full px-3 py-2 text-gray-700 "
                id="phone"
                autoComplete="off"
                name="phone"
                type="tel"
                placeholder="Enter 10-digit phone number"
                pattern="[0-9]{10}"
                maxLength="10"
                onInput={(e) =>
                  (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
                }
                required
              />
            </div>

            <div>
              <label
                htmlFor="travelers"
                className="block text-gray-700 text-sm font-bold mb-2"
              >
                Number of Travelers
              </label>
              <div className="flex items-center justify-center max-w-xs mx-auto">
                <button
                  type="button"
                  className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-l-lg border border-gray-300 transition-colors"
                  onClick={() => {
                    const input = document.getElementById("travelers");
                    if (input.value > 1) input.value = Number(input.value) - 1;
                  }}
                >
                  -
                </button>
                <input
                  className="shadow-sm border-t border-b border-gray-300 w-20 py-2 px-3 text-red-500 text-center "
                  id="travelers"
                  name="travelers"
                  type="number"
                  min="1"
                  defaultValue="1"
                  required
                />
                <button
                  type="button"
                  className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-r-lg border border-gray-300 transition-colors"
                  onClick={() => {
                    const input = document.getElementById("travelers");
                    input.value = Number(input.value) + 1;
                  }}
                >
                  +
                </button>
              </div>
            </div>

            <div className="pt-4">
              <button
                className="bg-red hover:bg-red-700 text-white w-full font-bold py-3 px-6 rounded-lg transition-colors duration-200 text-lg"
                type="submit"
              >
                Submit Registration
              </button>
            </div>
          </form>
        </div>
      </div>
      {/* Rules and Regulations Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 md:p-6 max-w-4xl max-h-[80vh] overflow-y-auto m-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-red-600 text-center mx-auto">
                {selectedLanguage === "telugu"
                  ? "యాత్ర నియమావళి"
                  : "Yatra Rules & Regulations"}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="flex justify-center mb-4">
              <div className="bg-gray-100 rounded-lg p-1 flex">
                <button
                  onClick={() => setSelectedLanguage("telugu")}
                  className={`px-4 py-2 rounded-md transition-colors ${
                    selectedLanguage === "telugu"
                      ? "bg-red text-white"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  తెలుగు
                </button>
                <button
                  onClick={() => setSelectedLanguage("english")}
                  className={`px-4 py-2 rounded-md transition-colors ${
                    selectedLanguage === "english"
                      ? "bg-red text-white"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="space-y-4 text-sm text-gray-700">
              {selectedLanguage === "telugu" ? (
                <>
                  <p className="text-red">
                    దయచేసి నియమాలను జాగ్రత్తగా చదివి మరియు{" "}
                    <strong>Agree</strong> మీద టిక్ చేసి తర్వత చెల్లింపులు
                    చేయవలెను
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      ఈ యాత్ర ఇస్కాన్ వారు ధర్మ ప్రచార నిమిత్తం చేస్తున్న
                      ఆధ్యాత్మిక యాత్ర. కావున యాత్రికులందరూ యాత్ర యాజమాన్యం
                      ఇచ్చిన నియమాలను మరియు ఆదేశాలను తప్పక పాటించాలి.
                    </li>
                    <li>
                      47,000/- ప్యాకేజీ లో రూముకు ముగ్గురు చొప్పున కేటాయించడం
                      జరుగుతుంది.
                    </li>
                    <li>
                      యాత్రకు మీరు ఇద్దరే వస్తునట్లయితే, మూడవ వ్యక్తితో మీరు
                      రూమును షేర్ చేసుకోవాల్సి ఉంటుంది, ఆ సర్దుబాటు సమయంలో కలిగే
                      ఏవైనా ఇబ్బందులకు యాత్ర యాజమాన్యం బాధ్యత వహించదు.
                    </li>
                    <li>
                      ఒకవేళ మీరు ఇద్దరే వస్తునట్టలైతే డబుల్ షేరింగ్ రూమ్
                      తీసుకోవడం ఉత్తమం.
                    </li>
                    <li>ప్రతీ ప్యాకేజీ పై 5%GST వర్తిస్తుంది.</li>
                    <li>
                      యాత్ర లో జరిగే ఆధ్యాత్మిక కార్యక్రమాలకు అందరూ తప్పక హాజరు
                      కావలెను.
                    </li>
                    <li>
                      యాత్రికులు ప్రతీ రోజూ విధిగా 8 మాలల హరేకృష్ణ మహామంత్రంను
                      జపించవలెను
                    </li>
                    <li>
                      సమయ పాలన చేయడం వలన మనం మరిన్ని ప్రదేశాలను సందర్శించ
                      వచ్చును, లేని యెడల ముఖ్యమైన ప్రదేశాలు మాత్రమే
                      సందర్శించగల్గుతాము
                    </li>
                    <li>లోకల్ ఆటోల చార్జీల బాద్యత యాత్రికులదే.</li>
                    <li>
                      యాత్ర మొత్తంలో ధూమపానం, మద్యపానం, మాంసాహార ఆహారం నిషిద్ధం,
                      వాటిని అతిక్రమించరాదు
                    </li>
                    <li>
                      యాత్ర యాజమాన్యం ద్వారా అందించబడు వసతులు, రూములు, మూడుపూటలా
                      ఆహారం, లోకల్ బస్ ప్రయాణాలు.
                    </li>
                    <li>
                      ఏదైనా కారణం చేత మీరు యాత్రకి రావడం రద్దు చేయాలి అంటే రద్దు
                      ఛార్జీలు వర్తిస్తాయి.
                    </li>

                    <li>
                      65 సంవత్సరాల వయసు పైబడిన వారు తప్పనిసరిగా తమతో సహాయకులను
                      తీసుకురావలెను.
                    </li>
                    <li>
                      నియమాలను పాటించని వారిని బ్లాక్ లిస్ట్ లో పెట్టడం
                      జరుగుతుంది తద్వారా మేము నిర్వహించే తదుపరి యాత్రలలో
                      పాల్గొనే అవకాశం కోల్పోతారు
                    </li>
                  </ul>
                </>
              ) : (
                <>
                  <p className="text-red">
                    Please read the rules carefully, tick the{" "}
                    <strong> Agree </strong> box, and then proceed with the
                    payment.
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      This Yatra is organized by ISKCON for spiritual preaching
                      purposes. Therefore, all pilgrims must strictly follow the
                      rules and instructions given by the Yatra Management.
                    </li>
                    <li>
                      In the ₹47,000/- package, rooms will be allotted on a
                      triple-sharing basis (three persons per room).
                    </li>
                    <li>
                      If you are traveling as a pair, you will have to share the
                      room with a third person. The Yatra Management is not
                      responsible for any inconveniences caused during this
                      adjustment.
                    </li>
                    <li>
                      If you are traveling as a pair, it is better to opt for a
                      double-sharing room.
                    </li>
                    <li>5% GST is applicable on every package.</li>
                    <li>
                      Everyone must attend the spiritual programs conducted
                      during the yatra.
                    </li>
                    <li>
                      Pilgrims must dutifully chant 8 rounds of the Hare Krishna
                      Mahamantra every day.
                    </li>
                    <li>
                      By maintaining punctuality, we can visit more places,
                      otherwisewe will only be able to visit the main places.
                    </li>
                    <li>
                      The responsibility for local auto charges lies with the
                      pilgrims.
                    </li>
                    <li>
                      Smoking, alcohol consumption, and non-vegetarian food are
                      strictly prohibited throughout the Yatra and must not be
                      violated.
                    </li>
                    <li>
                      Facilities provided by yatra management: accommodation, ,
                      three meals a day, and local bus travel.
                    </li>
                    <li>
                      If you cancel your trip for any reason, cancellation
                      charges will apply.
                    </li>

                    <li>
                      People above 65 years of age must bring assistants with
                      them.
                    </li>
                    <li>
                      Those who do not follow the rules will be blacklisted and
                      will lose the opportunity to participate in future yatras
                      organized by us.
                    </li>
                  </ul>
                </>
              )}
            </div>
            <div className="mt-6 flex flex-col gap-4">
              <div className="flex">
                <input
                  type="checkbox"
                  id="agree"
                  className="mr-2"
                  checked={agreeRules}
                  onChange={(e) => setAgreeRules(e.target.checked)}
                />
                <label htmlFor="agree">I agree</label>
              </div>

              <div className="flex flex-col gap-1 justify-center items-center">
                {agreeRules && (
                  <>
                    <button
                      onClick={() => handlePaymethod()}
                      className="bg-red text-white px-6 py-2 rounded hover:bg-red-700 transition-colors"
                    >
                      Pay ₹ {getTotalAmount()}
                    </button>
                    <p className="text-sm font-bold">(Pay 1st Installment)</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default CharDham;
