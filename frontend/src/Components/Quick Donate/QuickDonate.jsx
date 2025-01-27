// import React, { useState, useEffect } from "react";
import "./quickdonate.css";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import UpperImageBG from "./assests/lpm1bg.jpg";
import axios from "axios";
// import thirdbg from "./assests/bg3.jpg";
// import barcode1 from "./assests/barcode1.jpg";
// import barcode2 from "./assests/barcode2.jpg";
// import banner from "./assests/banner.png";
// import krishna from "./assests/krishna.png";

// const QuickDonate = () => {
//   const [copiedText, setCopiedText] = useState(null);
//   const [formValues, setFormValues] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//     occupation: "",
//     purpose: "",
//     amount: "",
//   });

//   const storeFormData = async (e) => {
//     const formBody = new URLSearchParams(formValues).toString();

//     console.log(formBody);

//     try {
//       const response = await fetch(
//         "https://script.google.com/macros/s/AKfycby4SVDltTPIiBgXuzJRWIN9mUSwvWOWSonepljeOM477Wn_rZffxP5kgbUcBYSxgMovow/exec",
//         {
//           method: "POST",
//           body: formBody,
//           headers: {
//             "Content-Type": "application/x-www-form-urlencoded",
//           },
//         }
//       );

//       if (response.ok) {
//         setFormValues({
//           name: "",
//           email: "",
//           phone: "",
//           address: "",
//           occupation: "",
//           purpose: "",
//           amount: "",
//         });
//       } else {
//         throw new Error("Failed to submit the form.");
//       }
//     } catch (error) {
//       // setMessage("An error occurred while submitting the form.");
//       console.error(error);
//     } finally {
//       // setIsSubmitting(false);
//       // setTimeout(() => setMessage(""), 2600);
//     }
//   };

//   const copyToClipboard = async (text, id) => {
//     try {
//       if (navigator.clipboard) {
//         await navigator.clipboard.writeText(text);
//         setCopiedText(id);
//         setTimeout(() => setCopiedText(null), 2000);
//       } else {
//         alert("Copy functionality is not supported in this browser.");
//       }
//     } catch (error) {
//       console.error("Failed to copy text: ", error);
//       alert("Failed to copy. Please try again.");
//     }
//   };

//   const handleFormChange = (e) => {
//     setFormValues({ ...formValues, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Add form submission logic here
//     storeFormData();
//   };

//   return (
//     <>
//       <Header />
//       <div className="bg-[#FEEEDC] pt-[2%] ">
//         {/* Banner */}
//         <div className="relative w-full  bg-no-repeat flex items-center justify-center quickdonatebanner">
//           <h2
//             className=" text-[#bc3521] text-4xl md:text-8xl font-bold "
//             style={{
//               WebkitTextStroke: "1px white",
//               "-webkit-text-stroke": "2px white",
//             }}
//           >
//             Quick Donate
//           </h2>
//         </div>

//         <div className="w-[90%] mx-auto my-10">
//           <p className="text-black text-lg md:text-2xl font-normal font-['Poppins'] text-justify md:text-center">
//             If you would like to make a donation towards a particular area of
//             activity, please select an option from below. ISKCON relies entirely
//             on voluntary donations and so every donation counts. Please note
//             that donation is processed on a secure site.
//           </p>
//           <div className="w-full h-2 bg-[#bc3521]"></div>
//         </div>

