import React, { useState } from "react";
import "./quickdonate.css";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import UpperImageBG from "./assests/lpm1bg.jpg";
import thirdbg from "./assests/bg3.jpg";
import barcode1 from "./assests/barcode1.jpg";
import barcode2 from "./assests/barcode2.jpg";
import banner from "./assests/banner.png";
import krishna from "./assests/krishna.png";

const QuickDonate = () => {
  const [copiedText, setCopiedText] = useState(null);
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    occupation: "",
    purpose: "",
    amount: "",
  });

  const storeFormData = async () => {
    const sheetDbURL = "https://sheetdb.io/api/v1/090a94tmedgxr";

    const dataToStore = {
      Name: formValues.name,
      Email: formValues.email,
      MobileNumber: formValues.phone,
      Address: formValues.address,
      Occupation: formValues.occupation,
      Purpose: formValues.purpose,
      Amount: formValues.amount,
    };

    try {
      const response = await fetch(sheetDbURL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ data: dataToStore }),
      });

      if (response.ok) {
        setFormValues({
          name: "",
          email: "",
          phone: "",
          address: "",
          occupation: "",
          purpose: "",
          amount: "",
        });
      } else {
        alert("Error Stroing Donor Data");
      }
    } catch (error) {
      console.error("Error storing data: ", error);
      alert("An error occurred while storing details. Please try again.");
    }
  };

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

  const handleFormChange = (e) => {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add form submission logic here
    storeFormData();
  };

  return (
    <>
      <Header />
      <div className="bg-[#FEEEDC] pt-[2%] ">
        {/* Banner */}
        <div className="relative w-full  bg-no-repeat flex items-center justify-center quickdonatebanner">
          <h2
            className=" text-[#bc3521] text-4xl md:text-8xl font-bold "
            style={{
              WebkitTextStroke: "1px white",
              "-webkit-text-stroke": "2px white",
            }}
          >
            Quick Donate
          </h2>
        </div>

        <div className="w-[90%] mx-auto my-10">
          <p className="text-black text-lg md:text-2xl font-normal font-['Poppins'] text-justify md:text-center">
            If you would like to make a donation towards a particular area of
            activity, please select an option from below. ISKCON relies entirely
            on voluntary donations and so every donation counts. Please note
            that donation is processed on a secure site.
          </p>
          <div className="w-full h-2 bg-[#bc3521]"></div>
        </div>

        {/* Form Part */}
        <div
          className="w-full bg-cover items-center"
          style={{ backgroundImage: `url(${UpperImageBG})` }}
        >
          <div className="w-[90%] mx-auto flex flex-col md:flex-row  gap-5 ">
            <div className="w-full md:w-[30%] ">
              <img src={krishna} alt="" className="w-full h-[40%]  mx-auto " />
            </div>
            <form
              onSubmit={handleSubmit}
              className="w-full md:w-[70%] mx-auto flex flex-col gap-4 "
            >
              <div className="flex flex-col ">
                <label
                  htmlFor="name"
                  className="text-black text-[29.11px] font-normal font-['Open Sans']"
                >
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formValues.name}
                  onChange={handleFormChange}
                  className=" shadow-[0px_2.929403305053711px_14.866720199584961px_0px_rgba(0,0,0,0.25)] ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521]"
                />
              </div>
              <div className="flex flex-col ">
                <label
                  htmlFor="email"
                  className="text-black text-[29.11px] font-normal font-['Open Sans']"
                >
                  E-mail
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formValues.email}
                  onChange={handleFormChange}
                  className=" shadow-[0px_2.929403305053711px_14.866720199584961px_0px_rgba(0,0,0,0.25)] ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521]"
                />
              </div>
              <div className="flex flex-col ">
                <label
                  htmlFor="phone"
                  className="text-black text-[29.11px] font-normal font-['Open Sans']"
                >
                  Mobile Number
                </label>
                <input
                  type="number"
                  name="phone"
                  id="phone"
                  value={formValues.phone}
                  onChange={handleFormChange}
                  className=" shadow-[0px_2.929403305053711px_14.866720199584961px_0px_rgba(0,0,0,0.25)] ring-1 rounded-lg focus:outline-none focus:ring focus:ring-blue-200 m-0 p-[10px] ring-[#bc3521]"
                />
              </div>
              <div className="flex flex-col ">
                <label
                  htmlFor="address"
                  className="text-black text-[29.11px] font-normal font-['Open Sans']"
                >
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  id="address"
                  value={formValues.address}
                  onChange={handleFormChange}
                  className=" shadow-[0px_2.929403305053711px_14.866720199584961px_0px_rgba(0,0,0,0.25)] ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521]"
                />
              </div>
              <div className="flex flex-col ">
                <label
                  htmlFor="occupation"
                  className="text-black text-[29.11px] font-normal font-['Open Sans']"
                >
                  Occupation
                </label>
                <input
                  type="text"
                  name="occupation"
                  id="occupation"
                  value={formValues.occupation}
                  onChange={handleFormChange}
                  className=" shadow-[0px_2.929403305053711px_14.866720199584961px_0px_rgba(0,0,0,0.25)] ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521]"
                />
              </div>
              <div className="flex gap-3 w-full flex-col md:flex-row">
                <div className="flex flex-col w-full">
                  <label
                    htmlFor="purpose"
                    className="text-black text-[29.11px] font-normal font-['Open Sans']"
                  >
                    Purpose
                  </label>
                  <input
                    type="text"
                    name="purpose"
                    id="purpose"
                    value={formValues.purpose}
                    onChange={handleFormChange}
                    className=" shadow-[0px_2.929403305053711px_14.866720199584961px_0px_rgba(0,0,0,0.25)] ring-1 rounded-2xl focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521]"
                  />
                </div>
                <div className="flex flex-col w-full">
                  <label
                    htmlFor="amount"
                    className="text-black text-[29.11px] font-normal font-['Open Sans']"
                  >
                    Amount
                  </label>
                  <input
                    type="number"
                    name="amount"
                    id="amount"
                    value={formValues.amount}
                    onChange={handleFormChange}
                    className=" shadow-[0px_2.929403305053711px_14.866720199584961px_0px_rgba(0,0,0,0.25)] ring-1 rounded-[4px] p-[10px] focus:outline-none focus:ring focus:ring-blue-200 m-0 ring-[#bc3521]"
                  />
                </div>
              </div>
              <p className="text-start text-black text-bsse md:text-lg font-bold font-['Open Sans']">
                Please Note : Complete Address with PIN Code is Mandatory
              </p>
              <div className="flex justify-center md:justify-normal">
                <button
                  type="submit"
                  className="bg-[#C61D21] p-3 rounded-lg font-['Open Sans'] text-white text-4xl border border-white m-0"
                >
                  Donate Now
                </button>
              </div>
            </form>
          </div>
        </div>
        {/* third part */}
        <div
          className="w-full bg-cover items-center"
          style={{ backgroundImage: `url(${thirdbg})` }}
        >
          <div className="mx-4">
            <div className="md:mx-44 md:border-5 border-2 md:rounded-2xl rounded-lg border-[#C61D21] mt-5 justify-center items-center  overflow-hidden">
              <h2 className="md:py-4 py-3 bg-[#C61D21] text-white text-center md:text-3xl text-base">
                Donation Through Bank (NEFT/RTGS){" "}
              </h2>
              <ul className=" flex flex-col justify-center xl:pl-80 md:pl-40pl-10 md:items-start md:space-y-5 space-y-2 leading-4 my-4 items-center">
                <li className="md:text-2xl text-base  leading-2 tracking-none font-bold text-black">
                  <span className="md:text-2xl text-base text-[#C61D21]">
                    Bank Name:
                  </span>{" "}
                  HDFC Bank
                  <button
                    class="bg-gray-200 md:text-xs text-[10px] px-2 md:py-0.5 border-1 border-[#C61D21] ml-2 rounded-full"
                    onClick={() => copyToClipboard("HDFC Bank", "bankName")}
                  >
                    {copiedText === "bankName" ? "Copied!" : "Copy"}
                  </button>
                </li>
                <li className="md:text-2xl text-base  leading-2 tracking-none font-bold text-black">
                  <span className="md:text-2xl text-base text-[#C61D21]">
                    Account Name:
                  </span>{" "}
                  Isckon
                  <button
                    class="bg-gray-200 md:text-xs text-[10px] px-2 md:py-0.5  border-1 border-[#C61D21] ml-2 rounded-full"
                    onClick={() => copyToClipboard("ISKCON", "accountName")}
                  >
                    {copiedText === "accountName" ? "Copied!" : "Copy"}
                  </button>
                </li>
                <li className="md:text-2xl text-base  leading-2 tracking-none font-bold text-black">
                  <span className=" text-[#C61D21]">Account Number:</span>{" "}
                  50100436709020
                  <button
                    class="bg-gray-200 md:text-xs text-[10px] px-2 md:py-0.5 border-1 border-[#C61D21] ml-2 rounded-full"
                    onClick={() =>
                      copyToClipboard("50100436709020", "accountNumber")
                    }
                  >
                    {copiedText === "accountNumber" ? "Copied!" : "Copy"}
                  </button>
                </li>
                <li className="md:text-2xl text-base  leading-2 tracking-none font-bold text-black">
                  <span className=" text-[#C61D21]">IFSC Code:</span> HDFC00568
                  <button
                    class="bg-gray-200 md:text-xs text-[10px] px-2 md:py-0.5 border-1 border-[#C61D21] ml-2 rounded-full"
                    onClick={() => copyToClipboard("HDFC00568", "ifscCode")}
                  >
                    {copiedText === "ifscCode" ? "Copied!" : "Copy"}
                  </button>
                </li>
                <li className="md:text-2xl text-base leading-2 tracking-none font-bold text-black">
                  <span className=" text-[#C61D21]">Branch:</span>{" "}
                  ONE TOWN VIJAYAWADA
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

        <div className="mx-4">
          <div className="md:mx-44  md:border-5 border-2 md:rounded-2xl rounded-lg border-[#C61D21] mt-10 overflow-hidden">
            <h2 className="md:py-4 py-2 bg-[#C61D21] text-white text-center md:text-3xl text-base">
              Donate Through UPI
            </h2>

            <div className="flex md:flex-row flex-col justify-around items-center pt-3 md:pb-3 pb-4 gap-4">
              <div className="md:block flex gap-2">
                <h2 className="md:text-2xl text-base text-[#C61D21]">
                  UPI ID:
                </h2>
                <p className="md:text-xl text-base  text-black">
                  {" "}
                  ISCKONVIJAYAWADA@IDFCBANK
                </p>
              </div>
              <img src={barcode1} alt="" width="200px" height="200px" />
              <img src={barcode2} alt="" width="200px" height="200px" />
            </div>
          </div>

          <div className="text-left md:mx-44 mt-5 mb-10">
            <h2 className="text-3xl  text-[#C61D21] text-left font-bold">
              NOTE:
            </h2>
            <p className="md:text-2xl mt-4 text-base text-black w-full text-justify font-semibold">
              If you make a donation via bank account transfer or UPI, please
              send a screenshot of your transaction for our records. You can
              share it with us on WhatsApp at
              <span className="text-red">+91 9955685568</span>. Thank you for
              your support!
            </p>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default QuickDonate;
