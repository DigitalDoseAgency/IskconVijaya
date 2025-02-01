import React, { useEffect } from "react";
import "./Founder.css";
import "@fontsource/source-sans-pro";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import MainBanner from "./components/MainBanner/MainBanner";
import img from "./assets/images/img.webp";
import Banner from "./components/Banner/Banner";
const Founder = () => {
  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Header />
      <div className="founder-page md:mt-8">
        <MainBanner />
        <div className="d-flex justify-content-center founder-img">
          <div className="text-center">
            <h5
              className="img-headline"
              style={{ paddingTop: "40px", paddingBottom: "25px" }}
            >
              His Divine Grace <br />
              A.C. BHAKTIVEDANTA SWAMI PRABHUPADA
            </h5>
            <div className="d-flex justify-content-center">
              <img loading="lazy" src={img} alt="Founder" className="founder" />
            </div>
          </div>
        </div>
        <Banner />
      </div>
      <Footer />
    </>
  );
};

export default Founder;
