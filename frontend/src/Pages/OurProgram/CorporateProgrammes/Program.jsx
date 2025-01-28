// import React, { useEffect } from "react";
// import bg from "./assets/bg.jpg";
import ProgramSlider from "./ProgramSlider";
// import mobFirst from "./assets/mob-first.jpg";
// import mobSecond from "./assets/mob-second.jpg";
// import afterSlider from "./assets/mob-afterSlider.jpg";
// import Header from "../../../Components/Header/Header";
// import Footer from "../../../Components/Footer/Footer";

// function Program() {
//   useEffect(() => {
//     // Scroll to top on component mount
//     window.scrollTo(0, 0);
//   }, []);
//   return (
//     <div>
//       <Header />
//       <div className="desktop relative w-full md:mt-8">
//         <img src={bg} alt="Saturday Satsang" className="w-full h-auto" />

//         <div
//           className="absolute top-0 mt-[110%] mx-[50%]"
//           style={{
//             transform: "translateX(-50%)",
//             width: "80%",
//           }}
//         >
//           <ProgramSlider />
//         </div>
//       </div>

//       {/* <div className="mobile w-full">
//         <img src={mobFirst} className="w-full" alt="" />
//         <img src={mobSecond} className="w-full" alt="" />
//         <div className="slider-section">
//           <ProgramSlider />
//         </div>
//         <img src={afterSlider} className="w-full" alt="" />
//       </div> */}
//       <Footer />
//     </div>
//   );
// }

// export default Program;

import React, { useEffect } from "react";

import Footer from "../../../Components/Footer/Footer";
import Header from "../../../Components/Header/Header";
import grpImg from "./assets/grp_img.jpeg";
import background from "./assets/background.png";
import headingImg from "./assets/firstThreeCombinedDesktopBg.png";
import Diya from "./assets/Vector (10).png";
import { Mail, Phone, MapPin } from "lucide-react";

import top from "./assets/floral-lotus-mandala-clipart-black-vector-art-600x600-removebg-preview 1.png";
import bottom from "./assets/floral-lotus-mandala-clipart-black-vector-art-600x600-removebg-preview 2.png";

function Program() {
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
          <div className="flex justify-center mb-8">
            <div className="bg-red text-white px-8 py-3 rounded-b-xl text-xl md:text-2xl font-bold border-2 border-white">
              CORPORATE PROGRAMS
            </div>
          </div>

          {/* Main Title */}
          <div className="text-center mb-6">
            <h2 className="text-4xl md:text-6xl font-semibold text-red mb-1">
              Elevate your<span className="font-bold"> Corporate Culture</span>{" "}
              with <span className="font-bold">ISKON Vijaywada</span>
            </h2>
          </div>

          {/* First Paragraph */}
          <div className="mb-8 leading-relaxed text-gray-800 flex justify-center">
            <img
              src={grpImg}
              className="h-56 md:h-[90%] rounded-xl shadow-[18px_20px_10px_#e09c89,_0_6px_6px_rgba(0,0,0,0.1),_0_0_0_1px_rgba(255,228,214,0.7)]"
            />
          </div>
          <div className="mb-8 text-lg md:text-3xl leading-relaxed text-gray-800">
            <p className="text-justify">
              At <strong>ISKCON Vijayawada</strong>, we recognize the importance
              of fostering a positive and spiritually enriching work
              environment. Our Corporate Programs are designed to help{" "}
              <strong>
                organizations enhance employee well-being, improve teamwork
              </strong>
              , and instill a sense of purpose and values in the workplace.
            </p>
          </div>
        </div>
      </div>

      <div className="relative">
        <div
          className="absolute inset-0 bg-cover bg-no-repeat bg-center opacity-70 -z-30"
          style={{ backgroundImage: `url(${background})` }}
        />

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
              className="absolute top-[-25px] left-[-25px] w-[140px] h-auto opacity-100 sm:top-[-50px] sm:left-[-50px] sm:w-[280px] lg:top-[-75px] lg:left-[-75px] lg:w-[420px]"
              src={top}
              alt="Top Left Design"
              loading="lazy"
            />
            <img
              className="absolute bottom-[-28px] right-[-20px] w-[233px] h-auto opacity-100 sm:bottom-[-56px] sm:right-[-39px] sm:w-[466px] lg:bottom-[-84px] lg:right-[-58px] lg:w-[699px]"
              src={bottom}
              alt="Bottom Right Design"
              loading="lazy"
            />
          </div>
        </div>

        <div className="max-w-[100%] md:max-w-[80%] mx-auto p-6">
          <ProgramSlider />
        </div>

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
              className="absolute top-[-25px] left-[-25px] w-[140px] h-auto opacity-100 sm:top-[-50px] sm:left-[-50px] sm:w-[280px] lg:top-[-75px] lg:left-[-75px] lg:w-[420px]"
              src={top}
              alt="Top Left Design"
              loading="lazy"
            />
            <img
              className="absolute bottom-[-28px] right-[-20px] w-[233px] h-auto opacity-100 sm:bottom-[-56px] sm:right-[-39px] sm:w-[466px] lg:bottom-[-84px] lg:right-[-58px] lg:w-[699px]"
              src={bottom}
              alt="Bottom Right Design"
              loading="lazy"
            />
          </div>
        </div>

        <div className="max-w-[100%] md:max-w-[85%] mx-auto p-6">
          <div className="border-2 border-red rounded-lg p-6 bg-[#f4dec6] shadow-md">
            <h2
              className="text-3xl md:text-5xl font-semibold text-red mb-4 text-center font-['
Source Serif Pro']"
            >
              Customized Programs
            </h2>

            <ul className="space-y-2 list-disc pl-6 mb-6 text-xl md:text-2xl">
              <li>
                <span className="font-bold">Tailored Solutions:</span> We work
                closely with organizations to create customized programs that
                address specific needs and goals, ensuring maximum impact and
                relevance.
              </li>
              <li>
                <span className="font-bold">Enhanced Employee Engagement:</span>{" "}
                Foster a motivated and committed workforce through spiritual
                enrichment and personal growth.
              </li>
              <li>
                <span className="font-bold">Improved Team Dynamics:</span>{" "}
                Strengthen relationships among team members, leading to better
                collaboration and communication.
              </li>
              <li>
                <span className="font-bold">Increased Productivity:</span>{" "}
                Empower employees to perform at their best by reducing stress
                and promoting a positive work environment.
              </li>
            </ul>

            <p className="mb-4 text-red font-bold text-xl md:text-2xl">
              Elevate your corporate culture and invest in the well-being of
              your employees with our transformative corporate programs.
            </p>
          </div>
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

export default Program;
