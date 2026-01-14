import React , {useState} from 'react';

function ReviewMaster({ 
  form, 
  scope1Inputs = [], 
  scope2Inputs = [], 
  scope3Inputs = [], 
  MAEInputs = [], 
  MASInputs = [], 
  MAGInputs = [],
  customText,
  setCustomText,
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

  // Helper function to format array inputs for display
  const formatArrayInputs = (inputs, title) => {
    if (!inputs || inputs.length === 0) return null;
    
    const filledInputs = inputs.filter(input => 
      Object.values(input).some(value => hasValue(value))
    );
    
    if (filledInputs.length === 0) return null;

    const color = getSectionColor(title);

    return (
      <div className="mb-6">
        {/* Colored header with border */}
        <h4 className={`text-lg font-semibold text-${color}-800 mb-3 border-b border-${color}-200 pb-2 bg-${color}-50 px-4 py-2 rounded-t-lg`}>
          {title}
        </h4>
        {filledInputs.map((input, index) => (
          <div key={index} className={`mb-4 p-4 bg-${color}-50/30 border border-gray-200 rounded-lg`}>
            <h5 className={`text-md font-medium text-${color}-700 mb-2`}>Entry {index + 1}</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {Object.entries(input).map(([key, value]) => {
                if (!hasValue(value)) return null;
                
                // Skip internal/technical fields that aren't meaningful to users
                if (shouldSkipField(key)) return null;
                
                return (
                  <div key={key} className="flex flex-col">
                    {/* Dark gray text instead of light gray */}
                    <span className="text-sm text-gray-600 font-medium">
                      {getFieldLabel(key)}:
                    </span>
                    {/* Dark text on white background */}
                    <span className="text-gray-900 font-medium break-words bg-white px-2 py-1 rounded border mt-1">
                      {formatValue(value)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    );
  };

  // Helper function to determine if a field should be skipped in display
  const shouldSkipField = (fieldName) => {
    const skipFields = [
      'calculatedFootprint', 'calculatedFootprint2', 'calculatedFootprint3', // These are calculated values
      'id', '_id', '__v', 'isPredefined', // Database fields
    ];
    return skipFields.includes(fieldName);
  };

  // Helper function to render form sections
  const renderSection = (title, fields) => {
    const filledFields = fields.filter(([key, value]) => hasValue(value));
    
    if (filledFields.length === 0) return null;

    const color = getSectionColor(title);

    return (
      <div className="mb-6">
        {/* Colored header with border */}
        <h4 className={`text-lg font-semibold text-${color}-800 mb-3 border-b border-${color}-200 pb-2 bg-${color}-50 px-4 py-2 rounded-t-lg`}>
          {title}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filledFields.map(([key, value]) => (
            <div key={key} className={`flex flex-col p-3 bg-${color}-50/30 border border-gray-200 rounded-lg`}>
              {/* Dark gray text instead of light gray */}
              <span className="text-sm text-gray-600 font-medium mb-1">
                {getFieldLabel(key)}:
              </span>
              {/* Dark text on white background */}
              <span className="text-gray-900 font-medium break-words bg-white px-2 py-1 rounded border">
                {formatValue(value)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Helper function to format values for better display
  const formatValue = (value) => {
    if (Array.isArray(value)) {
      return value.join(', ');
    }
    if (typeof value === 'string' && value.length > 200) {
      return value.substring(0, 200) + '...';
    }
    return String(value);
  };

  const getFieldLabel = (fieldName) => {
    const labelMap = {
      // Account Details
      industryName: 'Company Name',
      industryEmail: 'Company Email',
      CompanyHeadquarters: 'Company Headquarters',
      CompanyWebsite: 'Company Website',
      CoreProducts: 'Sector',
      chemicalsUsed: 'Chemicals Used',

        // Materiality SDGs Labels
  M1storeSDGs: 'Environment Linked SDG',
  M1storeSDGdisc: 'Environment SDG Description',
  M2storeSDGs: 'Social Linked SDG',
  M2storeSDGdisc: 'Social SDG Description',
  M3storeSDGs: 'Governance Linked SDG',
  M3storeSDGdisc: 'Governance SDG Description',
      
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
      enterValue11: 'Total Number of Employees',
      enterValue12: 'Total Number of Female Employees',
      enterValue13: 'Total Number of Workplace Accidents',
      enterValue14: 'Average Training Hours per Employee',
      enterValue19: 'Net Promoter Score (NPS)',
      
      // Governance Data
      enterValue31: 'Whistleblower Practices',
      enterValue32: 'Training Program for Workers',
      enterValue33: 'Independent Directors Percentage',
      enterValue34: 'Average Board Member Tenure',
      enterValue35: 'Performance-Based Compensation Percentage',
      
      // Goals
      enterValue51: 'Short-Term Goal - Emission Reduction (%)',
      enterValue52: 'Short-Term Goal - Target Year',
      enterValue53: 'Long-Term Goal - Emission Reduction (%)',
      enterValue54: 'Long-Term Goal - Target Year',
      
      // AI Generated Content
      companyInfo: 'AI Generated Company Information',
      aiGeneratedCons: 'AI Generated Considerations',
      
      // Footprints
      environmentFootprint: 'Environment Footprint (Scope 1)',
      environmentFootprint2: 'Environment Footprint (Scope 2)',
      environmentFootprint3: 'Environment Footprint (Scope 3)',
      socialFootprint: 'Social Footprint',
      governanceFootprint: 'Governance Footprint',
    };
    
    return labelMap[fieldName] || fieldName.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
  };

  // Organize form data into logical sections
  const accountFields = [
    ['industryName', form.industryName],
    ['industryEmail', form.industryEmail],
    ['CompanyHeadquarters', form.CompanyHeadquarters],
    ['CompanyWebsite', form.CompanyWebsite],
    ['CoreProducts', form.CoreProducts],
    ['chemicalsUsed', form.chemicalsUsed],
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
    ['environmentFootprint', form.environmentFootprint],
    ['environmentFootprint2', form.environmentFootprint2],
    ['environmentFootprint3', form.environmentFootprint3],
  ];

  const socialFields = [
    ['enterValue11', form.enterValue11],
    ['enterValue12', form.enterValue12],
    ['enterValue13', form.enterValue13],
    ['enterValue14', form.enterValue14],
    ['enterValue19', form.enterValue19],
  ];

  const governanceFields = [
    ['enterValue31', form.enterValue31],
    ['enterValue32', form.enterValue32],
    ['enterValue33', form.enterValue33],
    ['enterValue34', form.enterValue34],
    ['enterValue35', form.enterValue35],
  ];

  const goalsFields = [
    ['enterValue51', form.enterValue51],
    ['enterValue52', form.enterValue52],
    ['enterValue53', form.enterValue53],
    ['enterValue54', form.enterValue54],
  ];

  const aiGeneratedFields = [
    ['companyInfo', form.companyInfo],
    ['aiGeneratedCons', form.aiGeneratedCons],
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white text-gray-900">  
      <div className="text-center mb-8">
        {/* Dark text instead of cyan */}
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Review Your ESG Data</h2>
        {/* Dark gray text instead of light gray */}
        <p className="text-gray-600">
          Please review all the information you've entered before submitting
        </p>
      </div>

      <div className="space-y-8">
        {/* Account Information */}
        {renderSection("Account Information", accountFields)}

        {/* Materiality Assessment Inputs */}
        {formatArrayInputs(MAEInputs, "Environment Materiality Assessment")}
        {formatArrayInputs(MASInputs, "Social Materiality Assessment")}
        {formatArrayInputs(MAGInputs, "Governance Materiality Assessment")}

        {/* Scope Inputs */}
        {formatArrayInputs(scope1Inputs, "Scope 1 Emissions Data")}
        {formatArrayInputs(scope2Inputs, "Scope 2 Emissions Data")}
        {formatArrayInputs(scope3Inputs, "Scope 3 Emissions Data")}

        {/* Environment Data */}
        {renderSection("Environmental Data", environmentFields)}

        {/* Social Data */}
        {renderSection("Social Data", socialFields)}

        {/* Governance Data */}
        {renderSection("Governance Data", governanceFields)}

        {/* Goals */}
        {renderSection("Future Goals", goalsFields)}

        {/* AI Generated Content */}
        {renderSection("AI Generated Information", aiGeneratedFields)}
      </div>

      {/* Light background and dark text for summary */}
      <div className="mt-8 p-6 bg-gray-50 border border-gray-200 rounded-xl">
        <h4 className="text-lg font-semibold text-gray-800 mb-4">Summary</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
          <div className="p-3 bg-white border border-orange-200 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">
              {scope1Inputs.filter(input => Object.values(input).some(value => hasValue(value))).length}
            </div>
            <div className="text-sm text-gray-600">Scope 1 Entries</div>
          </div>
          <div className="p-3 bg-white border border-blue-200 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {scope2Inputs.filter(input => Object.values(input).some(value => hasValue(value))).length}
            </div>
            <div className="text-sm text-gray-600">Scope 2 Entries</div>
          </div>
          <div className="p-3 bg-white border border-green-200 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {scope3Inputs.filter(input => Object.values(input).some(value => hasValue(value))).length}
            </div>
            <div className="text-sm text-gray-600">Scope 3 Entries</div>
          </div>
        </div>

      </div>



      <div className="mt-8 p-6 bg-indigo-50 border border-indigo-200 rounded-xl">
  <h4 className="text-lg font-semibold text-indigo-800 mb-4">Share your priorities and work on materiality, carbon emission measurement, societal impact, and governance practices to help us shape a sustainable future!</h4>
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1">Enter Message:</label>
    <textarea 
      value={customText}
      onChange={(e) => setCustomText(e.target.value)}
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

export default ReviewMaster;