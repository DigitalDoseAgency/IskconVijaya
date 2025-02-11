import React, { useEffect, useState } from "react";
import "./styles.css";
import Header from "../../../Components/Header/Header";
import Footer from "../../../Components/Footer/Footer";
import Page1 from "./page1/page1";
import Page3 from "./page3/page3";
import bgImg from "./assets/background.webp";

function BhaktiVriksha() {
  // form data Storing
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    specialNote: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      specialNote: "",
    });
    // For now,i'm just printing the data
  };

  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);
  return (
    <div
      style={{ backgroundImage: `url(${bgImg})` }}
      className="w-full bg-cover bg-center bg-no-repeat"
    >
      <Header />
      <Page1 />
      <Page3 />
      <div className="w-[97%] h-auto flex justify-center items-center my-10 mx-auto relative">
        <div className=" md:w-[70%] shadow-lg rounded-xl space-y-4 border-2 border-red md:text-2xl">
          <h2 className="text-center bg-red text-white font-bold text-lg p-2 md:py-8 md:text-3xl rounded-md">
            Join Us And Be A Part Of This Growing Tree Of Devotion!
          </h2>

          <div className="grid grid-cols-2 gap-4 p-1 ">
            <div>
              <label className="block font-medium mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-transparent p-2 border-2 border-solid border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-2 bg-transparent  border-2 border-solid border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 p-1">
            <div>
              <label className="block font-medium mb-1 ml-1">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-2 bg-transparent  border-2 border-solid border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full p-2  bg-transparent  border-2 border-solid border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-1 ml-1">Special Note</label>
            <textarea
              name="specialNote"
              value={formData.specialNote}
              onChange={handleChange}
              className="w-full p-2  bg-transparent  border-2 border-solid border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red"
              rows="3"
            ></textarea>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-red text-white font-bold py-2 px-2 rounded-md"
          >
            Submit {">"}
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default BhaktiVriksha;
