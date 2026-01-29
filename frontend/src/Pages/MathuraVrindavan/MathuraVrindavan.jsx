import React, { useEffect, useState } from "react";

import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";

// import explore7 from "./assets/explore7.webp";
// import explore8 from "./assets/explore8.webp";
// import explore9 from "./assets/explore9.webp";
// import explore10 from "./assets/explore10.webp";
// import explore11 from "./assets/explore11.webp";
import comfort1 from "./assets/comfor_care_1.webp";
import comfort2 from "./assets/comfor_care_2.webp";
import comfort3 from "./assets/comfor_care_3.webp";
import comfort4 from "./assets/comfor_care_4.webp";
import styles from "./MathuraVrindavan.module.css";

import { Helmet } from "react-helmet-async";
import banner from "./assets/Banner.jpg";

import Hero from "../../Components/Hero";
import AutoImageSlider from "../../Components/AutoImageSlider";
import imageslider1 from "./assets/Boat.webp";
import imageslider2 from "./assets/forest.webp";
import imageslider3 from "./assets/LadaliMandir.webp";
import imageslider4 from "./assets/Temple.webp";
import imageslider5 from "./assets/Temple2.webp";
import imageslider6 from "./assets/pool.webp";

const MathuraVrindavan = () => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState(null);
  const [agreeRules, setAgreeRules] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getTotalAmount = () => {
    return formData?.travelers * 8399;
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
    // Redirect to payment gateway or handle payment logic
    // window.location.href = "https://rzp.io/rzp/G3pl2SC";
    const totalAmount = getTotalAmount();
    // getTotalAmount();
    try {
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: totalAmount * 100,
        currency: "INR",
        name: "ISKCON Mathura-Vrindavan Yatra ",
        notes: {
          donationType: "Mathura-Vrindavan Yatra",
          amount: totalAmount,
        },
        handler: async function (response) {
          // alert("Payment Successful");
          // console.log(...formData);
          const jsonbody = {
            ...formData,
            payment: totalAmount,
          };
          console.log(JSON.stringify(jsonbody));
          await fetch(
            "https://script.google.com/macros/s/AKfycbwVUA5gZaB3aRGC-TS7oJUvO53Qs771EcFEmVCq73Qpme7poItKQeddqCm78e9PLZyQkw/exec",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              mode: "no-cors",
              body: JSON.stringify(jsonbody),
            },
          ).then((response) => {
            // console.log("Form submitted successfully:", response);
            // response.json();
            if (response.status < 400) {
              alert("Registration Successfully");
              setShowModal(false);
              window.location.reload();
            } else {
              alert("something wrong");
            }
          });
          //console.log(response.data);

          // const verificationResponse = await axios.post(
          //   `${process.env.REACT_APP_API_URL}/api/payment/verify-payment`,
          //   {
          //     razorpay_order_id: response.razorpay_order_id,
          //     razorpay_payment_id: response.razorpay_payment_id,
          //     razorpay_signature: response.razorpay_signature,
          //     donationDetails: {
          //       amount: totalAmount,
          //       paymentStatus: "Successful",
          //       submissionDate: new Date().toISOString(),
          //     },
          //   }
          // );
          // console.log(verificationResponse);
          // if (verificationResponse.data.success) {
          //   alert("Payment Successful! Thank you for your contribution.");
          //   console.log(formData);
          // }
          // } else {
          //   alert("Payment verification failed. Please contact support.");
          // }
          // } catch (err) {
          //   console.error(err);
          //   alert("Payment verification failed. Please try again later.");
          // }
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
  const ImageSliders = [
    {
      id: 1,
      title: "boat",
      image: imageslider1,
    },
    {
      id: 2,
      title: "Forest",
      image: imageslider2,
    },
    {
      id: 3,
      title: "Ladlimandir",
      image: imageslider3,
    },
    {
      id: 4,
      title: "Temple",
      image: imageslider4,
    },
    {
      id: 5,
      title: "Temple2",
      image: imageslider5,
    },
    {
      id: 6,
      title: "pool",
      image: imageslider6,
    },
  ];

  return (
    <>
      <Helmet>
        <title>Mathura–Vrindavan Yatra – ISKCON’s Divine Spiritual Tour</title>
        <meta
          name="description"
          content="Join ISKCON Vijayawada’s Mathura–Vrindavan Yatra,  journey with guided tours, kirtans, and spiritual experiences across sacred sites."
        />
        <meta
          name="keywords"
          content="Ramayana Yatra ISKCON, Mathura–Vrindavan spiritual tour, land of Sri Krishna’s divine pastimes "
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="ISKCON Vijayawada" />
        <meta
          property="og:title"
          content="Sri Lanka Ramayana Yatra – ISKCON’s Divine Spiritual Tour"
        />
        <meta
          property="og:description"
          content="Join ISKCON Vijayawada’s Mathura–Vrindavan spiritual tour, Sri Krishna’s divine pastimes , kirtans, and spiritual experiences across sacred sites."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.iskconvijayawada.org/yatra"
        />
        <meta
          property="og:image"
          content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Mathura–Vrindavan spiritual tour – ISKCON’s Divine Spiritual Tour"
        />
        <meta
          name="twitter:description"
          content="Join ISKCON Vijayawada’s Mathura–Vrindavan spiritual tour, retracing Lord Krishna Land kirtans, and spiritual experiences across sacred sites."
        />
        <meta
          name="twitter:image"
          content="https://www.iskconvijayawada.org/static/media/logo.467e4780dde7b11ae4cf.png"
        />

        {/* Canonical URL */}
        <link
          rel="canonical"
          href="https://www.iskconvijayawada.org/https://www.iskconvijayawada.org/yatra"
        />
      </Helmet>
      <Header />
      <Hero image={banner} />
      {/* <img loading="lazy" src={banner} alt="" className="w-full md:mt-10" /> */}
      <div className={styles.ramayanPage}>
        <div className={styles.ramayanDiv}>
          <div className={styles.MathuraVrindavanSectionHeading}>
            <h1 className={styles.MathuraVrindavanHeading}>
              Mathura-Vrindavan Yatra
            </h1>
            {/* <h2 className={styles.MathuraVrindavanSubheading}>
              Walk the Path of Lord Rama and Relive the Ramayana
            </h2> */}
          </div>
          <div className={styles.ramayanSection}>
            <h1 className={styles.borderedText}>
              ISKCON Vijayawada’s Mathura-Vrindavan Yatra
            </h1>
            <h4 className={styles.sectionDesc}>
              <strong>Hare Krishna!</strong>
            </h4>
            <h4>
              Experience the
              <strong> land of Sri Krishna's divine pastimes</strong> through a
              spiritually immersive <strong>Mathura-VrindavanYatra,</strong>
              carefully organized by ISKCON. This yatra is not just a pilgrimage
              - it is a journey of devotion, learning, and inner transformation,
              guided by experienced devotees and spiritual mentors.
            </h4>
          </div>
        </div>
        {/* <div className={styles.whyJoinSection}>
          <div className={styles.whyJoinInnerSec}>
            <h1 className={styles.whyJoinHeading}>
              Why You Should Join This Yatra
            </h1>
            <img
              loading="lazy"
              src={whyJoinImg}
              alt=""
              className={styles.whyJoinImg}
            />
            <h4 className={styles.whyJoinDesc}>
              Experience the Ramayana Visiting sacred places tied to the
              Ramayana allows you to walk where Lord Rama, Sita, and Hanuman
              walked. Each location is filled with stories that bring the epic
              to life. You’ll feel a deeper connection to your faith and the
              values of love, duty, and devotion.
            </h4>
          </div>
        </div> */}
        <div className={styles.exploreLocationSection}>
          <h1 className={styles.exploreHeading}>Explore amazing locations</h1>
          {/* <ImagesSlider /> */}
          <AutoImageSlider images={ImageSliders} />
          {/*   <div className={styles.exploreImagesRow}>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore7}
                alt=""
                className="h-[300px] w-[350px]"
              />
              <h3 className={styles.exploreItemText}>Nawara Eliya</h3>
            </div>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore8}
                alt=""
                className={styles.exploreImage}
              />
               <h3 className={styles.exploreItemText}>Kataragama</h3>
            </div>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore9}
                alt=""
                className={styles.exploreImage}
              />
               <h3 className={styles.exploreItemText}>Ussangoda</h3> 
            </div>
          </div>
          <div className={styles.exploreImagesRow}>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore10}
                alt=""
                className={styles.exploreImage}
              />
               <h3 className={styles.exploreItemText}>Rumssala</h3> 
            </div>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore11}
                alt=""
                className={styles.exploreImage}
              />
               <h3 className={styles.exploreItemText}>Colomba</h3> 
            </div>  
          </div> */}
        </div>
        {/* <div className={styles.comfortCareSection}> */}
        {/* <h1 className={styles.comfortCareHeading}>Enjoy Comfort and Care</h1>
          <div className={styles.comfortCareImages}>
            <div className={styles.comfortCareItem}>
              <img loading="lazy" src={comfort1} alt="" />
              <h4 className={styles.comfortCareText}>Air Travel</h4>
            </div>
            <div className={styles.comfortCareItem}>
              <img loading="lazy" src={comfort2} alt="" />
              <h4 className={styles.comfortCareText}>3- Star Accommodation</h4>
            </div>
            <div className={styles.comfortCareItem}>
              <img loading="lazy" src={comfort3} alt="" />
              <h4 className={styles.comfortCareText}>Satvik Meal</h4>
            </div>
            <div className={styles.comfortCareItem}>
              <img loading="lazy" src={comfort4} alt="" />
              <h4 className={styles.comfortCareText}>Experienced Guides</h4>
            </div>
          </div> */}
        {/* <div className="d-flex justify-content-center">
            <div className={styles.comfortCareCard}>
              <div className={styles.comfortCardHead}>
                <h1 className={styles.cardHeading}>Limited Spots</h1>
              </div>
              <div className={styles.comfortCardTail}>
                <p>
                  This unique journey is available for the{" "}
                  <strong>first 30 people only</strong>
                  <br />
                  (first come, first serve).
                </p>
                <h1>Don’t miss out!</h1>
              </div>
            </div>
          </div>
          <div className={styles.comfortCardBottom}>
            <div className={styles.comfortPhone}>
              <img loading="lazy" src={Phone} alt="phone" />
              <h3>
                For More Information Contact us at <strong>9700562621</strong>{" "}
                for any questions
              </h3>
            </div>
            <h2>Yatra Fee</h2>
            <h2>
              Rs.42,999/- <span>only</span>
            </h2>
            <h4>(Airfare not Included)</h4>
            <NavLink
              to="https://rzp.io/rzp/G3pl2SC"
              style={{ width: "fit-content", textDecoration: "none" }}
            >
              <span className={styles.textSpan}>Register Now</span>
            </NavLink> 
          </div>
          */}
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
        {/* </div> */}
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
                  8,000/- ప్యాకేజీ లో రూముకు ముగ్గురు చొప్పున కేటాయించడం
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
                  ⁠సమయ పాలన చేయడం వలన మనం మరిన్ని ప్రదేశాలను సందర్శించ వచ్చును,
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
                <li>
                  రద్దు చార్జీల వివరాలు
                  <ol className="list-decimal">
                    <li>
                      మార్చ్ 7 లోపు <strong>- 2,000/- </strong>
                    </li>
                    <li>
                      మార్చ్ 8 తర్వాత <strong>- 4,000/-</strong>
                    </li>
                  </ol>
                </li>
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
    </>
  );
};

export default MathuraVrindavan;
