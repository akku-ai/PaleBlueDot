import { useEffect, useState } from 'react';


function AccountMaster({ form, handleChange,fetchChemicalInfo,userEmail }) {
  const [showMessage, setShowMessage] = useState(false); // Green message
  const [showError, setShowError] = useState(false); // Red error message
   // Automatically set `industryEmail` to `userEmail` if not already set
 // Automatically set `industryEmail` to `userEmail` if not already set
   useEffect(() => {
     if (userEmail && form.industryEmail !== userEmail) {
       // Set `industryEmail` to `userEmail` only if they differ
       handleChange({ target: { name: "industryEmail", value: userEmail } });
     } else if (!userEmail && form.industryEmail) {
       // Clear `industryEmail` if `userEmail` is null (user logged out)
       handleChange({ target: { name: "industryEmail", value: "" } });
     }
   }, [userEmail, form.industryEmail]); // Only include essential dependencies
   const isPlaceholder = !form.CoreProducts;

   // Add these useEffects in your component
useEffect(() => {
  if (showError) {
    const timer = setTimeout(() => {
      setShowError(false);
    }, 3000);

    return () => clearTimeout(timer);
  }
}, [showError]);

useEffect(() => {
  if (showMessage) {
    const timer = setTimeout(() => {
      setShowMessage(false);
    }, 5000);

    return () => clearTimeout(timer);
  }
}, [showMessage]);

  const handleFetchClick = () => {
  const isIndustryNameEmpty = !form.industryName || form.industryName.trim() === "";
  const isChemicalsUsedEmpty = !form.chemicalsUsed || form.chemicalsUsed.trim() === "";

  if (isIndustryNameEmpty || isChemicalsUsedEmpty) {
    // Show error message if either field is empty
    setShowError(true);
    setShowMessage(false);
  } else {
    // Proceed with fetching both company and chemical info
    fetchChemicalInfo();
    setShowMessage(true);
    setShowError(false);
  }
};


  return (
    <div key="step-2" className="space-y-4">{/* Account */}

    <h1 className="text-3xl font-bold text-white">Company Information</h1>
    <div className="grid grid-cols-2 gap-4">
      <input
        type="text"
        name="industryName"
        value={form.industryName || ""}
        className="form-input p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500"
        placeholder="Company Name *"
        onChange={handleChange}
      />
      <input
        type="email"
        name="industryEmail"
        value={form.industryEmail ||userEmail || ""}
        className="form-input p-2 border rounded-md focus:outline-none  text-gray-700 focus:ring-2 focus:ring-blue-500"
        placeholder="Company Email *"
        onChange={handleChange}
        readOnly
      />
      <input
        type="text"
        name="CompanyWebsite"
        value={form.CompanyWebsite || ""}
        className="form-input p-2 border rounded-md focus:outline-none focus:ring-2 text-gray-700 focus:ring-blue-500"
        placeholder="Company Website *"
        onChange={handleChange}
        
      />
      
      <select
  name="CoreProducts"
  value={form.CoreProducts || ""}
  onChange={handleChange}
  className={`w-full p-2 border rounded-md focus:outline-none text-gray-700 focus:ring-2 focus:ring-blue-500 ${
    isPlaceholder ? "text-gray-400" : ""
  }`}
>
  <option value="" disabled hidden>
    Sector*
  </option>

  <option value=""></option>
  <option value="Basic Chemicals">Basic Chemicals</option>
  <option value="Speciality Chemicals">Speciality Chemicals</option>
  <option value="AgroChemicals">AgroChemicals</option>
  <option value="Pharmaceutical Chemicals">Pharmaceutical Chemicals</option>
  <option value="PetroChemicals">PetroChemicals</option>
  <option value="Other">Other</option>
</select>
       
        <input
        type="text"
        name="CompanyHeadquarters"
        value={form.CompanyHeadquarters || ""}
        className="form-input p-2 border rounded-md focus:outline-none  text-gray-700 focus:ring-2 focus:ring-blue-500"
        placeholder="Company Headquarters *"
        onChange={handleChange}
      />
       
      <div className="relative w-full">
          <input
            name="chemicalsUsed"
            value={form.chemicalsUsed || ""}
            className="form-input w-full pr-10 p-2 border rounded-md focus:outline-none focus:ring-2 text-gray-700 focus:ring-blue-500"
            placeholder="Main Product *"
            onChange={handleChange}
          />

          {/*"i" tooltip button */}
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 group">
            <div className="w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center cursor-pointer" style={{background: 'linear-gradient(135deg, #003479, #0066cc)'}}>
              i
            </div>
            <div className="absolute z-10 bottom-full mb-1 right-0 w-64 p-2 text-sm text-white bg-gray-800 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Please provide a list of your products and services, with each entry separated by a comma
            </div>
          </div>
      </div>

    </div>

     {/* Fetch Button */}
     <div className=" flex flex-col items-center">
        <div className='my-4'>
                  <button
            onClick={handleFetchClick}
            className="group relative overflow-hidden px-11 py-2 text-xl font-bold text-white rounded-lg transition-all duration-500 ease-out transform hover:scale-105 active:scale-95 bg-gradient-to-br from-blue-600 via-blue-500 to-blue-700 hover:from-blue-500  hover:to-blue-600 shadow-lg hover:shadow-xl border border-blue-400/30"
                
        >
            Confirm
        </button>
         <div className="mt-2 h-6 flex items-center justify-center w-56">
          {/* Error Message */}
          {showError && (
            <p className="text-red-600 mt-2 text-sm font-medium">
              Please fill in the inputs.
            </p>
          )}
          {/* Success Message */}
          {showMessage && (
            <p className="text-green-600 mt-2 text-sm font-medium">
              Your ESG report will be personalised with your company details.
            </p>
          )}
        </div>
          </div>
      </div>
   
   
  </div>
  );
};
 export default AccountMaster;
