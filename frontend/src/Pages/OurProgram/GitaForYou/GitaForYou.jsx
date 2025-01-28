import React from "react";
import "./style.css";
import gita1 from "./assets/gita1.png";
import gita2 from "./assets/gita2.png";
import mobPage from "./assets/mob-page.jpg";
import Header from "../../../Components/Header/Header";
import Footer from "../../../Components/Footer/Footer";

function GitaForYou() {
  return (
    <div className=" w-full">
      <Header />
      <div className="desktop w-full">
        <img src={gita1} alt="" />
        <img src={gita2} alt="" />
      </div>

      {/* <div className="mobile w-full">
        <img src={mobPage} alt="" />
      </div> */}
      <Footer />
    </div>
  );
}

export default GitaForYou;

// import React, { useEffect } from "react";
// import Footer from "../../../Components/Footer/Footer";
// import Header from "../../../Components/Header/Header";
// import Krishna from "./assets/krishna.png";
// import background from "./assets/background.png";
// import headingImg from "./assets/firstThreeCombinedDesktopBg.png";
// import gitaImg from "./assets/gita.jpeg";

// function GitaForYou() {
//   useEffect(() => {
//     // Scroll to top on component mount
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <div>
//       <Header />

//       <div className="w-full relative md:mt-12">
//         {/* Background Pattern Container */}
//         <div
//           className="absolute inset-0 bg-cover bg-no-repeat bg-center -z-30"
//           style={{ backgroundImage: `url(${headingImg})` }}
//         />

//         {/* Content Container */}
//         <div className="relative z-10 max-w-[100%] md:max-w-[90%] mx-auto px-4 py-2">
//           {/* Seminar Badge */}
//           <div className="flex justify-center mb-8">
//             <div className="bg-red text-white px-8 py-3 rounded-b-xl text-2xl font-bold border-2 border-white">
//               GITA4YOU
//             </div>
//           </div>

//           {/* Main Title */}
//           <div className="text-center mb-12">
//             <h2 className="text-4xl md:text-6xl font-semibold text-red mb-1">
//               Explore the Timeless Wisdom of the Bhagavad Gita in Just 18 Days
//             </h2>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//             {/* Image Container - Full width on mobile, 1 column on desktop */}

//             {/* Text Content - Full width on mobile, 2 columns on desktop */}
//             <div className="md:col-span-2 text-xl md:text-2xl leading-relaxed text-gray-800">
//               <p className="text-justify">
//                 ISKCON Vijayawada brings you the 18-Day Gita4You Crash Course,
//                 designed for individuals seeking a deeper understanding of life
//                 through the teachings of the Bhagavad Gita. This course will
//                 simplify the essence of each chapter, helping you apply its
//                 lessons to your everyday life.
//               </p>
//             </div>
//             <div className="sm:order-last order-first md:col-span-1 flex justify-center">
//               <img
//                 src={gitaImg}
//                 alt="Bhagavad Gita Course"
//                 className="rounded-lg shadow-lg object-cover w-full max-w-md"
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="min-h-screen p-4 relative">
//         <div
//           className="absolute inset-0 bg-cover bg-no-repeat bg-center opacity-70 -z-30"
//           style={{ backgroundImage: `url(${background})` }}
//         />

//         <div className="flex items-center justify-center py-4">
//           <div className="max-w-[100%] md:max-w-[95%] w-full bg-gradient-to-r from-orange to-[#eeb98d] rounded-2xl overflow-hidden shadow-xl">
//             <div className="grid grid-cols-1 md:grid-cols-4">
//               {/* Image Section */}
//               <div className="relative h-[400px] md:h-[26rem] md:col-span-1">
//                 <img
//                   src={Krishna}
//                   alt="Lord Krishna illustration"
//                   className="w-full h-full object-cover"
//                 />
//               </div>

