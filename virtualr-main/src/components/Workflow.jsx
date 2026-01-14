import React from 'react';
import tri from "../assets/triangle.svg";
import quote from "../assets/quote.svg";
import up from "../assets/upquote.png";
import down from "../assets/downquote.png";

const Workflow = () => {
  return (
    <section>
      {/* First Section */}
      <div className="flex flex-col md:flex-row md:h-[768px]">
        {/* Left Div */}
        <div className="w-full md:w-1/2 bg-[#003479] flex flex-col items-center justify-center py-10 md:py-0">
          <div className="text-white px-6 sm:px-12 md:px-16 lg:px-28 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 md:mb-8">
              Why do you need it?
            </h2>
            <ul className="text-lg sm:text-xl lg:text-2xl list-disc list-outside space-y-3 md:space-y-1 lg:leading-10 ml-5">
              <li>To quantify your sustainability initiatives.</li>
              <li>
                To maintain competitive advantage over incoming compliance regulations.
              </li>
              <li className="leading-tight lg:leading-10">
                To strengthen your business proposals/grant applications/investor plans.
              </li>
            </ul>
          </div>
        </div>

        {/* Right Div */}
        <div className="bg-[#003479] p-4 sm:p-6 md:p-8 lg:p-10 w-full md:w-1/2 min-h-[300px] md:min-h-0 flex justify-center items-center relative">
          <img
            src={quote}
            alt="Quote image"
            className="w-[95%] sm:w-[90%] md:w-[85%] lg:w-[80%] object-contain"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[85%] sm:w-[80%] md:w-[70%] lg:w-[60%] px-4">
              <p className="text-white text-sm sm:text-base md:text-lg lg:text-xl text-center tracking-wider">
                Chemical players with low-carbon product portfolios or markets supporting sustainability have significantly outperformed sustainability laggards, more than double the rate.
                <span className="block font-700 text-sm sm:text-base lg:text-xl mt-2">
                  -McKinsey report, 9 Aug 2023
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Second Section */}
      <div className="lg:h-[768px] bg-[#00C2CB] flex flex-col lg:flex-row">
        {/* Text Content */}
        <div className="w-full lg:w-5/12 text-white flex flex-col justify-center px-6 sm:px-12 lg:pl-40 py-10 lg:py-0">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 lg:mb-7">
            What exactly is sustainability reporting?
          </h2>
          <ul className="text-lg sm:text-xl lg:text-xl list-disc list-outside space-y-3 lg:space-y-1 font-700 ml-5">
            <li>
              It is a way to measure the impact of companies on the environment and community.
            </li>
            <li>
              ESG is a framework used to evaluate sustainability and ethical impact of a company
            </li>
            <li>
              We use the ESG framework for reporting because it is science based & data led.
            </li>
          </ul>
        </div>

        {/* Image Content */}
        <div className="w-full lg:w-7/12 flex justify-center lg:justify-start items-center py-10 lg:py-0">
          <img 
            className="h-auto w-[90%] sm:w-[85%] lg:w-4/5" 
            src={tri} 
            alt="triangle" 
          />
        </div>
      </div>
    </section>
  );
};

export default Workflow;