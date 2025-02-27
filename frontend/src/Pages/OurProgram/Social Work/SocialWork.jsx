import React, { useEffect, useState } from "react";
import Footer from "../../../Components/Footer/Footer";
import Header from "../../../Components/Header/Header";
// import grpImg from "./assets/grp_img.webp";
import background from "./assets/background.webp";
import banner from "./assets/socialWorkdummy.webp";
import headingImg from "./assets/firstThreeCombinedDesktopBg.webp";
import { Mail, Phone, MapPin } from "lucide-react";

import top from "./assets/floral-lotus-mandala-clipart-black-vector-art-600x600-removebg-preview 1.webp";
import bottom from "./assets/floral-lotus-mandala-clipart-black-vector-art-600x600-removebg-preview 2.webp";

function SocialWork() {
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
    // For future use
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      specialNote: "",
    });
  };

  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);
  return (
    <div>
      <Header />

      <div className="w-full relative md:mt-12">
        {/* Background Pattern Container */}

        <div
          className="absolute inset-0 bg-cover bg-no-repeat bg-center -z-30"
          style={{ backgroundImage: `url(${headingImg})` }}
        />

        {/* Content Container */}
        <div className="relative z-10 max-w-[100%] md:max-w-[90%] mx-auto px-4 py-2">
          {/* Seminar Badge */}
          <div className="flex  text-center justify-center mb-8">
            <div className="bg-red text-white px-8 py-3 rounded-b-xl text-xl md:text-2xl font-bold border-2 border-white">
              Corporate Social Responsibility (CSR)
            </div>
          </div>

          {/* Main Title */}
          <div className="text-center mb-6">
            <h2 className="text-4xl md:text-6xl font-semibold text-red mb-1">
              Partner with Us <span> for a</span> <span>Better Tomorrow</span>
            </h2>
          </div>

          {/* First Paragraph */}
          <div className="mb-8 leading-relaxed text-gray-800 flex justify-center">
            <img
              loading="lazy"
              src={banner}
              className="h-56 md:h-[90%] rounded-xl shadow-[18px_20px_10px_#e09c89,_0_6px_6px_rgba(0,0,0,0.1),_0_0_0_1px_rgba(255,228,214,0.7)]"
            />
          </div>
          <div className="mb-8 text-lg md:text-3xl leading-relaxed text-gray-800">
            <p className="text-justify">
              At ISKCON Vijayawada, we believe that businesses thrive when they
              contribute to society. Our CSR initiatives are designed to uplift
              communities, empower youth, eradicate hunger, and create a
              drug-free, value-driven society.
            </p>
            <p className="text-justify py-3">
              {" "}
              We invite forward-thinking organizations to collaborate with us in
              making a lasting social impact while fulfilling their CSR mandates
              under the Companies Act, 2013 (Schedule VII).
            </p>
          </div>
        </div>
      </div>

      <div className="relative pb-10">
        <div
          className="absolute inset-0 bg-cover bg-no-repeat bg-center opacity-70 -z-30"
          style={{ backgroundImage: `url(${background})` }}
        />
        <div className="max-w-[100%] md:max-w-[85%] mx-auto p-6">
          <div className="border-2 border-red rounded-lg p-6 bg-[#f4dec6] shadow-md">
            <h2
              className="text-2xl md:text-3xl font-semibold text-red mb-4 text-center font-['
Source Serif Pro']"
            >
              Anti-Addiction Awareness – Walkathons & Cyclothons
            </h2>

            <div className="space-y-2 list-disc pl-6 mb-6 text-xl md:text-2xl">
              <ul>
                Drug and alcohol abuse are among the biggest challenges facing
                today’s youth. Through walkathons, cyclothons, and large-scale
                awareness drives, we are mobilizing thousands of students and
                professionals to promote a drug-free society. Impact: Engaged
                thousands of youth, strong media coverage, and behavioral
                transformation. How You Can Help: Sponsor city-wide awareness
                campaigns. Encourage employee participation in wellness
                initiatives. Fund de-addiction programs and rehabilitation
                efforts.
              </ul>
              <ul>
                <span className="font-bold">Impact:</span>{" "}
                Engaged
                thousands of youth, strong media coverage, and behavioral
                transformation.
              </ul>
              <ul>
                <span className="font-bold">How You Can Help:</span>{" "}
                <li>Sponsor city-wide awareness
                campaigns.</li>
                <li>
                Encourage employee participation in wellness initiatives.
              </li>
                <li>
                Fund de-addiction programs and rehabilitation efforts.             
                 </li>
              </ul>
              
            </div>

            {/* <p className="mb-4 text-red font-bold text-xl md:text-2xl">
              Elevate your corporate culture and invest in the well-being of
              your employees with our transformative corporate programs.
            </p> */}
          </div>
        </div>
        <div className="relative bg-[#c61d21] text-white min-h-[30vh] overflow-hidden w-full box-border px-2 md:px-4 py-4">
          <div className="relative z-10 max-w-[100%] md:max-w-[85%] mx-auto">
            <div className="w-full">
              <h1 className="text-center font-['Source_Serif_4'] font-semibold text-[#f3b01b] mb-3 text-[32px] leading-[1.2] sm:text-[54px] lg:text-[70px]">
                Why Choose Our Corporate Programs ?
              </h1>
              <ul className="list-disc mx-auto my-2 px-4 md:px-5 leading-[1.5] text-[#f3b01b] text-[16px] text-justify sm:text-[26px] sm:leading-[1.8] sm:px-10 lg:text-[32px] lg:leading-[2] lg:my-[30px] lg:max-w-[1600px]">
                <li className="my-[15px] sm:my-[20px]">
                  <strong className="text-[#f3b01b]">
                    Holistic Devolpment:{" "}
                  </strong>
                  <span className="text-[#ffdebd]">
                    Our programs aim to nurture both the professional and
                    personal growth of employees, promoting a balanced
                    lifestyle.
                  </span>
                </li>
                <li className="my-[15px] sm:my-[20px]">
                  <strong className="text-[#f3b01b]">
                    Strengthening Values:{" "}
                  </strong>{" "}
                  <span className="text-[#ffdebd]">
                    We emphasize the importance of ethical practices and
                    integrity in business, aligning corporate goals with
                    spiritual principles.
                  </span>
                </li>
                <li className="my-[15px] sm:my-[20px]">
                  <strong className="text-[#f3b01b]">Team Building: </strong>
                  <span className="text-[#ffdebd]">
                    Our activities are designed to foster teamwork,
                    collaboration, and communication among employees, enhancing
                    overall productivity and morale.
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none">
            <img
              loading="lazy"
              className="absolute top-[-25px] left-[-25px] w-[140px] h-auto opacity-100 sm:top-[-50px] sm:left-[-50px] sm:w-[280px] lg:top-[-75px] lg:left-[-75px] lg:w-[420px]"
              src={top}
              alt="Top Left Design"
            />
            <img
              loading="lazy"
              className="absolute bottom-[-28px] right-[-20px] w-[233px] h-auto opacity-100 sm:bottom-[-56px] sm:right-[-39px] sm:w-[466px] lg:bottom-[-84px] lg:right-[-58px] lg:w-[699px]"
              src={bottom}
              alt="Bottom Right Design"
            />
          </div>
        </div>

        <div className="max-w-[100%] md:max-w-[80%] mx-auto p-6"></div>

        <div className="relative bg-[#c61d21] text-white min-h-[30vh] overflow-hidden w-full box-border px-2 md:px-4 py-4">
          <div className="relative z-10 max-w-[100%] md:max-w-[85%] mx-auto">
            <div className="w-full">
              <h1 className="text-center font-['Source_Serif_4'] font-semibold text-[#f3b01b] mb-3 text-[32px] leading-[1.2] sm:text-[54px] lg:text-[70px]">
                Benefits
              </h1>
              <ul className="list-disc mx-auto my-2 px-4 md:px-5 leading-[1.5] text-[#f3b01b] text-[16px] text-justify sm:text-[26px] sm:leading-[1.8] sm:px-10 lg:text-[32px] lg:leading-[2] lg:my-[30px] lg:max-w-[1600px]">
                <li className="my-[15px] sm:my-[20px] ">
                  <strong className="text-[#f3b01b]">
                    Enhanced Employee Engagement:{" "}
                  </strong>
                  <span className="text-[#ffdebd]">
                    Motivated workforce through spiritual enrichment.
                  </span>
                </li>
                <li className="my-[15px] sm:my-[20px] ">
                  <strong className="text-[#f3b01b]">
                    Improved Team Dynamics:{" "}
                  </strong>{" "}
                  <span className="text-[#ffdebd]">
                    Stronger relationships for better collaboration.
                  </span>
                </li>
                <li className="my-[15px] sm:my-[20px]">
                  <strong className="text-[#f3b01b]">
                    Increased Productivity:{" "}
                  </strong>
                  <span className="text-[#ffdebd]">
                    Empowered employees in a positive environment.
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none">
            <img
              loading="lazy"
              className="absolute top-[-25px] left-[-25px] w-[140px] h-auto opacity-100 sm:top-[-50px] sm:left-[-50px] sm:w-[280px] lg:top-[-75px] lg:left-[-75px] lg:w-[420px]"
              src={top}
              alt="Top Left Design"
            />
            <img
              loading="lazy"
              className="absolute bottom-[-28px] right-[-20px] w-[233px] h-auto opacity-100 sm:bottom-[-56px] sm:right-[-39px] sm:w-[466px] lg:bottom-[-84px] lg:right-[-58px] lg:w-[699px]"
              src={bottom}
              alt="Bottom Right Design"
            />
          </div>
        </div>

        <div className="w-[97%] lg:w-[82%] flex flex-col justify-center mt-10 mx-auto rounded-md border-2 border-red md:text-3xl">
          <h2 className="text-center bg-red text-white font-bold text-lg p-4 md:p-8 md:text-4xl lg:mb-5">
            Elevate your corporate culture and invest in the well-being of your
            employees with our transformative corporate programs.{" "}
          </h2>

          <div className="grid grid-cols-2 gap-4 p-1 lg:w-[90%] lg:mb-5 mx-auto">
            <div>
              <label className="block font-medium mb-1 ">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full lg:w-[90%] bg-transparent p-2 border-2 border-solid border-gray-300 lg:border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full lg:w-[90%] p-2 bg-transparent  border-2 border-solid border-gray-300 lg:border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 p-1 lg:w-[90%] lg:mb-5 mx-auto">
            <div>
              <label className="block font-medium mb-1 ml-1 ">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full lg:w-[90%] p-2 bg-transparent  border-2 border-solid border-gray-300 lg:border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full lg:w-[90%] p-2 bg-transparent  border-2 border-solid border-gray-300 lg:border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red"
              />
            </div>
          </div>

          <div className="p-1 lg:w-[90%] mx-auto">
            <label className="block font-medium mb-1 ml-1">Special Note</label>
            <textarea
              name="specialNote"
              value={formData.specialNote}
              onChange={handleChange}
              className="w-full lg:mb-5 p-2 bg-transparent border-2 border-solid border-gray-300 lg:border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red"
              rows="3"
            ></textarea>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full lg:w-[90%] mx-auto lg:mb-5 bg-red lg:text-4xl text-white font-bold py-2 px-2 lg:rounded-md"
          >
            Submit
          </button>
        </div>
        <div className="max-w-[100%] md:max-w-[85%] mx-auto p-6">
          <div className="border-2 border-[#C61D21] rounded-xl overflow-hidden">
            {/* Header */}
            <div className="bg-[#C61D21] text-white text-center py-4 text-xl md:text-2xl font-semibold">
              For More Information and Booking:
            </div>

            {/* Content */}

            <div className="bg-[#feead2] border-2 border-red p-6 md:p-12 rounded-b-lg">
              <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 md:space-x-4 font-bold">
                <div className="flex items-center space-x-2">
                  <Phone className="text-red w-8 h-8" />
                  <span className="text-lg">8006880038</span>
                </div>

                <div className="flex items-center space-x-2">
                  <Mail className="text-red w-8 h-8" />
                  <span className="text-lg">seva@iskconvijayawada.org</span>
                </div>

                <div className="flex items-center space-x-2">
                  <MapPin className="text-red w-8 h-8" />
                  <span className="text-lg">Iskcon Vijayawada</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default SocialWork;
