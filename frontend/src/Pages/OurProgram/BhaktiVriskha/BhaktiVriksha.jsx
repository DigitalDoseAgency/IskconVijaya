import React, { useEffect } from "react";
import "./styles.css";
import Header from "../../../Components/Header/Header";
import Footer from "../../../Components/Footer/Footer";
import Page1 from "./page1/page1";
import Page3 from "./page3/page3";

function BhaktiVriksha() {
  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);
  return (
    <div>
      <Header />
      <Page1 />
      <Page3 />
      <Footer />
    </div>
  );
}

export default BhaktiVriksha;
