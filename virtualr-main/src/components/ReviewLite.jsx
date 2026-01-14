import React from 'react';

const ReviewLite = ({ form, handleChange }) => {
  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded-lg shadow-lg text-black">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-[#003479] mb-2">
          Review Your ESG Data
        </h2>
        <p className="text-gray-600">
          Please review all the information you've entered before submitting
        </p>
      </div>

      <div className="space-y-8">
        {/* Account Information Section */}
        <div className="border-l-4 border-[#00C2CB] pl-6">
          <h3 className="text-xl font-semibold text-[#003479] mb-4 flex items-center">
            <span className="bg-[#00C2CB] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
              1
            </span>
            Account Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company Name
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {form.industryName1 || 'Not provided'}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company Email
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {form.industryEmail1 || 'Not provided'}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company Headquarters
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {form.CompanyHeadquarters1 || 'Not provided'}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company Website
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {form.CompanyWebsite1 || 'Not provided'}
              </p>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sector
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {form.CoreProducts1 || 'Not provided'}
              </p>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Chemicals Used
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {Array.isArray(form.chemicalsUsed1) 
                  ? form.chemicalsUsed1.join(', ') 
                  : form.chemicalsUsed1 || 'Not provided'}
              </p>
            </div>
          </div>
        </div>

        {/* Materiality Assessment Section */}
        <div className="border-l-4 border-[#00C2CB] pl-6">
          <h3 className="text-xl font-semibold text-[#003479] mb-4 flex items-center">
            <span className="bg-[#00C2CB] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
              2
            </span>
            Materiality Assessment
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Environment */}
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-800 mb-2">Environment</h4>
              <div className="space-y-2">
                <div>
                  <label className="block text-xs font-medium text-green-700">Category</label>
                  <p className="text-sm text-green-900">{form.environmentCategoryLite || 'Not selected'}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-green-700">Sub-Category</label>
                  <p className="text-sm text-green-900">{form.environmentSubCategoryLite || 'Not selected'}</p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-2">Social</h4>
              <div className="space-y-2">
                <div>
                  <label className="block text-xs font-medium text-blue-700">Category</label>
                  <p className="text-sm text-blue-900">{form.socialCategoryLite || 'Not selected'}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-blue-700">Sub-Category</label>
                  <p className="text-sm text-blue-900">{form.socialSubCategoryLite || 'Not selected'}</p>
                </div>
              </div>
            </div>

            {/* Governance */}
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <h4 className="font-semibold text-purple-800 mb-2">Governance</h4>
              <div className="space-y-2">
                <div>
                  <label className="block text-xs font-medium text-purple-700">Category</label>
                  <p className="text-sm text-purple-900">{form.governanceCategoryLite || 'Not selected'}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-purple-700">Sub-Category</label>
                  <p className="text-sm text-purple-900">{form.governanceSubCategoryLite || 'Not selected'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Environmental Data Section */}
        <div className="border-l-4 border-[#00C2CB] pl-6">
          <h3 className="text-xl font-semibold text-[#003479] mb-4 flex items-center">
            <span className="bg-[#00C2CB] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
              3
            </span>
            Environmental Data
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Scope 1 */}
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-800 mb-3">Scope 1 Emissions</h4>
              <div className="space-y-2 text-sm">
                <div>
                  <label className="block text-xs font-medium text-green-700">Aspect</label>
                  <p className="text-green-900">{form.aspectLite || 'Not selected'}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-green-700">Category</label>
                  <p className="text-green-900">{form.secondOptionLite || 'Not selected'}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-green-700">Sub-Type</label>
                  <p className="text-green-900">{form.subSpecificTypeLite || 'Not selected'}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-green-700">Activity Data</label>
                  <p className="text-green-900">{form.enterValue100 || '0'} {form.uom1Lite || ''}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-green-700">Carbon Footprint</label>
                  <p className="text-lg font-semibold text-green-800">
                    {form.environmentFootprintLite || '0'} {form.typeLite || 'kg CO2e'}
                  </p>
                </div>
              </div>
            </div>

            {/* Scope 2 */}
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <h4 className="font-semibold text-yellow-800 mb-3">Scope 2 Emissions</h4>
              <div className="space-y-2 text-sm">
                <div>
                  <label className="block text-xs font-medium text-yellow-700">Aspect</label>
                  <p className="text-yellow-900">{form.aspect2Lite || 'Not selected'}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-yellow-700">Category</label>
                  <p className="text-yellow-900">{form.thirdOptionLite || 'Not selected'}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-yellow-700">Sub-Type</label>
                  <p className="text-yellow-900">{form.subSpecificTypeS2Lite || 'Not selected'}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-yellow-700">Activity Data</label>
                  <p className="text-yellow-900">{form.enterValue191 || '0'} {form.uom2Lite || ''}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-yellow-700">Carbon Footprint</label>
                  <p className="text-lg font-semibold text-yellow-800">
                    {form.environmentFootprint2Lite || '0'} {form.typeS2Lite || 'kg CO2e'}
                  </p>
                </div>
              </div>
            </div>

            {/* Scope 3 */}
            <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
              <h4 className="font-semibold text-orange-800 mb-3">Scope 3 Emissions</h4>
              <div className="space-y-2 text-sm">
                <div>
                  <label className="block text-xs font-medium text-orange-700">Aspect</label>
                  <p className="text-orange-900">{form.aspect3Lite || 'Not selected'}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-orange-700">Category</label>
                  <p className="text-orange-900">{form.fourthOptionLite || 'Not selected'}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-orange-700">Sub-Type</label>
                  <p className="text-orange-900">{form.subSpecificTypeS3Lite || 'Not selected'}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-orange-700">Activity Data</label>
                  <p className="text-orange-900">{form.enterValue192 || '0'} {form.uom3Lite || ''}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-orange-700">Carbon Footprint</label>
                  <p className="text-lg font-semibold text-orange-800">
                    {form.environmentFootprint3Lite || '0'} {form.typeS3Lite || 'kg CO2e'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Total Carbon Footprint */}
          <div className="mt-6 bg-gray-100 p-4 rounded-lg border-2 border-gray-300">
            <h4 className="font-bold text-gray-800 text-center mb-2">Total Carbon Footprint</h4>
            <p className="text-2xl font-bold text-center text-[#003479]">
              {((form.environmentFootprintLite || 0) + 
                (form.environmentFootprint2Lite || 0) + 
                (form.environmentFootprint3Lite || 0)).toLocaleString()} kg CO2e
            </p>
          </div>
        </div>

        {/* Social Data Section */}
        <div className="border-l-4 border-[#00C2CB] pl-6">
          <h3 className="text-xl font-semibold text-[#003479] mb-4 flex items-center">
            <span className="bg-[#00C2CB] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
              4
            </span>
            Social Data
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Total Number of Employees
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {form.enterValue111 || 'Not provided'}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Total Number of Female Employees
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {form.enterValue112 || 'Not provided'}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Total Number of Workplace Accidents
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {form.enterValue113 || 'Not provided'}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Average Training Hours per Employee
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {form.enterValue114 || 'Not provided'}
              </p>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Organization's Net Promoter Score (NPS)
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {form.enterValue119 || 'Not provided'}
              </p>
            </div>
          </div>
        </div>

        {/* Governance Data Section */}
        <div className="border-l-4 border-[#00C2CB] pl-6">
          <h3 className="text-xl font-semibold text-[#003479] mb-4 flex items-center">
            <span className="bg-[#00C2CB] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
              5
            </span>
            Governance Data
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Whistleblower Practices
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {form.enterValue131 || 'Not provided'}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Training Program for Workers
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {form.enterValue132 || 'Not provided'}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Independent Directors Percentage
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {form.enterValue133 || 'Not provided'}%
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Average Board Member Tenure
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {form.enterValue134 || 'Not provided'} years
              </p>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Performance-based Compensation Percentage
              </label>
              <p className="text-gray-900 bg-gray-50 p-2 rounded border">
                {form.enterValue135 || 'Not provided'}%
              </p>
            </div>
          </div>
        </div>

        {/* Future Goals Section */}
        <div className="border-l-4 border-[#00C2CB] pl-6">
          <h3 className="text-xl font-semibold text-[#003479] mb-4 flex items-center">
            <span className="bg-[#00C2CB] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
              6
            </span>
            Future Goals
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-2">Short-Term Goals</h4>
              <p className="text-blue-900">
                Reduce carbon emissions by <span className="font-bold">{form.enterValue151 || '0'}%</span> by year{' '}
                <span className="font-bold">{form.enterValue152 || 'Not specified'}</span>
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-800 mb-2">Long-Term Goals</h4>
              <p className="text-green-900">
                Reduce carbon emissions by <span className="font-bold">{form.enterValue153 || '0'}%</span> by year{' '}
                <span className="font-bold">{form.enterValue154 || 'Not specified'}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Company Information (AI Generated) */}
        {form.companyInfoLite && (
          <div className="border-l-4 border-[#00C2CB] pl-6">
            <h3 className="text-xl font-semibold text-[#003479] mb-4 flex items-center">
              <span className="bg-[#00C2CB] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                7
              </span>
              Company Information
            </h3>
            <div className="bg-gray-50 p-4 rounded-lg border">
              <p className="text-gray-900 leading-relaxed whitespace-pre-wrap">
                {form.companyInfoLite}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Summary Statistics */}
      <div className="mt-8 bg-gradient-to-r from-[#003479] to-[#00C2CB] p-6 rounded-lg text-white">
        <h3 className="text-xl font-bold text-center mb-4">ESG Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold">
              {((form.environmentFootprintLite || 0) + 
                (form.environmentFootprint2Lite || 0) + 
                (form.environmentFootprint3Lite || 0)).toLocaleString()}
            </p>
            <p className="text-sm opacity-90">Total CO2e (kg)</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{form.enterValue111 || '0'}</p>
            <p className="text-sm opacity-90">Total Employees</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{form.enterValue133 || '0'}%</p>
            <p className="text-sm opacity-90">Independent Directors</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{form.enterValue151 || '0'}%</p>
            <p className="text-sm opacity-90">Short-term Reduction Goal</p>
          </div>
        </div>
      </div>

      {/* Additional information box for making report personal */}


      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-yellow-800 text-sm">
          <strong>Note:</strong> Please review all the information carefully. Once you submit, 
          this data will be used to generate your ESG report and dashboard.
        </p>
      </div>
    </div>
  );
};

export default ReviewLite;