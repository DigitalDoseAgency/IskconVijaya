import React from 'react';
import './GentleRequest.css'; // Make sure to create this CSS file

const GentleRequest = () => {
  return (
    <div className="gentle-request-simple">
      <div className="gentle-request-title">
        Gentle Request!
      </div>
      
      <p className="gentle-request-text">
        While donating via Bank/Paytm/UPI, please send us a screenshot along with your 
        address & PAN details on WhatsApp +91 9955685568 or email us at support@iskconvijayawada.org.
      </p>
      
      <p className="gentle-request-text">
        You may also call us on this number for queries.
      </p>
    </div>
  );
};

export default GentleRequest;
