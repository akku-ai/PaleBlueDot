import React from 'react';
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo1.jpg";
import { Disclaimer } from '../constants/Legalcontent';

function DisclaimerRender() {
 
         
  return (
   
    <div className="h-screen bg-gray-300 flex flex-col justify-between px-8 lg:px-40 py-12">
      <h1 className='font-700 text-3xl text-center pb-5'> Disclaimer</h1>
      <section   className="overflow-y-auto h-full bg-white rounded-lg shadow-lg p-6 lg:p-8"
    style={{ maxHeight: "calc(100vh - 24px)" }}>
  <Disclaimer/>
  </section>
</div>


     
  
  );
}

export default DisclaimerRender;
