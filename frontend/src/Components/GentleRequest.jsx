import React from "react";

const GentleRequest = () => {
  return (
    <div className="mx-4 md:mx-12 my-6 p-6 border-2 border-rose-400 shadow-md shadow-rose-100/40 rounded-lg">
      <div className="flex items-start">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-rose-600 mb-2">
            Gentle Request!
          </h3>
          <p className="text-gray-700 leading-relaxed text-sm m-0">
            While doing Paytm/UPI App Payments or Bank (NEFT/RTGS) please send
            us a screenshot along with complete address and PAN details on our
            contact details: WhatsApp{" "}
            <span className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer">
              +91-9955685568{" "}
            </span>
            Email:{" "}
            <span className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer">
              seva@iskconvijayawada.org{" "}
            </span>
            You may also call on the above number for other queries.
          </p>
        </div>
      </div>
    </div>
  );
};

export default GentleRequest;
