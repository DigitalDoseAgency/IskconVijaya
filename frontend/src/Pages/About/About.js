import React, { useEffect } from "react";
import "./About.css";
import "@fontsource/source-sans-pro";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import MainBanner from "./components/MainBanner/MainBanner";
import img from "./assets/images/img.webp";
import Banner from "./components/Banner/Banner";
import List from "./components/List/List";

const About = () => {
  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Header />
      <div className="about-page md:mt-8">
        <MainBanner />
        <div className="d-flex justify-content-center p-4 ">
          <img loading="lazy" src={img} alt="About" className="about" />
        </div>
        <Banner />
        <List />
      </div>
      <Footer />
    </>
  );
};

export default About;
