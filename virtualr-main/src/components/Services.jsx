import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import riImg from "../assets/globe.jpeg";
import riverImg from "../assets/hands.png";
import pic1 from "../assets/Picture3.png";
import pic2 from "../assets/Picture1.png";
import pic3 from "../assets/Picture2.png";
import Wlogo from "../assets/Blue2.png";
import { handleProductClick } from "../utils/navigation"; 
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const Services = ({ userName }) => {
  const navigate = useNavigate();
  const [alertVisible, setAlertVisible] = useState(false); // State for alert visibility

  const location = useLocation();

  useEffect(() => {
    // Scroll to the target section after rendering
    if (location.state?.scrollTo) {
      const targetElement = document.getElementById(location.state.scrollTo);
      if (targetElement) {
        setTimeout(() => {
          targetElement.scrollIntoView({ behavior: "smooth" });
        }, 100); // Small delay to ensure the component has finished rendering
      }
    }
  }, [location.state]);

  const handleProductnav = (path) => {
    // Check if the user is logged in
    if (!userName) {
      navigate("/login"); //  redirect to login
    } else {
      navigate(path); // Navigate to the product page
    }
  };

  const Navigate = (path) => {
    navigate(path);
  }

  return (
    <div className="relative">
      <div className="bg-[#00C2CB] xl:h-[700px] 2xl:h-[768px] flex flex-col lg:flex-row">
      {/* Left Section */}
      <div className="w-full lg:w-1/2 p-6  md:p-12  lg:px-20   xl:px-40 ">
        <div className="flex flex-col justify-center items-start h-full text-left max-w-2xl mx-auto lg:ml-auto lg:mr-0 space-y-8 md:space-y-12 lg:space-y-16">
          <h1 className="text-white text-xl sm:text-2xl lg:text-3xl font-800">
            Empowering the Chemical and Advanced Materials industry to lead
            sustainability reporting,
            <span className="block mt-4 lg:mt-6 text-white text-lg sm:text-xl lg:text-2xl">
              With Pale Blue Dot.
            </span>
          </h1>
          <button className="bg-[#003479] text-white py-2 px-8 md:px-12 lg:px-16 rounded-3xl uppercase font-bold hover:bg-[#002a61] transition-colors"
             onClick={() => handleProductClick(navigate, userName, "/services", "target-section")}>
            Get started
          </button>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-1/2  lg:h-full ">
        <img
          src={riImg}
          alt="River"
          className=" h-[500px] lg:h-full w-full object-cover"
        />
      </div>
    </div>

      <div id="feature-info"  className="bg-[#003479] xl:h-[700px] 2xl:h-[768px] text-center pt-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 md:mb-8 p-4 sm:p-5 md:p-6 text-white">
          Why Choose Pale Blue Dot
        </h2>
        <div className="grid grid-cols-1  md:grid-cols-3 gap-8 sm:gap-12 md:gap-20  px-4 sm:px-12 md:px-10 lg:px-20 py-5">
          <div className="flex flex-col text-white items-center space-y-4 sm:space-y-6 md:space-y-8">
            <img
              src={pic1}
              alt="Click"
              className="h-24 sm:h-28 md:h-1/3 w-24 sm:w-32 md:w-36"
            />
            <div className="flex flex-row items-center">
              <img
                src={Wlogo}
                alt="BP"
                className="w-6 sm:w-7 md:w-8 h-10 sm:h-11 md:h-12 pt-1 mr-2"
              />
              <h1 className="text-xl sm:text-2xl font-semibold">EASY</h1>
            </div>
            <ul className="text-base sm:text-lg md:text-xl list-disc text-left leading-6 sm:leading-7">
              <li> Simplified reporting</li>
              <li>No information overload</li>
              <li>Chemical sector specific</li>
              <li>Transparent process</li>
              <li>
                Guided approach to data <br />
                collection
              </li>
            </ul>
          </div>
          <div className="flex flex-col text-white items-center space-y-4 sm:space-y-6 md:space-y-8">
            <img
              src={pic2}
              alt="BP"
              className="h-24 sm:h-28 md:h-1/3 w-36 sm:w-44 md:w-56"
            />
            <div className="flex flex-row items-center">
              <img
                src={Wlogo}
                alt="BP"
                className="w-6 sm:w-7 md:w-8 h-10 sm:h-11 md:h-12 pt-1 mr-2"
              />
              <h1 className="text-lg sm:text-2xl font-semibold">AFFORDABLE</h1>
            </div>
            <ul className="text-base sm:text-lg md:text-xl list-disc text-left leading-6 sm:leading-7">
              <li>   1/20th of the cost, compared to <br/> any other platform</li>
              <li>Transparent pricing</li>
              <li>No hidden variables</li>
              <li>Choose the plan that works for you</li>
            
            </ul>
          </div>
          <div className="flex flex-col text-white items-center space-y-4 sm:space-y-6 md:space-y-8">
            <img
              src={pic3}
              alt="BP"
              className="h-24 sm:h-28 md:h-1/3 w-32 sm:w-38 md:w-44"
            />
            <div className="flex flex-row items-center pr-10 ">
              <img
                src={Wlogo}
                alt="BP"
                className="w-6 sm:w-7 md:w-8 h-10 sm:h-11 md:h-12 pt-1 mr-2"
              />
              <h1 className="text-lg sm:text-2xl font-semibold ">FAST</h1>
            </div>
            <ul className="text-base sm:text-lg md:text-xl list-disc text-left leading-6 sm:leading-7">
              <li>AI Powered reporting</li>
              <li>Comprehensive report in minutes</li>
              <li>Shareable report, with minimum input</li>
              <li>No consultants or demo calls, just simplified reporting</li>
              
            </ul>
          </div>
        </div>
      </div>

      <div id="target-section" className="text-center pt-14 bg-[#00C2CB] xl:h-[700px] 2xl:h-[768px] px-4 md:px-0">
        <h2 className="text-3xl md:text-4xl font-bold pb-16 text-black tracking-tight px-4">
          Choose your Sustainability and ESG Solution
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10 px-4 md:px-16 ">
      {/* LITE PACK */}
      <div className="service-box bg-[#003479] text-white shadow-lg transition-shadow h-[350px] md:h-[500px] flex flex-col">
        <div className="h-[40%] p-4 md:p-6 flex flex-col items-center justify-center">
          <div className="flex flex-row items-center justify-center mb-2">
            <img
              src={Wlogo}
              alt="BP"
              className="w-6 sm:w-7 md:w-8 h-10 sm:h-11 md:h-12 pt-1 mr-1"
            />
            <h1 className="text-xl sm:text-2xl font-800">LITE PACK</h1>
          </div>
          <h4 className="text-lg md:text-xl font-700 text-center">
            Start Your Sustainability Journey
          </h4>
        </div>
        <div className="h-[15%] min-h-[80px] border-t-2 border-b-2 border-white flex justify-center items-center px-2 md:px-4">
          <p className="text-base md:text-lg font-500 text-center leading-tight md:leading-normal">
            Perfect for small teams looking to get started with essential features.
          </p>
        </div>
        <div className="flex-1 flex justify-center items-end pb-10">
          <div className="w-[90%] md:w-[70%]">
            <button
              className="text-black rounded-3xl font-800 py-2 px-4 bg-[#00C2CB] shadow-md hover:scale-105 w-full text-center cursor-pointer transition-transform"
              onClick={() => Navigate("/litepack")}
            >
              GET STARTED
            </button>
          </div>
        </div>
      </div>

      {/* GROWTH PACK */}
      <div className="service-box bg-[#003479] text-white shadow-lg transition-shadow h-full md:h-[500px] flex flex-col">
        <div className="h-[40%] p-4 md:p-6 flex flex-col items-center justify-center">
          <div className="flex flex-row items-center justify-center mb-2">
            <img
              src={Wlogo}
              alt="BP"
              className="w-6 sm:w-7 md:w-8 h-10 sm:h-11 md:h-12 pt-1 mr-1"
            />
            <h1 className="text-xl sm:text-2xl font-800">GROWTH PACK</h1>
          </div>
          <h4 className="text-lg md:text-xl font-700 text-center">
            Set Your Sustainability Journey
          </h4>
        </div>
        <div className="h-[15%] min-h-[80px] border-t-2 border-b-2 border-white flex justify-center items-center px-2 md:px-4">
          <p className="text-base md:text-lg font-500 text-center leading-tight md:leading-normal">
            Designed for businesses scaling up, covering more features and data.
          </p>
        </div>
        <div className="flex-1 flex justify-center items-end pb-10">
          <div className="w-[90%] md:w-[70%]">
            <button
              className="text-black rounded-3xl font-800 py-2 px-4 bg-[#00C2CB] shadow-md hover:scale-105 w-full text-center cursor-pointer transition-transform"
              onClick={() => Navigate("/growthpack")}
            >
              GET STARTED
            </button>
          </div>
        </div>
      </div>

      {/* MASTER PACK */}
      <div className="service-box bg-[#003479] text-white shadow-lg transition-shadow h-full md:h-[500px] flex flex-col">
        <div className="h-[40%] p-4 md:p-6 flex flex-col items-center justify-center">
          <div className="flex flex-row items-center justify-center mb-2">
            <img
              src={Wlogo}
              alt="BP"
              className="w-6 sm:w-7 md:w-8 h-10 sm:h-11 md:h-12 pt-1 mr-1"
            />
            <h1 className="text-xl sm:text-2xl font-800">MASTER PACK</h1>
          </div>
          <h4 className="text-lg md:text-xl font-700 text-center tracking-tight">
            Showcase Your Sustainability Journey
          </h4>
        </div>
        <div className="h-[15%] min-h-[80px] border-t-2 border-b-2 border-white flex justify-center items-center px-2 md:px-4">
          <p className="text-base md:text-lg font-500 text-center leading-tight md:leading-tight ">
            The complete solution with comprehensive metrics, advanced features and detailed reporting.
          </p>
        </div>
        <div className="flex-1 flex justify-center items-end pb-10">
          <div className="w-[90%] md:w-[70%]">
            <button
              className="text-black rounded-3xl font-800 py-2 px-4 bg-[#00C2CB] shadow-md hover:scale-105 w-full text-center cursor-pointer transition-transform"
              onClick={() => Navigate("/masterpack")}
            >
              GET STARTED
            </button>
          </div>
        </div>
      </div>
    </div>
      </div>


      
    </div>
  );
};

export default Services;
