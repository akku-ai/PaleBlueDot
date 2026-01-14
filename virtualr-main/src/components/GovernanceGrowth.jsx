import React, { useState,useEffect } from 'react';
import Smg from "../assets/E.jpg";


function GovernanceGrowth({ form, handleChange ,activeTab}) {
   const [currentTab, setCurrentTab] = useState(activeTab |"environment");
    const [activeQuestion, setActiveQuestion] = useState(null);
  
    useEffect(() => {
         if (activeTab) {
           setCurrentTab(activeTab); // Automatically switch to the passed tab
         }
       }, [activeTab]);
  
 // Calculate progress based on the condition of filled input values
 const isregulatoryComplete =
 form.enterValue231 && form.enterValue232 && form.enterValue237  && form.enterValue238
const isBoardComplete = form.enterValue233 && form.enterValue234 && form.enterValue241  && form.enterValue242 
const isExecutiveComplete =
form.enterValue235 && form.enterValue236 && form.enterValue243  && form.enterValue244
const isGovernanceComplete =
form.enterValue239 && form.enterValue240 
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
           <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue231")} onBlur={() => setActiveQuestion(null)} >
          <label htmlFor="enterValue231" className="block text-white font-medium">
      Do you have Whistleblower practices followed in your organisation?
    </label>
    <select
      name="enterValue231"
      value={form.enterValue231 || ""}
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    >
       <option value=""></option>
       <option value="Yes">Yes</option>
       <option value="No">No</option>
      </select>
      </div>
      <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue232")} onBlur={() => setActiveQuestion(null)} >
    <label htmlFor="enterValue232" className="block text-white font-medium">
    Do you have any training program designed for your organisation workers?
    </label>
    <select
      name="enterValue232"
      value={form.enterValue232 || ""}
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    >
       <option value=""></option>
       <option value="Yes">Yes</option>
       <option value="No">No</option>
      </select>
      </div>
      <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue237")} onBlur={() => setActiveQuestion(null)} >
      <label htmlFor="enterValue237" className="block text-white font-medium">
    What percentage of employees and suppliers have completed anti-corruption training?
    </label>
    <input
      type="text"
      name="enterValue237"
      value={form.enterValue237 || ""}
      placeholder="Enter percentage of employees and suppliers trained"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue238")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue238" className="block text-white font-medium">
     How often is anti-corruption training refreshed?
    </label>
    <textarea
      type="text"
      name="enterValue238"
      value={form.enterValue238 || ""}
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
            <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue233")} onBlur={() => setActiveQuestion(null)} >
           <label htmlFor="enterValue233" className="block text-white font-medium">
    What percentage of the board members are independent directors?
    </label>
    <input
      type="text"
      name="enterValue233"
      value={form.enterValue233 || ""}
      placeholder="Enter percentage of independent directors"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue234")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue234" className="block text-white font-medium">
     What is the average tenure of board members?
    </label>
    <input
      type="text"
      name="enterValue234"
      value={form.enterValue234 || ""}
      placeholder="Enter average tenure in years"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue241")} onBlur={() => setActiveQuestion(null)} >
      <label htmlFor="enterValue241" className="block text-white font-medium">
    What mechanisms are in place to protect minority shareholder rights?
    </label>
    <textarea
      type="text"
      name="enterValue241"
      value={form.enterValue241 || ""}
      placeholder="Describe mechanisms for shareholder rights protection"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue242")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue242" className="block text-white font-medium">
     How many shareholders participated in the most recent AGM voting process?
    </label>
    <input
      type="text"
      name="enterValue242"
      value={form.enterValue242 || ""}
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
            <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue235")} onBlur={() => setActiveQuestion(null)} >
         <label htmlFor="enterValue235" className="block text-white font-medium">
    What percentage of executive compensation is performance-based?
    </label>
    <input
      type="text"
      name="enterValue235"
      value={form.enterValue235 || ""}
      placeholder="Enter percentage of performance-based compensation"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue236")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue236" className="block text-white font-medium">
     What measures are taken to align executive pay with the company’s long-term performance?
    </label>
    <textarea
      type="text"
      name="enterValue236"
      value={form.enterValue236 || ""}
      placeholder="Describe measures aligning executive pay with long-term goals"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue243")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue243" className="block text-white font-medium">
    What was the impact of the data breaches (e.g., affected individuals or systems)?
    </label>
    <textarea
      type="text"
      name="enterValue243"
      value={form.enterValue243 || ""}
      placeholder="Describe the impact of data breaches"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue244")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue244" className="block text-white font-medium">
     How much has the organization invested in cybersecurity measures?
    </label>
    <textarea
      type="text"
      name="enterValue244"
      value={form.enterValue244 || ""}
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
            <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue239")} onBlur={() => setActiveQuestion(null)} >
         <label htmlFor="enterValue239" className="block text-white font-medium">
    Does the company have formal ESG policies, a code of conduct, and a whistleblower policy?
    </label>
    <select
      name="enterValue239"
      value={form.enterValue239 || ""}
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-gray-700 focus:ring-2 focus:ring-blue-500"
    >
       <option value=""></option>
       <option value="Yes">Yes</option>
       <option value="No">No</option>
      </select>
      </div>
      <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue240")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue240" className="block text-white font-medium">
     How are whistleblower reports handled and tracked?
    </label>
    <textarea
      type="text"
      name="enterValue240"
      value={form.enterValue240 || ""}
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

export default GovernanceGrowth;