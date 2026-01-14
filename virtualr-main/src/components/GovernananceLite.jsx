import React, { useState,useEffect } from 'react';
import Smg from "../assets/E.jpg";

function Governance({ form, handleChange ,activeTab}) {
   const [currentTab, setCurrentTab] = useState(activeTab |"environment");
    const [activeQuestion, setActiveQuestion] = useState(null);
  
    useEffect(() => {
         if (activeTab) {
           setCurrentTab(activeTab); // Automatically switch to the passed tab
         }
       }, [activeTab]);

        // Calculate progress based on the condition of filled input values
  const isregulatoryComplete =
  form.enterValue131 && form.enterValue132 && form.enterValue137  && form.enterValue138
 const isBoardComplete = form.enterValue133 && form.enterValue134 && form.enterValue141  && form.enterValue142 
 const isExecutiveComplete =
 form.enterValue135 && form.enterValue136 && form.enterValue143  && form.enterValue144
 const isGovernanceComplete =
 form.enterValue139 && form.enterValue140 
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
      <h1 className="text-4xl font-700 text-white">Governance</h1>
      <p>Governance focuses on the policies, practices, and structures a company uses to address GHG emissions and integrate sustainability into its decision-making.</p>

      {/* Tabs Navigation */}

      {/* Tabs Content */}
      {currentTab === 'regulatory' && (
        <div>
            <h2 className="text-2xl font-semibold text-white">Regulatory Compliance & Litigation</h2>
           <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue131")} onBlur={() => setActiveQuestion(null)} >
          <label htmlFor="enterValue131" className="block text-white font-600 py-1 pt-3">
      Do you have Whistleblower practices followed in your organisation?
    </label>
    <select
      name="enterValue131"
      value={form.enterValue131 || ""}
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    >
       <option value=""></option>
       <option value="Yes">Yes</option>
       <option value="No">No</option>
      </select>
      </div>
      <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue132")} onBlur={() => setActiveQuestion(null)} >
    <label htmlFor="enterValue132" className="block text-white font-600 py-1 pt-3">
    Do you have any training program designed for your organisation workers?
    </label>
    <select
      name="enterValue132"
      value={form.enterValue132 || ""}
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    >
       <option value=""></option>
       <option value="Yes">Yes</option>
       <option value="No">No</option>
      </select>
      </div>
      <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue137")} onBlur={() => setActiveQuestion(null)} >
      <label htmlFor="enterValue137" className="block text-white font-600 py-1 pt-3">
    What percentage of employees and suppliers have completed anti-corruption training?
    </label>
    <input
      type="text"
      name="enterValue137"
      value={form.enterValue137 || ""}
      placeholder="Enter percentage of employees and suppliers trained"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue138")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue138" className="block text-white font-600 py-1 pt-3">
     How often is anti-corruption training refreshed?
    </label>
    <textarea
      type="text"
      name="enterValue138"
      value={form.enterValue138 || ""}
      placeholder="Enter frequency (e.g., annually, biannually)"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>


        </div>
      )}
      {currentTab === 'board' && (
        <div>
           <h2 className="text-2xl font-semibold text-white">Board Composition & Independence</h2>
            <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue133")} onBlur={() => setActiveQuestion(null)} >
           <label htmlFor="enterValue133" className="block text-white font-600 py-1 pt-3">
    What percentage of the board members are independent directors?
    </label>
    <input
      type="text"
      name="enterValue133"
      value={form.enterValue133 || ""}
      placeholder="Enter percentage of independent directors"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue134")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue134" className="block text-white font-600 py-1 pt-3">
     What is the average tenure of board members?
    </label>
    <input
      type="text"
      name="enterValue134"
      value={form.enterValue134 || ""}
      placeholder="Enter average tenure in years"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue141")} onBlur={() => setActiveQuestion(null)} >
      <label htmlFor="enterValue141" className="block text-white font-600 py-1 pt-3">
    What mechanisms are in place to protect minority shareholder rights?
    </label>
    <textarea
      type="text"
      name="enterValue141"
      value={form.enterValue141 || ""}
      placeholder="Describe mechanisms for shareholder rights protection"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue142")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue142" className="block text-white font-600 py-1 pt-3">
     How many shareholders participated in the most recent AGM voting process?
    </label>
    <input
      type="text"
      name="enterValue142"
      value={form.enterValue142 || ""}
      placeholder="Enter the number of shareholders who participated"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>


        </div>
      )}
       {currentTab === 'executive' && (
        <div>
          <h2 className="text-2xl font-semibold text-white"> Executive Compensation</h2>
            <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue135")} onBlur={() => setActiveQuestion(null)} >
         <label htmlFor="enterValue135" className="block text-white font-600 py-1 pt-3">
    What percentage of executive compensation is performance-based?
    </label>
    <input
      type="text"
      name="enterValue135"
      value={form.enterValue135 || ""}
      placeholder="Enter percentage of performance-based compensation"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue136")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue136" className="block text-white font-600 py-1 pt-3">
     What measures are taken to align executive pay with the company’s long-term performance?
    </label>
    <textarea
      type="text"
      name="enterValue136"
      value={form.enterValue136 || ""}
      placeholder="Describe measures aligning executive pay with long-term goals"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue143")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue143" className="block text-white font-600 py-1 pt-3">
    What was the impact of the data breaches (e.g., affected individuals or systems)?
    </label>
    <textarea
      type="text"
      name="enterValue143"
      value={form.enterValue143 || ""}
      placeholder="Describe the impact of data breaches"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue144")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue144" className="block text-white font-600 py-1 pt-3">
     How much has the organization invested in cybersecurity measures?
    </label>
    <textarea
      type="text"
      name="enterValue144"
      value={form.enterValue144 || ""}
      placeholder="Enter total investment in cybersecurity (e.g., $ amount)"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>


        </div>
      )}
       {currentTab === 'governance' && (
        <div>
           <h2 className="text-2xl font-semibold text-white ">Governance Policies</h2>
            <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue139")} onBlur={() => setActiveQuestion(null)} >
         <label htmlFor="enterValue139" className="block text-white font-600 py-1 pt-3">
    Does the company have formal ESG policies, a code of conduct, and a whistleblower policy?
    </label>
    <select
      name="enterValue139"
      value={form.enterValue139 || ""}
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-black font-700 focus:ring-2 focus:ring-blue-500"
    >
       <option value=""></option>
       <option value="Yes">Yes</option>
       <option value="No">No</option>
      </select>
      </div>
      <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue140")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue140" className="block text-white font-600 py-1 pt-3">
     How are whistleblower reports handled and tracked?
    </label>
    <textarea
      type="text"
      name="enterValue140"
      value={form.enterValue140 || ""}
      placeholder="Describe whistleblower report handling process"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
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

export default Governance;