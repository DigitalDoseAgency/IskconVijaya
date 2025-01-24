import React from "react";
import "./heading.css";

export const Heading = () => {
  return (
    <>
      <div className="heading-upper">
        <div className="name">
          <div className="BHAKTI-SASHTRI">BHAKTI SASHTRI</div>
        </div>
      </div>
      <div className="label">
        <p className="bhakti-shastri">
          <span className="text-wrapper full-text">
            Bhakti Shastri Program at ISKCON Vijayawada:
            <br />{" "}
          </span>
          <span className="text-wrapper mobile-text">
            Program at ISKCON Vijayawada:
            <br />{" "}
          </span>
          <span className="span">Deepening Scriptural Knowledge</span>
        </p>
      </div>
    </>
  );
};
