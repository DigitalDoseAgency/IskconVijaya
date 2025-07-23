import React from "react";
import dummy1 from "./SignificanceOfNarasimha/assets/dummy1.jpg";
import NarasimhaChaturdhashi from "./SignificanceOfNarasimha/assets/Narasimha Chaturdhashi.png";
import NityaSeva from "./NityaSevaBlog/assets/Nitya Seva.png";
import Ekadashi from "./EkadashiImportance/assets/Ekadashi.png";
import Radhayatra from "./SriJagannathRathYatra/assets/Radhayatra.png";
import { NavLink } from "react-router-dom";
import "./blogs.css";

const Blogs = () => {
  return (
    <div className="blogs-wrapper">
      <div className="blogs-header">
        <h2>Events</h2>
      </div>

      <section className="blogs-grid">
        <div className="blog-card">
          <div className="blog-img-container">
            <img src={NarasimhaChaturdhashi} alt="Narasimha Chaturdashi" />
          </div>
          <h3 className="blog-title">Significance of Narasimha Chaturdashi</h3>
          <p className="blog-desc">
            Each year, the Vaishnava community around the world reverently celebrates Narasimha Chaturdashi..
          </p>
          <NavLink to="/significance-of-narasimha">
            <button className="blog-read-btn">READ MORE</button>
          </NavLink>
        </div>

        <div className="blog-card">
          <div className="blog-img-container">
            <img src={NityaSeva} alt="Nitya Seva" />
          </div>
          <h3 className="blog-title">Nitya Seva</h3>
          <p className="blog-desc">
            Have you ever wondered how beautifully everything is organized during ISKCON Vijayawada temple festivals...
          </p>
          <NavLink to="/nitya-seva-blog">
            <button className="blog-read-btn">READ MORE</button>
          </NavLink>
        </div>

        <div className="blog-card">
          <div className="blog-img-container">
            <img src={Ekadashi} alt="Ekadashi" />
          </div>
          <h3 className="blog-title">Ekadashi Importance</h3>
          <p className="blog-desc">
            Every month, there is a special day known as Ekadashi that holds great importance for devotees of Lord Vishnu...
          </p>
          <NavLink to="/ekadashi-importance">
            <button className="blog-read-btn">READ MORE</button>
          </NavLink>
        </div>

        <div className="blog-card">
          <div className="blog-img-container">
            <img src={Radhayatra} alt="Rath Yatra" />
          </div>
          <h3 className="blog-title">Sri Jagannath Rath Yatra</h3>
          <p className="blog-desc">
            Vijayawada, located on the banks of the Krishna River, is a major cultural and commercial hub in Andhra Pradesh. Known for...
          </p>
          <NavLink to="/sri-jagannath-rath-yatra">
            <button className="blog-read-btn">READ MORE</button>
          </NavLink>
        </div>
      </section>
    </div>
  );
};

export default Blogs;
