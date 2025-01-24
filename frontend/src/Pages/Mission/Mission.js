import React, { useEffect } from "react";
import "./Mission.css";
import "@fontsource/source-sans-pro";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import MainBanner from "./components/MainBanner/MainBanner";
import List from "./components/List/List";

const Mission = () => {
  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Header />
      <div className="mission-page md:mt-8">
        <MainBanner />
        <List />
      </div>
      <Footer />
    </>
  );
};

export default Mission;
