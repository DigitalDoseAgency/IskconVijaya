import React, { useEffect } from "react";
import "./style.css";
import gita1 from "./assets/gita1.png";
import gita2 from "./assets/gita2.png";
import mobPage from "./assets/mob-page.jpg";
import Header from "../../../Components/Header/Header";
import Footer from "../../../Components/Footer/Footer";

function GitaForYou() {
  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className=" w-full">
      <Header />
      <div className="desktop w-full md:mt-8">
        <img src={gita1} alt="" />
        <img src={gita2} alt="" />
      </div>

      <div className="mobile w-full">
        {/* <div className="mobile w-full">
        <img src={mobPage} alt="" />
      </div> */}
        <Footer />
      </div>
    </div>
  );
}

export default GitaForYou;