//         {/* Form Part */}
//         <div
//           className="w-full bg-cover items-center"
//           style={{ backgroundImage: `url(${UpperImageBG})` }}
//         >
//           <div className="w-[90%] mx-auto flex flex-col md:flex-row  gap-5 ">
//             <div className="w-full md:w-[30%] ">
//               <img src={krishna} alt="" className="w-full h-[40%]  mx-auto " />
//             </div>
//             <form
//               onSubmit={handleSubmit}
//               className="w-full md:w-[70%] mx-auto flex flex-col gap-4 "
//             >
//               <div className="flex flex-col ">
//                 <label
//                   htmlFor="name"
//                   className="text-black text-[29.11px] font-normal font-['Open Sans']"
//                 >
//                   Name
//                 </label>
//                 <input
//                   type="text"
//                   name="name"
//                   id="name"
//                   value={formValues.name}
//                   onChange={handleFormChange}
//                   className=" shadow-[0px_2.929403305053711px_14.866720199584961px_0px_rgba(0,0,0,0.25)] ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521]"
//                 />
//               </div>
//               <div className="flex flex-col ">
//                 <label
//                   htmlFor="email"
//                   className="text-black text-[29.11px] font-normal font-['Open Sans']"
//                 >
//                   E-mail
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   id="email"
//                   value={formValues.email}
//                   onChange={handleFormChange}
//                   className=" shadow-[0px_2.929403305053711px_14.866720199584961px_0px_rgba(0,0,0,0.25)] ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521]"
//                 />
//               </div>
//               <div className="flex flex-col ">
//                 <label
//                   htmlFor="phone"
//                   className="text-black text-[29.11px] font-normal font-['Open Sans']"
//                 >
//                   Mobile Number
//                 </label>
//                 <input
//                   type="number"
//                   name="phone"
//                   id="phone"
//                   value={formValues.phone}
//                   onChange={handleFormChange}
//                   className=" shadow-[0px_2.929403305053711px_14.866720199584961px_0px_rgba(0,0,0,0.25)] ring-1 rounded-lg focus:outline-none focus:ring focus:ring-blue-200 m-0 p-[10px] ring-[#bc3521]"
//                 />
//               </div>
//               <div className="flex flex-col ">
//                 <label
//                   htmlFor="address"
//                   className="text-black text-[29.11px] font-normal font-['Open Sans']"
//                 >
//                   Address
//                 </label>
//                 <input
//                   type="text"
//                   name="address"
//                   id="address"
//                   value={formValues.address}
//                   onChange={handleFormChange}
//                   className=" shadow-[0px_2.929403305053711px_14.866720199584961px_0px_rgba(0,0,0,0.25)] ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521]"
//                 />
//               </div>
//               <div className="flex flex-col ">
//                 <label
//                   htmlFor="occupation"
//                   className="text-black text-[29.11px] font-normal font-['Open Sans']"
//                 >
//                   Occupation
//                 </label>
//                 <input
//                   type="text"
//                   name="occupation"
//                   id="occupation"
//                   value={formValues.occupation}
//                   onChange={handleFormChange}
//                   className=" shadow-[0px_2.929403305053711px_14.866720199584961px_0px_rgba(0,0,0,0.25)] ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521]"
//                 />
//               </div>
//               <div className="flex gap-3 w-full flex-col md:flex-row">
//                 <div className="flex flex-col w-full">
//                   <label
//                     htmlFor="purpose"
//                     className="text-black text-[29.11px] font-normal font-['Open Sans']"
//                   >
//                     Purpose
//                   </label>
//                   <input
//                     type="text"
//                     name="purpose"
//                     id="purpose"
//                     value={formValues.purpose}
//                     onChange={handleFormChange}
//                     className=" shadow-[0px_2.929403305053711px_14.866720199584961px_0px_rgba(0,0,0,0.25)] ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521]"
//                   />
//                 </div>
//                 <div className="flex flex-col w-full">
//                   <label
//                     htmlFor="amount"
//                     className="text-black text-[29.11px] font-normal font-['Open Sans']"
//                   >
//                     Amount
//                   </label>
//                   <input
//                     type="number"
//                     name="amount"
//                     id="amount"
//                     value={formValues.amount}
//                     onChange={handleFormChange}
//                     className=" shadow-[0px_2.929403305053711px_14.866720199584961px_0px_rgba(0,0,0,0.25)] ring-1 rounded-[4px] p-[10px] focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521]"
//                   />
//                 </div>
//               </div>
//               <p className="text-start text-black text-bsse md:text-lg font-bold font-['Open Sans']">
//                 Please Note : Complete Address with PIN Code is Mandatory
//               </p>
//               <div className="flex justify-center md:justify-normal">
//                 <button
//                   type="submit"
//                   className="bg-[#C61D21] p-3 rounded-lg font-['Open Sans'] text-white text-4xl border border-white m-0"
//                 >
//                   Donate Now
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//         {/* third part */}
//         <div
//           className="w-full bg-cover items-center"
//           style={{ backgroundImage: `url(${thirdbg})` }}
//         >
//           <div className="mx-4">
//             <div className="md:mx-44 md:border-5 border-2 md:rounded-2xl rounded-lg border-[#C61D21] mt-5 justify-center items-center  overflow-hidden">
//               <h2 className="md:py-4 py-3 bg-[#C61D21] text-white text-center md:text-3xl text-base">
//                 Donation Through Bank (NEFT/RTGS){" "}
//               </h2>
//               <ul className=" flex flex-col justify-center xl:pl-80 md:pl-40pl-10 md:items-start md:space-y-5 space-y-2 leading-4 my-4 items-center">
//                 <li className="md:text-2xl text-base  leading-2 tracking-none font-bold text-black">
//                   <span className="md:text-2xl text-base text-[#C61D21]">
//                     Bank Name:
//                   </span>{" "}
//                   HDFC Bank
//                   <button
//                     class="bg-gray-200 md:text-xs text-[10px] px-2 md:py-0.5 border-1 border-[#C61D21] ml-2 rounded-full"
//                     onClick={() => copyToClipboard("HDFC Bank", "bankName")}
//                   >
//                     {copiedText === "bankName" ? "Copied!" : "Copy"}
//                   </button>
//                 </li>
//                 <li className="md:text-2xl text-base  leading-2 tracking-none font-bold text-black">
//                   <span className="md:text-2xl text-base text-[#C61D21]">
//                     Account Name:
//                   </span>{" "}
//                   Isckon
//                   <button
//                     class="bg-gray-200 md:text-xs text-[10px] px-2 md:py-0.5  border-1 border-[#C61D21] ml-2 rounded-full"
//                     onClick={() => copyToClipboard("ISKCON", "accountName")}
//                   >
//                     {copiedText === "accountName" ? "Copied!" : "Copy"}
//                   </button>
//                 </li>
//                 <li className="md:text-2xl text-base  leading-2 tracking-none font-bold text-black">
//                   <span className=" text-[#C61D21]">Account Number:</span>{" "}
//                   50100436709020
//                   <button
//                     class="bg-gray-200 md:text-xs text-[10px] px-2 md:py-0.5 border-1 border-[#C61D21] ml-2 rounded-full"
//                     onClick={() =>
//                       copyToClipboard("50100436709020", "accountNumber")
//                     }
//                   >
//                     {copiedText === "accountNumber" ? "Copied!" : "Copy"}
//                   </button>
//                 </li>
//                 <li className="md:text-2xl text-base  leading-2 tracking-none font-bold text-black">
//                   <span className=" text-[#C61D21]">IFSC Code:</span> HDFC00568
//                   <button
//                     class="bg-gray-200 md:text-xs text-[10px] px-2 md:py-0.5 border-1 border-[#C61D21] ml-2 rounded-full"
//                     onClick={() => copyToClipboard("HDFC00568", "ifscCode")}
//                   >
//                     {copiedText === "ifscCode" ? "Copied!" : "Copy"}
//                   </button>
//                 </li>
//                 <li className="md:text-2xl text-base leading-2 tracking-none font-bold text-black">
//                   <span className=" text-[#C61D21]">Branch:</span>{" "}
//                   ONE TOWN VIJAYAWADA
//                   <button
//                     class="bg-gray-200 md:text-xs text-[10px] px-2 md:py-0.5 border-1 border-[#C61D21] ml-2 rounded-full"
//                     onClick={() =>
//                       copyToClipboard("ONE TOWN VIJAYAWADA", "branch")
//                     }
//                   >
//                     {copiedText === "branch" ? "Copied!" : "Copy"}
//                   </button>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <div className="mx-4">
//           <div className="md:mx-44  md:border-5 border-2 md:rounded-2xl rounded-lg border-[#C61D21] mt-10 overflow-hidden">
//             <h2 className="md:py-4 py-2 bg-[#C61D21] text-white text-center md:text-3xl text-base">
//               Donate Through UPI
//             </h2>

