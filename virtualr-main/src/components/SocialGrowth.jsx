import React, { useState,useEffect } from 'react';
import Smg from "../assets/E.jpg";


function SocialGrowth({ form, handleChange ,activeTab}) {
   const [currentTab, setCurrentTab] = useState(activeTab |"environment");
  const [activeQuestion, setActiveQuestion] = useState(null);

  useEffect(() => {
       if (activeTab) {
         setCurrentTab(activeTab); // Automatically switch to the passed tab
       }
     }, [activeTab]);
  
// Calculate progress based on the condition of filled input values
const isEmployeeComplete =
form.enterValue211 && form.enterValue212 && form.enterValue213  && form.enterValue214 
const isCommunityComplete = form.enterValue215 && form.enterValue216 && form.enterValue217  && form.enterValue218 
const isCustomerComplete =
form.enterValue219 && form.enterValue220 && form.enterValue221  && form.enterValue222
const isHumanComplete =
form.enterValue223 && form.enterValue224 && form.enterValue225  && form.enterValue226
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
      <h1 className="text-4xl font-semibold text-white">Social</h1>
      <p>The social pillar addresses the human impact of a company's operations, including its influence on employees, communities, and supply chains.</p>

      {/* Tabs Navigation */}
       

      {/* Tabs Content */}
      {currentTab === 'employee' && (
        <div>
           <h2 className="text-2xl font-semibold text-white">Employee Metrics</h2>
            <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue211")} onBlur={() => setActiveQuestion(null)} >

          <label htmlFor="enterValue211" className="block text-white font-medium">Total Number of Employees:</label>
          <input
            type="text"
            name="enterValue211"
            value={form.enterValue211 || ""}
            placeholder="Enter the total number of employees"
            onChange={handleChange}
            className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 text-gray-700 focus:ring-blue-500"
          />
          </div>
          <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue212")} onBlur={() => setActiveQuestion(null)} >
           <label htmlFor="enterValue212" className="block text-white font-medium">
      Total Number of Female Employees:
    </label>
    <input
      type="text"
      name="enterValue212"
      value={form.enterValue212 || ""}
      placeholder="Enter the number of female employees"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue213")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue213" className="block text-white font-medium">
     Provide the total number of workplace accidents that occurred over the past year ?
    </label>
    <input
      type="text"
      name="enterValue213"
      value={form.enterValue213 || ""}
      placeholder="Enter the number of workplace accidents"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue214")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue214" className="block text-white font-medium">
     What is the average number of training hours per employee across the organization?
    </label>
    <input
      type="text"
      name="enterValue214"
      value={form.enterValue214 || ""}
      placeholder="Enter average training hours per employee"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>

        </div>
      )}
      {currentTab === 'community' && (
        <div>
           <h2 className="text-2xl font-semibold text-white">Community Impact</h2>
           <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue215")} onBlur={() => setActiveQuestion(null)} >
          <label htmlFor="enterValue215" className="block text-white font-medium">
     How many volunteering hours have employees contributed over the past year?
    </label>
    <input
      type="text"
      name="enterValue215"
      value={form.enterValue215 || ""}
      placeholder="Enter total volunteering hours"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue216")} onBlur={() => setActiveQuestion(null)} >
      <label htmlFor="enterValue216" className="block text-white font-medium">
      What is the total amount donated to charitable causes or the percentage of revenue donated?
    </label>
    <input
      type="text"
      name="enterValue216"
      value={form.enterValue216 || ""}
      placeholder="Enter total donation amount or percentage of revenue"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue217")} onBlur={() => setActiveQuestion(null)} >
      <label htmlFor="enterValue217" className="block text-white font-medium">
      How many individuals have benefited from education programs run by the organization?
    </label>
    <input
      type="text"
      name="enterValue217"
      value={form.enterValue217 || ""}
      placeholder="Enter the number of beneficiaries from education programs"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue218")} onBlur={() => setActiveQuestion(null)} >
      <label htmlFor="enterValue218" className="block text-white font-medium">
      What is the total number of beneficiaries from healthcare or other social programs?
    </label>
    <input
      type="text"
      name="enterValue218"
      value={form.enterValue218 || ""}
      placeholder="Enter the number of beneficiaries from social programs"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>

        </div>
      )}
       {currentTab === 'customer' && (
        <div>
           <h2 className="text-2xl font-semibold text-white">Customer & Supplier Metrics</h2>
           <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue219")} onBlur={() => setActiveQuestion(null)} >
         <label htmlFor="enterValue219" className="block text-white font-medium">
What is the organization’s Net Promoter Score (NPS)?
    </label>
    <input
      type="text"
      name="enterValue219"
      value={form.enterValue219 || ""}
      placeholder="Enter NPS score (e.g., 70)"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700  focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue220")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue220" className="block text-white font-medium">
     How many corrective actions were taken to address product-related issues?
    </label>
    <input
      type="text"
      name="enterValue220"
      value={form.enterValue220 || ""}
      placeholder="Enter the number of corrective actions"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue221")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue221" className="block text-white font-medium">
     What percentage of suppliers have been audited for ESG compliance?
    </label>
    <input
      type="text"
      name="enterValue221"
      value={form.enterValue221 || ""}
      placeholder="Enter percentage of suppliers audited"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue222")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue222" className="block text-white font-medium">
     How much of the organization’s procurement is sourced locally (as a percentage of total procurement)?
    </label>
    <input
      type="text"
      name="enterValue222"
      value={form.enterValue222 || ""}
      placeholder="Enter percentage of locally sourced procurement"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>

        </div>
      )}
       {currentTab === 'human' && (
        <div>
            <h2 className="text-2xl font-semibold text-white">Human Rights Compliance Metrics </h2>
           <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue223")} onBlur={() => setActiveQuestion(null)} >
         <label htmlFor="enterValue223" className="block text-white font-medium">
Does the company have labor rights policies in place?
    </label>
    <select
      name="enterValue223"
      value={form.enterValue223 || ""}
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    >
       <option value=""></option>
       <option value="Yes">Yes</option>
       <option value="No">No</option>
      </select>
      </div>
      <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue224")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue224" className="block text-white font-medium">
     How is compliance with labor policies monitored?
    </label>
    <textarea
      type="text"
      name="enterValue224"
      value={form.enterValue224 || ""}
      placeholder="Enter methods of compliance monitoring"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue225")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue225" className="block text-white font-medium">
     What measures are in place to prevent child labor in the supply chain?
    </label>
    <textarea
      type="text"
      name="enterValue225"
      value={form.enterValue225 || ""}
      placeholder="Describe measures to prevent child labor"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue226")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue226" className="block text-white font-medium">
     How does the organization ensure forced labor is not present within its supply chain?
    </label>
    <textarea
      type="text"
      name="enterValue226"
      value={form.enterValue226 || ""}
      placeholder="Describe measures to prevent forced labor"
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

export default SocialGrowth;