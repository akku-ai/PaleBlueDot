import React, { useState ,useEffect} from 'react';

function FutureGoalsGrowth({ form, handleChange ,activeTab}) {
   const [currentTab, setCurrentTab] = useState(activeTab |"environment");
     const [errors, setErrors] = useState({}); // Object to store field-specific errors
     
    
      useEffect(() => {
           if (activeTab) {
             setCurrentTab(activeTab); // Automatically switch to the passed tab
           }
         }, [activeTab]);
         const isinitialComplete =
         form.enterValue251 && form.enterValue252 
        const isFutureComplete = form.enterValue253 && form.enterValue254 
        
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
    <div key="step-6" className="space-y-4">
      <h1 className="text-2xl font-semibold text-white">Future Goals</h1>
      

      {/* Content Based on Active Tab */}
      {currentTab === "initial" && (
        <div>
              <h2 className="text-2xl font-semibold text-white">Initial Goal</h2>
          <label htmlFor="enterValue251" className="block text-white font-medium">
            Please specify your initial target reduction in carbon emissions (in percentage):
          </label>
          <div className="w-full">
            <input
              type="number"
              name="enterValue251"
              value={form.enterValue251 || ""}
              onChange={handleChange}
              onBlur={(e) => {
                const value = parseInt(e.target.value, 10);

                if (
                  e.target.value !== "" &&
                  (value < 0 || value > 100 || isNaN(value))
                ) {
                  setFieldError(
                    "enterValue251",
                    "Please enter a value between 0 and 100."
                  );
                } else {
                  clearFieldError("enterValue251");
                }
              }}
              className={`w-full p-2 border-2 rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500 ${
                errors.enterValue251 ? "border-red-500" : ""
              }`}
              placeholder="Enter percentage (0-100)"
            />
            {errors.enterValue251 && (
              <p className="text-red-500 mt-1 text-sm">{errors.enterValue251}</p>
            )}
          </div>

          <label htmlFor="enterValue252" className="block text-white font-medium mt-4">
            Please specify the year by which you aim to meet your initial emissions reduction target:
          </label>
          <div className="w-full">
            <input
              type="text"
              name="enterValue252"
              value={form.enterValue252 || ""}
              onChange={handleChange}
              onBlur={(e) => {
                const year = parseInt(e.target.value, 10);

                if (
                  e.target.value !== "" &&
                  (!/^\d{4}$/.test(e.target.value) || year <= 2024)
                ) {
                  setFieldError(
                    "enterValue252",
                    "Please enter a valid year greater than 2024."
                  );
                } else {
                  clearFieldError("enterValue252");
                }
              }}
              className={`w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500 ${
                errors.enterValue252 ? "border-red-500" : ""
              }`}
              placeholder="Enter year (e.g., 2025)"
            />
            {errors.enterValue252 && (
              <p className="text-red-500 mt-1 text-sm">{errors.enterValue252}</p>
            )}
          </div>
        </div>
      )}

      {currentTab === "future" && (
        <div>
          <h2 className="text-2xl font-semibold text-white">Future Goal</h2>
          <label htmlFor="enterValue253" className="block text-white font-medium">
            Please specify your future target reduction in carbon emissions (in percentage):
          </label>
          <div className="w-full">
            <input
              type="number"
              name="enterValue253"
              value={form.enterValue253 || ""}
              onChange={handleChange}
              onBlur={(e) => {
                const value = parseInt(e.target.value, 10);

                if (
                  e.target.value !== "" &&
                  (value < 0 || value > 100 || isNaN(value))
                ) {
                  setFieldError(
                    "enterValue253",
                    "Please enter a value between 0 and 100."
                  );
                } else {
                  clearFieldError("enterValue253");
                }
              }}
              className={`w-full p-2 border-2 rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500 ${
                errors.enterValue253 ? "border-red-500" : ""
              }`}
              placeholder="Enter percentage (0-100)"
            />
            {errors.enterValue253 && (
              <p className="text-red-500 mt-1 text-sm">{errors.enterValue253}</p>
            )}
          </div>

          <label htmlFor="enterValue254" className="block text-white font-medium mt-4">
            Please specify the year by which you aim to meet your future emissions reduction target:
          </label>
          <div className="w-full">
            <input
              type="text"
              name="enterValue254"
              value={form.enterValue254 || ""}
              onChange={handleChange}
              onBlur={(e) => {
                const year = parseInt(e.target.value, 10);

                if (
                  e.target.value !== "" &&
                  (!/^\d{4}$/.test(e.target.value) || year <= 2024)
                ) {
                  setFieldError(
                    "enterValue254",
                    "Please enter a valid year greater than 2024."
                  );
                } else {
                  clearFieldError("enterValue254");
                }
              }}
              className={`w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500 ${
                errors.enterValue254 ? "border-red-500" : ""
              }`}
              placeholder="Enter year (e.g., 2025)"
            />
            {errors.enterValue254 && (
              <p className="text-red-500 mt-1 text-sm">{errors.enterValue254}</p>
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

export default FutureGoalsGrowth;