//             <div className="flex md:flex-row flex-col justify-around items-center pt-3 md:pb-3 pb-4 gap-4">
//               <div className="md:block flex gap-2">
//                 <h2 className="md:text-2xl text-base text-[#C61D21]">
//                   UPI ID:
//                 </h2>
//                 <p className="md:text-xl text-base  text-black">
//                   {" "}
//                   ISCKONVIJAYAWADA@IDFCBANK
//                 </p>
//               </div>
//               <img src={barcode1} alt="" width="200px" height="200px" />
//               <img src={barcode2} alt="" width="200px" height="200px" />
//             </div>
//           </div>

//           <div className="text-left md:mx-44 mt-5 mb-10">
//             <h2 className="text-3xl  text-[#C61D21] text-left font-bold">
//               NOTE:
//             </h2>
//             <p className="md:text-2xl mt-4 text-base text-black w-full text-justify font-semibold">
//               If you make a donation via bank account transfer or UPI, please
//               send a screenshot of your transaction for our records. You can
//               share it with us on WhatsApp at
//               <span className="text-red">+91 9955685568</span>. Thank you for
//               your support!
//             </p>
//           </div>
//         </div>

//         <Footer />
//       </div>
//     </>
//   );
// };

// export default QuickDonate;

import GeneralDonation from "./assests/ram.png";
import DeityWorship from "./assests/krishna.jpeg";
import FoorForLife from "./assests/foodForLife.jpeg";
import KrishnaCow from "./assests/KrishnaCow.jpeg";
import OfferPooja from "./assests/offerPooja.png";
import sponsorBook from "./assests/bookDistribution.jpeg";
import TulsiWorship from "./assests/TulshipWorship.png";
import SponsorSankritan from "./assests/sponserSankritan.jpeg";

