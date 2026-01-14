import { useEffect, useState } from "react";

function MaterialityAssessmentMaster({
  form,
  handleChange,
  activeTab,
  environmentalOptions = {},
  socialOptions = {},
  governanceOptions = {},
  MAEInputs,
  setMAEInputs,
  MASInputs,
  setMASInputs,
  MAGInputs,
  setMAGInputs
}) {
  const [currentTab, setCurrentTab] = useState(activeTab || "environment");
   const [showCustomForm, setShowCustomForm] = useState(false);
  const [useCustomSDG, setUseCustomSDG] = useState({});
  const [useCustomSocialSDG, setUseCustomSocialSDG] = useState({});
   const [useCustomGovernanceSDG, setUseCustomGovernanceSDG] = useState({});




  useEffect(() => {
    if (activeTab) {
      setCurrentTab(activeTab);
    }
  }, [activeTab]);

  const handleMAEChange = (index, e) => {
  const updatedInputs = [...MAEInputs];
  updatedInputs[index] = {
    ...updatedInputs[index],
    [e.target.name]: e.target.value
  };

  if (e.target.name === "environmentSubCategory") {
    const { LinkedSDGs, SDGDescription } = getSDGInfo(
      environmentalOptions,
      updatedInputs[index].environmentCategory,
      e.target.value
    );

    updatedInputs[index].M1storeSDGs = LinkedSDGs;
    updatedInputs[index].M1storeSDGdisc = SDGDescription;
  }
  if (e.target.name === "M1storeSDGs" && !useCustomSDG[index]) {
    updatedInputs[index].M1storeSDGdisc = sdgData[e.target.value] || "";}

  setMAEInputs(updatedInputs);
};

const toggleCustomSDG = (index) => {
    setUseCustomSDG((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
    if (!useCustomSDG[index]) {
      const updatedInputs = [...MAEInputs];
      updatedInputs[index].M1storeSDGs = "";
      updatedInputs[index].M1storeSDGdisc = "";
      setMAEInputs(updatedInputs);
    }
  };
  const toggleCustomSocialSDG = (index) => {
    setUseCustomSocialSDG((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
    if (!useCustomSocialSDG[index]) {
      const updatedInputs = [...MASInputs];
      updatedInputs[index].M2storeSDGs = "";
      updatedInputs[index].M2storeSDGdisc = "";
      setMASInputs(updatedInputs);
    }
  };

   const toggleCustomGovernanceSDG = (index) => {
    setUseCustomGovernanceSDG((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
    if (!useCustomGovernanceSDG[index]) {
      const updatedInputs = [...MAGInputs];
      updatedInputs[index].M3storeSDGs = "";
      updatedInputs[index].M3storeSDGdisc = "";
      setMAGInputs(updatedInputs);
    }
  };

 const handleMASChange = (index, e) => {
  const updatedInputs = [...MASInputs];
  updatedInputs[index] = {
    ...updatedInputs[index],
    [e.target.name]: e.target.value
  };

  if (e.target.name === "socialSubCategory") {
    const { LinkedSDGs, SDGDescription } = getSDGInfo(
      socialOptions,
      updatedInputs[index].socialCategory,
      e.target.value
    );

    updatedInputs[index].M2storeSDGs = LinkedSDGs;
    updatedInputs[index].M2storeSDGdisc = SDGDescription;
  }

  if (e.target.name === "M2storeSDGs" && !useCustomSDG[index]) {
    updatedInputs[index].M2storeSDGdisc = sdgData[e.target.value] || "";
  }

  setMASInputs(updatedInputs);
};

 const handleMAGChange = (index, e) => {
  const updatedInputs = [...MAGInputs];
  updatedInputs[index] = {
    ...updatedInputs[index],
    [e.target.name]: e.target.value
  };

  if (e.target.name === "governanceSubCategory") {
    const { LinkedSDGs, SDGDescription } = getSDGInfo(
      governanceOptions,
      updatedInputs[index].governanceCategory,
      e.target.value
    );

    updatedInputs[index].M3storeSDGs = LinkedSDGs;
    updatedInputs[index].M3storeSDGdisc = SDGDescription;
  }

  if (e.target.name === "M3storeSDGs" && !useCustomSDG[index]) {
    updatedInputs[index].M3storeSDGdisc = sdgData[e.target.value] || "";
  }

  setMAGInputs(updatedInputs);
};

  const getSDGInfo = (options, category, subcategory) => {
    if (!category || !subcategory) return { LinkedSDGs: "N/A", SDGDescription: "N/A" };

    const typeKey = Object.keys(options[category]?.[subcategory] || {})[0];

    const LinkedSDGs =
      (options[category]?.[subcategory]?.[typeKey]?.LinkedSDGs?.trim()) || "N/A";

    const SDGDescription =
      options[category]?.[subcategory]?.[typeKey]?.SDGDescription || "N/A";

    return { LinkedSDGs, SDGDescription };
  };

    const sdgData = {
    "SDG 1: No Poverty": "End poverty in all its forms everywhere.",
    "SDG 2: Zero Hunger": "End hunger, achieve food security and improved nutrition and promote sustainable agriculture.",
    "SDG 3: Good Health and Well-being": "Ensure healthy lives and promote well-being for all at all ages.",
    "SDG 4: Quality Education": "Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all.",
    "SDG 5: Gender Equality": "Achieve gender equality and empower all women and girls.",
    "SDG 6: Clean Water and Sanitation": "Ensure availability and sustainable management of water and sanitation for all.",
    "SDG 7: Affordable and Clean Energy": "Ensure access to affordable, reliable, sustainable and modern energy for all.",
    "SDG 8: Decent Work and Economic Growth": "Promote sustained, inclusive and sustainable economic growth, full and productive employment and decent work for all.",
    "SDG 9: Industry, Innovation and Infrastructure": "Build resilient infrastructure, promote inclusive and sustainable industrialization and foster innovation.",
    "SDG 10: Reduced Inequalities": "Reduce inequality within and among countries.",
    "SDG 11: Sustainable Cities and Communities": "Make cities and human settlements inclusive, safe, resilient and sustainable.",
    "SDG 12: Responsible Consumption and Production": "Ensure sustainable consumption and production patterns.",
    "SDG 13: Climate Action": "Take urgent action to combat climate change and its impacts.",
    "SDG 14: Life Below Water": "Conserve and sustainably use the oceans, seas and marine resources for sustainable development.",
    "SDG 15: Life on Land": "Protect, restore and promote sustainable use of terrestrial ecosystems, sustainably manage forests, combat desertification, and halt and reverse land degradation and halt biodiversity loss.",
    "SDG 16: Peace, Justice and Strong Institutions": "Promote peaceful and inclusive societies for sustainable development, provide access to justice for all and build effective, accountable and inclusive institutions at all levels.",
    "SDG 17: Partnerships for the Goals": "Strengthen the means of implementation and revitalize the Global Partnership for Sustainable Development."
  };


 


  return (
    <div className="space-y-4">
      <h1 className="text-4xl font-semibold text-white">Materiality Assessment</h1>
      <p className="text-gray-300">
        A materiality assessment identifies the relevant factors that reflect a company's impact and stakeholder expectations. It typically encompasses ESG (Environmental, Social, and Governance) metrics. It forms the basis for sustainability management and non-financial reporting.
      </p>

      {/* Environment */}
    {currentTab === "environment" && (
  <div>
    <h2 className="text-2xl font-semibold text-white mb-6">Environmental Assessment</h2>

    {(MAEInputs || []).map((form, index) => {
      const isPredefined = form.isPredefined !== false;
      const { LinkedSDGs, SDGDescription } = isPredefined
        ? getSDGInfo(environmentalOptions, form.environmentCategory, form.environmentSubCategory)
        : { LinkedSDGs: form.M1storeSDGs, SDGDescription: form.M1storeSDGdisc };

      return (
        <div key={index} className="bg-gray rounded-lg p-6 mb-6 border border-gray-700 shadow-lg">
          {/* Category & Sub-Category */}
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            {/* Category */}
            <div className="flex flex-col w-full md:w-1/2">
              <label className="text-white font-semibold mb-2">Category</label>
              {isPredefined ? (
                <select
                  name="environmentCategory"
                  value={form.environmentCategory || ""}
                  onChange={(e) => handleMAEChange(index, e)}
                  className="w-full p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                >
                  <option value="">--Select a Category--</option>
                  {Object.keys(environmentalOptions).map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  name="environmentCategory"
                  value={form.environmentCategory || ""}
                  onChange={(e) => handleMAEChange(index, e)}
                  placeholder="Enter custom category"
                  className="w-full p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              )}
            </div>

            {/* Sub-Category */}
            <div className="flex flex-col w-full md:w-1/2">
              <label className="text-white font-semibold mb-2">Sub-Category</label>
              {isPredefined && form.environmentCategory ? (
                <select
                  name="environmentSubCategory"
                  value={form.environmentSubCategory || ""}
                  onChange={(e) => handleMAEChange(index, e)}
                  className="w-full p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                >
                  <option value="">--Select a Sub-Option--</option>
                  {Object.keys(environmentalOptions[form.environmentCategory] || {}).map((subOption) => (
                    <option key={subOption} value={subOption}>
                      {subOption}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  name="environmentSubCategory"
                  value={form.environmentSubCategory || ""}
                  onChange={(e) => handleMAEChange(index, e)}
                  placeholder="Enter custom sub-category"
                  className="w-full p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              )}
            </div>
          </div>

          {/* SDG Section */}
          {(form.environmentCategory || form.environmentSubCategory) && (
            <div className="border-t border-gray-600 pt-4 mt-4">
              <div className="bg-gradient-to-r from-blue-900/30 to-green-900/30 border border-blue-500/30 rounded-lg p-4">
                <div className="flex items-center mb-4">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                  <h4 className="text-blue-400 font-semibold text-sm uppercase tracking-wide">
                    Sustainable Development Goals
                  </h4>
                </div>

                <div className="space-y-4">
                  {/* Linked SDGs */}
                  <div>
                    <div className="flex justify-between items-center">
                      <p className="text-blue-300 font-medium text-sm mb-1">Linked SDGs:</p>
                      {!isPredefined && (
                        <button
                          type="button"
                          onClick={() => toggleCustomSDG(index)}
                          className="text-sm text-blue-400 hover:text-blue-300"
                        >
                          {useCustomSDG[index] ? "Select SDG" : "Enter Custom SDG"}
                        </button>
                      )}
                    </div>
                    <div className="bg-gray-900/50 rounded-md p-3 border-l-4 border-blue-400">
                      {isPredefined ? (
                        <p className="text-gray-100 text-sm font-medium">{LinkedSDGs}</p>
                      ) : useCustomSDG[index] ? (
                        <input
                          type="text"
                          name="M1storeSDGs"
                          value={form.M1storeSDGs || ""}
                          onChange={(e) => handleMAEChange(index, e)}
                          placeholder="Enter custom SDG"
                          className="w-full p-2 bg-transparent text-gray-100 text-sm font-medium focus:outline-none"
                        />
                      ) : (
                        <select
                          name="M1storeSDGs"
                          value={form.M1storeSDGs || ""}
                          onChange={(e) => handleMAEChange(index, e)}
                          className="w-full p-2 bg-white text-black text-sm font-medium focus:outline-none"
                        >
                          <option value="">--Select an SDG--</option>
                          {Object.keys(sdgData).map((sdg) => (
                            <option key={sdg} value={sdg}>
                              {sdg}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>

                  {/* SDG Description */}
                  <div>
                    <p className="text-green-300 font-medium text-sm mb-1">SDG Description:</p>
                    <div className="bg-gray-900/50 rounded-md p-3 border-l-4 border-green-400">
                      {isPredefined ? (
                        <p className="text-gray-200 text-sm leading-relaxed">{SDGDescription}</p>
                      ) : (
                        <textarea
                          name="M1storeSDGdisc"
                          value={form.M1storeSDGdisc || ""}
                          onChange={(e) => handleMAEChange(index, e)}
                          placeholder="Enter SDG description"
                          className="w-full p-2 bg-transparent text-gray-200 text-sm leading-relaxed focus:outline-none resize-none"
                          rows="3"
                          disabled={!useCustomSDG[index] && form.M1storeSDGs}
                        />
                      )}
                    </div>
                  </div>

                  {/* Stakeholder Importance & Business Impact */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white font-medium mb-1">
                        Stakeholder Importance
                      </label>
                      <select
                        name="stakeholderImportance"
                        value={form.stakeholderImportance || ""}
                        onChange={(e) => handleMAEChange(index, e)}
                        className="w-full p-2 border rounded-md focus:outline-none text-black focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select Importance</option>
                        <option value="Very High ">Very High </option>
                        <option value="High ">High </option>
                        <option value="Moderate ">Moderate </option>
                        <option value="Low ">Low </option>
                        <option value="Very Low ">Very Low </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-white font-medium mb-1">Impact on Business</label>
                      <select
                        name="businessImpact"
                        value={form.businessImpact || ""}
                        onChange={(e) => handleMAEChange(index, e)}
                        className="w-full p-2 border rounded-md focus:outline-none text-black focus:ring-2 focus:ring-green-500"
                      >
                        <option value="">Select Impact</option>
                        <option value="Very High ">Very High </option>
                        <option value="High ">High </option>
                        <option value="Moderate ">Moderate </option>
                        <option value="Low ">Low </option>
                        <option value="Very Low ">Very Low </option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      );
    })}

    {/* Buttons */}
    <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-10">
      <button
        type="button"
        onClick={() =>
          setMAEInputs((prev) => [
            ...(prev || []),
            {
              environmentCategory: "",
              environmentSubCategory: "",
              M1storeSDGs: "",
              M1storeSDGdisc: "",
              stakeholderImportance: "",
              businessImpact: "",
              isPredefined: true
            }
          ])
        }
        className="px-8 py-4 bg-blue-500/20 text-blue-100 rounded-xl hover:bg-blue-700/30 border-2 border-blue-400 hover:border-blue-300 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold backdrop-blur-sm"
      >
        Add More Environmental Assessment
      </button>
      <button
        type="button"
        onClick={() => {
          setShowCustomForm(true);
          setMAEInputs((prev) => [
            ...(prev || []),
            {
              environmentCategory: "",
              environmentSubCategory: "",
              M1storeSDGs: "",
              M1storeSDGdisc: "",
              stakeholderImportance: "",
              businessImpact: "",
              isPredefined: false
            }
          ]);
        }}
        className="px-8 py-4 bg-green-600/20 text-green-100 rounded-xl hover:bg-green-600/30 border-2 border-green-400 hover:border-green-300 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold backdrop-blur-sm"
      >
        Add Custom Environmental Assessment
      </button>
    </div>
  </div>
)}


      {/* Social */}
{currentTab === "social" && (
  <div>
    <h2 className="text-2xl font-semibold text-white mb-6">Social Assessment</h2>

    {(MASInputs || []).map((form, index) => {
      const isPredefined = form.isPredefined !== false;
      const { LinkedSDGs, SDGDescription } = isPredefined
        ? getSDGInfo(socialOptions, form.socialCategory, form.socialSubCategory)
        : { LinkedSDGs: form.M2storeSDGs, SDGDescription: form.M2storeSDGdisc };

      return (
        <div key={index} className="bg-gray rounded-lg p-6 mb-6 border border-gray-700 shadow-lg">
          {/* Category & Sub-Category */}
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex flex-col w-full md:w-1/2">
              <label className="text-white font-semibold mb-2">Category</label>
              {isPredefined ? (
                <select
                  name="socialCategory"
                  value={form.socialCategory || ""}
                  onChange={(e) => handleMASChange(index, e)}
                  className="w-full p-3 border border-gray-600 rounded-md bg-white text-black focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">--Select a Category--</option>
                  {Object.keys(socialOptions).map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  name="socialCategory"
                  value={form.socialCategory || ""}
                  onChange={(e) => handleMASChange(index, e)}
                  placeholder="Enter custom category"
                  className="w-full p-3 border border-gray-600 rounded-md bg-white text-black focus:ring-2 focus:ring-blue-500"
                />
              )}
            </div>

            <div className="flex flex-col w-full md:w-1/2">
              <label className="text-white font-semibold mb-2">Sub-Category</label>
              {isPredefined && form.socialCategory ? (
                <select
                  name="socialSubCategory"
                  value={form.socialSubCategory || ""}
                  onChange={(e) => handleMASChange(index, e)}
                  className="w-full p-3 border border-gray-600 rounded-md bg-white text-black focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">--Select a Sub-Option--</option>
                  {Object.keys(socialOptions[form.socialCategory] || {}).map((subOption) => (
                    <option key={subOption} value={subOption}>{subOption}</option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  name="socialSubCategory"
                  value={form.socialSubCategory || ""}
                  onChange={(e) => handleMASChange(index, e)}
                  placeholder="Enter custom sub-category"
                  className="w-full p-3 border border-gray-600 rounded-md bg-white text-black focus:ring-2 focus:ring-blue-500"
                />
              )}
            </div>
          </div>

          {/* SDG Section */}
          {(form.socialCategory || form.socialSubCategory) && (
            <div className="border-t border-gray-600 pt-4 mt-4">
              <div className="bg-gradient-to-r from-blue-900/30 to-green-900/30 border border-blue-500/30 rounded-lg p-4">
                <div className="flex items-center mb-4">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                  <h4 className="text-blue-400 font-semibold text-sm uppercase tracking-wide">
                    Sustainable Development Goals
                  </h4>
                </div>

                <div className="space-y-4">
                  {/* Linked SDGs */}
                  <div>
                    <div className="flex justify-between items-center">
                      <p className="text-blue-300 font-medium text-sm mb-1">Linked SDGs:</p>
                      {!isPredefined && (
                        <button
                          type="button"
                          onClick={() => toggleCustomSocialSDG(index, "social")}
                          className="text-sm text-blue-400 hover:text-blue-300"
                        >
                          {useCustomSocialSDG[index] ? "Select SDG" : "Enter Custom SDG"}
                        </button>
                      )}
                    </div>
                    <div className="bg-gray-900/50 rounded-md p-3 border-l-4 border-blue-400">
                      {isPredefined ? (
                        <p className="text-gray-100 text-sm font-medium">{LinkedSDGs}</p>
                      ) : useCustomSocialSDG[index] ? (
                        <input
                          type="text"
                          name="M2storeSDGs"
                          value={form.M2storeSDGs || ""}
                          onChange={(e) => handleMASChange(index, e)}
                          placeholder="Enter custom SDG"
                          className="w-full p-2 bg-transparent text-gray-100 text-sm font-medium focus:outline-none"
                        />
                      ) : (
                        <select
                          name="M2storeSDGs"
                          value={form.M2storeSDGs || ""}
                          onChange={(e) => handleMASChange(index, e)}
                          className="w-full p-2 bg-white text-black text-sm font-medium focus:outline-none"
                        >
                          <option value="">--Select an SDG--</option>
                          {Object.keys(sdgData).map((sdg) => (
                            <option key={sdg} value={sdg}>{sdg}</option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>

                  {/* SDG Description */}
                  <div>
                    <p className="text-green-300 font-medium text-sm mb-1">SDG Description:</p>
                    <div className="bg-gray-900/50 rounded-md p-3 border-l-4 border-green-400">
                      {isPredefined ? (
                        <p className="text-gray-200 text-sm leading-relaxed">{SDGDescription}</p>
                      ) : (
                        <textarea
                          name="M2storeSDGdisc"
                          value={form.M2storeSDGdisc || ""}
                          onChange={(e) => handleMASChange(index, e)}
                          placeholder="Enter SDG description"
                          className="w-full p-2 bg-transparent text-gray-200 text-sm leading-relaxed focus:outline-none resize-none"
                          rows="3"
                          disabled={!useCustomSocialSDG[index] && form.M2storeSDGs}
                        />
                      )}
                    </div>
                  </div>

                  {/* Stakeholder Importance & Business Impact */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white font-medium mb-1">Stakeholder Importance</label>
                      <select
                        name="stakeholderImportance"
                        value={form.stakeholderImportance || ""}
                        onChange={(e) => handleMASChange(index, e)}
                        className="w-full p-2 border rounded-md focus:outline-none text-black focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select Importance</option>
                        <option value="Very High ">Very High </option>
                        <option value="High ">High </option>
                        <option value="Moderate ">Moderate </option>
                        <option value="Low ">Low </option>
                        <option value="Very Low ">Very Low </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-white font-medium mb-1">Impact on Business</label>
                      <select
                        name="businessImpact"
                        value={form.businessImpact || ""}
                        onChange={(e) => handleMASChange(index, e)}
                        className="w-full p-2 border rounded-md focus:outline-none text-black focus:ring-2 focus:ring-green-500"
                      >
                        <option value="">Select Impact</option>
                        <option value="Very High ">Very High </option>
                        <option value="High ">High </option>
                        <option value="Moderate ">Moderate </option>
                        <option value="Low ">Low </option>
                        <option value="Very Low ">Very Low </option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      );
    })}

    {/* Buttons */}
    <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-10">
      <button
        type="button"
        onClick={() =>
          setMASInputs((prev) => [
            ...(prev || []),
            {
              socialCategory: "",
              socialSubCategory: "",
              M2storeSDGs: "",
              M2storeSDGdisc: "",
              stakeholderImportance: "",
              businessImpact: "",
              isPredefined: true
            }
          ])
        }
        className="px-8 py-4 bg-blue-500/20 text-blue-100 rounded-xl hover:bg-blue-700/30 border-2 border-blue-400 hover:border-blue-300 transition-all duration-300 shadow-lg font-semibold"
      >
        Add More Social Assessment
      </button>
      <button
        type="button"
        onClick={() => {
          setShowCustomForm(true);
          setMASInputs((prev) => [
            ...(prev || []),
            {
              socialCategory: "",
              socialSubCategory: "",
              M2storeSDGs: "",
              M2storeSDGdisc: "",
              stakeholderImportance: "",
              businessImpact: "",
              isPredefined: false
            }
          ]);
        }}
        className="px-8 py-4 bg-green-600/20 text-green-100 rounded-xl hover:bg-green-600/30 border-2 border-green-400 hover:border-green-300 transition-all duration-300 shadow-lg font-semibold"
      >
        Add Custom Social Assessment
      </button>
    </div>
  </div>
)}


      {/* Governance */}
{currentTab === "governance" && (
  <div>
    <h2 className="text-2xl font-semibold text-white mb-6">Governance Assessment</h2>

    {(MAGInputs || []).map((form, index) => {
      const isPredefined = form.isPredefined !== false;
      const { LinkedSDGs, SDGDescription } = isPredefined
        ? getSDGInfo(governanceOptions, form.governanceCategory, form.governanceSubCategory)
        : { LinkedSDGs: form.M3storeSDGs, SDGDescription: form.M3storeSDGdisc };

      return (
        <div key={index} className="bg-gray rounded-lg p-6 mb-6 border border-gray-700 shadow-lg">
          {/* Category & Sub-Category */}
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex flex-col w-full md:w-1/2">
              <label className="text-white font-semibold mb-2">Category</label>
              {isPredefined ? (
                <select
                  name="governanceCategory"
                  value={form.governanceCategory || ""}
                  onChange={(e) => handleMAGChange(index, e)}
                  className="w-full p-3 border border-gray-600 rounded-md bg-white text-black focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">--Select a Category--</option>
                  {Object.keys(governanceOptions).map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  name="governanceCategory"
                  value={form.governanceCategory || ""}
                  onChange={(e) => handleMAGChange(index, e)}
                  placeholder="Enter custom category"
                  className="w-full p-3 border border-gray-600 rounded-md bg-white text-black focus:ring-2 focus:ring-blue-500"
                />
              )}
            </div>

            <div className="flex flex-col w-full md:w-1/2">
              <label className="text-white font-semibold mb-2">Sub-Category</label>
              {isPredefined && form.governanceCategory ? (
                <select
                  name="governanceSubCategory"
                  value={form.governanceSubCategory || ""}
                  onChange={(e) => handleMAGChange(index, e)}
                  className="w-full p-3 border border-gray-600 rounded-md bg-white text-black focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">--Select a Sub-Option--</option>
                  {Object.keys(governanceOptions[form.governanceCategory] || {}).map((subOption) => (
                    <option key={subOption} value={subOption}>{subOption}</option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  name="governanceSubCategory"
                  value={form.governanceSubCategory || ""}
                  onChange={(e) => handleMAGChange(index, e)}
                  placeholder="Enter custom sub-category"
                  className="w-full p-3 border border-gray-600 rounded-md bg-white text-black focus:ring-2 focus:ring-blue-500"
                />
              )}
            </div>
          </div>

          {/* SDG Section */}
          {(form.governanceCategory || form.governanceSubCategory) && (
            <div className="border-t border-gray-600 pt-4 mt-4">
              <div className="bg-gradient-to-r from-blue-900/30 to-green-900/30 border border-blue-500/30 rounded-lg p-4">
                <div className="flex items-center mb-4">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                  <h4 className="text-blue-400 font-semibold text-sm uppercase tracking-wide">
                    Sustainable Development Goals
                  </h4>
                </div>

                <div className="space-y-4">
                  {/* Linked SDGs */}
                  <div>
                    <div className="flex justify-between items-center">
                      <p className="text-blue-300 font-medium text-sm mb-1">Linked SDGs:</p>
                      {!isPredefined && (
                        <button
                          type="button"
                          onClick={() => toggleCustomGovernanceSDG(index, "governance")}
                          className="text-sm text-blue-400 hover:text-blue-300"
                        >
                          {useCustomGovernanceSDG[index] ? "Select SDG" : "Enter Custom SDG"}
                        </button>
                      )}
                    </div>
                    <div className="bg-gray-900/50 rounded-md p-3 border-l-4 border-blue-400">
                      {isPredefined ? (
                        <p className="text-gray-100 text-sm font-medium">{LinkedSDGs}</p>
                      ) : useCustomGovernanceSDG[index] ? (
                        <input
                          type="text"
                          name="M3storeSDGs"
                          value={form.M3storeSDGs || ""}
                          onChange={(e) => handleMAGChange(index, e)}
                          placeholder="Enter custom SDG"
                          className="w-full p-2 bg-transparent text-gray-100 text-sm font-medium focus:outline-none"
                        />
                      ) : (
                        <select
                          name="M3storeSDGs"
                          value={form.M3storeSDGs || ""}
                          onChange={(e) => handleMAGChange(index, e)}
                          className="w-full p-2 bg-white text-black text-sm font-medium focus:outline-none"
                        >
                          <option value="">--Select an SDG--</option>
                          {Object.keys(sdgData).map((sdg) => (
                            <option key={sdg} value={sdg}>{sdg}</option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>

                  {/* SDG Description */}
                  <div>
                    <p className="text-green-300 font-medium text-sm mb-1">SDG Description:</p>
                    <div className="bg-gray-900/50 rounded-md p-3 border-l-4 border-green-400">
                      {isPredefined ? (
                        <p className="text-gray-200 text-sm leading-relaxed">{SDGDescription}</p>
                      ) : (
                        <textarea
                          name="M3storeSDGdisc"
                          value={form.M3storeSDGdisc || ""}
                          onChange={(e) => handleMAGChange(index, e)}
                          placeholder="Enter SDG description"
                          className="w-full p-2 bg-transparent text-gray-200 text-sm leading-relaxed focus:outline-none resize-none"
                          rows="3"
                          disabled={!useCustomGovernanceSDG[index] && form.M3storeSDGs}
                        />
                      )}
                    </div>
                  </div>

                  {/* Stakeholder Importance & Business Impact */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white font-medium mb-1">Stakeholder Importance</label>
                      <select
                        name="stakeholderImportance"
                        value={form.stakeholderImportance || ""}
                        onChange={(e) => handleMAGChange(index, e)}
                        className="w-full p-2 border rounded-md focus:outline-none text-black focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select Importance</option>
                        <option value="Very High ">Very High </option>
                        <option value="High ">High </option>
                        <option value="Moderate ">Moderate </option>
                        <option value="Low ">Low </option>
                        <option value="Very Low ">Very Low </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-white font-medium mb-1">Impact on Business</label>
                      <select
                        name="businessImpact"
                        value={form.businessImpact || ""}
                        onChange={(e) => handleMAGChange(index, e)}
                        className="w-full p-2 border rounded-md focus:outline-none text-black focus:ring-2 focus:ring-green-500"
                      >
                        <option value="">Select Impact</option>
                        <option value="Very High ">Very High </option>
                        <option value="High ">High </option>
                        <option value="Moderate ">Moderate </option>
                        <option value="Low ">Low </option>
                        <option value="Very Low ">Very Low </option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      );
    })}

    {/* Buttons */}
    <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-10">
      <button
        type="button"
        onClick={() =>
          setMAGInputs((prev) => [
            ...(prev || []),
            {
              governanceCategory: "",
              governanceSubCategory: "",
              M3storeSDGs: "",
              M3storeSDGdisc: "",
              stakeholderImportance: "",
              businessImpact: "",
              isPredefined: true
            }
          ])
        }
        className="px-8 py-4 bg-blue-500/20 text-blue-100 rounded-xl hover:bg-blue-700/30 border-2 border-blue-400 hover:border-blue-300 transition-all duration-300 shadow-lg font-semibold"
      >
        Add More Governance Assessment
      </button>
      <button
        type="button"
        onClick={() => {
          setShowCustomForm(true);
          setMAGInputs((prev) => [
            ...(prev || []),
            {
              governanceCategory: "",
              governanceSubCategory: "",
              M3storeSDGs: "",
              M3storeSDGdisc: "",
              stakeholderImportance: "",
              businessImpact: "",
              isPredefined: false
            }
          ]);
        }}
        className="px-8 py-4 bg-green-600/20 text-green-100 rounded-xl hover:bg-green-600/30 border-2 border-green-400 hover:border-green-300 transition-all duration-300 shadow-lg font-semibold"
      >
        Add Custom Governance Assessment
      </button>
    </div>
  </div>
)}

    </div>
  );
}

export default MaterialityAssessmentMaster;