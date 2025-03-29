import React, { useEffect } from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import NityaContent from "./components/NityaContent/NityaContent";
import NityaSevak from "./components/NityaSevak/NityaSevak";
import NityaContribution from "./components/NityaContribution/NityaContribution";
import img from "./assets/images/img.webp";
import mainBanner from "./assets/images/mainBanner1.webp";
import becomeNityaSevak from "./assets/images/becomeNityaSevak.webp";
// import becomeNityaSevakCard from "./assets/images/becomeNityaSevakCard.webp";
import NityaSevaCard from "./components/NityaSevakCard/NityaSevacard";
import "./NityaSeva.css";
const NityaSeva = () => {
  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Header />
      <div className="nitya-seva-page">
        <div className="banner-container">
          <div className="image-wrapper">
            <img
              loading="lazy"
              src={mainBanner}
              alt="Main Banner"
              className="nitya-seva-banner"
            />
            <div className="text-overlay">
              <h2 className="main-heading">
                Become A
              </h2>
              <h1 className="main-heading2">
                Nitya Sevak
              </h1>
              <p className="sub-heading">स्वकर्मणा तमभ्यर्च्य सिद्धिं विन्दति मानव:</p>
              <p className="sub-heading2">Make your Work, A Worship</p>
            </div>
          </div>
        </div>
        {/* <div>
          <img
            loading="lazy"
            src={mainBanner}
            alt="Main Banner"
            className="nitya-seva-banner"
          />
        </div> */}
        <NityaContent />
        <div className="d-flex justify-content-center">
          <h5 className="head-nitya-seva">
            "Nitya Seva is a monthly donation program where a devotee like you
            can monthly contribute in the lotus feet of the Lord."
          </h5>
        </div>
        <div
          className="d-flex justify-content-center"
          style={{ padding: "2em 0" }}
        >
          <img
            loading="lazy"
            src={img}
            alt="nitya-seva"
            className="nitya-seva-img"
          />
        </div>

        <NityaSevaCard />
        <NityaSevak />
        <NityaContribution />
      </div>
      <Footer />
    </>
  );
};

export default NityaSeva;
