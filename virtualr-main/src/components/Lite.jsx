import axios from 'axios';
import { Chart as ChartJS, registerables } from "chart.js";
import "jspdf-autotable";
import { useEffect, useRef, useState } from "react";
import { Pie } from "react-chartjs-2";
import { useLocation, useNavigate } from "react-router-dom"; // Import useLocation
import AccountLite from "./AccountLite";
import EnvironmentLite from "./EnvironmentLite";
import FutureGoalsLite from "./FutureGoalsLite";
import GovernanceLite from "./GovernananceLite";
import MaterialityAssessmentLite from "./MaterialityAssessmentLite";
import ReviewLite from './ReviewLite';
import Sidebar from "./Sidebar";
import SocialLite from "./SocialLite";
import Steps from "./Steps";

ChartJS.register(...registerables);

function Lite({ userEmail,userName }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState();

  // ---- per-user LS helpers (same pattern as Master) ----
const [hydratedFromDB, setHydratedFromDB] = useState(false);
const lsKey = (k) => (userEmail ? `${k}:${userEmail}` : k);
const getLS = (key, fallback) => {
  try {
    const raw = localStorage.getItem(lsKey(key));
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
 useEffect(() => {
  if (hydratedFromDB) return;
  if (!userEmail) return;
  if (!data || data.length === 0) return;

  const item = data[0]; // your /demo1 schema (industryEmail1, etc.)

  // Build a seeded form from DB fields (keep Lite field names)
  const seededForm = {
    industryName1: item.industryName1 ?? "",
    industryEmail1: item.industryEmail1 ?? userEmail ?? "",
    CompanyWebsite1: item.CompanyWebsite1 ?? "",
    CompanyHeadquarters1: item.CompanyHeadquarters1 ?? "",
    CoreProducts1: item.CoreProducts1 ?? "",
    chemicalsUsed1: Array.isArray(item.chemicalsUsed1)
      ? item.chemicalsUsed1.join(", ")
      : (item.chemicalsUsed1 ?? ""),
    // scopes
    environmentFootprintLite: item.environmentFootprintLite ?? 0,
    environmentFootprint2Lite: item.environmentFootprint2Lite ?? 0,
    environmentFootprint3Lite: item.environmentFootprint3Lite ?? 0,
    typeLite: item.typeLite ?? "",
    typeS2Lite: item.typeS2Lite ?? "",
    typeS3Lite: item.typeS3Lite ?? "",
    // social
    enterValue111: item.enterValue111 ?? "",
    enterValue112: item.enterValue112 ?? "",
    enterValue113: item.enterValue113 ?? "",
    enterValue114: item.enterValue114 ?? "",
    enterValue119: item.enterValue119 ?? "",
    // governance
    enterValue131: item.enterValue131 ?? "",
    enterValue132: item.enterValue132 ?? "",
    enterValue133: item.enterValue133 ?? "",
    enterValue134: item.enterValue134 ?? "",
    enterValue135: item.enterValue135 ?? "",
    // goals
    enterValue151: item.enterValue151 ?? "",
    enterValue152: item.enterValue152 ?? "",
    enterValue153: item.enterValue153 ?? "",
    enterValue154: item.enterValue154 ?? "",
    // materiality
    environmentCategoryLite: item.environmentCategoryLite ?? "",
    environmentSubCategoryLite: item.environmentSubCategoryLite ?? "",
    socialCategoryLite: item.socialCategoryLite ?? "",
    socialSubCategoryLite: item.socialSubCategoryLite ?? "",
    governanceCategoryLite: item.governanceCategoryLite ?? "",
    governanceSubCategoryLite: item.governanceSubCategoryLite ?? "",
    // AI
    companyInfoLite: item.companyInfoLite ?? "",
    // helper texts
    columnTextLite: item.columnTextLite ?? "",
    columnTextS2Lite: item.columnTextS2Lite ?? "",
    columnTextS3Lite: item.columnTextS3Lite ?? "",
  };

  setForm((prev) => ({ ...prev, ...seededForm }));
  localStorage.setItem(lsKey("LiteFormData"), JSON.stringify(seededForm));
  setHydratedFromDB(true);
}, [data, userEmail, hydratedFromDB]);

useEffect(() => {
  if (!userEmail) return;
  const draft = getLS("LiteFormData", null);
  if (draft) {
    setForm((prev) => ({ ...prev, ...draft }));
    setHydratedFromDB(true);   // prevents DB overwrite of a local draft
  } else {
    setHydratedFromDB(false);  // allow DB to seed when no draft
  }
}, [userEmail]);


  const averageHumanFootprint = 10000; // Example average human footprint value

  // Refs to store chart images for PDF generation
  const chartRef1 = useRef(null);
  const chartRef2 = useRef(null);
  const chartRef3 = useRef(null);

  //
  const location = useLocation(); // Hook to get the current route path
  const navigate = useNavigate();
  

  // useEffect(() => {
  //   const unlisten = () => {
  //     // Use modern Navigation Timing API
  //     const [navigationEntry] = performance.getEntriesByType("navigation");
  
  //     // Check if the page was reloaded
  //     const isReload = navigationEntry && navigationEntry.type === "reload";
  
  //     if (!isReload) {
  //       clearLiteFormData(); // Clear form data only if not a reload
  //     }
  //   };
  
  //   return () => {
  //     unlisten(); // Trigger cleanup when component unmounts or route changes
  //   };
  // }, [location]);
  
  
  

  //fetch data using  login email from the database
  const fetchData1 = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_BASE_URL;
    
      const response = await fetch(
        `${apiUrl}/demo1?industryEmail1=${encodeURIComponent(userEmail)}`
      );
      //alert(JSON.stringify(response));

     
      const data = await response.json();

      // Check if data is valid and an array
      if (data && Array.isArray(data)) {
        setData(data);
      } else if (data) {
        setData([data]); // Wrap single object in an array
      } else {
        setData([]); // Set to empty array if no data
      }
    } catch (error) {
      console.error("Error fetching industry data:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (userEmail) {
      fetchData1();
    }
  }, [userEmail]);

  const chartData1 = {
    ds: ["Annual Human Carbon Footprint", "Your company's carbon emission"],
    datasets: [
      {
        d: "Carbon Footprint (CO2 kg)",
        data: [averageHumanFootprint, data[0]?.environmentFootprintLite || 0],
        backgroundColor: ["#00C2CB", "#438DB9"],
        hoverBackgroundColor: ["#008A8F", "#2A5D7D"],
        
      },
    ],
  };

  const chartData2 = {
    ds: ["Average Human Footprint", "Environment Footprint 2"],
    datasets: [
      {
        d: "Carbon Footprint (CO2 kg)",
        data: [averageHumanFootprint, data[0]?.environmentFootprint2Lite || 0],
        backgroundColor: ["#00C2CB", "#438DB9"],
        hoverBackgroundColor: ["#008A8F", "#2A5D7D"],
      },
    ],
  };

  const chartData3 = {
    ds: ["Average Human Footprint", "Environment Footprint 3"],
    datasets: [
      {
        d: "Carbon Footprint (CO2 kg)",
        data: [averageHumanFootprint, data[0]?.environmentFootprint3Lite || 0],
        backgroundColor: ["#00C2CB", "#438DB9"],
        hoverBackgroundColor: ["#008A8F", "#2A5D7D"],
      },
    ],
  };

 
 const [form, setForm] = useState(() => {
  const saved = localStorage.getItem(lsKey("LiteFormData"));
  return saved ? JSON.parse(saved) : {
    industryName1: "",
    industryEmail1: userEmail ?? "",
    CompanyWebsite1: "",
    CompanyHeadquarters1: "",
    CoreProducts1: "",
    chemicalsUsed1: "",
    // scopes (Lite stores single values, not arrays)
    environmentFootprintLite: 0,
    environmentFootprint2Lite: 0,
    environmentFootprint3Lite: 0,
    typeLite: "",
    typeS2Lite: "",
    typeS3Lite: "",
    // social
    enterValue111: "", enterValue112: "", enterValue113: "", enterValue114: "", enterValue119: "",
    // governance
    enterValue131: "", enterValue132: "", enterValue133: "", enterValue134: "", enterValue135: "",
    // goals
    enterValue151: "", enterValue152: "", enterValue153: "", enterValue154: "",
    // materiality lite (if any)
    environmentCategoryLite: "", environmentSubCategoryLite: "",
    socialCategoryLite: "", socialSubCategoryLite: "",
    governanceCategoryLite: "", governanceSubCategoryLite: "",
    // company info AI
    companyInfoLite: "",
    // dropdown helper texts
    columnTextLite: "", columnTextS2Lite: "", columnTextS3Lite: "",
    // raw inputs used for calc
    aspectLite: "", secondOptionLite: "", subSpecificTypeLite: "", uom1Lite: "",
    aspect2Lite: "", thirdOptionLite: "", subSpecificTypeS2Lite: "", uom2Lite: "",
    aspect3Lite: "", fourthOptionLite: "", subSpecificTypeS3Lite: "", uom3Lite: "",
    enterValue100: "", enterValue191: "", enterValue192: ""
  };
});


  const [currentStep, setCurrentStep] = useState(0);
  const [ailoading, setaiLoading] = useState(false);
  const [showAiGeneratedConsLite, setShowAiGeneratedConsLite] = useState(false);
  const [carbonFootprintStatus, setCarbonFootprintStatus] = useState(""); // New state to store the carbon footprint status
 
  const [selectedOptions, setSelectedOptions] = useState([]);
  const handleTabClick = (stepIndex) => {
    setCurrentStep(stepIndex);
  }; // Function to handle tab click

  const secondOptions = {}

  const thirdOptions = {  };
  const fourthOptions = {};

  //------
   // New state to hold dynamic GHG options from backend
   const [conversionOptions, setConversionOptions] = useState({
    scope1: {},
    scope2: {},
    scope3: {},
  });

  //  useEffect to fetch conversion factors once component mounts
  useEffect(() => {
    const fetchFactors = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_BASE_URL;
        const response = await fetch(`${apiUrl}/api/factors`);
        const data = await response.json();
        processConversionFactors(data);
      } catch (error) {
        console.error("Error fetching conversion factors:", error);
      }
    };

    fetchFactors();
  }, []);

  //  Function to organize backend data into nested dropdown-friendly structure
  const processConversionFactors = (factors) => {
    const scopes = { scope1: {}, scope2: {}, scope3: {} };
  
    for (const item of factors) {
      const scopeKey = item.scope?.toLowerCase()?.replace(/\s/g, "") || "unknown";
      if (!scopes[scopeKey]) continue;
  
      const level1 = item.level1 || "Other";
      const level2 = item.level2 || "Other";
      const level3 = item.level3 || "Other";
      const columnText = item.ColumnText?.trim() || "N/A ";
      const uom = item.uom || "Default UOM";
      const ghgUnit = item.ghgUnit || "Default";
  
      // Build nested structure step-by-step
      if (!scopes[scopeKey][level1]) scopes[scopeKey][level1] = {};
      if (!scopes[scopeKey][level1][level2]) scopes[scopeKey][level1][level2] = {};
      if (!scopes[scopeKey][level1][level2][level3]) scopes[scopeKey][level1][level2][level3] = {};
      if (!scopes[scopeKey][level1][level2][level3][columnText]) scopes[scopeKey][level1][level2][level3][columnText] = {};
      if (!scopes[scopeKey][level1][level2][level3][columnText][uom]) scopes[scopeKey][level1][level2][level3][columnText][uom] = {};
  
      scopes[scopeKey][level1][level2][level3][columnText][uom][ghgUnit] = item.conversionFactor || 1;
    }

  setConversionOptions(scopes);
 // console.log("Processed conversionOptions:", JSON.stringify(scopes, null, 2));

};

  const [materialityOptions, setMaterialityOptions] = useState({
    environment: {},
    social: {},
    governance: {},
  });

  useEffect(() => {
    const fetchMateriality = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_BASE_URL;
        const response = await fetch(`${apiUrl}/api/materiality`);
        const data = await response.json();
        processMaterialityFactors(data);
      } catch (error) {
        console.error("Error fetching materiality factors:", error);
      }
    };

    fetchMateriality();
  }, []);

   const processMaterialityFactors = (factors) => {
   // alert(`Received ${factors.length} materiality records from backend`);
  // alert("First item:\n" + JSON.stringify(factors[0], null, 2));

    const structured = { environment: {},social: {}, governance: {}, };

    for (const item of factors) {
      const categoryKey = item.ESGcategory?.toLowerCase();
      if (!["environment", "social", "governance"].includes(categoryKey)) continue;

      const Subtopic = item.Subtopic || "Other Subtopic";
      const Metric = item.Metric || "Unnamed Metric";
      const Type = item.Type || "Other Type";
     

      // Build nested structure
      if (!structured[categoryKey][Subtopic]) structured[categoryKey][Subtopic] = {};
      if (!structured[categoryKey][Subtopic][Metric]) structured[categoryKey][Subtopic][Metric] = {};
      if (!structured[categoryKey][Subtopic][Metric][Type]) structured[categoryKey][Subtopic][Metric][Type] = {};
     

      structured[categoryKey][Subtopic][Metric][Type] = true;
    }
   

    setMaterialityOptions(structured);
    // alert("Structured materiality data:"+ JSON.stringify(structured, null, 2));
  };

  

  //----

  //changes made here

  const handleChange = (e) => {
    const { name, value } = e.target;
  
    // Update form state and save to localStorage
    const updatedForm = { ...form, [name]: value };
    setForm(updatedForm);
     localStorage.setItem(lsKey("LiteFormData"), JSON.stringify(updatedForm));
  
  
    // --- Scope 1 ---
    if (name === "enterValue100" || name === "aspectLite" ||name === "secondOptionLite" || name === "subSpecificTypeLite" ||name === "columnTextLite" ||name === "uom1Lite" ||name === "typeLite" ) {
      const {aspectLite,secondOptionLite,enterValue100,subSpecificTypeLite,columnTextLite,uom1Lite,typeLite,} = { ...form, [name]: value };
   if (aspectLite &&secondOptionLite &&enterValue100 &&subSpecificTypeLite &&columnTextLite &&uom1Lite &&typeLite )
     {
    calculateCarbonFootprintLite(aspectLite,secondOptionLite,enterValue100,subSpecificTypeLite,columnTextLite,uom1Lite,typeLite); }
    }
  
    // --- Scope 2 ---
    if (name === "enterValue191" ||name === "aspect2Lite" ||name === "thirdOptionLite" ||name === "subSpecificTypeS2Lite" ||name === "columnTextS2Lite" ||name === "uom2Lite" ||name === "typeS2Lite") {
      const {aspect2Lite,thirdOptionLite,enterValue191,subSpecificTypeS2Lite,columnTextS2Lite,uom2Lite,typeS2Lite,} = { ...form, [name]: value };
  if (aspect2Lite &&thirdOptionLite &&enterValue191 &&subSpecificTypeS2Lite &&columnTextS2Lite &&uom2Lite &&typeS2Lite) {
        calculateCarbonFootprint2Lite(aspect2Lite,thirdOptionLite,enterValue191,subSpecificTypeS2Lite,columnTextS2Lite,uom2Lite,typeS2Lite );
      }
    }
  
    // --- Scope 3 ---
    if (name === "enterValue192" ||name === "aspect3Lite" ||name === "fourthOptionLite" ||name === "subSpecificTypeS3Lite" ||name === "columnTextS3Lite" ||name === "uom3Lite" ||name === "typeS3Lite") {
      const {aspect3Lite,fourthOptionLite,enterValue192,subSpecificTypeS3Lite,columnTextS3Lite,uom3Lite,typeS3Lite,} = { ...form, [name]: value };
   if (aspect3Lite &&fourthOptionLite &&enterValue192 &&subSpecificTypeS3Lite &&columnTextS3Lite &&uom3Lite &&typeS3Lite)
     {
        calculateCarbonFootprint3Lite(aspect3Lite,fourthOptionLite,enterValue192,subSpecificTypeS3Lite,columnTextS3Lite,uom3Lite,typeS3Lite );
      }
    }
  };
  
  //to fetch the risks when button is pressed
