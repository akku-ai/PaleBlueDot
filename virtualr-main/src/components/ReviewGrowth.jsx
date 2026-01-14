import React from 'react';

function ReviewGrowth({ 
  form, 
  scope1GrowthInputs = [], 
  scope2GrowthInputs = [], 
  scope3GrowthInputs = [],
  MGEInputs = [],
  MGSInputs = [],
  MGGInputs = [],
  customTextGrowth,
  setCustomTextGrowth,
}) {

    // Helper function to check if a value exists and is not empty
  const hasValue = (value) => {
    return value !== undefined && value !== null && value !== '' && value !== 0;
  };

  // Simple function to get colors for different sections
  const getSectionColor = (title) => {
    if (title.includes('Environment')) return 'green';
    if (title.includes('Social')) return 'blue';
    if (title.includes('Governance')) return 'purple';
    if (title.includes('Scope')) return 'orange';
    if (title.includes('Account')) return 'indigo';
    if (title.includes('Goals')) return 'emerald';
    if (title.includes('AI')) return 'violet';
    return 'gray';
  };

  const formatArrayInputs = (inputs, title) => {
    if (!inputs || inputs.length === 0) return null;

    const filledInputs = inputs.filter(input => 
      Object.values(input).some(value => hasValue(value))
    );

    if (filledInputs.length === 0) return null;

    const color = getSectionColor(title);

    return (
      <div className="mb-6">
        {/* Changed: Added colored header with border */}
        <h4 className={`text-lg font-semibold text-${color}-800 mb-3 border-b border-${color}-200 pb-2 bg-${color}-50 px-4 py-2 rounded-t-lg`}>
          {title}
        </h4>
        {filledInputs.map((input, index) => (
          <div key={index} className={`mb-4 p-4 bg-${color}-50/30 border border-gray-200 rounded-lg`}>
            <h5 className={`text-md font-medium text-${color}-700 mb-2`}>Entry {index + 1}</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {Object.entries(input).map(([key, value]) => {
                if (!hasValue(value)) return null;
                if (shouldSkipField(key)) return null;

                return (
                  <div key={key} className="flex flex-col">
                    {/* Changed: Dark gray text instead of light gray */}
                    <span className="text-sm text-gray-600 font-medium">{getFieldLabel(key)}:</span>
                    {/* Changed: Dark text on white background */}
                    <span className="text-gray-900 font-medium break-words bg-white px-2 py-1 rounded border mt-1">{formatValue(value)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const shouldSkipField = (fieldName) => {
    const skipFields = ['calculatedGrowthFootprint', 'calculatedGrowthFootprint2', 'calculatedGrowthFootprint3', 'id', '_id', '__v','isPredefined',];
    return skipFields.includes(fieldName);
  };

   const renderSection = (title, fields) => {
    const filledFields = fields.filter(([key, value]) => hasValue(value));

    if (filledFields.length === 0) return null;

    const color = getSectionColor(title);

    return (
      <div className="mb-6">
        {/* Changed: Added colored header with border */}
        <h4 className={`text-lg font-semibold text-${color}-800 mb-3 border-b border-${color}-200 pb-2 bg-${color}-50 px-4 py-2 rounded-t-lg`}>
          {title}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filledFields.map(([key, value]) => (
            <div key={key} className={`flex flex-col p-3 bg-${color}-50/30 border border-gray-200 rounded-lg`}>
              {/* Changed: Dark gray text instead of light gray */}
              <span className="text-sm text-gray-600 font-medium mb-1">{getFieldLabel(key)}:</span>
              {/* Changed: Dark text on white background */}
              <span className="text-gray-900 font-medium break-words bg-white px-2 py-1 rounded border">{formatValue(value)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const formatValue = (value) => {
    if (Array.isArray(value)) return value.join(', ');
    if (typeof value === 'string' && value.length > 200) return value.substring(0, 200) + '...';
    return String(value);
  };

  const getFieldLabel = (fieldName) => {
    const labelMap = {
      // Account Details
      industryName2: 'Company Name',
      industryEmail2: 'Company Email',
      CompanyHeadquarters2: 'Company Headquarters',
      CompanyWebsite2: 'Company Website',
      CoreProducts2: 'Sector',
      chemicalsUsed2: 'Chemicals Used',
      
        // Materiality SDGs Labels
  G1storeSDGs: 'Environment Linked SDG',
  G1storeSDGdisc: 'Environment SDG Description',
  G2storeSDGs: 'Social Linked SDG',
  G2storeSDGdisc: 'Social SDG Description',
  G3storeSDGs: 'Governance Linked SDG',
  G3storeSDGdisc: 'Governance SDG Description',
      // Environment Data
      facility: 'Facility',
      year: 'Year',
      month: 'Month',
      waterType: 'Water Type',
      dischargeSite: 'Discharge Site',
      enterValue: 'Usage Value (Scope 1)',
      enterValue91: 'Usage Value (Scope 2)',
      enterValue92: 'Usage Value (Scope 3)',

            // Social Data
      enterValue211: 'Total Number of Employees',
      enterValue212: 'Total Number of Female Employees',
      enterValue213: 'Total Number of Workplace Accidents',
      enterValue214: 'Average Training Hours per Employee',
      enterValue219: 'Net Promoter Score (NPS)',
      
      // Governance Data
      enterValue231: 'Whistleblower Practices',
      enterValue232: 'Training Program for Workers',
      enterValue233: 'Independent Directors Percentage',
      enterValue234: 'Average Board Member Tenure',
      enterValue235: 'Performance-Based Compensation Percentage',
      

      aspectGrowth: 'Aspect',
      secondOptionGrowth: 'Category',
      subSpecificTypeGrowth: 'Sub-Type',
      columnTextGrowth: 'Column',
      uom1Growth: 'Unit',
      typeGrowth: 'GHG Type',
      enterValue200: 'Amount',
      footprint: 'Carbon Footprint (kg CO2e)',

      aspect2Growth: 'Aspect',
      thirdOptionGrowth: 'Category',
      subSpecificTypeS2Growth: 'Sub-Type',
      columnTextS2Growth: 'Column',
      uom2Growth: 'Unit',
      typeS2Growth: 'GHG Type',
      enterValue291: 'Amount',
      footprint2: 'Carbon Footprint (kg CO2e)',

      aspect3Growth: 'Aspect',
      fourthOptionGrowth: 'Category',
      subSpecificTypeS3Growth: 'Sub-Type',
      columnTextS3Growth: 'Column',
      uom3Growth: 'Unit',
      typeS3Growth: 'GHG Type',
      enterValue292: 'Amount',
      footprint3: 'Carbon Footprint (kg CO2e)',

      enterValue251: 'Short-Term Goal - Emission Reduction (%)',
      enterValue252: 'Short-Term Goal - Target Year',
      enterValue253: 'Long-Term Goal - Emission Reduction (%)',
      enterValue254: 'Long-Term Goal - Target Year',
      companyInfoGrowth: 'AI Generated Company Information',
      aiGeneratedConsGrowth: 'AI Generated Considerations',

    };

    return labelMap[fieldName] || fieldName.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
  };

    // Organize form data into logical sections
  const accountFields = [
    ['industryName', form.industryName2],
    ['industryEmail', form.industryEmail2],
    ['CompanyHeadquarters', form.CompanyHeadquarters2],
    ['CompanyWebsite', form.CompanyWebsite2],
    ['CoreProducts', form.CoreProducts2],
    ['chemicalsUsed', form.chemicalsUsed2],
  ];

  const environmentFields = [
    ['facility', form.facility],
    ['year', form.year],
    ['month', form.month],
    ['waterType', form.waterType],
    ['dischargeSite', form.dischargeSite],
    ['enterValue', form.enterValue],
    ['enterValue91', form.enterValue91],
    ['enterValue92', form.enterValue92],
  ];

  const socialFields = [
    ['enterValue211', form.enterValue211],
    ['enterValue212', form.enterValue212],
    ['enterValue213', form.enterValue213],
    ['enterValue214', form.enterValue214],
    ['enterValue219', form.enterValue219],
  ];

  const governanceFields = [
    ['enterValue231', form.enterValue231],
    ['enterValue232', form.enterValue232],
    ['enterValue233', form.enterValue233],
    ['enterValue234', form.enterValue234],
    ['enterValue235', form.enterValue235],
  ];

  const goalsFields = [
    ['enterValue251', form.enterValue251],
    ['enterValue252', form.enterValue252],
    ['enterValue253', form.enterValue253],
    ['enterValue254', form.enterValue254],
  ];

  const aiGeneratedFields = [
    ['companyInfoGrowth', form.companyInfoGrowth],
    ['aiGeneratedCons', form.aiGeneratedConsGrowth],
  ];

 

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white text-gray-900">
      <div className="text-center mb-8">
        {/* Changed: Dark text instead of cyan */}
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Review Your ESG Data</h2>
        {/* Changed: Dark gray text instead of light gray */}
        <p className="text-gray-600">Please review all the information you've entered before submitting</p>
      </div>

      <div className="space-y-8">
          {renderSection("Account Information", accountFields)}
        {formatArrayInputs(MGEInputs, "Environment Materiality Assessment")}
        {formatArrayInputs(MGSInputs, "Social Materiality Assessment")}
        {formatArrayInputs(MGGInputs, "Governance Materiality Assessment")}
        {formatArrayInputs(scope1GrowthInputs, "Scope 1 Emissions Data")}
        {formatArrayInputs(scope2GrowthInputs, "Scope 2 Emissions Data")}
        {formatArrayInputs(scope3GrowthInputs, "Scope 3 Emissions Data")}
        {renderSection("Social Data", socialFields)}
        {renderSection("Governance Data", governanceFields)}
        {renderSection("Future Goals", goalsFields)}
        {renderSection("AI Generated Information", aiGeneratedFields)}
      </div>

      {/* Changed: Light background and dark text for summary */}
      <div className="mt-8 p-6 bg-gray-50 border border-gray-200 rounded-xl">
        <h4 className="text-lg font-semibold text-gray-800 mb-4">Summary</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
          <div className="p-3 bg-white border border-orange-200 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">
              {scope1GrowthInputs.filter(input => Object.values(input).some(value => hasValue(value))).length}
            </div>
            <div className="text-sm text-gray-600">Scope 1 Entries</div>
          </div>
          <div className="p-3 bg-white border border-blue-200 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {scope2GrowthInputs.filter(input => Object.values(input).some(value => hasValue(value))).length}
            </div>
            <div className="text-sm text-gray-600">Scope 2 Entries</div>
          </div>
          <div className="p-3 bg-white border border-green-200 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {scope3GrowthInputs.filter(input => Object.values(input).some(value => hasValue(value))).length}
            </div>
            <div className="text-sm text-gray-600">Scope 3 Entries</div>
          </div>
        </div>
      </div>

      {/* Changed: Added note section with light background */}
       <div className="mt-8 p-6 bg-indigo-50 border border-indigo-200 rounded-xl">
  <h4 className="text-lg font-semibold text-indigo-800 mb-4">Share your priorities and work on materiality, carbon emission measurement, societal impact, and governance practices to help us shape a sustainable future!</h4>
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1">Enter Message:</label>
    <textarea 
      value={customTextGrowth}
      onChange={(e) => setCustomTextGrowth(e.target.value)}
      rows={4}
      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-800"
    />
  </div>
</div>

       <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-yellow-800 text-sm">
          <strong>Note:</strong> Please review all the information carefully. Once you submit, 
          this data will be used to generate your ESG report and dashboard.
        </p>
      </div>
    </div>
    
  );
}

export default ReviewGrowth;