import React, { useState, useEffect } from "react";

function FutureGoalsLite({ form, handleChange, activeTab }) {
  const [currentTab, setCurrentTab] = useState(activeTab | "environment");
  const [errors, setErrors] = useState({}); // Object to store field-specific errors

  useEffect(() => {
    if (activeTab) {
      setCurrentTab(activeTab); // Automatically switch to the passed tab
    }
  }, [activeTab]);

  const isinitialComplete = form.enterValue151 && form.enterValue152;
  const isFutureComplete = form.enterValue153 && form.enterValue154;

  const progressPercentage = isinitialComplete
    ? isFutureComplete
      ? 100
      : 50
    : 0; // Explicit else for isinitialComplete

  // Helper functions to manage field-specific errors
  const setFieldError = (fieldName, errorMessage) => {
    setErrors((prevErrors) => ({
      ...prevErrors,
      [fieldName]: errorMessage,
    }));
  };

  const clearFieldError = (fieldName) => {
    setErrors((prevErrors) => ({
      ...prevErrors,
      [fieldName]: "",
    }));
  };

  return (
    <div key="step-6" className="space-y-5">
      <h1 className="text-4xl font-700 text-white">Future Goals</h1>
      

      {/* Content Based on Active Tab */}
      {currentTab === "initial" && (
        <div>
          <h2 className="text-2xl font-600 text-white">Initial Goal</h2>
          <label
            htmlFor="enterValue151"
            className="block text-white font-600 py-1 pt-5"
          >
            Please specify your initial target reduction in carbon emissions (in
            percentage):
          </label>
          <div className="w-full">
            <input
              type="number"
              name="enterValue151"
              value={form.enterValue151 || ""}
              onChange={handleChange}
              onBlur={(e) => {
                const value = parseInt(e.target.value, 10);

                if (
                  e.target.value !== "" &&
                  (value < 0 || value > 100 || isNaN(value))
                ) {
                  setFieldError(
                    "enterValue151",
                    "Please enter a value between 0 and 100."
                  );
                } else {
                  clearFieldError("enterValue151");
                }
              }}
              className={`w-full p-2 border-2 rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500 ${
                errors.enterValue151 ? "border-red-500" : ""
              }`}
              placeholder="Enter percentage (0-100)"
            />
            {errors.enterValue151 && (
              <p className="text-red-500 mt-1 text-sm">{errors.enterValue151}</p>
            )}
          </div>

          <label
            htmlFor="enterValue152"
            className="block text-white font-600 py-1 pt-7 "
          >
            Please specify the year by which you aim to meet your initial
            emissions reduction target:
          </label>
          <div className="w-full">
            <input
              type="text"
              name="enterValue152"
              value={form.enterValue152 || ""}
              onChange={handleChange}
              onBlur={(e) => {
                const year = parseInt(e.target.value, 10);

                if (
                  e.target.value !== "" &&
                  (!/^\d{4}$/.test(e.target.value) || year <= 2024)
                ) {
                  setFieldError(
                    "enterValue152",
                    "Please enter a valid year greater than 2024."
                  );
                } else {
                  clearFieldError("enterValue152");
                }
              }}
              className={`w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500 ${
                errors.enterValue152 ? "border-red-500" : ""
              }`}
              placeholder="Enter year (e.g., 2025)"
            />
            {errors.enterValue152 && (
              <p className="text-red-500 mt-1 text-sm">{errors.enterValue152}</p>
            )}
          </div>
        </div>
      )}

      {currentTab === "future" && (
        <div>
          <h2 className="text-2xl font-semibold text-white">Future Goal</h2>
          <label
            htmlFor="enterValue153"
            className="block text-white font-600 py-1 pt-5"
          >
            Please specify your future target reduction in carbon emissions (in
            percentage):
          </label>
          <div className="w-full">
            <input
              type="number"
              name="enterValue153"
              value={form.enterValue153 || ""}
              onChange={handleChange}
              onBlur={(e) => {
                const value = parseInt(e.target.value, 10);

                if (
                  e.target.value !== "" &&
                  (value < 0 || value > 100 || isNaN(value))
                ) {
                  setFieldError(
                    "enterValue153",
                    "Please enter a value between 0 and 100."
                  );
                } else {
                  clearFieldError("enterValue153");
                }
              }}
              className={`w-full p-2 border-2 rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500 ${
                errors.enterValue153 ? "border-red-500" : ""
              }`}
              placeholder="Enter percentage (0-100)"
            />
            {errors.enterValue153 && (
              <p className="text-red-500 mt-1 text-sm">{errors.enterValue153}</p>
            )}
          </div>

          <label
            htmlFor="enterValue154"
            className="block text-white font-600 py-1 pt-7"
          >
            Please specify the year by which you aim to meet your future
            emissions reduction target:
          </label>
          <div className="w-full">
            <input
              type="text"
              name="enterValue154"
              value={form.enterValue154 || ""}
              onChange={handleChange}
              onBlur={(e) => {
                const year = parseInt(e.target.value, 10);

                if (
                  e.target.value !== "" &&
                  (!/^\d{4}$/.test(e.target.value) || year <= 2024)
                ) {
                  setFieldError(
                    "enterValue154",
                    "Please enter a valid year greater than 2024."
                  );
                } else {
                  clearFieldError("enterValue154");
                }
              }}
              className={`w-full p-2 border rounded-md focus:outline-none text-black font-700 focus:ring-2 focus:ring-blue-500 ${
                errors.enterValue54 ? "border-red-500" : ""
              }`}
              placeholder="Enter year (e.g., 2025)"
            />
            {errors.enterValue154 && (
              <p className="text-red-500 mt-1 text-sm">{errors.enterValue154}</p>
            )}
          </div>
        </div>
      )}

      {/* Progress Bar */}
      <div className="relative w-full h-4 bg-gray-300 rounded-full">
        <div
          className="absolute top-0 left-0 h-4 bg-blue-500 rounded-full transition-all duration-300"
          style={{ width: `${progressPercentage}%` }}>
        </div>
      </div>
    </div>
  );
}

export default FutureGoalsLite;