const fetchChemicalInfo = () => {
  const {  industryName1 } = form;
  if ( industryName1) {
    fetchData( industryName1); // Only fetch when button is clicked
  } else {
   // alert("Please fill both Chemical and Company Website fields before fetching.");
  }
};

const calculateCarbonFootprintLite = (
  aspectLite,
  secondOptionLite,
  enterValue100,
  subSpecificTypeLite,
  columnTextLite,
  uom1Lite,
  typeLite
) => {
  const scope = "scope1";
  const level1 = aspectLite?.trim();
  const level2 = secondOptionLite?.trim();
  const level3 = subSpecificTypeLite?.trim();
  const column = columnTextLite?.trim();  // NEW
  const uom = uom1Lite?.trim();
  const ghgUnit = typeLite?.trim();

  const multiplier =
    conversionOptions?.[scope]?.[level1]?.[level2]?.[level3]?.[column]?.[uom]?.[ghgUnit] || 1;

  const calculatedFootprint = Math.round(parseFloat(enterValue100) * multiplier);

  if (currentStep === 5) {
    setForm((prevForm) => ({
      ...prevForm,
      environmentFootprintLite: calculatedFootprint,
    }));
    setCarbonFootprintStatus(
      calculatedFootprint > 10 ? "Carbon footprint is excess" : "Carbon footprint is normal"
    );
  } else if (currentStep === 2) {
    setForm((prevForm) => ({
      ...prevForm,
      socialFootprint: calculatedFootprint,
    }));
  } else if (currentStep === 3) {
    setForm((prevForm) => ({
      ...prevForm,
      governanceFootprint: calculatedFootprint,
    }));
  }
};

