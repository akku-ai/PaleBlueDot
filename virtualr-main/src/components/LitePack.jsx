import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import pack from "../assets/pack.jpg";
import pack1 from "../assets/pack1.jpg";
import logo1 from "../assets/Blue2.png";
import logo from "../assets/logo2.jpg";
import { CombinedLegalContent } from "../constants/Legalcontent";

function LitePack({userName}) {
  const [currentStep, setCurrentStep] = useState("litePack"); // Track the current section
  const navigate = useNavigate();
  const [accepted, setAccepted] = useState(false);

  const handleNextStep =   (path) => {
    // Check if the user is logged in
    if (!userName) {
      navigate("/login"); //  redirect to login
    } else {
     setCurrentStep("legal"); // Navigate to the product page
    }
  };

  const handleContinue = () => {
    if (accepted) {
      navigate("/lite");
    }
  };

  // Navigate to the specified path
  const handleStep = (path) => {
    navigate(path);
  };
  return (
    <div>
      {currentStep === "litePack" && (
        <div>
          {/* Lite Pack Section */}
          <div className="bg-[#003479] lg:h-[calc(100vh-80px)] flex flex-col items-center justify-center">
            {/* Header Section */}
            <div className="h-[15%] w-full flex items-center justify-center pt-9">
              <div className="flex flex-row  items-center justify-center  space-x-2">
                <img
                  className="h-16 lg:h-20 object-contain"
                  src={logo1}
                  alt="Logo"
                />
                <h1 className="text-white font-extrabold text-3xl lg:text-4xl mb-3">
                  Lite Pack
                </h1>
              </div>
            </div>

            {/* Main Content */}
            <div className="h-[85%] w-full flex items-center justify-center max-w-7xl mx-auto pb-5">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pl-7">
                {/* Left Section */}

                <div className="  lg:col-span-3 space-y-6 flex flex-col">
                  <div>
                    <h2 className="text-white font-700 text-3xl uppercase ">
                      Carbon Emission Calculation
                    </h2>
                    <p className="text-white text-sm leading-tight tracking-tight mt-7">
                      This scope will include only one CO2 emission calculation
                      from Scope 1 or Scope 2 emission calculator.
                      <span className="mt-4 block mb-8">
                        Only one metric for the Social and Governance section is
                        in the report.
                      </span>
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <img
                      className="shadow-lg "
                      src={pack1}
                      alt="Carbon Emission"
                    />
                  </div>
                </div>

                {/* Center Section */}
                <div className=" lg:col-span-6 sm:w-screen  md:w-auto flex flex-col items-center justify-center space-y-3 md:px-9 md:pl-16">
                  <div>
                    <img
                      className=" shadow-lg w-[90%] max-w-lg h-auto "
                      src={pack}
                      alt="Risk Mitigation"
                    />
                  </div>
                  <div>
                    <h2 className="text-white font-700 text-3xl uppercase text-left">
                      Risk, Mitigation & Reporting
                    </h2>
                    <ul className="text-white text-sm leading-snug space-y-3 mt-4 ">
                      <li>
                        This scope covers generic chemical and material risk and
                        mitigation strategies in the report.
                      </li>
                      <li>
                        Since this is the starter version, the goal setting can
                        be chosen only for the immediate future.
                      </li>
                      <li>
                        This version of the report includes your aligned UN’s
                        Sustainable Development Goals (SDGs).
                      </li>
                      <li>
                        After entering all the relevant information, you get a
                        short report that is ready to be downloaded.
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Right Section */}
                <div className="lg:col-span-3 flex flex-col items-center justify-start text-white text-center">
                  <div>
                    <h2 className="font-bold text-3xl uppercase text-left">
                      Pricing
                    </h2>
                    <p className="text-sm text-white tracking-tight mt-8 text-justify pr-7">
                      This version of the report is available for download at
                      just the price of £99. At just a small price,
                      you get the taster version of the report that is fully
                      shareable and ready to present, and lets you get started
                      on your sustainability journey.
                    </p>
                  </div>
                  <div>
                    <div className=" pr-9 mt-10">
                      <div className="flex flex-row items-end mb-7">
                        <div className="text-5xl font-bold">£99</div>
                        <p className="text-sm font-semibold">
                          per downloaded report
                        </p>
                      </div>
                      <button
                        className="bg-[#00C2CB] text-white py-3 px-16 rounded-full text-lg font-bold hover:bg-[#009BA0]"
                        onClick={() => handleNextStep("legal")}
                      >
                        GET STARTED
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* legal and Conditions Section */}
      {currentStep === "legal" && (
        <div className="bg-gray-200 text-black lg:min-h-[calc(100vh-20px)]">
          <div className="  flex flex-col justify-between px-8 lg:px-40 py-6 ">
            <div className="flex justify-center items-center">
              <h1 className=" font-700 uppercase text-2xl ">
                Terms and Conditions
              </h1>
              <img
                className="h-12 lg:h-16 object-contain"
                src={logo}
                alt="Logo"
              />
            </div>

            {/*Scroll Content Section */}
            <div className=" border-2 border-[#003479] rounded-lg mt-6">
                <div className="space-y-6">
                <section className="overflow-y-auto h-full bg-white rounded-lg shadow-lg p-6 lg:p-8" style={{ maxHeight: "calc(100vh - 350px)" }}>
                  <CombinedLegalContent/>
                  </section>
                </div>
              
            </div>

            {/* Acceptance Checkbox */}
            <div className="flex lg:flex-row flex-col lg:gap-56 py-8">
            <div className="form-control mt-6">
              <label className="label cursor-pointer justify-start gap-3">
                <input
                  type="checkbox"
                  className="checkbox checkbox-primary"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                />
                <span className="label-text text-lg">
                  I have read and accept all terms, conditions, and policies.
                </span>
              </label>
            </div>

            {/* Continue Button */}
            
            <button
              onClick={handleContinue}
              disabled={!accepted}
              className={`btn btn-primary md:w-1/3 sm:w-full  rounded-full my-6 ${
                accepted
                  ? "bg-[#00C2CB] hover:bg-[#009BA0] text-white"
                  : "btn-disabled"
              }`}
            >
              Continue
            </button>
              </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LitePack;
