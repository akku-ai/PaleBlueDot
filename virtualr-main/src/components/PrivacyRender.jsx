import React from 'react';
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo1.jpg";
import { Privacy } from '../constants/Legalcontent';

function PrivacyRender() {
  

  return (
    <div className="h-screen bg-gray-300 flex flex-col justify-between px-8 lg:px-40 py-12">
      <h1 className='font-700 text-3xl text-center pb-5'> Privacy Policy</h1>
     <section className="overflow-y-auto h-full bg-grey rounded-lg shadow-lg p-6 lg:p-8 bg-white" style={{ maxHeight: "calc(100vh - 140px)" }}>
     <Privacy/>
     </section>
    </div>
  );
}

export default PrivacyRender;
