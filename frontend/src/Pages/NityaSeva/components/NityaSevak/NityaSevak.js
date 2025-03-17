import React, { useEffect } from "react";
import "./NityaSevak.css";
import axios from "axios";

const NityaSevak = () => {
  const sevaOptions = [
    {
      title: "SAMPURNA SEVA",
      amount: 10000,
      paymentLink: "https://razorpay.com/sample-link-1",
    },
    {
      title: "EKADSHI SEVA",
      amount: 5000,
      paymentLink: "https://razorpay.com/sample-link-2",
    },
    {
      title: "VAISHNAV BHOJAN SEVA",
      amount: 3000,
      paymentLink: "https://razorpay.com/sample-link-3",
    },
    {
      title: "MAHA AARTHI SEVA",
      amount: 2116,
      paymentLink: "https://razorpay.com/sample-link-4",
    },
    {
      title: "GAV SEVA",
      amount: 1500,
      paymentLink: "https://razorpay.com/sample-link-5",
    },
    {
      title: "ANDAAN SEVA",
      amount: 2000,
      paymentLink: "https://razorpay.com/sample-link-6",
    },
    {
      title: "NIVEDANA SEVA",
      amount: 1200,
      paymentLink: "https://razorpay.com/sample-link-7",
    },
    {
      title: "PUSHPA SEVA",
      amount: 1200,
      paymentLink: "https://razorpay.com/sample-link-8",
    },
    {
      title: "MAHA RAJA BHOG SEVA",
      amount: 1000,
      paymentLink: "https://razorpay.com/sample-link-8",
    },
    {
      title: "JAYA VIJAYA SEVA",
      amount: 1000,
      paymentLink: "https://razorpay.com/sample-link-8",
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

  const handleRegister = async (seva) => {
    try {
      // Create order on backend
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/payment/create-order`,
        {
          amount: seva.amount * 100, // Razorpay expects amount in paise
          currency: "INR",
        }
      );

      const order = response.data;

      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: seva.amount * 100,
        currency: "INR",
        name: "Nitya Sevak",
        description: seva.title,
        order_id: order.id,
        handler: async function (response) {
          try {
            // Verify payment
            const verificationResponse = await axios.post(
              `${process.env.REACT_APP_API_URL}/api/payment/verify-payment`,
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }
            );

            if (verificationResponse.data.success) {
              alert("Payment Successful!");
            }
          } catch (err) {
            console.error(err);
            alert("Payment verification failed");
          }
        },
        theme: { color: "#C61D21" },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

      paymentObject.on("payment.failed", function (response) {
        alert("Payment Failed: " + response.error.description);
      });
    } catch (error) {
      console.error("Error initiating payment:", error);
      alert("Failed to initiate payment. Please try again.");
    }
  };

  return (
    
    <div className="nitya-sevak">
       {/* <div className="grid grid-cols-2">
        <div className="card">
          <div className="card-head">
            <h2>Sampurna Seva</h2>
          </div>
          <div className="card-content">
            <h5>10,000 </h5>
            <a href="https://rzp.io/rzp/Yo1FoWLQ">Register Now</a>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h2>Ekadshi Seva</h2>
          </div>
          <div className="card-content">
            <h5>Monthly Contribution of ₹3000/-</h5>
            <a href="https://rzp.io/rzp/fiPOKncP">Register Now</a>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h2>BALADEV SEVAK</h2>
          </div>
          <div className="card-content">
            <h5>Monthly Contribution of ₹2500/-</h5>
            <a href="https://rzp.io/rzp/YoUg07w">Register Now</a>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h2>SUBHADRA SEVAK</h2>
          </div>
          <div className="card-content">
            <h5>Monthly Contribution of ₹2000/-</h5>
            <a href="https://rzp.io/rzp/uXpBQyR">Register Now</a>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h2>SUDARSHAN SEVAK</h2>
          </div>
          <div className="card-content">
            <h5>Monthly Contribution of ₹1500/-</h5>
            <a href="https://rzp.io/rzp/YKb2qhlh">Register Now</a>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h2>PRABHUPADA SEVAK</h2>
          </div>
          <div className="card-content">
            <h5>Monthly Contribution of ₹1000/-</h5>
            <a href="https://rzp.io/rzp/1YR028lc">Register Now</a>
          </div>
        </div>
      </div> */}

      {/* <div className="min-h-screen flex items-center justify-center p-1 lg:p-4">
        <div className="grid grid-cols-2 gap-2">
          {sevaOptions.map((seva, index) => (
            <div
              key={index}
              className="rounded-2xl shadow-lg text-white text-center p-6"
              style={{
                border: "5.21px solid #C61D21",
                background:
                  "radial-gradient(50% 50% at 50% 50%, #C61D21 0%, #600E10 100%)",
              }}
            >
              <h2 className="text-xl font-bold mb-4">{seva.title}</h2>
              <hr className="w-full border-t-2 border-white opacity-90 my-4" />
              <p className="text-lg font-medium mb-6">
                ₹{seva.amount.toLocaleString()}
              </p>
              <button
                className="text-red-700 font-semibold py-2 px-4 rounded-lg hover:bg-gray-200 transition underline underline-offset-4"
                onClick={() => handleRegister(seva.paymentLink)}
              >
                Register Now
              </button>
            </div>
          ))}
        </div>
      </div> */}
      <div className="pt-4">
        <h1 className="nitya-sevak-heading">Nitya Sevak</h1>
      </div>
      <div className="w-full flex items-center justify-center p-4">
        <div className="sm:w-[100%] lg:w-[100%]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-16 justify-items-center">
            {sevaOptions.map((seva, index) => (
              <div
                key={index}
                className="rounded-2xl shadow-lg text-white text-center relative w-full sm:w-[100%] lg:w-[100%] flex flex-col justify-between h-full p-6"
                style={{
                  border: "5.21px solid #C61D21",
                  background:
                    "radial-gradient(50% 50% at 50% 50%, #C61D21 0%, #600E10 100%)",
                }}
              >
                <h2 className="text-xl lg:text-3xl font-bold pt-4 px-2">
                  {seva.title}
                </h2>
                <div className="w-full flex justify-center">
                  <hr className="w-full border-t-2 border-white opacity-80" />
                </div>
                <p className="text-2xl lg:text-2xl text-white font-medium">
                  ₹{seva.amount.toLocaleString()}
                </p>
                <button
                  className="text-red-700 lg:text-2xl font-semibold py-3 rounded-lg underline underline-offset-4 lg:underline-offset-8"
                  onClick={() => handleRegister(seva)}
                >
                  Register Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NityaSevak;