import React from "react";

import barcode1 from "./../assets/barcode1.webp";
import barcode2 from "./../assets/barcode2.webp";

const AccountDetails = ({ donateLink }) => {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert("Copied to clipboard!");
    });
  };

  return (
    <div className="w-full py-8 px-5 bg-transparent">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {/* Box 1: Bank Transfer */}
        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
          <div className="text-center mb-5 pb-3 border-b border-gray-100">
            <h3 className="text-xl font-semibold text-amber-700 m-0">
              Donation Through Bank (NEFT/RTGS)
            </h3>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center py-2.5 border-b border-gray-50 relative pr-20 md:pr-0">
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <span className="text-base text-gray-600 font-medium">
                  Bank Name:
                </span>
                <span className="text-base text-amber-700 font-semibold font-mono">
                  HDFC Bank
                </span>
              </div>
              <button
                className="bg-amber-700 text-white border-none px-4 py-2 rounded text-sm font-medium cursor-pointer transition-all hover:bg-amber-800 whitespace-nowrap ml-2 absolute md:relative right-0 top-1/2 -translate-y-1/2 md:translate-y-0 min-w-[70px]"
                onClick={() => copyToClipboard("HDFC Bank")}
              >
                Copy
              </button>
            </div>

            <div className="flex justify-between items-center py-2.5 border-b border-gray-50 relative pr-20 md:pr-0">
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <span className="text-base text-gray-600 font-medium">
                  Account Name:
                </span>
                <span className="text-base text-amber-700 font-semibold font-mono">
                  ISKCON
                </span>
              </div>
              <button
                className="bg-amber-700 text-white border-none px-4 py-2 rounded text-sm font-medium cursor-pointer transition-all hover:bg-amber-800 whitespace-nowrap ml-2 absolute md:relative right-0 top-1/2 -translate-y-1/2 md:translate-y-0 min-w-[70px]"
                onClick={() => copyToClipboard("ISKCON")}
              >
                Copy
              </button>
            </div>

            <div className="flex justify-between items-center py-2.5 border-b border-gray-50 relative pr-20 md:pr-0">
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <span className="text-base text-gray-600 font-medium">
                  Account Number:
                </span>
                <span className="text-base text-amber-700 font-semibold font-mono break-all">
                  50100436709020
                </span>
              </div>
              <button
                className="bg-amber-700 text-white border-none px-4 py-2 rounded text-sm font-medium cursor-pointer transition-all hover:bg-amber-800 whitespace-nowrap ml-2 absolute md:relative right-0 top-1/2 -translate-y-1/2 md:translate-y-0 min-w-[70px]"
                onClick={() => copyToClipboard("50100436709020")}
              >
                Copy
              </button>
            </div>

            <div className="flex justify-between items-center py-2.5 border-b border-gray-50 relative pr-20 md:pr-0">
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <span className="text-base text-gray-600 font-medium">
                  IFSC Code:
                </span>
                <span className="text-base text-amber-700 font-semibold font-mono">
                  HDFC000568
                </span>
              </div>
              <button
                className="bg-amber-700 text-white border-none px-4 py-2 rounded text-sm font-medium cursor-pointer transition-all hover:bg-amber-800 whitespace-nowrap ml-2 absolute md:relative right-0 top-1/2 -translate-y-1/2 md:translate-y-0 min-w-[70px]"
                onClick={() => copyToClipboard("HDFC000568")}
              >
                Copy
              </button>
            </div>

            <div className="flex justify-between items-center py-2.5 relative pr-20 md:pr-0">
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <span className="text-base text-gray-600 font-medium">
                  Branch:
                </span>
                <span className="text-base text-amber-700 font-semibold font-mono">
                  ONE TOWN VIJAYAWADA
                </span>
              </div>
              <button
                className="bg-amber-700 text-white border-none px-4 py-2 rounded text-sm font-medium cursor-pointer transition-all hover:bg-amber-800 whitespace-nowrap ml-2 absolute md:relative right-0 top-1/2 -translate-y-1/2 md:translate-y-0 min-w-[70px]"
                onClick={() => copyToClipboard("ONE TOWN VIJAYAWADA")}
              >
                Copy
              </button>
            </div>
          </div>
        </div>

        {/* Box 2: QR Code 1 */}
        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
          <div className="text-center mb-5 pb-3 border-b border-gray-100">
            <h3 className="text-xl font-semibold text-amber-700 m-0">
              Donate using QR Code
            </h3>
          </div>
          <div className="flex flex-col items-center gap-4 mt-12 sm:mt-16 md:mt-20">
            <div className="w-44 h-44 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden border border-gray-200">
              <img
                src={barcode1}
                alt="QR Code for Donation"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-center flex flex-col gap-3 w-full">
              <p className="text-lg text-amber-700 font-semibold m-0">
                ISKCON Vijayawada
              </p>
              <button
                className="bg-amber-700 text-white border-none py-3 px-8 rounded-full text-base font-semibold cursor-pointer transition-all hover:bg-amber-800 w-full max-w-[200px] mx-auto"
                onClick={() => window.open(donateLink || undefined, "_blank")}
              >
                Donate now
              </button>
            </div>
          </div>
        </div>

        {/* Box 3: QR Code 2 with UPI */}
        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
          <div className="text-center mb-5 pb-3 border-b border-gray-100">
            <h3 className="text-xl font-semibold text-amber-700 m-0">
              Donate Through UPI
            </h3>
          </div>

          <div className="text-center text-sm text-gray-600 leading-relaxed py-2 px-2 bg-gray-50 rounded-md w-full mb-4">
            Scan the QR code to donate instantly
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="w-44 h-44 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden border border-gray-200">
              <img
                src={barcode2}
                alt="UPI QR Code"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-center relative my-2 w-full">
              <span className="bg-white px-3 text-gray-600 text-sm font-medium relative z-10">
                OR
              </span>
              <div className="absolute top-1/2 left-0 w-[45%] h-px bg-gray-200"></div>
              <div className="absolute top-1/2 right-0 w-[45%] h-px bg-gray-200"></div>
            </div>
            <div className="flex flex-col gap-2 w-full">
              <span className="text-base text-gray-600 font-medium text-center">
                UPI ID:
              </span>
              <div className="flex items-center justify-between bg-gray-50 py-2.5 px-3 rounded-md border border-gray-200">
                <p className="text-base text-amber-700  font-semibold font-mono break-all m-0">
                  ISCKONVIJAYAWADA@IDFCBANK
                </p>
                <button
                  className="bg-amber-700 text-white border-none px-4 py-2 rounded text-sm font-medium cursor-pointer transition-all hover:bg-amber-800 ml-2 whitespace-nowrap"
                  onClick={() => copyToClipboard("ISCKONVIJAYAWADA@IDFCBANK")}
                >
                  Copy
                </button>
              </div>{" "}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountDetails;