const calculateCarbonFootprint2Lite = (
  aspect2Lite,
  thirdOptionLite,
  enterValue191,
  subSpecificTypeS2Lite,
  columnTextS2Lite,
  uom2Lite,
  typeS2Lite
) => {
  const scope = "scope2";
  const level1 = aspect2Lite?.trim();
  const level2 = thirdOptionLite?.trim();
  const level3 = subSpecificTypeS2Lite?.trim();
  const column = columnTextS2Lite?.trim();  // NEW
  const uom = uom2Lite?.trim();
  const ghgUnit = typeS2Lite?.trim();

  const multiplier =
    conversionOptions?.[scope]?.[level1]?.[level2]?.[level3]?.[column]?.[uom]?.[ghgUnit] || 1;

  const calculatedFootprint = Math.round(parseFloat(enterValue191) * multiplier);
    //alert(calculatedFootprint)
    //alert(calculatedFootprint)
    //store the carbon footprint in the correct field based on the current step
    if (currentStep === 6) {
      setForm((prevForm) => ({
        ...prevForm,
        environmentFootprint2Lite: calculatedFootprint,
      }));

      // Check if the carbon footprint is above or below 10
      if (calculatedFootprint > 10) {
        setCarbonFootprintStatus("Carbon footprint is excess");
      } else {
        setCarbonFootprintStatus("Carbon footprint is normal");
      }
    } else if (currentStep === 2) {
      setForm((prevForm) => ({
        ...prevForm,
        socialFootprint: calculatedFootprint,
      }));
    } else if (currentStep === 3) {
      setForm((prevForm) => ({
        ...prevForm,
        governanceFootprint: calculatedFootprint,
      }));
    }
  };
  const calculateCarbonFootprint3Lite = (
    aspect3Lite,
    fourthOptionLite,
    enterValue192,
    subSpecificTypeS3Lite,
    columnTextS3Lite,
    uom3Lite,
    typeS3Lite
  ) => { 
    const scope = "scope3"; // Since it's Lite and currentStep === 5 refers to Scope 1
    const level1 = aspect3Lite?.trim();
    const level2 = fourthOptionLite?.trim();
    const level3 = subSpecificTypeS3Lite?.trim();
    const column = columnTextS3Lite?.trim();  // NEW
    const uom = uom3Lite?.trim();     // <-- NEW: UOM level
    const ghgUnit = typeS3Lite?.trim(); 
   
    
    const multiplier =
    conversionOptions?.[scope]?.[level1]?.[level2]?.[level3]?.[column]?.[uom]?.[ghgUnit] || 1;
      //alert(multiplier)
    const calculatedFootprint = Math.round(parseFloat(enterValue192) * multiplier);
  // alert(calculatedFootprint)
    //store the carbon footprint in the correct field based on the current step
    if (currentStep === 7) {
      setForm((prevForm) => ({
        ...prevForm,
        environmentFootprint3Lite: calculatedFootprint,
      }));

      // Check if the carbon footprint is above or below 10
      if (calculatedFootprint > 10) {
        setCarbonFootprintStatus("Carbon footprint is excess");
      } else {
        setCarbonFootprintStatus("Carbon footprint is normal");
      }
    } else if (currentStep === 2) {
      setForm((prevForm) => ({
        ...prevForm,
        socialFootprint: calculatedFootprint,
      }));
    } else if (currentStep === 3) {
      setForm((prevForm) => ({
        ...prevForm,
        governanceFootprint: calculatedFootprint,
      }));
    }
  };


  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  const apiUrl = import.meta.env.VITE_OPENAI_API_URL;
  
 
  
  const fetchData = async (industryName1) => {
   //
    setaiLoading(true);
    setShowAiGeneratedConsLite("");
    
    //const prompt = ` What are the environmental, ecological, health, and biodiversity risks in using ${chemicalsUsed1} by a chemical company? Suggest specific mitigations for all risks relevant to a chemical company.`;
    const prompt2 =`  Write about the chemical company ${industryName1}. Include introduction, location, products and services and any relevant information. Please do not include anything you are not sure of and do not mention it in the text. limit to 500 words. Write the references as the text in brackets rather than a link. `
  
    console.log("Prompt Sent to API:", prompt);
    try {
      // const response = await fetch(apiUrl, {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //     Authorization: `Bearer ${apiKey}`,
      //   },
      //   body: JSON.stringify({
      //     model: "gpt-4",
      //     messages: [
      //       { role: "system", content: "You are an environmental safety expert." },
      //       { role: "user", content: prompt },
      //     ],
      //     max_tokens: 2000,
      //     temperature: 0.7,
      //   }),
      // });
  
      // const data = await response.json();
      // console.log("API Response:", data);
  
  
      //  const aiGeneratedContentLite = data.choices?.[0]?.message?.content || "No response received.";
      // alert(aiGeneratedContentLite)
       
        const response2 = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model: "gpt-4",
                messages: [
                    { role: "system", content: "You are a business data expert." },
                    { role: "user", content: prompt2 },
                ],
                max_tokens: 2000,
                temperature: 0.7,
            }),
        });

        const data2 = await response2.json();
        const aiGeneratedCompanyInfoLite = data2.choices?.[0]?.message?.content || "No response received for company information.";
      //  alert(aiGeneratedCompanyInfoLite)
        setForm((prevForm) => ({
          ...prevForm,
          
          companyInfoLite: aiGeneratedCompanyInfoLite,

        }));
      
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setaiLoading(false);
    }
  };
  
 


  const [expandedTab, setExpandedTab] = useState(null); // State to track expanded tabs
  
  // Function to handle tab expansion based on currentStep
  const handleTabExpansion = (stepIndex) => {
    if (stepIndex >= 2 && stepIndex <= 4) setExpandedTab("materiality");
    else if (stepIndex >= 5 && stepIndex <= 8) setExpandedTab("environment");
    else if (stepIndex >= 9 && stepIndex <= 12) setExpandedTab("social");
    else if (stepIndex >= 13 && stepIndex <= 16) setExpandedTab("governance");
    else if (stepIndex >= 17 && stepIndex <= 18) setExpandedTab("goals");
    else setExpandedTab(null);
  };

  // Navigation Buttons
  const nextStep = () => {
    setCurrentStep((prevStep) => {
      const nextStep = prevStep + 1;
      handleTabExpansion(nextStep);
      return nextStep;
    });
  };

  const prevStep = () => {
    setCurrentStep((prevStep) => {
      const prevStepIndex = prevStep - 1;
      handleTabExpansion(prevStepIndex);
      return prevStepIndex;
    });
  };


  const clearLiteFormData = () => {
    // Reset form state
    setForm({
      facility: "",
      year: "",
      month: "",
      waterType: "",
      dischargeSite: "",
      chemicalsUsed: "",
      CompanyWebsite: "",
      enterValue: "",
      environmentFootprint: 0,
      socialFootprint: 0,
      governanceFootprint: 0,
      aiGeneratedConsLite: "",
      companyInfo: "",
      columnTextLite: "",
      columnTextS2Lite: "",
      columnTextS3Lite: "",
    });
    // Clear localStorage
    localStorage.removeItem("LiteFormData");
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setaiLoading(true);
  try {
    const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/demo`; // <- Lite endpoint
    const payload = {
      ...form,
      industryEmail1: form.industryEmail1 || userEmail || "",
    };

    const resp = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!resp.ok) {
      const err = await resp.text();
      throw new Error(`Server error: ${resp.status} ${err}`);
    }

    await resp.json();
    await fetchData1();               // refresh dashboard
    setShowAiGeneratedConsLite(true);
    setCurrentStep(20);               // show results page
    // DO NOT clear local draft here; users might want to keep editing.
    // If you really want to clear, call clearLiteFormData(), but then you'll lose the draft.
  } catch (err) {
    console.error("Lite submission failed:", err);
  } finally {
    setaiLoading(false);
  }
};

  //changes made here
  const steps = [
    <Steps  userName={userName} form={form} handleChange={handleChange} fetchChemicalInfo={fetchChemicalInfo} userEmail={userEmail}/>,
    <AccountLite form={form} handleChange={handleChange} fetchChemicalInfo={fetchChemicalInfo} userEmail={userEmail}/>,

    <MaterialityAssessmentLite form={form} handleChange={handleChange} environmentalOptions={materialityOptions.environment}   socialOptions={materialityOptions.social} governanceOptions={materialityOptions.governance} activeTab="environment"/>,
  
    <MaterialityAssessmentLite form={form} handleChange={handleChange} environmentalOptions={materialityOptions.environment}   socialOptions={materialityOptions.social} governanceOptions={materialityOptions.governance} activeTab="social"/>,
 
    <MaterialityAssessmentLite form={form} handleChange={handleChange} environmentalOptions={materialityOptions.environment}   socialOptions={materialityOptions.social} governanceOptions={materialityOptions.governance} activeTab="governance"/>,
   
    <EnvironmentLite form={form} handleChange={handleChange} secondOptions={conversionOptions.scope1} thirdOptions={conversionOptions.scope2} fourthOptions={conversionOptions.scope3} activeTab="scope1"/>,
  <EnvironmentLite form={form} handleChange={handleChange} secondOptions={conversionOptions.scope1} thirdOptions={conversionOptions.scope2} fourthOptions={conversionOptions.scope3} activeTab="scope2" />,
  <EnvironmentLite form={form} handleChange={handleChange} secondOptions={conversionOptions.scope1} thirdOptions={conversionOptions.scope2} fourthOptions={conversionOptions.scope3} activeTab="scope3" />,
    <EnvironmentLite form={form} handleChange={handleChange} secondOptions={secondOptions} thirdOptions={thirdOptions} fourthOptions={fourthOptions} activeTab="biodiversity"/>,
    <SocialLite form={form} handleChange={handleChange}  activeTab="employee"/>,
    <SocialLite form={form} handleChange={handleChange} activeTab="community" />,
    <SocialLite form={form} handleChange={handleChange} activeTab="customer" />,
    <SocialLite form={form} handleChange={handleChange}  activeTab="human"/>,
    <GovernanceLite form={form} handleChange={handleChange}  activeTab="regulatory" />,
    <GovernanceLite form={form} handleChange={handleChange}  activeTab="board" />,
    <GovernanceLite form={form} handleChange={handleChange}  activeTab="executive" />,
    <GovernanceLite form={form} handleChange={handleChange}  activeTab="governance" />,
    <FutureGoalsLite form={form} handleChange={handleChange}  activeTab="initial"/>,
    <FutureGoalsLite form={form} handleChange={handleChange}  activeTab="future"/>,
    <ReviewLite form={form} handleChange={handleChange}  />,
    
  ];

   // Load saved data from localStorage on component mount
   useEffect(() => {
    const savedFormData = localStorage.getItem("LiteFormData");
    if (savedFormData) {
      setForm(JSON.parse(savedFormData));
    }
  }, []);

  


 
  const BuyReport = async () => {
    try {
      const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/payment`;

      const response = await axios.post(apiUrl,{email: userEmail, reportType: 'lite',});
      if (response.status === 200) {
        window.location.href = response.data.url;
      }
    } catch (error) {
      console.error('Error processing payment:', error);
    }
  };

  if (loading) {
    return <p>Loading</p>;
  }
    const downloadPDF = async () => {
    try {
      const response = await fetch("http://localhost:8080/download-pdfLite", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ industryEmail1: userEmail }),
      });
    

      if (!response.ok) {
        throw new Error("Failed to download PDF");
      }

      // Convert the response to a blob
      const blob = await response.blob();
      const textContent = await blob.text();
     

      // Create a URL for the blob
      const url = window.URL.createObjectURL(blob);
    
      // Create a link element
      const link = document.createElement("a");
      link.href = url;
     

      // Set the file name for download
      link.setAttribute("download", "ESG_Report.pdf");

      // Append the link to the document, click it, and remove it
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error downloading the PDF:", error);
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-[#003479] to-slate-800 p-2">
      <div>
        <Sidebar
          onTabClick={(stepIndex) => {
            setCurrentStep(stepIndex);
            handleTabExpansion(stepIndex);
          }}
          currentStep={currentStep}
          expandedTab={expandedTab}
          setExpandedTab={setExpandedTab}
        />
      </div>
      <div className="flex-grow  flex  items-center ">
      {currentStep < 20 ? (
        <div className="w-full p-4  text-white pt-10 h-full ">
          {steps[currentStep]}
          <div className="flex justify-between mt-4">
            {currentStep > 0 && currentStep < 20 && (
              <button
                onClick={prevStep}
                className="bg-[#00C2CB]  py-2 px-8 md:px-16 rounded-3xl uppercase font-bold btn hover:bg-[#00a3ac] hover:shadow-lg transition-all duration-300 ease-in-out"
              >
                Previous
              </button>
            )}
            {currentStep < steps.length - 1 && currentStep < 20 ? (
              <button
                onClick={nextStep}
                className=" bg-[#00C2CB]  py-2 px-8 md:px-16 rounded-3xl uppercase font-bold btn hover:bg-[#00a3ac] hover:shadow-lg transition-all duration-300 ease-in-out"
              >
                Next
              </button>
            ) : (
              currentStep < 20 && (
                <button
                  onClick={handleSubmit}
                  className="bg-[#00C2CB]  py-2 px-8 md:px-16 rounded-3xl uppercase font-bold btn hover:bg-[#00a3ac] hover:shadow-lg transition-all duration-300 ease-in-out"
                >
                  Submit
                </button>
              )
            )}
          </div>
        </div>
      ) : (
          
        <div className="bg-[#003479] w-full px-4 md:px-7 min-h-screen flex flex-col items-center pt-4">
        <div className="bg-[#00C2CB] w-full pt-4 ">
          <h2 className="text-3xl md:text-4xl font-700 text-center text-black mb-4">
            Dashboard
          </h2>
          <p className="text-center text-black mb-6 font-500">
            Here is your submitted company information
          </p>
        </div>
        {data.length > 0 ? (
          data.map((item) => (
            <div key={item._id || item.industryEmail1} className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 " >
              {/* Charts Section */}
              <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Comparison of Your company's carbon emission with a Average Human Annual Carbon Footprint
                </h3>
                <div className="flex flex-col md:flex-row justify-around items-center space-y-6 md:space-y-0 md:space-x-4">
                  {/* Chart 1 */}
                  <div className="w-full md:w-1/4">
                    <Pie data={chartData1} ref={chartRef1} height={150} />
                    <p className="text-center mt-2 text-sm md:text-base text-white">
                     Scope 1
                    </p>
                  </div>
      
                  {/* Chart 2 */}
                  <div className="w-full md:w-1/4">
                    <Pie data={chartData2} ref={chartRef2} height={150} />
                    <p className="text-center mt-2 text-sm md:text-base text-white">
                    Scope 2
                    </p>
                  </div>
      
                  {/* Chart 3 */}
                  <div className="w-full md:w-1/4">
                    <Pie data={chartData3} ref={chartRef3} height={150} />
                    <p className="text-center mt-2 text-sm md:text-base text-white">
                     Scope 3
                    </p>
                  </div>
                </div>
              </div>
              <div className="w-full h-2  lg:col-span-3  p-2 bg-white my-4 mx-auto rounded-md"/>
              {/* Account Card */}
              <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold mb-2 text-white text-left w-1/4">Account  Details</h3>
                <div className="space-y-2  w-3/4 flex-grow pl-2">
                  <p className="font-semibold text-white">
                    <span>Company Name:</span>{" "}
                    <span className="break-words">{item.industryName1 || "N/A"}</span>
                  </p>
                  <p className="font-semibold text-white">
                    <span>Company Email:</span>{" "}
                    <span className="break-words">{item.industryEmail1 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Company Headquarters:</span>{" "}
                    <span className="break-words">{item.CompanyHeadquarters1 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Company Website:</span>{" "}
                    <span className="break-words">{item.CompanyWebsite1 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Core Products:</span>{" "}
                    <span className="break-words">{item.CoreProducts1 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Chemicals Used:</span>{" "}
                    <span className="break-words">
                      {Array.isArray(item.chemicalsUsed1)
                        ? item.chemicalsUsed1.join(", ")
                        : item.chemicalsUsed1 || "No chemicals listed"}
                    </span>
                  </p>
                </div>
              </div>
              </div>
              <div className="w-full h-2  lg:col-span-3  p-2 bg-white my-4 mx-auto rounded-md"/>

           
              {/* Environment Card */}
              <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold mb-2 text-left w-1/4">Environmental Data</h3>
                <div className="space-y-2  w-3/4 flex-grow pl-2">
                  <p className="font-semibold">
                    <span>Environment Footprint(Scope 1):</span>{" "}
                    <span className="break-words">{item.environmentFootprintLite || "N/A"}{item.typeLite || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Environment Footprint(Scope 2):</span>{" "}
                    <span className="break-words">{item.environmentFootprint2Lite || "N/A"}{item.typeS2Lite || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Environment Footprint(Scope 3):</span>{" "}
                    <span className="break-words">{item.environmentFootprint3Lite || "N/A"}{item.typeS3Lite || "N/A"}</span>
                  </p>
                </div>
              </div>
              </div>
              <div className="w-full h-2  lg:col-span-3  p-2 bg-white my-4 mx-auto rounded-md"/>
      
              {/* Social Card */}
              <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold mb-2 text-left w-1/4">Social Data</h3>
                <div className="space-y-2  w-3/4 flex-grow pl-2">
                  <p className="font-semibold">
                    <span>Total Number of Employees:</span>{" "}
                    <span className="break-words">{item.enterValue111 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Total Number of Female Employees:</span>{" "}
                    <span className="break-words">{item.enterValue112}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Total number of workplace accidents:</span>{" "}
                    <span className="break-words">{item.enterValue113 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Average number of training hours per employee:</span>{" "}
                    <span className="break-words">{item.enterValue114}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Organization's Net Promoter Score (NPS)?</span>{" "}
                    <span className="break-words">{item.enterValue119}</span>
                  </p>
                </div>
              </div>
              </div>
      
              <div className="w-full h-2  lg:col-span-3  p-2 bg-white my-4 mx-auto rounded-md"/>
              {/* Governance Card */}
              <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold mb-2 text-left w-1/4">Governance Data</h3>
                <div className="space-y-2  w-3/4 flex-grow pl-2">
                  <p className="font-semibold">
                    <span>Whistleblower practices:</span>{" "}
                    <span className="break-words">{item.enterValue131 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Training program for workers:</span>{" "}
                    <span className="break-words">{item.enterValue132 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Independent directors percentage:</span>{" "}
                    <span className="break-words">{item.enterValue133 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Average board member tenure:</span>{" "}
                    <span className="break-words">{item.enterValue134 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Performance-based compensation percentage:</span>{" "}
                    <span className="break-words">{item.enterValue135 || "N/A"}</span>
                  </p>
                </div>
              </div>
              </div>
      
              <div className="w-full h-2  lg:col-span-3  p-2 bg-white my-4 mx-auto rounded-md"/>
              {/* Materiality Assessment Card */}
              <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold mb-2 text-left w-1/4">Materiality Assessment Data</h3>
                <div className="space-y-2  w-3/4 flex-grow pl-2">
                  <p className="font-semibold">
                    <span>Environment Category:</span>{" "}
                    <span className="break-words">{item.environmentCategoryLite || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Environment SubCategory:</span>{" "}
                    <span className="break-words">{item.environmentSubCategoryLite || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Social Category:</span>{" "}
                    <span className="break-words">{item.socialCategoryLite || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Social SubCategory:</span>{" "}
                    <span className="break-words">{item.socialSubCategoryLite || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Governance Category:</span>{" "}
                    <span className="break-words">{item.governanceCategoryLite || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Governance SubCategory:</span>{" "}
                    <span className="break-words">{item.governanceSubCategoryLite || "N/A"}</span>
                  </p>
                </div>
              </div>
              </div>
              <div className="w-full h-2  lg:col-span-3  p-2 bg-white my-4 mx-auto rounded-md"/>
              {/* Goals Card */}
              <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
              <div className="flex justify-between items-start ">
                <h3 className="text-lg font-bold mb-2 text-left w-1/4">Goals</h3>
                <div className="space-y-2 w-3/4 flex-grow pl-2">
                  <p className="font-semibold">
                    <span>Short-Term Goals:</span>{" "}
                    <span className="break-words">
                      To Reduce your carbon emission by {item.enterValue151 || "N/A"}% by year{" "}
                      {item.enterValue152 || "N/A"}
                    </span>
                  </p>
                  <p className="font-semibold">
                    <span>Long-Term Goals:</span>{" "}
                    <span className="break-words">
                      To Reduce your carbon emission by {item.enterValue153 || "N/A"}% by year{" "}
                      {item.enterValue154 || "N/A"}
                    </span>
                  </p>
                </div>
              </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center">No data found for this email.</p>
        )}
        
        <div className="flex justify-between items-center mb-6">
              <button
  className="btn bg-[#00C2CB] hover:bg-[#008B92] focus:ring-2 focus:ring-[#005F63] px-4 py-2 rounded-lg text-white"
  onClick={() => {
    if (data.length === 0) {
      alert("⚠️ Please fill in the ESG data before downloading the report.");
    } else {
      window.location.href = `https://buy.stripe.com/eVq7sKfFQbJa45Pffq57W09?prefilled_email=${encodeURIComponent(userEmail)}&client_reference_id=lite`;
    }
  }}
>
  Download ESG Report
</button>
        

        </div>
      </div>
          )}
         <div className="lg:block sticky ">
          
        </div>
      </div>
    </div>
  );
}

export default Lite;

