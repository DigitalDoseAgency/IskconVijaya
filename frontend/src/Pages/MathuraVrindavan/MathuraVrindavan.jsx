import React, { useEffect, useState } from "react";

import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";

import explore2 from "./assets/image/forest.webp";
import explore3 from "./assets/image/LadaliMandir.webp";
import explore4 from "./assets/image/Temple.webp";
import explore5 from "./assets/image/Temple2.webp";
import explore6 from "./assets/image/pool.webp";
// import explore7 from "./assets/image/explore7.webp";
// import explore8 from "./assets/image/explore8.webp";
// import explore9 from "./assets/image/explore9.webp";
// import explore10 from "./assets/image/explore10.webp";
// import explore11 from "./assets/image/explore11.webp";
import comfort1 from "./assets/image/comfor_care_1.webp";
import comfort2 from "./assets/image/comfor_care_2.webp";
import comfort3 from "./assets/image/comfor_care_3.webp";
import comfort4 from "./assets/image/comfor_care_4.webp";
import styles from "./MathuraVrindavan.module.css";

import { Helmet } from "react-helmet-async";
import banner from "./assets/image/Banner.webp";
import explore1 from "./assets/image/Boat.webp";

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
    alert("Registration Successful!");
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
            }
          ).then((response) => {
            // console.log("Form submitted successfully:", response);
            // response.json();
            if (response.status < 400) {
              alert("Registration Successfully");
              setShowModal(false);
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
      <img loading="lazy" src={banner} alt="" className="w-full mt-5" />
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
            <h4 className={styles.sectionDesc} style={{ margin: "30px 0" }}>
              <strong>Hare Krishna!</strong>
            </h4>
            <h4 className={styles.sectionDesc}>
              Experience the{" "}
              <strong>land of Sri Krishna's divine pastimes</strong> through a
              spiritually immersive <strong>Mathura-Vrindavan Yatra,</strong>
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
          <div className={styles.exploreImagesRow}>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore1}
                alt=""
                className="h-[300px] w-[350px] mb-1 rounded"
              />
              {/* <h3 className={styles.exploreItemText}>Chilav</h3> */}
            </div>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore2}
                alt=""
                className="h-[300px] w-[350px] rounded"
              />
              {/* <h3 className={styles.exploreItemText}>Anuradhapura</h3> */}
            </div>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore3}
                alt=""
                className="h-[300px] w-[350px] rounded"
              />
              {/* <h3 className={styles.exploreItemText}>Trincomalee</h3> */}
            </div>
          </div>
          <div className={styles.exploreImagesRow}>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore4}
                alt=""
                className="h-[300px] w-[350px] rounded"
              />
              {/* <h3 className={styles.exploreItemText}>Kandy</h3> */}
            </div>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore5}
                alt=""
                className="h-[300px] w-[350px] rounded"
              />
              {/* <h3 className={styles.exploreItemText}>Dambulla Cave Temple</h3> */}
            </div>
            <div className={styles.exploreImageItem}>
              <img
                loading="lazy"
                src={explore6}
                alt=""
                className="h-[300px] w-[350px] rounded"
              />
              {/* <h3 className={styles.exploreItemText}>
                Nagadweep Shakti Peetham
              </h3> */}
            </div>
          </div>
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
        <div className={styles.comfortCareSection}>
          <h1 className={styles.comfortCareHeading}>Enjoy Comfort and Care</h1>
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
          </div>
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
          <div className=" justify-center items-center  pt-10">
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
        </div>
      </div>

      {/* Rules and Regulations Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-4xl max-h-[80vh] overflow-y-auto m-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-red-600">
                Rules and Regulations
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="space-y-4 text-sm text-gray-700">
              <div>
                <p className=" text-red">
                  We kindly request you to read the regulations carefully and
                  mark <strong>“Agree”</strong> to proceed with the payment This
                  is a pilgrimage not an excursion so be prepared to do some
                  austerity
                </p>
                <ul className="list-disc">
                  <li>
                    Devotees are expected to follow all the regulative
                    principles i.e. No meat eating, no intoxication, no smoking
                    etc.
                  </li>
                  <li>
                    Every new comer is expected to chant at least 8 rounds of
                    Japa
                  </li>
                  <li>
                    Devotees should pay attention on the instructions of the
                    organizers and follow
                  </li>
                  <li>
                    Devotees should follow the punctuality. Do not let everyone
                    wait due to one person’s delay
                  </li>
                  <li>
                    If we are punctual, we can visit many places otherwise, we
                    need to cut them down according to the available time
                  </li>
                  <li>
                    Before going to any place other than the tour sites, please
                    inform the organizers
                  </li>
                  <li>Make serving other devotees as the prime duty</li>
                  <li>
                    We came here to get the mercy of the Lord. So, control not
                    to fight for small things. Avoid un-necessary talks
                  </li>
                  <li>
                    During Darshan and whenever is required please follow queue
                  </li>
                  <li>Give priority to senior devotees and ladies</li>
                  <li>
                    Parents are requested to pay attention on their children
                    during trip and lecture
                  </li>
                  <li>Do not invite unknown (local) guests to join yatra</li>
                  <li>
                    Yatra is possible because of the presence of every devotee
                    so be with grateful heart
                  </li>
                  <li>
                    Organizers are expecting your full co-operation to run the
                    yatra smoothly
                  </li>
                </ul>
              </div>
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
                <label htmlFor="agree">
                  I agree to the rules and regulations
                </label>
              </div>

              <div className="flex gap-4 justify-center items-center">
                {agreeRules && (
                  <button
                    onClick={() => handlePaymethod()}
                    className="bg-red text-white px-6 py-2 rounded hover:p-8 no-underline"
                  >
                    Pay ₹ {getTotalAmount()}
                  </button>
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
