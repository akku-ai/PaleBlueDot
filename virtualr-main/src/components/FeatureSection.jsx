import React from 'react';
import { useNavigate } from "react-router-dom";
import bd from "../assets/bd.jpeg";
import dci from "../assets/dci.jpeg";
import natwest from "../assets/natwest.png";
import iuk from "../assets/news3.jpg";
import rtc from "../assets/rtc.png";
import tedco from "../assets/tedco.jpeg";
import umi from "../assets/umi.png";
import { handleProductClick } from "../utils/navigation";


const FeatureSection = ({userName}) => {
   const navigate = useNavigate();

  return (
   <> 
   <div className="relative bg-[#003479] lg:h-[800px] py-12 px-4">
      <div className="text-center mb-8 md:mb-12">
        <h2 className="text-2xl md:text-4xl lg:text-5xl tracking-wide font-800 text-white max-w-4xl mx-auto">
        What Pale Blue Dot Offers
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {/* Feature Card 1 */}
        <div className="group h-64 w-full [perspective:1000px]">
          <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] bg-[#00C2CB]">
            <div className="flex justify-center items-center h-full p-4">
              <h1 className="text-white font-bold text-xl md:text-2xl tracking-wider text-center">
              Science based data for ESG metrics
              </h1>
            </div>
            <div className="absolute inset-0 h-full w-full rounded-xl bg-black/90 px-4 md:px-8 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <div className="flex min-h-full flex-col items-center justify-center">
                <p className="text-base md:text-lg">Pale Blue Dot provides real time access to KPIs across environment, social and governance metrics.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Card 2 */}
        <div className="group h-64 w-full [perspective:1000px]">
          <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] bg-[#00C2CB]">
            <div className="flex justify-center items-center h-full p-4">
              <h1 className="text-white font-bold text-xl md:text-2xl tracking-wider text-center">
              Scope 1, 2, & 3 Carbon Emission Calculator
              </h1>
            </div>
            <div className="absolute inset-0 h-full w-full rounded-xl bg-black/90 px-4 md:px-8 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <div className="flex min-h-full flex-col items-center justify-center">
                <p className="text-base md:text-lg">We offer a clear and structured approach to defining and reporting carbon emissions across Scope 1 , 2 & 3 categories.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Card 3 */}
        <div className="group h-64 w-full [perspective:1000px]">
          <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] bg-[#00C2CB]">
            <div className="flex justify-center items-center h-full p-4">
              <h1 className="text-white font-bold text-xl md:text-2xl tracking-wider text-center">
              Alignment with SDGs
              </h1>
            </div>
            <div className="absolute inset-0 h-full w-full rounded-xl bg-black/90 px-4 md:px-8 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <div className="flex min-h-full flex-col items-center justify-center">
                <p className="text-base md:text-lg">This platform enables users to seamlessly integrate SDGs in their sustainability reports.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Card 4 */}
        <div className="group h-64 w-full [perspective:1000px]">
          <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] bg-[#00C2CB]">
            <div className="flex justify-center items-center h-full p-4">
              <h1 className="text-white font-bold text-xl md:text-2xl tracking-wider text-center">
              Risk and Mitigation Strategy
              </h1>
            </div>
            <div className="absolute inset-0 h-full w-full rounded-xl bg-black/90 px-4 md:px-8 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <div className="flex min-h-full flex-col items-center justify-center">
                <p className="text-base md:text-lg">Pale Blue Dot allows companies to see the risks associated with their strategic chemicals, materials or products, with the help of AI.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Card 5 */}
        <div className="group h-64 w-full [perspective:1000px]">
          <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] bg-[#00C2CB]">
            <div className="flex justify-center items-center h-full p-4">
              <h1 className="text-white font-bold text-xl md:text-2xl tracking-wider text-center">
              Goal Setting and Monitoring
              </h1>
            </div>
            <div className="absolute inset-0 h-full w-full rounded-xl bg-black/90 px-4 md:px-8 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <div className="flex min-h-full flex-col items-center justify-center">
                <p className="text-base md:text-lg">The Pale Blue Dot dashboard allows users to set realistic Net Zero goals and monitor it over time.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Card 6 */}
        <div className="group h-64 w-full [perspective:1000px]">
          <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] bg-[#00C2CB]">
            <div className="flex justify-center items-center h-full p-4">
              <h1 className="text-white font-bold text-xl md:text-2xl tracking-wider text-center">
              ESG Strategy Report
              </h1>
            </div>
            <div className="absolute inset-0 h-full w-full rounded-xl bg-black/90 px-4 md:px-8 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <div className="flex min-h-full flex-col items-center justify-center">
                <p className="text-base md:text-lg">Pale Blue Dot is a reporting software which generates customisable and presentable reports for your stakeholders.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='h-20  flex justify-center items-end'>
      <button
           onClick={() => handleProductClick(navigate, userName, "/services", "target-section")}
            className="bg-[#00C2CB] text-white py-2 px-16 rounded-3xl font-700 "
          >
            GET STARTED
          </button>
      </div>
    </div>
    <div className="bg-gradient-to-b from-[#00c2cb] to-[#003479] py-10 flex flex-col items-center text-center text-white">
  {/* Title and Subtitle */}
  <h2 className="text-2xl md:text-4xl lg:text-5xl tracking-wide font-800 text-white max-w-4xl pb-6">
    Supported By
  </h2>
  <br />
  <p className="text-white text-lg md:text-xl font-700 text-center md:text-justify pb-5">
    Pale Blue Dot has been built under the guidance of and in partnerships with some amazing organisations. See who they are.
  </p>

  {/* 🔹 Keep All Logos in One Line Until Necessary */}
  <div className="flex flex-wrap justify-center gap-6 mt-6 w-full px-6">
    <div className="flex flex-col items-center text-center ">
      <img src={bd} alt="Business Durham" className="w-full max-w-[120px] md:max-w-[150px] rounded-lg" />
      <p className="text-sm md:text-base font-bold p-2">Business Durham</p>
    </div>
    <div className="flex flex-col items-center text-center">
      <img src={umi} alt="UMI" className="w-full max-w-[120px] md:max-w-[150px] rounded-lg" />
      <p className="text-sm md:text-base font-bold p-2">UMI</p>
    </div>
    <div className="flex flex-col items-center text-center">
      <img src={dci} alt="Durham City Incubator" className="w-full max-w-[120px] md:max-w-[150px] rounded-lg" />
      <p className="text-sm md:text-base font-bold p-2">Durham City Incubator</p>
    </div>
    <div className="flex flex-col items-center text-center">
      <img src={rtc} alt="RTC North" className="w-full max-w-[120px] md:max-w-[150px] rounded-lg" />
      <p className="text-sm md:text-base font-bold p-2">RTC North</p>
    </div>
    <div className="flex flex-col items-center text-center">
      <img src={natwest} alt="Natwest Accelerator" className="w-full max-w-[120px] md:max-w-[150px] rounded-lg" />
      <p className="text-sm md:text-base font-bold p-2">Natwest Accelerator</p>
    </div>
    <div className="flex flex-col items-center text-center">
      <img src={tedco} alt="TEDCO Business Support" className="w-full max-w-[120px] md:max-w-[150px] rounded-lg" />
      <p className="text-sm md:text-base font-bold p-2">TEDCO Business Support</p>
    </div>
    <div className="flex flex-col items-center text-center">
      <img src={iuk} alt="Innovate UK" className="w-full max-w-[120px] md:max-w-[150px] rounded-lg" />
      <p className="text-sm md:text-base font-bold p-2">Innovate UK</p>
    </div>
  </div>
</div>






    </>
  );
};

export default FeatureSection;
