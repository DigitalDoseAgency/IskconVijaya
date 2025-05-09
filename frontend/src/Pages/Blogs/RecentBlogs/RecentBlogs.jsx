import React from 'react';
// Make sure this path is correct based on your project structure
import dummy1 from '../SignificanceOfNarasimha/assets/dummy1.jpg';
import { NavLink } from "react-router-dom";
import './recentBlogs.css';

const RecentBlogs = () => {
    return (
        <div id="recent-sidebar-container"> {/* Main container for the sidebar */}
            <h1 className='recent-events'>Recent Events</h1>
            <div id="recent-card-grid"> {/* Grid container for the recent blog cards */}
                <div className="recent-card">
                    <img src={dummy1} alt="Significance of Narasimha Chaturdashi" />
                    <h3>Significance-of-Narasimha Chaturdashi</h3>
                    <p>Each year, the Vaishnava community around the world reverently celebrates Narasimha Chaturdashi, also known as Lord Narasimha Jayanti, the divine appearance day of Lord Narasimhadeva......</p>
                    <NavLink to="/significance-of-narasimha" className="no-underline">
                        <button className="read-more-btn">READ MORE</button>
                    </NavLink>
                </div>

                <div className="recent-card">
                    <img src={dummy1} alt="Nitya Seva Festival" />
                    <h3>Nitya Seva</h3>
                    <p>Have you ever wondered how beautifully everything is organized during ISKCON Vijayawada temple festivals—be it the altar decoration seva, preparation of prasadam, spiritual lectures......</p>
                    <NavLink to="/nitya-seva-blog" className="no-underline">
                        <button className="read-more-btn">READ MORE</button>
                    </NavLink>
                </div>

                <div className="recent-card">
                    <img src={dummy1} alt="Ekadashi Importance Festival" />
                    <h3>Ekadashi Importance</h3>
                    <p>Every month, there is a special day known as Ekadashi that holds great importance for devotees of Lord Vishnu. Ekadashi, the 11th lunar day (both of the waxing Amavasya and waning Pournami moon phases......</p>
                    <NavLink to="/ekadashi-importance" className="no-underline">
                        <button className="read-more-btn">READ MORE</button>
                    </NavLink>
                </div>
                <div className="recent-card">
                    <img src={dummy1} alt="Ekadashi Importance Festival" />
                    <h3>Ekadashi Importance</h3>
                    <p>Every month, there is a special day known as Ekadashi that holds great importance for devotees of Lord Vishnu. Ekadashi, the 11th lunar day (both of the waxing Amavasya and waning Pournami moon phases......</p>
                    <NavLink to="/ekadashi-importance" className="no-underline">
                        <button className="read-more-btn">READ MORE</button>
                    </NavLink>
                </div>
                <div className="recent-card">
                    <img src={dummy1} alt="Ekadashi Importance Festival" />
                    <h3>Ekadashi Importance</h3>
                    <p>Every month, there is a special day known as Ekadashi that holds great importance for devotees of Lord Vishnu. Ekadashi, the 11th lunar day (both of the waxing Amavasya and waning Pournami moon phases......</p>
                    <NavLink to="/ekadashi-importance" className="no-underline">
                        <button className="read-more-btn">READ MORE</button>
                    </NavLink>
                </div>
            </div>
        </div>
    );
};

export default RecentBlogs;