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
const CharDham = () => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState(null);
  const [agreeRules, setAgreeRules] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getTotalAmount = () => {
    return formData?.travelers * 42750;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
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
          console.log(JSON.stringify(jsonbody));
          await fetch(
            "https://script.google.com/macros/s/AKfycbzUdLmOe-kOLjAnBwSmgavqzOHi5xmY3sF9CBE9OKFr36tPYKCRCLYWvxbuAgPZDAq2/exec",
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
              // window.location.reload();
              setFormData(null);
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
      {/* Yatra section */}
      <div className=" py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-red text-center text-3xl md:text-4xl lg:text-5xl font-bold text-darkred mb-8 tracking-wide">
            CHARDHAM YATRA
          </h1>
          <div className="bg-rose-100 border-2 border-red rounded-2xl p-6 md:p-8 lg:p-12 shadow-lg">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-red mb-4">
              ISKCON Vijayawada's CharDham Yatra
            </h2>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2.5">
              Hare Krishna!
            </h3>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
              Embark on a once-in-a-lifetime spiritual journey with
              <strong>ISKCON Vijayawada’s Char Dham Yatra, </strong> a divinely
              curated pilgrimage to the four holiest abodes of Sanatana Dharma —
              <strong>Yamunotri, Gangotri, Kedarnath, and Badrinath.</strong>
            </p>
            <p>
              Guided by devotional principles and experienced coordinators, this
              yatra is designed to offer not just travel, but
              <strong>
                {" "}
                deep spiritual immersion, association with devotees, and
                regulated sadhana throughout the journey.
              </strong>
            </p>
          </div>
        </div>
      </div>
      <div className="py-12 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-center text-red mb-8">
            What is Char Dham?
          </h1>
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
            <p className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed">
              The Char Dham Yatra is considered the ultimate pilgrimage in
              India, undertaken for purification of the heart and revival of
              one's eternal relationship with the Supreme Lord.
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <li className="flex items-center bg-rose-50 rounded-lg p-4">
                <span className="w-3 h-3 bg-red rounded-full mr-3"></span>
                <span className="text-gray-800 font-bold">
                  {" "}
                  Yamunotri – Origin of the sacred River Yamuna
                </span>
              </li>
              <li className="flex items-center bg-rose-50 rounded-lg p-4">
                <span className="w-3 h-3 bg-red rounded-full mr-3"></span>
                <span className="text-gray-800  font-bold">
                  Gangotri – Origin of Mother Ganga
                </span>
              </li>
              <li className="flex items-center bg-rose-50 rounded-lg p-4">
                <span className="w-3 h-3 bg-red rounded-full mr-3"></span>
                <span className="text-gray-800  font-bold">
                  Kedarnath – Jyotirlinga of Lord Shiva
                </span>
              </li>
              <li className="flex items-center bg-rose-50 rounded-lg p-4">
                <span className="w-3 h-3 bg-red rounded-full mr-3"></span>
                <span className="text-gray-800  font-bold">
                  Badrinath – Divine abode of Lord Vishnu
                </span>
              </li>
            </ul>

            <p className="text-lg md:text-xl text-gray-700 leading-relaxed italic">
              Scriptures declare that visiting these dhams with devotion frees
              one from lifetimes of karmic bondage and awakens pure bhakti.
            </p>
          </div>
        </div>
      </div>{" "}
      <AutoImageSlider images={silderImages} />
      {/* Registration form */}
      <div className=" justify-center items-center ">
        <h1 className="text-red text-center">REGISTRATION FORM </h1>
        <form
          className="w-full max-w-lg mx-auto p-6 rounded-lg"
          onSubmit={handleSubmit}
        >
          <div>
            <label
              htmlFor="name"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              Name
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="name"
              name="name"
              type="text"
              placeholder="Name"
              autoComplete="off"
              required
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              Email
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="email"
              name="email"
              type="email"
              placeholder="Email"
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
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="phone"
              autoComplete="off"
              name="phone"
              type="tel"
              placeholder="Phone Number"
              pattern="[0-9]{10}"
              maxLength="10"
              onInput={(e) =>
                (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
              }
              required
            />
          </div>

          <div className="my-6 flex items-center">
            <label
              htmlFor="travelers"
              className="block text-gray-700 text-sm font-bold mb-2 mr-2"
            >
              Number of Travelers
            </label>
            <button
              type="button"
              className="bg-gray-200 px-3 py-1 rounded-l"
              onClick={() => {
                const input = document.getElementById("travelers");
                if (input.value > 1) input.value = Number(input.value) - 1;
              }}
            >
              -
            </button>
            <input
              className="shadow appearance-none border w-20 py-2 px-3 text-red-500 text-center leading-tight focus:outline-none focus:shadow-outline"
              id="travelers"
              name="travelers"
              type="number"
              min="1"
              defaultValue="1"
              placeholder="Travelers"
              required
            />
            <button
              type="button"
              className="bg-gray-200 px-3 py-1 rounded-r"
              onClick={() => {
                const input = document.getElementById("travelers");
                input.value = Number(input.value) + 1;
              }}
            >
              +
            </button>
          </div>

          <div className="flex items-center justify-center">
            <button
              className="bg-red  text-white w-full font-bold py-2 px-4 rounded  hover:border hover:border-black"
              type="submit"
            >
              Submit
            </button>
          </div>
        </form>{" "}
      </div>
      {/* Rules and Regulations Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-4xl max-h-[80vh] overflow-y-auto m-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="max-sm:text-l text-2xl font-bold text-red-600 text-center mx-auto">
                యాత్ర నియమావళి
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="space-y-4 text-sm text-gray-700">
              <p className=" text-red ">
                దయచేసి నియమాలను జాగ్రత్తగా చదివి మరియు <strong>Agree</strong>{" "}
                మీద టిక్ చేసి తర్వత చెల్లింపులు చేయవలెను
              </p>
              <ul className="list-disc">
                <li>
                  ఈ యాత్ర ఇస్కాన్ వారు ధర్మ ప్రచార నిమిత్తం చేస్తున్న ఆధ్యాత్మిక
                  యాత్ర. కావున యాత్రికులందరూ యాత్ర యాజమాన్యం ఇచ్చిన నియమాలను
                  మరియు ఆదేశాలను తప్పక పాటించాలి.
                </li>
                <li>
                  47,250/- ప్యాకేజీ లో రూముకు ముగ్గురు చొప్పున కేటాయించడం
                  జరుగుతుంది.
                </li>
                <li>
                  యాత్రకు మీరు ఇద్దరే వస్తునట్లయితే, మూడవ వ్యక్తితో మీరు రూమును
                  షేర్ చేసుకోవాల్సి ఉంటుంది, ఆ సర్దుబాటు సమయంలో కలిగే ఏవైనా
                  ఇబ్బందులకు యాత్ర యాజమాన్యం బాధ్యత వహించదు.
                </li>
                <li>
                  ఒకవేళ మీరు ఇద్దరే వస్తునట్టలైతే డబుల్ షేరింగ్ రూమ్ తీసుకోవడం
                  ఉత్తమం.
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
                  సమయ పాలన చేయడం వలన మనం మరిన్ని ప్రదేశాలను సందర్శించ వచ్చును,
                  లేని యెడల ముఖ్యమైన ప్రదేశాలు మాత్రమే సందర్శించగల్గుతాము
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
                <li>రైలు టికెట్ల బాధ్యత యాత్రికులదే</li>
                <li>
                  ఏదైనా కారణం చేత మీరు యాత్రకి రావడం రద్దు చేయాలి అంటే రద్దు
                  ఛార్జీలు వర్తిస్తాయి.
                </li>
                {/* <li>
                  రద్దు చార్జీల వివరాలు
                  <ol className="list-decimal">
                    <li>
                      మార్చ్ 7 లోపు <strong>- 2,000/- </strong>
                    </li>
                    <li>
                      మార్చ్ 8 తర్వాత <strong>- 4,000/-</strong>
                    </li>
                  </ol>
                </li> */}
                <li>
                  65 సంవత్సరాల వయసు పైబడిన వారు తప్పనిసరిగా తమతో సహాయకులను
                  తీసుకురావలెను.
                </li>
                <li>
                  ⁠నియమాలను పాటించని వారిని బ్లాక్ లిస్ట్ లో పెట్టడం జరుగుతుంది
                  తద్వారా మేము నిర్వహించే తదుపరి యాత్రలలో పాల్గొనే అవకాశం
                  కోల్పోతారు.
                </li>
              </ul>
            </div>
            <div className="mt-6 flex flex-col  gap-4">
              <div className="flex ">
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
                      className="bg-red text-white px-6 py-2 rounded hover:p-8 no-underline"
                    >
                      Pay ₹ {getTotalAmount()}
                    </button>{" "}
                    <p className="text-sm">(5% GST Included) </p>{" "}
                  </>
                )}
              </div>
            </div>{" "}
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default CharDham;
