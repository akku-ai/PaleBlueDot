// TabContent.jsx
import React from 'react';

const TabContent = ({ currentTab, nextTab, prevTab, handleSubmit }) => {
  return (
    <div className="p-4">
      {currentTab === 0 && (
        <div>
          <h2>House Carbon Footprint Calculator</h2>
          {/* Your form inputs for House tab */}
        </div>
      )}
      {currentTab === 1 && (
        <div>
          <h2>Car Carbon Footprint Calculator</h2>
          {/* Your form inputs for Car tab */}
          <div>
            <label>Mileage:</label>
            <input type="text" placeholder="Enter mileage" />
            {/* Add other inputs */}
          </div>
        </div>
      )}
      {currentTab === 2 && (
        <div>
          <h2>Motorbike Carbon Footprint Calculator</h2>
          {/* Your form inputs for Motorbike tab */}
        </div>
      )}
      {currentTab === 3 && (
        <div>
          <h2>Bus & Rail Carbon Footprint Calculator</h2>
          {/* Your form inputs for Bus & Rail tab */}
        </div>
      )}

      <div className="flex justify-between mt-4">
        {currentTab > 0 && (
          <button onClick={prevTab} className="bg-green-500 text-white p-2">
            Previous
          </button>
        )}
        {currentTab < 3 && (
          <button onClick={nextTab} className="bg-green-500 text-white p-2">
            Next
          </button>
        )}
        {currentTab === 3 && (
          <button onClick={handleSubmit} className="bg-blue-500 text-white p-2">
            Submit
          </button>
        )}
      </div>
    </div>
  );
};

export default TabContent;
