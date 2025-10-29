import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import "./EventDetails.css";

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/events/${id}`);
        setEvent(data);
        window.scrollTo(0, 0);
      } catch (error) {
        console.error("Error fetching event:", error);
      }
    };
    fetchEvent();
  }, [id]);

  if (!event) return <p>Loading...</p>;

  return (
    <>
      <Header />
      <div className="event-details-container">
        <h1 className="event-title">{event.title}</h1>

        {event.image && (
          <img
            src={event.image}
            alt={event.title}
            className="event-image"
          />
        )}

        {/* 👇 CHANGE THIS PART 👇 */}
        <div
          className="event-full-description"
          dangerouslySetInnerHTML={{ __html: event.fullDescription }}
        ></div>
        {/* 👆 This allows your rich HTML (h1, p, etc.) from CMS to render properly */}
      </div>
      <Footer />
    </>
  );
};

export default EventDetails;
