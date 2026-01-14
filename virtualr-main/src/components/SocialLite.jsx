import React, { useState,useEffect } from 'react';
import Smg from "../assets/E.jpg";


function SocialLite({ form, handleChange ,activeTab}) {
   const [currentTab, setCurrentTab] = useState(activeTab |"environment");
  const [activeQuestion, setActiveQuestion] = useState(null);

  useEffect(() => {
       if (activeTab) {
         setCurrentTab(activeTab); // Automatically switch to the passed tab
       }
     }, [activeTab]);
  
// Calculate progress based on the condition of filled input values
const isEmployeeComplete =
form.enterValue111 && form.enterValue112 && form.enterValue113  && form.enterValue114 
const isCommunityComplete = form.enterValue115 && form.enterValue116 && form.enterValue117  && form.enterValue118 
const isCustomerComplete =
form.enterValue119 && form.enterValue120 && form.enterValue121  && form.enterValue122
const isHumanComplete =
form.enterValue123 && form.enterValue124 && form.enterValue125  && form.enterValue126
const progressPercentage = isEmployeeComplete
? isCommunityComplete
  ? isCustomerComplete
  ?isHumanComplete
    ? 100
    :75
    : 50
   : 25
 : 0;

  return (
    <div  key="step-4" className="space-y-4">
      <h1 className="text-4xl font-700 text-white">Social</h1>
      <p>The social pillar addresses the human impact of a company's operations, including its influence on employees, communities, and supply chains.</p>

      {/* Tabs Navigation */}
       
      {/* Tabs Content */}
      {currentTab === 'employee' && (
        <div>
           <h2 className="text-2xl font-semibold text-white">Employee Metrics</h2>
            <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue111")} onBlur={() => setActiveQuestion(null)} >

          <label htmlFor="enterValue111" className="block text-white font-600 py-1 pt-3">Total Number of Employees:</label>
          <input
            type="text"
            name="enterValue111"
            value={form.enterValue111 || ""}
            placeholder="Enter the total number of employees"
            onChange={handleChange}
            className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 text-black font-700 focus:ring-blue-500"
          />
          </div>
          <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue112")} onBlur={() => setActiveQuestion(null)} >
           <label htmlFor="enterValue112" className="block text-white font-600 py-1 pt-3">
      Total Number of Female Employees:
    </label>
    <input
      type="text"
      name="enterValue112"
      value={form.enterValue112 || ""}
      placeholder="Enter the number of female employees"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue113")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue113" className="block text-white font-600 py-1 pt-3">
     Provide the total number of workplace accidents that occurred over the past year ?
    </label>
    <input
      type="text"
      name="enterValue113"
      value={form.enterValue113 || ""}
      placeholder="Enter the number of workplace accidents"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue114")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue114" className="block text-white font-600 py-1 pt-3">
     What is the average number of training hours per employee across the organization?
    </label>
    <input
      type="text"
      name="enterValue114"
      value={form.enterValue114 || ""}
      placeholder="Enter average training hours per employee"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>

        </div>
      )}
      {currentTab === 'community' && (
        <div>
           <h2 className="text-2xl font-semibold text-white">Community Impact</h2>
           <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue115")} onBlur={() => setActiveQuestion(null)} >
          <label htmlFor="enterValue115" className="block text-white font-600 py-1 pt-3">
     How many volunteering hours have employees contributed over the past year?
    </label>
    <input
      type="text"
      name="enterValue115"
      value={form.enterValue115 || ""}
      placeholder="Enter total volunteering hours"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue116")} onBlur={() => setActiveQuestion(null)} >
      <label htmlFor="enterValue116" className="block text-white font-600 py-1 pt-3">
      What is the total amount donated to charitable causes or the percentage of revenue donated?
    </label>
    <input
      type="text"
      name="enterValue116"
      value={form.enterValue116 || ""}
      placeholder="Enter total donation amount or percentage of revenue"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue117")} onBlur={() => setActiveQuestion(null)} >
      <label htmlFor="enterValue117" className="block text-white font-600 py-1 pt-3">
      How many individuals have benefited from education programs run by the organization?
    </label>
    <input
      type="text"
      name="enterValue117"
      value={form.enterValue117 || ""}
      placeholder="Enter the number of beneficiaries from education programs"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue118")} onBlur={() => setActiveQuestion(null)} >
      <label htmlFor="enterValue118" className="block text-white font-600 py-1 pt-3">
      What is the total number of beneficiaries from healthcare or other social programs?
    </label>
    <input
      type="text"
      name="enterValue118"
      value={form.enterValue118 || ""}
      placeholder="Enter the number of beneficiaries from social programs"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>

        </div>
      )}
       {currentTab === 'customer' && (
        <div>
           <h2 className="text-2xl font-semibold text-white">Customer & Supplier Metrics</h2>
           <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue119")} onBlur={() => setActiveQuestion(null)} >
         <label htmlFor="enterValue119" className="block text-white font-600 py-1 pt-3">
What is the organization’s Net Promoter Score (NPS)?
    </label>
    <input
      type="text"
      name="enterValue119"
      value={form.enterValue119 || ""}
      placeholder="Enter NPS score (e.g., 70)"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700  focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue120")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue120" className="block text-white font-600 py-1 pt-3">
     How many corrective actions were taken to address product-related issues?
    </label>
    <input
      type="text"
      name="enterValue120"
      value={form.enterValue120 || ""}
      placeholder="Enter the number of corrective actions"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue121")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue121" className="block text-white font-600 py-1 pt-3">
     What percentage of suppliers have been audited for ESG compliance?
    </label>
    <input
      type="text"
      name="enterValue121"
      value={form.enterValue121 || ""}
      placeholder="Enter percentage of suppliers audited"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue122")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue122" className="block text-white font-600 py-1 pt-3">
     How much of the organization’s procurement is sourced locally (as a percentage of total procurement)?
    </label>
    <input
      type="text"
      name="enterValue122"
      value={form.enterValue122 || ""}
      placeholder="Enter percentage of locally sourced procurement"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>

        </div>
      )}
       {currentTab === 'human' && (
        <div>
            <h2 className="text-2xl font-semibold text-white">Human Rights Compliance Metrics </h2>
           <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue123")} onBlur={() => setActiveQuestion(null)} >
         <label htmlFor="enterValue123" className="block text-white font-600 py-1 pt-3">
Does the company have labor rights policies in place?
    </label>
    <select
      name="enterValue123"
      value={form.enterValue123 || ""}
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    >
       <option value=""></option>
       <option value="Yes">Yes</option>
       <option value="No">No</option>
      </select>
      </div>
      <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue124")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue124" className="block text-white font-600 py-1 pt-3">
     How is compliance with labor policies monitored?
    </label>
    <textarea
      type="text"
      name="enterValue124"
      value={form.enterValue124 || ""}
      placeholder="Enter methods of compliance monitoring"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue125")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue125" className="block text-white font-600 py-1 pt-3">
     What measures are in place to prevent child labor in the supply chain?
    </label>
    <textarea
      type="text"
      name="enterValue125"
      value={form.enterValue125 || ""}
      placeholder="Describe measures to prevent child labor"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-black font-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue126")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue126" className="block text-white font-600 py-1 pt-3">
     How does the organization ensure forced labor is not present within its supply chain?
    </label>
    <textarea
      type="text"
      name="enterValue126"
      value={form.enterValue126 || ""}
      placeholder="Describe measures to prevent forced labor"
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

export default SocialLite;