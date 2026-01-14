import React from "react";
import h1 from "../assets/half1.svg";
import h2 from "../assets/half2.svg";

const Auto = () => {
  return (
    <div className="bg-[#003479]  h-auto md:h-[768px] flex flex-col py-8 md:py-0">
      {/* Header Section */}
      <div className="w-full h-auto md:h-2/6 flex justify-center items-center px-4 md:px-0 mb-8 md:mb-0">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-700 bg-white p-2 sm:p-3 px-4 sm:px-5 md:px-7 border-black rounded-full text-center">
          HOW DO WE DO IT?
        </h1>
      </div>

      {/* Images Section */}
      <div className="w-full h-auto md:h-4/6 flex flex-col md:flex-row px-4 sm:px-8 md:px-20 space-y-8 md:space-y-0 md:pt-10">
        <div className="w-full md:w-1/2 flex justify-center md:justify-start ">
          <img
            src={h1}
            className="w-full max-w-[300px] sm:max-w-[400px] md:max-w-none md:h-[48%] object-contain"
            alt="First half"
          />
        </div>
        <div className="w-full md:w-1/2 flex justify-center md:justify-start">
          <img
            src={h2}
            className="w-full max-w-[300px] sm:max-w-[400px] md:max-w-none md:h-[48%] object-contain"
            alt="Second half"
          />
        </div>
      </div>
    </div>
  );
};

export default Auto;
