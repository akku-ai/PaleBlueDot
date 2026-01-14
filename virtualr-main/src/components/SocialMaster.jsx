import React, { useState,useEffect } from 'react';
import Smg from "../assets/E.jpg";


function Social({ form, handleChange ,activeTab}) {
   const [currentTab, setCurrentTab] = useState(activeTab |"environment");
  const [activeQuestion, setActiveQuestion] = useState(null);

  useEffect(() => {
       if (activeTab) {
         setCurrentTab(activeTab); // Automatically switch to the passed tab
       }
     }, [activeTab]);
  
  // Calculate progress based on the condition of filled input values
  const isEmployeeComplete =
  form.enterValue11 && form.enterValue12 && form.enterValue13  && form.enterValue14 
 const isCommunityComplete = form.enterValue15 && form.enterValue16 && form.enterValue17  && form.enterValue18 
 const isCustomerComplete =
 form.enterValue19 && form.enterValue20 && form.enterValue21  && form.enterValue22
 const isHumanComplete =
 form.enterValue23 && form.enterValue24 && form.enterValue25  && form.enterValue26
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
            <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue11")} onBlur={() => setActiveQuestion(null)} >

          <label htmlFor="enterValue11" className="block text-white font-medium">Total Number of Employees:</label>
          <input
            type="text"
            name="enterValue11"
            value={form.enterValue11 || ""}
            placeholder="Enter the total number of employees"
            onChange={handleChange}
            className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 text-gray-700 focus:ring-blue-500"
          />
          </div>
          <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue12")} onBlur={() => setActiveQuestion(null)} >
           <label htmlFor="enterValue12" className="block text-white font-medium">
      Total Number of Female Employees:
    </label>
    <input
      type="text"
      name="enterValue12"
      value={form.enterValue12 || ""}
      placeholder="Enter the number of female employees"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue13")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue13" className="block text-white font-medium">
     Provide the total number of workplace accidents that occurred over the past year ?
    </label>
    <input
      type="text"
      name="enterValue13"
      value={form.enterValue13 || ""}
      placeholder="Enter the number of workplace accidents"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue14")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue14" className="block text-white font-medium">
     What is the average number of training hours per employee across the organization?
    </label>
    <input
      type="text"
      name="enterValue14"
      value={form.enterValue14 || ""}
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
           <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue15")} onBlur={() => setActiveQuestion(null)} >
          <label htmlFor="enterValue15" className="block text-white font-medium">
     How many volunteering hours have employees contributed over the past year?
    </label>
    <input
      type="text"
      name="enterValue15"
      value={form.enterValue15 || ""}
      placeholder="Enter total volunteering hours"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue16")} onBlur={() => setActiveQuestion(null)} >
      <label htmlFor="enterValue16" className="block text-white font-medium">
      What is the total amount donated to charitable causes or the percentage of revenue donated?
    </label>
    <input
      type="text"
      name="enterValue16"
      value={form.enterValue16 || ""}
      placeholder="Enter total donation amount or percentage of revenue"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue17")} onBlur={() => setActiveQuestion(null)} >
      <label htmlFor="enterValue17" className="block text-white font-medium">
      How many individuals have benefited from education programs run by the organization?
    </label>
    <input
      type="text"
      name="enterValue17"
      value={form.enterValue17 || ""}
      placeholder="Enter the number of beneficiaries from education programs"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue18")} onBlur={() => setActiveQuestion(null)} >
      <label htmlFor="enterValue18" className="block text-white font-medium">
      What is the total number of beneficiaries from healthcare or other social programs?
    </label>
    <input
      type="text"
      name="enterValue18"
      value={form.enterValue18 || ""}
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
           <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue19")} onBlur={() => setActiveQuestion(null)} >
         <label htmlFor="enterValue19" className="block text-white font-medium">
What is the organization’s Net Promoter Score (NPS)?
    </label>
    <input
      type="text"
      name="enterValue19"
      value={form.enterValue19 || ""}
      placeholder="Enter NPS score (e.g., 70)"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700  focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue20")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue20" className="block text-white font-medium">
     How many corrective actions were taken to address product-related issues?
    </label>
    <input
      type="text"
      name="enterValue20"
      value={form.enterValue20 || ""}
      placeholder="Enter the number of corrective actions"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue21")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue21" className="block text-white font-medium">
     What percentage of suppliers have been audited for ESG compliance?
    </label>
    <input
      type="text"
      name="enterValue21"
      value={form.enterValue21 || ""}
      placeholder="Enter percentage of suppliers audited"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue22")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue22" className="block text-white font-medium">
     How much of the organization’s procurement is sourced locally (as a percentage of total procurement)?
    </label>
    <input
      type="text"
      name="enterValue22"
      value={form.enterValue22 || ""}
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
           <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue23")} onBlur={() => setActiveQuestion(null)} >
         <label htmlFor="enterValue23" className="block text-white font-medium">
Does the company have labor rights policies in place?
    </label>
    <select
      name="enterValue23"
      value={form.enterValue23 || ""}
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    >
       <option value=""></option>
       <option value="Yes">Yes</option>
       <option value="No">No</option>
      </select>
      </div>
      <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue24")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue24" className="block text-white font-medium">
     How is compliance with labor policies monitored?
    </label>
    <textarea
      type="text"
      name="enterValue24"
      value={form.enterValue24 || ""}
      placeholder="Enter methods of compliance monitoring"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue25")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue25" className="block text-white font-medium">
     What measures are in place to prevent child labor in the supply chain?
    </label>
    <textarea
      type="text"
      name="enterValue25"
      value={form.enterValue25 || ""}
      placeholder="Describe measures to prevent child labor"
      onChange={handleChange}
      className="w-full p-2 border rounded-md focus:outline-none  text-gray-700 focus:ring-2 focus:ring-blue-500"
    />
    </div>
    <div className="relative mt-4" onFocus={() => setActiveQuestion("enterValue26")} onBlur={() => setActiveQuestion(null)} >
     <label htmlFor="enterValue26" className="block text-white font-medium">
     How does the organization ensure forced labor is not present within its supply chain?
    </label>
    <textarea
      type="text"
      name="enterValue26"
      value={form.enterValue26 || ""}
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

export default Social;