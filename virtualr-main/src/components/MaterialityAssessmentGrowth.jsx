import { useEffect, useState } from "react";

function MaterialityAssessmentGrowth({
  form,
  handleChange,
  activeTab,
  environmentalOptions = {},
  socialOptions = {},
  governanceOptions = {},
  MGEInputs,
  setMGEInputs,
  MGSInputs,
  setMGSInputs,
  MGGInputs,
  setMGGInputs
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

  const handleMGEChange = (index, e) => {
    const updatedInputs = [...MGEInputs];
    updatedInputs[index] = {
      ...updatedInputs[index],
      [e.target.name]: e.target.value
    };

    if (e.target.name === "environmentSubCategoryGrowth") {
      const { LinkedSDGs, SDGDescription } = getSDGInfo(
        environmentalOptions,
        updatedInputs[index].environmentCategoryGrowth,
        e.target.value
      );

      updatedInputs[index].G1storeSDGs = LinkedSDGs;
      updatedInputs[index].G1storeSDGdisc = SDGDescription;
    }
    if (e.target.name === "G1storeSDGs" && !useCustomSDG[index]) {
      updatedInputs[index].G1storeSDGdisc = sdgData[e.target.value] || "";
    }

    setMGEInputs(updatedInputs);
  };

  const toggleCustomSDG = (index) => {
    setUseCustomSDG((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
    if (!useCustomSDG[index]) {
      const updatedInputs = [...MGEInputs];
      updatedInputs[index].G1storeSDGs = "";
      updatedInputs[index].G1storeSDGdisc = "";
      setMGEInputs(updatedInputs);
    }
  };

  const handleMGSChange = (index, e) => {
    const updatedInputs = [...MGSInputs];
    updatedInputs[index] = {
      ...updatedInputs[index],
      [e.target.name]: e.target.value
    };

    if (e.target.name === "socialSubCategoryGrowth") {
      const { LinkedSDGs, SDGDescription } = getSDGInfo(
        socialOptions,
        updatedInputs[index].socialCategoryGrowth,
        e.target.value
      );

      updatedInputs[index].G2storeSDGs = LinkedSDGs;
      updatedInputs[index].G2storeSDGdisc = SDGDescription;
    }
    if (e.target.name === "G2storeSDGs" && !useCustomSocialSDG[index]) {
      updatedInputs[index].G2storeSDGdisc = sdgData[e.target.value] || "";
    }

    setMGSInputs(updatedInputs);
  };

  const toggleCustomSocialSDG = (index) => {
    setUseCustomSocialSDG((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
    if (!useCustomSocialSDG[index]) {
      const updatedInputs = [...MGSInputs];
      updatedInputs[index].G2storeSDGs = "";
      updatedInputs[index].G2storeSDGdisc = "";
      setMGSInputs(updatedInputs);
    }
  };

  const handleMGGChange = (index, e) => {
    const updatedInputs = [...MGGInputs];
    updatedInputs[index] = {
      ...updatedInputs[index],
      [e.target.name]: e.target.value
    };

    if (e.target.name === "governanceSubCategoryGrowth") {
      const { LinkedSDGs, SDGDescription } = getSDGInfo(
        governanceOptions,
        updatedInputs[index].governanceCategoryGrowth,
        e.target.value
      );

      updatedInputs[index].G3storeSDGs = LinkedSDGs;
      updatedInputs[index].G3storeSDGdisc = SDGDescription;
    }
    if (e.target.name === "G3storeSDGs" && !useCustomGovernanceSDG[index]) {
      updatedInputs[index].G3storeSDGdisc = sdgData[e.target.value] || "";
    }

    setMGGInputs(updatedInputs);
  };

  const toggleCustomGovernanceSDG = (index) => {
    setUseCustomGovernanceSDG((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
    if (!useCustomGovernanceSDG[index]) {
      const updatedInputs = [...MGGInputs];
      updatedInputs[index].G3storeSDGs = "";
      updatedInputs[index].G3storeSDGdisc = "";
      setMGGInputs(updatedInputs);
    }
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
    <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4 sm:mb-6 px-2">Environmental Assessment</h2>

    {(MGEInputs || []).map((form, index) => {
      const isPredefined = form.isPredefined !== false;
      const { LinkedSDGs, SDGDescription } = isPredefined
        ? getSDGInfo(
            environmentalOptions,
            form.environmentCategoryGrowth,
            form.environmentSubCategoryGrowth
          )
        : { LinkedSDGs: form.G1storeSDGs, SDGDescription: form.G1storeSDGdisc };

      return (
        <div
          key={index}
          className="bg-gray rounded-lg p-4 sm:p-6 mb-4 sm:mb-6 mx-2 sm:mx-0 border border-gray-700 shadow-lg"
        >
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="flex flex-col w-full sm:w-1/2">
              <label className="text-white font-semibold mb-2 text-sm sm:text-base">Category</label>
              {isPredefined ? (
                <select
                  name="environmentCategoryGrowth"
                  value={form.environmentCategoryGrowth || ""}
                  onChange={(e) => handleMGEChange(index, e)}
                  className="w-full p-2 sm:p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm sm:text-base"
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
                  name="environmentCategoryGrowth"
                  value={form.environmentCategoryGrowth || ""}
                  onChange={(e) => handleMGEChange(index, e)}
                  placeholder="Enter custom category"
                  className="w-full p-2 sm:p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm sm:text-base"
                />
              )}
            </div>

            <div className="flex flex-col w-full sm:w-1/2">
              <label className="text-white font-semibold mb-2 text-sm sm:text-base">Sub-Category</label>
              {isPredefined && form.environmentCategoryGrowth ? (
                <select
                  name="environmentSubCategoryGrowth"
                  value={form.environmentSubCategoryGrowth || ""}
                  onChange={(e) => handleMGEChange(index, e)}
                  className="w-full p-2 sm:p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm sm:text-base"
                >
                  <option value="">--Select a Sub-Option--</option>
                  {Object.keys(environmentalOptions[form.environmentCategoryGrowth] || {}).map((subOption) => (
                    <option key={subOption} value={subOption}>
                      {subOption}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  name="environmentSubCategoryGrowth"
                  value={form.environmentSubCategoryGrowth || ""}
                  onChange={(e) => handleMGEChange(index, e)}
                  placeholder="Enter custom sub-category"
                  className="w-full p-2 sm:p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm sm:text-base"
                />
              )}
            </div>
          </div>

          {(form.environmentCategoryGrowth || form.environmentSubCategoryGrowth) && (
            <div className="border-t border-gray-600 pt-4 mt-4">
              <div className="bg-gradient-to-r from-blue-900/30 to-green-900/30 border border-blue-500/30 rounded-lg p-3 sm:p-4">
                <div className="flex items-center mb-4">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                  <h4 className="text-blue-400 font-semibold text-xs sm:text-sm uppercase tracking-wide">
                    Sustainable Development Goals
                  </h4>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0">
                      <p className="text-blue-300 font-medium text-sm mb-1">Linked SDGs:</p>
                      {!isPredefined && (
                        <button
                          type="button"
                          onClick={() => toggleCustomSDG(index)}
                          className="text-xs sm:text-sm text-blue-400 hover:text-blue-300 self-start sm:self-auto"
                        >
                          {useCustomSDG[index] ? "Select SDG" : "Enter Custom SDG"}
                        </button>
                      )}
                    </div>
                    <div className="bg-gray-900/50 rounded-md p-2 sm:p-3 border-l-4 border-blue-400">
                      {isPredefined ? (
                        <p className="text-gray-100 text-xs sm:text-sm font-medium break-words">{LinkedSDGs}</p>
                      ) : useCustomSDG[index] ? (
                        <input
                          type="text"
                          name="G1storeSDGs"
                          value={form.G1storeSDGs || ""}
                          onChange={(e) => handleMGEChange(index, e)}
                          placeholder="Enter custom SDG"
                          className="w-full p-2 bg-transparent text-gray-100 text-xs sm:text-sm font-medium focus:outline-none"
                        />
                      ) : (
                        <select
                          name="G1storeSDGs"
                          value={form.G1storeSDGs || ""}
                          onChange={(e) => handleMGEChange(index, e)}
                          className="w-full p-2 bg-white text-black text-xs sm:text-sm font-medium focus:outline-none"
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

                  <div>
                    <p className="text-green-300 font-medium text-sm mb-1">SDG Description:</p>
                    <div className="bg-gray-900/50 rounded-md p-2 sm:p-3 border-l-4 border-green-400">
                      {isPredefined ? (
                        <p className="text-gray-200 text-xs sm:text-sm leading-relaxed break-words">{SDGDescription}</p>
                      ) : (
                        <textarea
                          name="G1storeSDGdisc"
                          value={form.G1storeSDGdisc || ""}
                          onChange={(e) => handleMGEChange(index, e)}
                          placeholder="Enter SDG description"
                          className="w-full p-2 bg-transparent text-gray-200 text-xs sm:text-sm leading-relaxed focus:outline-none resize-none"
                          rows="3"
                          disabled={!useCustomSDG[index] && form.G1storeSDGs}
                        />
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor={`stakeholderImportance-${index}`} className="block text-white font-medium mb-1 text-sm">
                        Stakeholder Importance
                      </label>
                      <select
                        name="stakeholderImportance"
                        value={form.stakeholderImportance || ""}
                        onChange={(e) => handleMGEChange(index, e)}
                        className="w-full p-2 border rounded-md focus:outline-none text-black focus:ring-2 focus:ring-blue-500 text-sm"
                      >
                        <option value="" >
                          Select Importance
                        </option>
                        <option value="Very High ">Very High </option>
                        <option value="High ">High </option>
                        <option value="Moderate ">Moderate </option>
                        <option value="Low ">Low </option>
                        <option value="Very Low ">Very Low </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-white font-medium mb-1 text-sm">Impact on Business</label>
                      <select
                        name="businessImpact"
                        value={form.businessImpact || ""}
                        onChange={(e) => handleMGEChange(index, e)}
                        className="w-full p-2 border rounded-md focus:outline-none text-black focus:ring-2 focus:ring-green-500 text-sm"
                      >
                        <option value="" >
                          Select Impact
                        </option>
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

    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-10 px-2 sm:px-0">
      <button
        type="button"
        onClick={() =>
          setMGEInputs((prev) => [
            ...(prev || []),
            {
              environmentCategoryGrowth: "",
              environmentSubCategoryGrowth: "",
              G1storeSDGs: "",
              G1storeSDGdisc: "",
              stakeholderImportance: "",
              businessImpact: "",
              isPredefined: true
            }
          ])
        }
        className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-blue-500/20 text-blue-100 rounded-xl hover:bg-blue-700/30 border-2 border-blue-400 hover:border-blue-300 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold backdrop-blur-sm text-sm sm:text-base text-center"
      >
        Add More Environmental Assessment
      </button>
      <button
        type="button"
        onClick={() => {
          setShowCustomForm(true);
          setMGEInputs((prev) => [
            ...(prev || []),
            {
              environmentCategoryGrowth: "",
              environmentSubCategoryGrowth: "",
              G1storeSDGs: "",
              G1storeSDGdisc: "",
              stakeholderImportance: "",
              businessImpact: "",
              isPredefined: false
            }
          ]);
        }}
        className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-green-600/20 text-green-100 rounded-xl hover:bg-green-600/30 border-2 border-green-400 hover:border-green-300 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold backdrop-blur-sm text-sm sm:text-base text-center"
      >
        Add Custom Environmental Assessment
      </button>
    </div>
  </div>
)}

     {/* Social */}
{currentTab === "social" && (
  <div>
    <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4 sm:mb-6 px-2">Social Assessment</h2>

    {(MGSInputs || []).map((form, index) => {
      const isPredefined = form.isPredefined !== false;
      const { LinkedSDGs, SDGDescription } = isPredefined
        ? getSDGInfo(
            socialOptions,
            form.socialCategoryGrowth,
            form.socialSubCategoryGrowth
          )
        : { LinkedSDGs: form.G2storeSDGs, SDGDescription: form.G2storeSDGdisc };

      return (
        <div
          key={index}
          className="bg-gray rounded-lg p-4 sm:p-6 mb-4 sm:mb-6 mx-2 sm:mx-0 border border-gray-700 shadow-lg"
        >
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="flex flex-col w-full sm:w-1/2">
              <label className="text-white font-semibold mb-2 text-sm sm:text-base">Category</label>
              {isPredefined ? (
                <select
                  name="socialCategoryGrowth"
                  value={form.socialCategoryGrowth || ""}
                  onChange={(e) => handleMGSChange(index, e)}
                  className="w-full p-2 sm:p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm sm:text-base"
                >
                  <option value="">--Select a Category--</option>
                  {Object.keys(socialOptions).map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  name="socialCategoryGrowth"
                  value={form.socialCategoryGrowth || ""}
                  onChange={(e) => handleMGSChange(index, e)}
                  placeholder="Enter custom category"
                  className="w-full p-2 sm:p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm sm:text-base"
                />
              )}
            </div>

            <div className="flex flex-col w-full sm:w-1/2">
              <label className="text-white font-semibold mb-2 text-sm sm:text-base">Sub-Category</label>
              {isPredefined && form.socialCategoryGrowth ? (
                <select
                  name="socialSubCategoryGrowth"
                  value={form.socialSubCategoryGrowth || ""}
                  onChange={(e) => handleMGSChange(index, e)}
                  className="w-full p-2 sm:p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm sm:text-base"
                >
                  <option value="">--Select a Sub-Option--</option>
                  {Object.keys(socialOptions[form.socialCategoryGrowth] || {}).map((subOption) => (
                    <option key={subOption} value={subOption}>
                      {subOption}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  name="socialSubCategoryGrowth"
                  value={form.socialSubCategoryGrowth || ""}
                  onChange={(e) => handleMGSChange(index, e)}
                  placeholder="Enter custom sub-category"
                  className="w-full p-2 sm:p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm sm:text-base"
                />
              )}
            </div>
          </div>

          {(form.socialCategoryGrowth || form.socialSubCategoryGrowth) && (
            <div className="border-t border-gray-600 pt-4 mt-4">
              <div className="bg-gradient-to-r from-blue-900/30 to-green-900/30 border border-blue-500/30 rounded-lg p-3 sm:p-4">
                <div className="flex items-center mb-4">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                  <h4 className="text-blue-400 font-semibold text-xs sm:text-sm uppercase tracking-wide">
                    Sustainable Development Goals
                  </h4>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0">
                      <p className="text-blue-300 font-medium text-sm mb-1">Linked SDGs:</p>
                      {!isPredefined && (
                        <button
                          type="button"
                          onClick={() => toggleCustomSocialSDG(index)}
                          className="text-xs sm:text-sm text-blue-400 hover:text-blue-300 self-start sm:self-auto"
                        >
                          {useCustomSocialSDG[index] ? "Select SDG" : "Enter Custom SDG"}
                        </button>
                      )}
                    </div>
                    <div className="bg-gray-900/50 rounded-md p-2 sm:p-3 border-l-4 border-blue-400">
                      {isPredefined ? (
                        <p className="text-gray-100 text-xs sm:text-sm font-medium break-words">{LinkedSDGs}</p>
                      ) : useCustomSocialSDG[index] ? (
                        <input
                          type="text"
                          name="G2storeSDGs"
                          value={form.G2storeSDGs || ""}
                          onChange={(e) => handleMGSChange(index, e)}
                          placeholder="Enter custom SDG"
                          className="w-full p-2 bg-transparent text-gray-100 text-xs sm:text-sm font-medium focus:outline-none"
                        />
                      ) : (
                        <select
                          name="G2storeSDGs"
                          value={form.G2storeSDGs || ""}
                          onChange={(e) => handleMGSChange(index, e)}
                          className="w-full p-2 bg-white text-black text-xs sm:text-sm font-medium focus:outline-none"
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

                  <div>
                    <p className="text-green-300 font-medium text-sm mb-1">SDG Description:</p>
                    <div className="bg-gray-900/50 rounded-md p-2 sm:p-3 border-l-4 border-green-400">
                      {isPredefined ? (
                        <p className="text-gray-200 text-xs sm:text-sm leading-relaxed break-words">{SDGDescription}</p>
                      ) : (
                        <textarea
                          name="G2storeSDGdisc"
                          value={form.G2storeSDGdisc || ""}
                          onChange={(e) => handleMGSChange(index, e)}
                          placeholder="Enter SDG description"
                          className="w-full p-2 bg-transparent text-gray-200 text-xs sm:text-sm leading-relaxed focus:outline-none resize-none"
                          rows="3"
                          disabled={!useCustomSocialSDG[index] && form.G2storeSDGs}
                        />
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor={`stakeholderImportance-${index}`} className="block text-white font-medium mb-1 text-sm">
                        Stakeholder Importance
                      </label>
                      <select
                        name="stakeholderImportance"
                        value={form.stakeholderImportance || ""}
                        onChange={(e) => handleMGSChange(index, e)}
                        className="w-full p-2 border rounded-md focus:outline-none text-black focus:ring-2 focus:ring-blue-500 text-sm"
                      >
                        <option value="" >
                          Select Importance
                        </option>
                        <option value="Very High ">Very High </option>
                        <option value="High ">High </option>
                        <option value="Moderate ">Moderate</option>
                        <option value="Low ">Low </option>
                        <option value="Very Low ">Very Low </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-white font-medium mb-1 text-sm">Impact on Business</label>
                      <select
                        name="businessImpact"
                        value={form.businessImpact || ""}
                        onChange={(e) => handleMGSChange(index, e)}
                        className="w-full p-2 border rounded-md focus:outline-none text-black focus:ring-2 focus:ring-green-500 text-sm"
                      >
                        <option value="" >
                          Select Impact
                        </option>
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

    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-10 px-2 sm:px-0">
      <button
        type="button"
        onClick={() =>
          setMGSInputs((prev) => [
            ...(prev || []),
            {
              socialCategoryGrowth: "",
              socialSubCategoryGrowth: "",
              G2storeSDGs: "",
              G2storeSDGdisc: "",
              stakeholderImportance: "",
              businessImpact: "",
              isPredefined: true
            }
          ])
        }
        className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-blue-500/20 text-blue-100 rounded-xl hover:bg-blue-700/30 border-2 border-blue-400 hover:border-blue-300 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold backdrop-blur-sm text-sm sm:text-base text-center"
      >
        Add More Social Assessment
      </button>
      <button
        type="button"
        onClick={() => {
          setShowCustomForm(true);
          setMGSInputs((prev) => [
            ...(prev || []),
            {
              socialCategoryGrowth: "",
              socialSubCategoryGrowth: "",
              G2storeSDGs: "",
              G2storeSDGdisc: "",
              stakeholderImportance: "",
              businessImpact: "",
              isPredefined: false
            }
          ]);
        }}
        className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-green-600/20 text-green-100 rounded-xl hover:bg-green-600/30 border-2 border-green-400 hover:border-green-300 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold backdrop-blur-sm text-sm sm:text-base text-center"
      >
        Add Custom Social Assessment
      </button>
    </div>
  </div>
)}

      {/* Governance */}
     {currentTab === "governance" && (
  <div>
    <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4 sm:mb-6 px-2">Governance Assessment</h2>

    {(MGGInputs || []).map((form, index) => {
      const isPredefined = form.isPredefined !== false;
      const { LinkedSDGs, SDGDescription } = isPredefined
        ? getSDGInfo(
            governanceOptions,
            form.governanceCategoryGrowth,
            form.governanceSubCategoryGrowth
          )
        : { LinkedSDGs: form.G3storeSDGs, SDGDescription: form.G3storeSDGdisc };

      return (
        <div
          key={index}
          className="bg-gray rounded-lg p-4 sm:p-6 mb-4 sm:mb-6 mx-2 sm:mx-0 border border-gray-700 shadow-lg"
        >
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="flex flex-col w-full sm:w-1/2">
              <label className="text-white font-semibold mb-2 text-sm sm:text-base">Category</label>
              {isPredefined ? (
                <select
                  name="governanceCategoryGrowth"
                  value={form.governanceCategoryGrowth || ""}
                  onChange={(e) => handleMGGChange(index, e)}
                  className="w-full p-2 sm:p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm sm:text-base"
                >
                  <option value="">--Select a Category--</option>
                  {Object.keys(governanceOptions).map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  name="governanceCategoryGrowth"
                  value={form.governanceCategoryGrowth || ""}
                  onChange={(e) => handleMGGChange(index, e)}
                  placeholder="Enter custom category"
                  className="w-full p-2 sm:p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm sm:text-base"
                />
              )}
            </div>

            <div className="flex flex-col w-full sm:w-1/2">
              <label className="text-white font-semibold mb-2 text-sm sm:text-base">Sub-Category</label>
              {isPredefined && form.governanceCategoryGrowth ? (
                <select
                  name="governanceSubCategoryGrowth"
                  value={form.governanceSubCategoryGrowth || ""}
                  onChange={(e) => handleMGGChange(index, e)}
                  className="w-full p-2 sm:p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm sm:text-base"
                >
                  <option value="">--Select a Sub-Option--</option>
                  {Object.keys(governanceOptions[form.governanceCategoryGrowth] || {}).map((subOption) => (
                    <option key={subOption} value={subOption}>
                      {subOption}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  name="governanceSubCategoryGrowth"
                  value={form.governanceSubCategoryGrowth || ""}
                  onChange={(e) => handleMGGChange(index, e)}
                  placeholder="Enter custom sub-category"
                  className="w-full p-2 sm:p-3 border border-gray-600 rounded-md focus:outline-none bg-white text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm sm:text-base"
                />
              )}
            </div>
          </div>

          {(form.governanceCategoryGrowth || form.governanceSubCategoryGrowth) && (
            <div className="border-t border-gray-600 pt-4 mt-4">
              <div className="bg-gradient-to-r from-blue-900/30 to-green-900/30 border border-blue-500/30 rounded-lg p-3 sm:p-4">
                <div className="flex items-center mb-4">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                  <h4 className="text-blue-400 font-semibold text-xs sm:text-sm uppercase tracking-wide">
                    Sustainable Development Goals
                  </h4>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0">
                      <p className="text-blue-300 font-medium text-sm mb-1">Linked SDGs:</p>
                      {!isPredefined && (
                        <button
                          type="button"
                          onClick={() => toggleCustomGovernanceSDG(index)}
                          className="text-xs sm:text-sm text-blue-400 hover:text-blue-300 self-start sm:self-auto"
                        >
                          {useCustomGovernanceSDG[index] ? "Select SDG" : "Enter Custom SDG"}
                        </button>
                      )}
                    </div>
                    <div className="bg-gray-900/50 rounded-md p-2 sm:p-3 border-l-4 border-blue-400">
                      {isPredefined ? (
                        <p className="text-gray-100 text-xs sm:text-sm font-medium break-words">{LinkedSDGs}</p>
                      ) : useCustomGovernanceSDG[index] ? (
                        <input
                          type="text"
                          name="G3storeSDGs"
                          value={form.G3storeSDGs || ""}
                          onChange={(e) => handleMGGChange(index, e)}
                          placeholder="Enter custom SDG"
                          className="w-full p-2 bg-transparent text-gray-100 text-xs sm:text-sm font-medium focus:outline-none"
                        />
                      ) : (
                        <select
                          name="G3storeSDGs"
                          value={form.G3storeSDGs || ""}
                          onChange={(e) => handleMGGChange(index, e)}
                          className="w-full p-2 bg-white text-black text-xs sm:text-sm font-medium focus:outline-none"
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

                  <div>
                    <p className="text-green-300 font-medium text-sm mb-1">SDG Description:</p>
                    <div className="bg-gray-900/50 rounded-md p-2 sm:p-3 border-l-4 border-green-400">
                      {isPredefined ? (
                        <p className="text-gray-200 text-xs sm:text-sm leading-relaxed break-words">{SDGDescription}</p>
                      ) : (
                        <textarea
                          name="G3storeSDGdisc"
                          value={form.G3storeSDGdisc || ""}
                          onChange={(e) => handleMGGChange(index, e)}
                          placeholder="Enter SDG description"
                          className="w-full p-2 bg-transparent text-gray-200 text-xs sm:text-sm leading-relaxed focus:outline-none resize-none"
                          rows="3"
                          disabled={!useCustomGovernanceSDG[index] && form.G3storeSDGs}
                        />
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor={`stakeholderImportance-${index}`} className="block text-white font-medium mb-1 text-sm">
                        Stakeholder Importance
                      </label>
                      <select
                        name="stakeholderImportance"
                        value={form.stakeholderImportance || ""}
                        onChange={(e) => handleMGGChange(index, e)}
                        className="w-full p-2 border rounded-md focus:outline-none text-black focus:ring-2 focus:ring-blue-500 text-sm"
                      >
                        <option value="" >
                          Select Importance
                        </option>
                        <option value="Very High ">Very High </option>
                        <option value="High ">High </option>
                        <option value="Moderate ">Moderate </option>
                        <option value="Low ">Low </option>
                        <option value="Very Low ">Very Low </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-white font-medium mb-1 text-sm">Impact on Business</label>
                      <select
                        name="businessImpact"
                        value={form.businessImpact || ""}
                        onChange={(e) => handleMGGChange(index, e)}
                        className="w-full p-2 border rounded-md focus:outline-none text-black focus:ring-2 focus:ring-green-500 text-sm"
                      >
                        <option value="" >
                          Select Impact
                        </option>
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

    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-10 px-2 sm:px-0">
      <button
        type="button"
        onClick={() =>
          setMGGInputs((prev) => [
            ...(prev || []),
            {
              governanceCategoryGrowth: "",
              governanceSubCategoryGrowth: "",
              G3storeSDGs: "",
              G3storeSDGdisc: "",
              stakeholderImportance: "",
              businessImpact: "",
              isPredefined: true
            }
          ])
        }
        className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-blue-500/20 text-blue-100 rounded-xl hover:bg-blue-700/30 border-2 border-blue-400 hover:border-blue-300 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold backdrop-blur-sm text-sm sm:text-base text-center"
      >
        Add More Governance Assessment
      </button>
      <button
        type="button"
        onClick={() => {
          setShowCustomForm(true);
          setMGGInputs((prev) => [
            ...(prev || []),
            {
              governanceCategoryGrowth: "",
              governanceSubCategoryGrowth: "",
              G3storeSDGs: "",
              G3storeSDGdisc: "",
              stakeholderImportance: "",
              businessImpact: "",
              isPredefined: false
            }
          ]);
        }}
        className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-green-600/20 text-green-100 rounded-xl hover:bg-green-600/30 border-2 border-green-400 hover:border-green-300 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold backdrop-blur-sm text-sm sm:text-base text-center"
      >
        Add Custom Governance Assessment
      </button>
    </div>
  </div>
)}
    </div>
  );
}

export default MaterialityAssessmentGrowth;