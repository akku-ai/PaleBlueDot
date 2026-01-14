import React, { useState,useEffect } from 'react';
import Smg from "../assets/E.jpg";


function GovernanceMaster({ form, handleChange ,activeTab}) {
   const [currentTab, setCurrentTab] = useState(activeTab |"environment");
    const [activeQuestion, setActiveQuestion] = useState(null);
  
    useEffect(() => {
         if (activeTab) {
           setCurrentTab(activeTab); // Automatically switch to the passed tab
         }
       }, [activeTab]);

       // Calculate progress based on the condition of filled input values
  const isregulatoryComplete =
  form.enterValue31 && form.enterValue32 && form.enterValue37  && form.enterValue38
 const isBoardComplete = form.enterValue33 && form.enterValue34 && form.enterValue41  && form.enterValue42 
 const isExecutiveComplete =
 form.enterValue35 && form.enterValue36 && form.enterValue43  && form.enterValue44
 const isGovernanceComplete =
 form.enterValue39 && form.enterValue40 
 const progressPercentage = isregulatoryComplete
  ? isBoardComplete
    ? isExecutiveComplete
    ? isGovernanceComplete
      ? 100
      :75
      : 50
    : 25
  : 0;
  

  return (
    <div  key="step-4" className="space-y-4 ">
      <h1 className="text-4xl font-semibold text-white">Governance</h1>
      <p>Governance focuses on the policies, practices, and structures a company uses to address GHG emissions and integrate sustainability into its decision-making.</p>

      {/* Tabs Navigation */}

      {/* Tabs Content */}
      {currentTab === 'regulatory' && (
        <div>
            <h2 className="text-2xl font-semibold text-white">Regulatory Compliance & Litigation</h2>
           <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue31")} onBlur={() => setActiveQuestion(null)} >
          <label htmlFor="enterValue31" className="block text-white font-medium">
      Do you have Whistleblower practices followed in your organisation?
    </label>
    <select
      name="enterValue31"
      value={form.enterValue31 || ""}
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    >
       <option value=""></option>
       <option value="Yes">Yes</option>
       <option value="No">No</option>
      </select>
      </div>
      <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue32")} onBlur={() => setActiveQuestion(null)} >
    <label htmlFor="enterValue32" className="block text-white font-medium">
    Do you have any training program designed for your organisation workers?
    </label>
    <select
      name="enterValue32"
      value={form.enterValue32 || ""}
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    >
       <option value=""></option>
       <option value="Yes">Yes</option>
       <option value="No">No</option>
      </select>
      </div>
      <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue37")} onBlur={() => setActiveQuestion(null)} >
      <label htmlFor="enterValue37" className="block text-white font-medium">
    What percentage of employees and suppliers have completed anti-corruption training?
    </label>
    <input
      type="text"
      name="enterValue37"
      value={form.enterValue37 || ""}
      placeholder="Enter percentage of employees and suppliers trained"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue38")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue38" className="block text-white font-medium">
     How often is anti-corruption training refreshed?
    </label>
    <textarea
      type="text"
      name="enterValue38"
      value={form.enterValue38 || ""}
      placeholder="Enter frequency (e.g., annually, biannually)"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>


        </div>
      )}
      {currentTab === 'board' && (
        <div>
           <h2 className="text-2xl font-semibold text-white">Board Composition & Independence</h2>
            <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue33")} onBlur={() => setActiveQuestion(null)} >
           <label htmlFor="enterValue33" className="block text-white font-medium">
    What percentage of the board members are independent directors?
    </label>
    <input
      type="text"
      name="enterValue33"
      value={form.enterValue33 || ""}
      placeholder="Enter percentage of independent directors"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue34")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue34" className="block text-white font-medium">
     What is the average tenure of board members?
    </label>
    <input
      type="text"
      name="enterValue34"
      value={form.enterValue34 || ""}
      placeholder="Enter average tenure in years"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue41")} onBlur={() => setActiveQuestion(null)} >
      <label htmlFor="enterValue41" className="block text-white font-medium">
    What mechanisms are in place to protect minority shareholder rights?
    </label>
    <textarea
      type="text"
      name="enterValue41"
      value={form.enterValue41 || ""}
      placeholder="Describe mechanisms for shareholder rights protection"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue42")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue42" className="block text-white font-medium">
     How many shareholders participated in the most recent AGM voting process?
    </label>
    <input
      type="text"
      name="enterValue42"
      value={form.enterValue42 || ""}
      placeholder="Enter the number of shareholders who participated"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>


        </div>
      )}
       {currentTab === 'executive' && (
        <div>
          <h2 className="text-2xl font-semibold text-white"> Executive Compensation</h2>
            <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue35")} onBlur={() => setActiveQuestion(null)} >
         <label htmlFor="enterValue35" className="block text-white font-medium">
    What percentage of executive compensation is performance-based?
    </label>
    <input
      type="text"
      name="enterValue35"
      value={form.enterValue35 || ""}
      placeholder="Enter percentage of performance-based compensation"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue36")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue36" className="block text-white font-medium">
     What measures are taken to align executive pay with the company’s long-term performance?
    </label>
    <textarea
      type="text"
      name="enterValue36"
      value={form.enterValue36 || ""}
      placeholder="Describe measures aligning executive pay with long-term goals"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue43")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue43" className="block text-white font-medium">
    What was the impact of the data breaches (e.g., affected individuals or systems)?
    </label>
    <textarea
      type="text"
      name="enterValue43"
      value={form.enterValue43 || ""}
      placeholder="Describe the impact of data breaches"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue44")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue44" className="block text-white font-medium">
     How much has the organization invested in cybersecurity measures?
    </label>
    <textarea
      type="text"
      name="enterValue44"
      value={form.enterValue44 || ""}
      placeholder="Enter total investment in cybersecurity (e.g., $ amount)"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>


        </div>
      )}
       {currentTab === 'governance' && (
        <div>
           <h2 className="text-2xl font-semibold text-white">Governance Policies</h2>
            <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue39")} onBlur={() => setActiveQuestion(null)} >
         <label htmlFor="enterValue39" className="block text-white font-medium">
    Does the company have formal ESG policies, a code of conduct, and a whistleblower policy?
    </label>
    <select
      name="enterValue39"
      value={form.enterValue39 || ""}
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-gray-700 focus:ring-2 focus:ring-blue-500"
    >
       <option value=""></option>
       <option value="Yes">Yes</option>
       <option value="No">No</option>
      </select>
      </div>
      <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue40")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue40" className="block text-white font-medium">
     How are whistleblower reports handled and tracked?
    </label>
    <textarea
      type="text"
      name="enterValue40"
      value={form.enterValue40 || ""}
      placeholder="Describe whistleblower report handling process"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>

        </div>
      )}

        {/* Progress Bar */}

    <div className="relative w-full h-4 bg-gray-300 rounded-full">
        <div
          className="absolute top-0 left-0 h-4 bg-blue-500 rounded-full transition-all duration-300"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

    </div>
  );
}

export default GovernanceMaster;