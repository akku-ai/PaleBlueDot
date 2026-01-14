import React, { useState, useEffect } from "react";

function FutureGoalsMaster({ form, handleChange, activeTab }) {
  const [currentTab, setCurrentTab] = useState(activeTab || "environment");
  const [errors, setErrors] = useState({}); // Object to store field-specific errors

  useEffect(() => {
    if (activeTab) {
      setCurrentTab(activeTab); // Automatically switch to the passed tab
    }
  }, [activeTab]);

  // Calculate progress based on the condition of filled input values
  const isInitialComplete = form.enterValue51 && form.enterValue52;
  const isFutureComplete = form.enterValue53 && form.enterValue54;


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
    <div key="step-6" className="space-y-4">
      <h1 className="text-2xl font-semibold text-white">Future Goals</h1>
      

      {/* Content Based on Active Tab */}
      {currentTab === "initial" && (
        <div>
          <h2 className="text-2xl font-semibold text-white">Initial Goal</h2>
          <label
            htmlFor="enterValue51"
            className="block text-white font-medium"
          >
            Please specify your initial target reduction in carbon emissions (in
            percentage):
          </label>
          <div className="w-full">
            <input
              type="number"
              name="enterValue51"
              value={form.enterValue51 || ""}
              onChange={handleChange}
              onBlur={(e) => {
                const value = parseInt(e.target.value, 10);

                if (
                  e.target.value !== "" &&
                  (value < 0 || value > 100 || isNaN(value))
                ) {
                  setFieldError(
                    "enterValue51",
                    "Please enter a value between 0 and 100."
                  );
                } else {
                  clearFieldError("enterValue51");
                }
              }}
              className={`w-full p-2 border-2 rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500 ${
                errors.enterValue51 ? "border-red-500" : ""
              }`}
              placeholder="Enter percentage (0-100)"
            />
            {errors.enterValue51 && (
              <p className="text-red-500 mt-1 text-sm">{errors.enterValue51}</p>
            )}
          </div>

          <label
            htmlFor="enterValue52"
            className="block text-white font-medium mt-4"
          >
            Please specify the year by which you aim to meet your initial
            emissions reduction target:
          </label>
          <div className="w-full">
            <input
              type="text"
              name="enterValue52"
              value={form.enterValue52 || ""}
              onChange={handleChange}
              onBlur={(e) => {
                const year = parseInt(e.target.value, 10);

                if (
                  e.target.value !== "" &&
                  (!/^\d{4}$/.test(e.target.value) || year <= 2024)
                ) {
                  setFieldError(
                    "enterValue52",
                    "Please enter a valid year greater than 2024."
                  );
                } else {
                  clearFieldError("enterValue52");
                }
              }}
              className={`w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500 ${
                errors.enterValue52 ? "border-red-500" : ""
              }`}
              placeholder="Enter year (e.g., 2025)"
            />
            {errors.enterValue52 && (
              <p className="text-red-500 mt-1 text-sm">{errors.enterValue52}</p>
            )}
          </div>
        </div>
      )}

      {currentTab === "future" && (
        <div>
          <h2 className="text-2xl font-semibold text-white">Future Goal</h2>
          <label
            htmlFor="enterValue53"
            className="block text-white font-medium"
          >
            Please specify your future target reduction in carbon emissions (in
            percentage):
          </label>
          <div className="w-full">
            <input
              type="number"
              name="enterValue53"
              value={form.enterValue53 || ""}
              onChange={handleChange}
              onBlur={(e) => {
                const value = parseInt(e.target.value, 10);

                if (
                  e.target.value !== "" &&
                  (value < 0 || value > 100 || isNaN(value))
                ) {
                  setFieldError(
                    "enterValue53",
                    "Please enter a value between 0 and 100."
                  );
                } else {
                  clearFieldError("enterValue53");
                }
              }}
              className={`w-full p-2 border-2 rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500 ${
                errors.enterValue53 ? "border-red-500" : ""
              }`}
              placeholder="Enter percentage (0-100)"
            />
            {errors.enterValue53 && (
              <p className="text-red-500 mt-1 text-sm">{errors.enterValue53}</p>
            )}
          </div>

          <label
            htmlFor="enterValue54"
            className="block text-white font-medium mt-4"
          >
            Please specify the year by which you aim to meet your future
            emissions reduction target:
          </label>
          <div className="w-full">
            <input
              type="text"
              name="enterValue54"
              value={form.enterValue54 || ""}
              onChange={handleChange}
              onBlur={(e) => {
                const year = parseInt(e.target.value, 10);

                if (
                  e.target.value !== "" &&
                  (!/^\d{4}$/.test(e.target.value) || year <= 2024)
                ) {
                  setFieldError(
                    "enterValue54",
                    "Please enter a valid year greater than 2024."
                  );
                } else {
                  clearFieldError("enterValue54");
                }
              }}
              className={`w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500 ${
                errors.enterValue54 ? "border-red-500" : ""
              }`}
              placeholder="Enter year (e.g., 2025)"
            />
            {errors.enterValue54 && (
              <p className="text-red-500 mt-1 text-sm">{errors.enterValue54}</p>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default FutureGoalsMaster;