//               {/* Content Section */}
//               <div className="pr-4 flex flex-col md:col-span-3 p-4">
//                 <h1 className="text-3xl md:text-5xl font-bold mb-6 text-[#8B2801]">
//                   ISKCON Youth Forum Vijayawada
//                 </h1>
//                 <p className="text-gray-800 text-xl md:text-3xl leading-relaxed">
//                   At ISKCON Vijayawada, our Youth Forum began as a humble
//                   initiative to bring spiritual training to college students and
//                   young professionals. Over time, IYF Vijayawada has grown into
//                   a vibrant community of over 100 members, offering spiritual
//                   education and Vedic training to the youth of the city. Through
//                   our dynamic programs, students learn the art of balancing
//                   their personal, academic, and professional lives while
//                   deepening their connection with Krishna Consciousness.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="max-w-[100%] md:max-w-[90%] mx-auto space-y-8 py-4">
//           {/* Our Programs Section */}
//           <div className="text-center">
//             <h2 className="text-3xl md:text-5xl font-semibold text-red mb-4">
//               Course Highlights
//             </h2>
//           </div>

//           {/* Weekend Programs Box */}
//           <ul className="space-y-2 list-disc pl-6 mb-6 text-xl md:text-2xl">
//             <li>
//               <span className="font-bold">Daily Lessons:</span> One chapter per
//               day with clear and practical insights.
//             </li>
//             <li>
//               <span className="font-bold">Interactive Learning:</span> Engage
//               with experienced instructors for guidance and Q&A. sessions
//               available
//             </li>
//             <li>
//               <span className="font-bold">Accessible Format:</span> Simple
//               explanations of deep spiritual concepts.
//             </li>
//             <li>
//               <span className="font-bold">Study Materials: </span> Supportive
//               resources to enhance your understanding
//             </li>
//           </ul>
//         </div>

//         <div className="max-w-[100%] md:max-w-[90%] mx-auto space-y-8 py-4">
//           {/* Our Programs Section */}
//           <div className="text-center">
//             <h2 className="text-3xl md:text-5xl font-semibold text-red mb-4">
//               Who Can Join?
//             </h2>
//           </div>

//           <p className="mb-4 font-semibold text-xl md:text-2xl text-center">
//             Students, professionals, and spiritual seekers eager to explore the
//             Gita. Anyone looking for clarity, balance, and a path to personal
//             transformation.
//           </p>
//         </div>

//         {/* Main Content Container */}
//         <div className="max-w-[100%] md:max-w-[90%] mx-auto space-y-8">
//           {/* Our Programs Section */}
//           <div className="text-center">
//             <h2 className="text-3xl md:text-5xl font-semibold text-red mb-4">
//               Course Details
//             </h2>
//           </div>

//           {/* Weekend Programs Box */}
//           <div className="border-2 border-red rounded-lg p-6 bg-[#f4dec6] shadow-md">
//             <ul className="space-y-2 list-disc pl-6 mb-6 font-semibold text-xl md:text-2xl">
//               <li>
//                 <span className="font-bold">Duration:</span> 18 days
//               </li>
//               <li>
//                 <span className="font-bold">Mode:</span> Online and in-person
//                 sessions available
//               </li>
//               <li>
//                 <span className="font-bold">Cost:</span> Absolutely free
//               </li>
//               <li>
//                 <span className="font-bold">Instructors:</span> Led by seasoned
//                 spiritual teachers from ISKCON Vijayawada
//               </li>
//             </ul>

//             <p className="mb-4 text-red font-bold text-xl md:text-2xl">
//               Join the 18-Day Gita4You Crash Course and embark on a journey of
//               spiritual growth and self-realization.
//             </p>

//             <button
//               variant="destructive"
//               size="lg"
//               className="bg-[#C61D21] text-lg md:text-2xl text-white font-semibold rounded-lg hover:bg-[#a01830]  px-8 py-2"
//             >
//               REGISTER NOW
//             </button>
//             <span className="text-red font-bold pl-4 block sm:inline">
//               Seats are limited!
//             </span>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// }

// export default GitaForYou;
