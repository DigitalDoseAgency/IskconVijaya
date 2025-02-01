import React, { useEffect } from "react";
import "./styles.css";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import langerImg from "./assets/food.webp";
import krishnaImg from "./assets/krishna.webp";
import riverImg from "./assets/river.webp";
import poojaImg from "./assets/pooja.webp";
import anniversaryImg from "./assets/Web Site 02 (1).webp";
import { useNavigate } from "react-router-dom";

function DonationTemp() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const navigate = useNavigate();

  const donateCardData = [
    {
      id: 1,
      title: "Annadaan",
      description:
        "Your open-hearted contribution may make a difference in lives of millions of needy people.",
      link: "/food-for-life",
      image: langerImg,
    },
    {
      id: 2,
      title: "Maha Kumbh Mela",
      description:
        "MAHA KUMBH MELA 2025. Please support ISKCON to serve millions of pilgrims/sadhus in MAHA KUMBH MELA.",
      link: "/MahaKumbhMela",
      image: riverImg,
    },
    {
      id: 3,
      title: "Nitya Seva",
      description:
        "Nitya Seva is a monthly donation program where a devotee like you can monthly contribute in the lotus feet of the Lord.",
      link: "/nitya-seva",
      image: poojaImg,
    },
    {
      id: 4,
      title: "23rd Anniversary",
      description: "23rd Anniversary ISKCON Vijayawada.",
      link: "/anniversary",
      image: anniversaryImg,
    },
  ];

  return (
    <>
      <Header />
      <div className="donate-container w-full !pb-4">
        <div>
          <img
            loading="lazy"
            className="relative"
            src={krishnaImg}
            alt="Krishna Img"
          />
        </div>
        <div className="text-center p-4">
          <p className="text-xl text-black lg:text-5xl font-serif font-bold">
            Turn Your Money Into Prasad
          </p>
          <p className="lg:text-xl lg:p-6 text-black">
            If you would like to make a donation towards a particular area of
            activity, please select an option from below. ISKCON relies entirely
            on voluntary donations and so every donation counts. Please note
            that donation is processed on a secure site.
          </p>
        </div>
        <div className="w-full px-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {donateCardData.map((donate) => (
            <div
              className="w-full bg-[#C61D21] flex flex-col items-center p-[0.7rem] rounded-xl"
              key={donate.id}
            >
              <div className="w-full border-4 border-white rounded-lg">
                <img
                  loading="lazy"
                  src={donate.image}
                  alt={donate.title}
                  className="w-full h-80 object-cover object-top rounded-lg"
                />
              </div>
              <div className="w-full space-y-4 py-4 grid">
                <p className="text-[#FFBA21] text-xl lg:text-3xl font-bold text-center">
                  {donate.title}
                </p>
                <p className="text-white text-sm lg:text-xl lg:w-[90%] mx-auto text-center">
                  {donate.description}
                </p>
                <button
                  onClick={() => {
                    navigate(donate.link);
                  }}
                  className="w-[50%] text-white bg-[#F3B01B] mx-auto p-2 text-xl font-bold border-solid border-2 border-white rounded-xl"
                >
                  Donate Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default DonationTemp;
