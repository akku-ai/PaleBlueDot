import React, { useEffect, useState } from "react";

function MaterialityAssessmentLite({ form, handleChange ,activeTab, environmentalOptions = {}, socialOptions = {}, governanceOptions = {},}) {
  const [currentTab, setCurrentTab] = useState(activeTab |"environment");

  useEffect(() => {
    if (activeTab) {
      setCurrentTab(activeTab); // Automatically switch to the passed tab
    }
  }, [activeTab]);

  
 const isEnvironmentalComplete =
 form.environmentCategoryLite && form.environmentSubCategoryLite;
const isSocialComplete = form.socialCategoryLite && form.socialSubCategoryLite;
const isGovernanceComplete =
 form.governanceCategoryLite && form.governanceSubCategoryLite;

const progressPercentage = isEnvironmentalComplete
 ? isSocialComplete
   ? isGovernanceComplete
     ? 100
     : 66.66
   : 33.33
 : 0;


  return (
    <div className="space-y-5">
      <h1 className="text-4xl font-700 text-white">Materiality Assessment</h1>
          <p className="font-500 leading-relaxed tracking-wide">A Materiality Assessment identifies the relevant ESG (Environmental, Social, and Governance) topics for a company. It forms the basis for sustainability management and nonfinancial reporting. </p>
      {/* Tabs Navigation */}
      

      {/* Render Active Tab Content */}
      {currentTab === "environment" && (
        <div>
          <h2 className="text-2xl font-semibold text-white">Environmental Assessment</h2>
          <label htmlFor="environmentCategoryLite" className="block text-white font-600 py-3 text-lg">
            Select a Category
          </label>
          <select
            name="environmentCategoryLite"
            value={form.environmentCategoryLite || ""}
            onChange={handleChange}
            className="w-full p-2 border rounded-md focus:outline-none  text-black font-600  focus:ring-2 focus:ring-blue-500"
          >
            <option value="">--Select a Category--</option>
            {Object.keys(environmentalOptions).map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          {form.environmentCategoryLite && (
            <>
              <label htmlFor="environmentSubCategoryLite" className="block text-white font-600 py-3 pt-7 text-lg">
                Select a Sub-Category
              </label>
              <select
                name="environmentSubCategoryLite"
                value={form.environmentSubCategoryLite || ""}
                onChange={handleChange}
                className="w-full p-2 border rounded-md focus:outline-none text-black font-600  focus:ring-2 focus:ring-blue-500"
              >
                <option value="">--Select a Sub-Option--</option>
                 {(Object.keys(environmentalOptions[form.environmentCategoryLite] || {})).map((subOption) => (
                <option key={subOption} value={subOption}>
                  {subOption}
                </option>
              ))}
              </select>
            </>
          )}
        </div>
      )}

      {currentTab === "social" && (
        <div>
          <h2 className="text-2xl font-semibold text-white">Social Assessment</h2>
          <label htmlFor="socialCategoryLite" className="block text-white font-600 py-3 text-lg ">
            Select a Category
          </label>
          <select
            name="socialCategoryLite"
            value={form.socialCategoryLite || ""}
            onChange={handleChange}
            className="w-full p-2 border rounded-md focus:outline-none text-black   font-600 focus:ring-2 focus:ring-blue-500"
          >
            <option value="">--Select a Category--</option>
            {Object.keys(socialOptions).map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          {form.socialCategoryLite && (
            <>
              <label htmlFor="socialSubCategoryLite" className="block text-white font-600 py-3 pt-7 text-lg">
                Select a Sub-Category
              </label>
              <select
                name="socialSubCategoryLite"
                value={form.socialSubCategoryLite || ""}
                onChange={handleChange}
                className="w-full p-2 border rounded-md focus:outline-none text-black font-600  focus:ring-2 focus:ring-blue-500"
              >
                <option value="">--Select a Sub-Option--</option>
                {(Object.keys(socialOptions[form.socialCategoryLite] || {})).map((subOption) => (
                <option key={subOption} value={subOption}>
                  {subOption}
                </option>
              ))}
              </select>
            </>
          )}
        </div>
      )}

      {currentTab === "governance" && (
        <div>
          <h2 className="text-2xl font-semibold text-white">Governance Assessment</h2>
          <label htmlFor="governanceCategoryLite" className="block text-white font-600 py-3 text-lg">
            Select a Category
          </label>
          <select
            name="governanceCategoryLite"
            value={form.governanceCategoryLite || ""}
            onChange={handleChange}
            className="w-full p-2 border rounded-md focus:outline-none text-black font-600  focus:ring-2 focus:ring-blue-500"
          >
            <option value="">--Select a Category--</option>
            {Object.keys(governanceOptions).map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          {form.governanceCategoryLite && (
            <>
              <label htmlFor="governanceSubCategoryLite" className="block text-white font-600 py-3 pt-7 text-lg">
                Select a Sub-Category
              </label>
              <select
                name="governanceSubCategoryLite"
                value={form.governanceSubCategoryLite || ""}
                onChange={handleChange}
                className="w-full p-2 border rounded-md focus:outline-none text-black font-600  focus:ring-2 focus:ring-blue-500"
              >
                <option value="">--Select a Sub-Option--</option>
                {(Object.keys(governanceOptions[form.governanceCategoryLite] || {})).map((subOption) => (
                <option key={subOption} value={subOption}>
                  {subOption}
                </option>
              ))}
              </select>
            </>
          )}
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

export default MaterialityAssessmentLite;