import React, { useState, useEffect } from "react";
import { Calendar } from "lucide-react";
import FoodForLife from "../../Pages/FoodForLife/FoodForLife";
import cow from "./assests/cow.jpeg";
import bhojan from "./assests/bhojan.png";

const SpinnerButton = ({ isLoading, onClick, children }) => {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className="bg-[#C61D21] p-3 rounded-lg font-['Open Sans'] text-white text-2xl md:text-3xl border border-white m-0 relative min-w-[200px] disabled:opacity-70"
    >
      <span
        className={`flex items-center justify-center gap-2 ${
          isLoading ? "invisible" : ""
        }`}
      >
        {children}
      </span>

      {isLoading && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <svg
            className="animate-spin h-6 w-6 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </div>
      )}
    </button>
  );
};

const DonationForm = () => {
  const [selectedDonation, setSelectedDonation] =
    useState("A General Donation");
  const [amount, setAmount] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [pan, setPan] = useState("");
  const [address, setAddress] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Optional activities state
  const [gauSevaAmount, setGauSevaAmount] = useState(0);
  const [cowQuantity, setCowQuantity] = useState(0);
  const [bhojanAmount, setBhojanAmount] = useState(0);

  // Memorial/honor donation fields
  const [showMemorialFields, setShowMemorialFields] = useState(false);
  const [memorialTitle, setMemorialTitle] = useState("");
  const [memorialName, setMemorialName] = useState("");
  const [memorialRelation, setMemorialRelation] = useState("");
  const [memorialMobile, setMemorialMobile] = useState("");
  const [memorialOccasion, setMemorialOccasion] = useState("");
  const [occasionDate, setOccasionDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (amount === "" || mobileNumber === "" || email === "" || name === "") {
      alert("Please enter all required fields");
      return;
    }

    const totalAmount = getTotalAmount();
    console.log(totalAmount);
    let isFormDataStored = false; // Flag to prevent duplicate storage

    const formData = {
      donationType: selectedDonation,
      amount: amount,

      // Personal information
      name: name,
      email: email,
      mobile: mobileNumber,
      pan: pan,
      address: address,
      pinCode: pinCode,

      // Additional activities
      gauSevaAmount: gauSevaAmount || 0,
      bhojanAmount: bhojanAmount || 0,

      // Memorial information (if applicable)
      memorialDonation: showMemorialFields ? "Yes" : "No",
      memorialTitle: memorialTitle,
      memorialName: memorialName,
      memorialRelation: memorialRelation,
      memorialMobile: memorialMobile,
      memorialOccasion: memorialOccasion,
      occasionDate: occasionDate,

      // Message
      message: message,

      totalDonation:
        Number(amount) + Number(gauSevaAmount) + Number(bhojanAmount),
      // Timestamp
      submissionDate: new Date().toISOString(),
    };

    try {
      // Create order on backend
      const response = await axios.post(
        "https://www.iskconvijayawada.org/api/payment/create-order",
        {
          amount: totalAmount,
          currency: "INR",
        }
      );

      const order = response.data;
      let sevaDescription = selectedDonation;

      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: totalAmount,
        currency: "INR",
        name: "ISKCON Quick Donate",
        description: sevaDescription,
        order_id: order.id,
        notes: {
          donorName: name,
          donorPhoneNumber: mobileNumber,
          donorEmail: email,
          // sevaDate: formData.sevaDate,
          // honoureeName: formData.honoureeName,
          // relationship: formData.relationship,
        },
        handler: async function (response) {
          try {
            // Verify payment
            const verificationResponse = await axios.post(
              "https://www.iskconvijayawada.org/api/payment/verify-payment",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                donationDetails: { ...formData, amount: totalAmount },
              }
            );

            if (verificationResponse.data.success) {
              // if (!isFormDataStored) {
              await storeFormData("Payment Successful");
              alert("Payment Successful!");
              isFormDataStored = true; // Mark data as stored
              // }
            }
          } catch (err) {
            console.error(err);
            alert("Payment verification failed");
            if (!isFormDataStored) {
              await storeFormData("Payment Failed");
              isFormDataStored = true; // Mark data as stored
            }
          }
        },
        prefill: {
          name: name,
          email: email,
          contact: mobileNumber,
        },
        theme: { color: "#C61D21" },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

      paymentObject.on("payment.failed", async function (response) {
        alert("Payment Failed: " + response.error.description);
        if (!isFormDataStored) {
          await storeFormData("Payment Failed");
          isFormDataStored = true; // Mark data as stored
        }
      });
    } catch (error) {
      console.error("Error initiating payment:", error);
      alert("Failed to initiate payment. Please try again.");
      if (!isFormDataStored) {
        await storeFormData("Payment Failed");
        isFormDataStored = true; // Mark data as stored
      }
    }
  };

  const storeFormData = async (paymentStatus) => {
    setIsSubmitting(true);

    // Construct form data object
    const formData = {
      // Basic donation info
      paymentStatus,
      donationType: selectedDonation,
      amount: amount,

      // Personal information
      name: name,
      email: email,
      mobile: mobileNumber,
      pan: pan,
      address: address,
      pinCode: pinCode,

      // Additional activities
      gauSevaAmount: gauSevaAmount || 0,
      bhojanAmount: bhojanAmount || 0,

      // Memorial information (if applicable)
      memorialDonation: showMemorialFields ? "Yes" : "No",
      memorialTitle: memorialTitle,
      memorialName: memorialName,
      memorialRelation: memorialRelation,
      memorialMobile: memorialMobile,
      memorialOccasion: memorialOccasion,
      occasionDate: occasionDate,

      // Message
      message: message,

      totalDonation:
        Number(amount) + Number(gauSevaAmount) + Number(bhojanAmount),
      // Timestamp
      submissionDate: new Date().toISOString(),
    };

    const formBody = new URLSearchParams(formData).toString();

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycby4SVDltTPIiBgXuzJRWIN9mUSwvWOWSonepljeOM477Wn_rZffxP5kgbUcBYSxgMovow/exec",
        {
          method: "POST",
          body: formBody,
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      // alert("submitted successfully");
      setSelectedDonation("A General Donation");
      setAmount("");
      setMobileNumber("");
      setEmail("");
      setName("");
      setPan("");
      setAddress("");
      setPinCode("");
      setCowQuantity(0);
      setBhojanAmount("");
      setShowMemorialFields(false);
      setMemorialTitle("");
      setMemorialName("");
      setMemorialRelation("");
      setMemorialMobile("");
      setMemorialOccasion("");
      setOccasionDate("");
      setMessage("");
      setGauSevaAmount(0);
    } catch (error) {
      console.error("Form submission error:", error);
      // alert("Some error occured");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getTotalAmount = () => {
    return Number(amount) + Number(gauSevaAmount) + Number(bhojanAmount);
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

  const increaseCowQuantity = () => {
    setCowQuantity((prev) => {
      setGauSevaAmount((prev + 1) * 120);
      return prev + 1;
    });
  };

  const decreaseCowQuantity = () => {
    setCowQuantity((prev) => {
      const quant = prev > 0 ? prev - 1 : 0;
      setGauSevaAmount(quant * 120);
      return quant;
    });
  };

  const donationTypes = {
    "A General Donation": {
      image: GeneralDonation,
      extraFields: [],
    },
    "Deity Worship": {
      image: DeityWorship,
      additionalFields: (
        <div className="max-w-[100%] mx-auto space-y-6 ">
          {/* Goseva Section */}
          <div className="space-y-2">
            <div className="flex items-start">
              <span className="text-gray-700">
                Perform Goseva by feeding the cows.
                <span className="text-gray-500 ml-1">(Optional)</span>
              </span>
            </div>

            <div className="border border-black rounded-sm p-2 bg-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={cow}
                    alt="Cow"
                    width={50}
                    height={50}
                    className="object-contain"
                  />
                  <span className="text-lg">₹ {gauSevaAmount}.00</span>
                </div>
                <div className="flex items-center border border-black rounded">
                  <button
                    onClick={decreaseCowQuantity}
                    className="px-3 py-1 text-xl border-r border-black hover:bg-gray-100"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={cowQuantity}
                    onChange={(e) =>
                      setCowQuantity(Math.max(0, parseInt(e.target.value) || 0))
                    }
                    className="w-12 text-center py-1 focus:outline-none"
                  />
                  <button
                    onClick={increaseCowQuantity}
                    className="px-3 py-1 text-xl border-l border-black hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Feed a Cow @ Rs. 120 for a day. Select no. of Cows to feed
            </p>
          </div>

          {/* Sadhu Bhojan Seva Section */}
          <div className="space-y-2">
            <div className="flex items-start">
              <span className="text-gray-700">
                Perform Sadhu Bhojan Seva.
                <span className="text-gray-500 ml-1">(Optional)</span>
              </span>
            </div>

            <div className="border border-black rounded-sm p-1 bg-white">
              <div className="flex items-center gap-3 justify-center">
                <img
                  src={bhojan}
                  alt="Sadhu Bhojan"
                  width={50}
                  height={50}
                  className="object-contain rounded-full"
                />
                <input
                  type="text"
                  placeholder="Enter Amount"
                  value={bhojanAmount}
                  onChange={(e) => setBhojanAmount(e.target.value)}
                  className="flex-1 p-2 focus:outline-none text-lg"
                />
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-2">
              <p className="!mb-0">Sponsor Bhojan Seva for Brahmanas.</p>
              <p>Contribute any amount</p>
            </div>
          </div>
        </div>
      ),
    },
    "Food for life": {
      image: FoorForLife,
      additionalFields: null,
    },
    "Krishna's Cows": {
      image: KrishnaCow,
      additionalFields: (
        <div className="space-y-2">
          <div className="flex items-start">
            <span className="text-gray-700">
              Perform Goseva by feeding the cows.
              <span className="text-gray-500 ml-1">(Optional)</span>
            </span>
          </div>

          <div className="border border-black rounded-sm p-2 bg-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={cow}
                  alt="Cow"
                  width={50}
                  height={50}
                  className="object-contain"
                />
                <span className="text-lg">₹ {gauSevaAmount}.00</span>
              </div>
              <div className="flex items-center border border-black rounded">
                <button
                  onClick={decreaseCowQuantity}
                  className="px-3 py-1 text-xl border-r border-black hover:bg-gray-100"
                >
                  −
                </button>
                <input
                  type="number"
                  value={cowQuantity}
                  onChange={(e) =>
                    setCowQuantity(Math.max(0, parseInt(e.target.value) || 0))
                  }
                  className="w-12 text-center py-1 focus:outline-none"
                />
                <button
                  onClick={increaseCowQuantity}
                  className="px-3 py-1 text-xl border-l border-black hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Feed a Cow @ Rs. 120 for a day. Select no. of Cows to feed
          </p>
        </div>
      ),
    },
    "Sponsor book distribution": {
      image: sponsorBook,
      additionalFields: null,
    },
    "Offer a pooja": {
      image: OfferPooja,
      additionalFields: null,
    },
    "Sponsor sanskritan": {
      image: SponsorSankritan,
      additionalFields: null,
    },
    "Tulsi worship": {
      image: TulsiWorship,
      additionalFields: null,
    },
  };

  return (
    <>
      <Header />
      <div className="bg-[#FEEEDC]">
        {/* Banner */}
        <div className="relative w-full  bg-no-repeat flex items-center justify-center quickdonatebanner">
          <h2
            className=" text-[#bc3521] text-4xl md:text-8xl font-bold "
            style={{
              WebkitTextStroke: "1px white",
              "-webkit-text-stroke": "2px white",
            }}
          >
            DONATION FORM
          </h2>
        </div>

        <div className="w-[90%] mx-auto">
          <h2 className="text-center text-[#DE7D0D] pt-14 pb-4">
            QUICK DONATE
          </h2>
          <p className="text-black text-lg md:text-2xl font-normal text-justify md:text-center pb-6">
            If you would like to make a donation towards a particular area of
            activity, please select an option from below. ISKCON relies entirely
            on voluntary donations and so every donation counts. Please note
            that donation is processed on a secure site.
          </p>
          <div className="w-full h-2 bg-[#bc3521]"></div>
        </div>
      </div>

      <div
        className="w-full bg-cover items-center p-6 md:pl-8 md:pr-8 md:pt-16"
        style={{ backgroundImage: `url(${UpperImageBG})` }}
      >
        <div className=" mx-auto max-w-[90rem]">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Left Column with Fixed Size img */}
            <div>
              <div className="rounded-lg overflow-hidden border-4 border-red h-[350px] w-full">
                <img
                  src={donationTypes[selectedDonation].image}
                  alt={selectedDonation}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-base mt-4 text-center">
                Please Note:
                <span className="text-gray-500">
                  {" "}
                  Complete Address with PIN-Code and PAN is mandatory for an 80G
                  Receipt
                </span>
              </p>
            </div>

            {/* Right Column with Form */}
            <div className="space-y-4 md:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-1">
                    Donation For <span className="text-red font-bold">*</span>
                  </label>
                  <select
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521]"
                    value={selectedDonation}
                    onChange={(e) => setSelectedDonation(e.target.value)}
                  >
                    {Object.keys(donationTypes).map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <div className="text-xs text-red text-right mt-1">
                    view more donation option
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">
                    Amount <span className="text-red font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter Amount"
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-1">
                    Mobile Number <span className="text-red font-bold">*</span>
                  </label>
                  <input
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="Mobile number"
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">
                    Email <span className="text-red font-bold">*</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-1">
                    Name <span className="text-red font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">
                    PAN (Optional)
                  </label>
                  <input
                    type="text"
                    value={pan}
                    onChange={(e) => setPan(e.target.value)}
                    placeholder="PAN"
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-1">
                    Address (Optional)
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Address"
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">
                    Pin Code (Optional)
                  </label>
                  <input
                    type="text"
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    placeholder="Pin Code"
                    className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                  />
                </div>
              </div>

              {donationTypes[selectedDonation].additionalFields}

              <div className="flex items-center gap-2 mb-2">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  onChange={(e) => setShowMemorialFields(e.target.checked)}
                  checked={showMemorialFields}
                />
                <span className="text-sm text-gray-700">
                  This Donation in the memory/honor of someone or performed on a
                  specific occasion
                </span>
              </div>

              {showMemorialFields && (
                <>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className="block text-gray-700 mb-1">Title</label>
                      <select
                        value={memorialTitle}
                        onChange={(e) => setMemorialTitle(e.target.value)}
                        className="w-full text-gray-400 p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                      >
                        <option>Select Title</option>
                        <option>Mr</option>
                        <option>Mrs</option>
                        <option>Late</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1">Name</label>
                      <input
                        type="text"
                        value={memorialName}
                        onChange={(e) => setMemorialName(e.target.value)}
                        placeholder="In Name Of"
                        className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1">
                        Relation
                      </label>
                      <input
                        type="text"
                        value={memorialRelation}
                        onChange={(e) => setMemorialRelation(e.target.value)}
                        placeholder="Relation"
                        className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className="block text-gray-700 mb-1">
                        Relative Mobile No.
                      </label>
                      <input
                        type="tel"
                        value={memorialMobile}
                        onChange={(e) => setMemorialMobile(e.target.value)}
                        placeholder="Phone Number"
                        className="w-full p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1">
                        Occasion
                      </label>
                      <select
                        value={memorialOccasion}
                        onChange={(e) => setMemorialOccasion(e.target.value)}
                        className="w-full text-gray-400 p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                      >
                        <option value="">Occasion</option>
                        <option value="Birthday">Birthday</option>
                        <option value="Marriage Anniversary">
                          Marriage Anniversary
                        </option>
                        <option value="Death Anniversary">
                          Death Anniversary
                        </option>
                        <option value="Other">Any Other Occasion</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1">
                        Occasion Date
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          value={occasionDate}
                          onChange={(e) => setOccasionDate(e.target.value)}
                          placeholder="DD-MM-YYYY"
                          className="w-full text-gray-400 p-2 border ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521] font-semibold"
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Full Width Message Field */}
          <div className="mt-2">
            <div>
              <label className="block text-gray-700 mb-1">
                Message/remark/prayer
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-2 border border-black focus:outline-none focus:ring focus:ring-blue-200 rounded-md h-32 font-semibold"
                maxLength={250}
              />
              <p className="text-xs text-gray mt-1">
                Maximum 250 characters allowed
              </p>
            </div>

            <div className="flex justify-center md:justify-center">
              <SpinnerButton isLoading={isSubmitting} onClick={handleSubmit}>
                Donate Now
              </SpinnerButton>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DonationForm;
