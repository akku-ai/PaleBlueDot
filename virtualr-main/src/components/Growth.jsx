import axios from 'axios';
import { Chart as ChartJS, registerables } from "chart.js";
import "jspdf-autotable";
import React, { useEffect, useRef, useState } from "react";
import { Bar ,Scatter } from "react-chartjs-2";
import { useLocation, useNavigate } from "react-router-dom"; // Import useLocation
import AccountGrowth from "./AccountGrowth";
import EnvironmentGrowth from "./EnvironmentGrowth";
import FutureGoalsGrowth from "./FutureGoalsGrowth";
import GovernanceGrowth from "./GovernanceGrowth";
import MaterialityAssessmentGrowth from "./MaterialityAssessmentGrowth";
import Sidebar from "./Sidebar";
import SocialGrowth from "./SocialGrowth";
import Steps from "./Steps";
import ReviewGrowth from './ReviewGrowth';

ChartJS.register(...registerables);

function Growth({ userEmail,userName }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState();

   const [hydratedFromDB, setHydratedFromDB] = useState(false);
    // inside Master component
const lsKey = (k) => (userEmail ? `${k}:${userEmail}` : k);
// Put this just after: const lsKey = (k) => (userEmail ? `${k}:${userEmail}` : k);
const getLS = (key, fallback) => {
  try {
    const raw = localStorage.getItem(lsKey(key));
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};


  const averageHumanFootprint = 10000; // Example average human footprint value

  // Refs to store chart iMGGes for PDF generation
  const chartRef1 = useRef(null);
  const chartRef2 = useRef(null);
  const chartRef3 = useRef(null);

  //
  const location = useLocation(); // Hook to get the current route path
  const navigate = useNavigate();
  
   const [customTextGrowth, setCustomTextGrowth] = useState('');

  // useEffect(() => {
  //   const unlisten = () => {
  //     // Use modern Navigation Timing API
  //     const [navigationEntry] = performance.getEntriesByType("navigation");
  
  //     // Check if the page was reloaded
  //     const isReload = navigationEntry && navigationEntry.type === "reload";
  
  //     // if (!isReload) {
  //     //   clearGrowthFormData(); // Clear form data only if not a reload
  //     // }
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
        `${apiUrl}/demo2?industryEmail2=${encodeURIComponent(userEmail)}`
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

  useEffect(() => {
  if (hydratedFromDB) return;
  if (!userEmail) return;
  if (!data || data.length === 0) return;

  const item = data[0];

  // Build the object we want in form from DB
  const seededForm = {
    industryName2: item.industryName2 ?? "",
    industryEmail2: item.industryEmail2 ?? userEmail2 ?? "",
    CompanyWebsite2: item.CompanyWebsite2 ?? "",
    CompanyHeadquarters2: item.CompanyHeadquarters2 ?? "",
    CoreProducts2: item.CoreProducts2 ?? "",
    chemicalsUsed2: Array.isArray(item.chemicalsUsed2)
      ? item.chemicalsUsed2.join(", ")
      : (item.chemicalsUsed2 ?? ""),
    enterValue211: item.enterValue211 ?? "",
    enterValue212: item.enterValue212 ?? "",
    enterValue213: item.enterValue213 ?? "",
    enterValue214: item.enterValue214 ?? "",
    enterValue219: item.enterValue219 ?? "",
    enterValue251: item.enterValue251 ?? "",
    enterValue252: item.enterValue252 ?? "",
    enterValue253: item.enterValue253 ?? "",
    enterValue254: item.enterValue254 ?? "",
    aiGeneratedConsGrowth: item.aiGeneratedConsGrowth ?? "",
    companyInfoGrowth: item.companyInfoGrowth ?? "",
  };

  const seededScope1 = item.scope1GrowthInputs?.length ? item.scope1GrowthInputs : [{}];
  const seededScope2 = item.scope2GrowthInputs?.length ? item.scope2GrowthInputs : [{}];
  const seededScope3 = item.scope3GrowthInputs?.length ? item.scope3GrowthInputs : [{}];
  const seededMAE   = item.MGEInputs?.length   ? item.MGEInputs   : [{}];
  const seededMAS   = item.MGSInputs?.length   ? item.MGSInputs   : [{}];
  const seededMAG   = item.MGGInputs?.length   ? item.MGGInputs   : [{}];

  // ✅ Put DB into state (inputs will render these)
  setForm((prev) => ({ ...prev, ...seededForm }));
  setScope1GrowthInputs(seededScope1);
  setScope2GrowthInputs(seededScope2);
  setScope3GrowthInputs(seededScope3);
  setMGEInputs(seededMAE);
  setMGSInputs(seededMAS);
  setMGGInputs(seededMAG);
  setCustomText(item.customTextGrowth ?? "");

  // ✅ Seed *per-user* localStorage with the DB record
  localStorage.setItem(lsKey("formData"), JSON.stringify(seededForm));
  localStorage.setItem(lsKey("scope1GrowthInputs"), JSON.stringify(seededScope1));
  localStorage.setItem(lsKey("scope2GrowthInputs"), JSON.stringify(seededScope2));
  localStorage.setItem(lsKey("scope3GrowthInputs"), JSON.stringify(seededScope3));
  localStorage.setItem(lsKey("MGEInputs"),   JSON.stringify(seededMAE));
  localStorage.setItem(lsKey("MGSInputs"),   JSON.stringify(seededMAS));
  localStorage.setItem(lsKey("MGGInputs"),   JSON.stringify(seededMAG));

  setHydratedFromDB(true);
}, [data, userEmail, hydratedFromDB]);

// LocalStorage → State (runs on mount / user change). If present, skip DB overwrite.
useEffect(() => {
  if (!userEmail) return;

  const draft = getLS("formData", null);
  if (draft) {
    // Rehydrate every piece from localStorage
    setForm((prev) => ({ ...prev, ...draft }));
    setScope1GrowthInputs(getLS("scope1GrowthInputs", [{}]));
    setScope2GrowthInputs(getLS("scope2GrowthInputs", [{}]));
    setScope3GrowthInputs(getLS("scope3GrowthInputs", [{}]));
    setMGEInputs(getLS("MGEInputs", [{}]));
    setMGSInputs(getLS("MGSInputs", [{}]));
    setMGGInputs(getLS("MGGInputs", [{}]));

    const savedCustomText = localStorage.getItem(lsKey("customTextGrowth"));
    if (savedCustomText !== null) setCustomTextGrowth(savedCustomText);

    // ✅ This tells the DB hydration effect to NOT overwrite the local draft
    setHydratedFromDB(true);
  } else {
    // No local draft? Allow DB to seed state + localStorage
    setHydratedFromDB(false);
  }
}, [userEmail]);



useEffect(() => {
  if (!userEmail) return;
  localStorage.setItem(lsKey("customTextGrowth"), customTextGrowth ?? "");
}, [customTextGrowth, userEmail]);


  
    const barChartData = {
    labels: ["Scope 1", "Scope 2", "Scope 3"],
    datasets: [
      {
        label: "Your Company's Emissions (kg CO₂)",
        data: [
          data[0]?.scope1GrowthInputs?.reduce((sum, i) => sum + (i.calculatedGrowthFootprint || 0), 0) || 0,
          data[0]?.scope2GrowthInputs?.reduce((sum, i) => sum + (i.calculatedGrowthFootprint2 || 0), 0) || 0,
          data[0]?.scope3GrowthInputs?.reduce((sum, i) => sum + (i.calculatedGrowthFootprint3 || 0), 0) || 0
        ],
        backgroundColor: ["#00C2CB", "#438DB9", "#8E44AD"],
        hoverBackgroundColor: ["#008A8F", "#2A5D7D", "#6C3483"],
        borderRadius: 6,
        borderWidth: 1,
      },
    ],
  };
  
  const barChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: "Company Emissions by Scope",
        color: "#ffffff",
        font: {
          size: 18
        }
      },
    },
    scales: {
      y: {
        ticks: {
          color: "#ffffff"
        },
        title: {
          display: true,
          text: "Carbon Footprint (kg CO₂)",
          color: "#ffffff",
          font: {
          size: 18
        }
        }
      },
      x: {
        ticks: {
          color: "#ffffff"
        }
      }
    }
  };

  const chartData1 = {
    ds: ["Annual Human Carbon Footprint", "Your company's carbon emission"],
    datasets: [
      {
        d: "Carbon Footprint (CO2 kg)",
        data: [averageHumanFootprint, data[0]?.environmentFootprintGrowth || 0],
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
        data: [averageHumanFootprint, data[0]?.environmentFootprint2Growth || 0],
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
        data: [averageHumanFootprint, data[0]?.environmentFootprint3Growth || 0],
        backgroundColor: ["#00C2CB", "#438DB9"],
        hoverBackgroundColor: ["#008A8F", "#2A5D7D"],
      },
    ],
  };

 
  const [form, setForm] = useState(() => {
    // Load saved data from localStorage on mount
  const savedFormData = localStorage.getItem(lsKey("formData"));
    return savedFormData ? JSON.parse(savedFormData) : {
      facility: "",
      year: "",
      month: "",
      waterType: "",
      dischargeSite: "",
      chemicalsUsed: "",
      CompanyWebsite: "",
      enterValue: "",
      environmentFootprintGrowth: 0,
      socialFootprint: 0,
      governanceFootprint: 0,
      aiGeneratedConsGrowth: "",
      companyInfoGrowth: "",
      columnTextGrowth: "",
columnTextS2Growth: "",
columnTextS3Growth: "",
    };
  });

  const [currentStep, setCurrentStep] = useState(0);
  const [ailoading, setaiLoading] = useState(false);
  const [showAiGeneratedConsGrowth, setShowAiGeneratedConsGrowth] = useState(false);
  const [carbonFootprintStatus, setCarbonFootprintStatus] = useState(""); // New state to store the carbon footprint status
 


const [scope1GrowthInputs, setScope1GrowthInputs] = useState(() => {
  const saved = localStorage.getItem(lsKey("scope1GrowthInputs"));
  return saved ? JSON.parse(saved) : [{}];
});
const [scope2GrowthInputs, setScope2GrowthInputs] = useState(() => {
  const saved = localStorage.getItem(lsKey("scope2GrowthInputs")); // <- was un-namespaced
  return saved ? JSON.parse(saved) : [{}];
});
const [scope3GrowthInputs, setScope3GrowthInputs] = useState(() => {
  const saved = localStorage.getItem(lsKey("scope3GrowthInputs")); // <- was un-namespaced
  return saved ? JSON.parse(saved) : [{}];
});
const [MGEInputs, setMGEInputs] = useState(() => {
  const saved = localStorage.getItem(lsKey("MGEInputs"));   // <- was un-namespaced
  return saved ? JSON.parse(saved) : [{}];
});
const [MGSInputs, setMGSInputs] = useState(() => {
  const saved = localStorage.getItem(lsKey("MGSInputs"));   // <- was un-namespaced
  return saved ? JSON.parse(saved) : [{}];
});
const [MGGInputs, setMGGInputs] = useState(() => {
  const saved = localStorage.getItem(lsKey("MGGInputs"));   // <- was un-namespaced
  return saved ? JSON.parse(saved) : [{}];
});

useEffect(() => {
  localStorage.setItem(lsKey("scope1GrowthInputs"), JSON.stringify(scope1GrowthInputs));
}, [scope1GrowthInputs, userEmail]);

useEffect(() => {
  localStorage.setItem(lsKey("scope2GrowthInputs"), JSON.stringify(scope2GrowthInputs)); // <- was global
}, [scope2GrowthInputs, userEmail]);

useEffect(() => {
  localStorage.setItem(lsKey("scope3GrowthInputs"), JSON.stringify(scope3GrowthInputs)); // <- was global
}, [scope3GrowthInputs, userEmail]);

useEffect(() => {
  localStorage.setItem(lsKey("MGEInputs"), JSON.stringify(MGEInputs)); // <- was global
}, [MGEInputs, userEmail]);

useEffect(() => {
  localStorage.setItem(lsKey("MGSInputs"), JSON.stringify(MGSInputs)); // <- was global
}, [MGSInputs, userEmail]);

useEffect(() => {
  localStorage.setItem(lsKey("MGGInputs"), JSON.stringify(MGGInputs)); // <- was global
}, [MGGInputs, userEmail]);
  
  
  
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
      const columnText = item.ColumnText?.trim() || "N/A";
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
     

     structured[categoryKey][Subtopic][Metric][Type] = {
      LinkedSDGs: item.LinkedSDGs || "N/A",
      SDGDescription: item.SDGDescription || "N/A"
    };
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
    localStorage.setItem(lsKey("formData"), JSON.stringify(updatedForm));
  };
  


  //to fetch the risks when button is pressed
const fetchChemicalInfo = () => {
  const { chemicalsUsed2, industryName2 } = form;
  if (industryName2?.trim() && chemicalsUsed2?.trim()) {
    fetchData(chemicalsUsed2, industryName2);
  } else {
    alert("Please fill in both Strategic Chemical and Company Name fields before fetching.");
  }
};


  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  const apiUrl = import.meta.env.VITE_OPENAI_API_URL;
  
 
  
  const fetchData = async (chemicalsUsed2,industryName2) => {
   
    setaiLoading(true);
    setShowAiGeneratedConsGrowth("");
    
    const prompt =  `For each chemical in the following list: ${chemicalsUsed2} (separated by commas), write a detailed report containing the Environmental Risks, Ecological Risks, Health Risks, and Mitigation Strategies. Each chemical’s section must be approximately 750 words in length, ensuring comprehensive detail with multiple paragraphs per subheading. Use UK English and do not use unusual characters. Perform serious validation based on known scientific and regulatory sources. If data for any aspect is not available, leave the section blank without stating that it is unavailable. Do not include a 'Conclusion' section and do not add any pretext or subtext at the beginning or end. Do not include hyperlinks or reference links in the text. Present each chemical under its own clear heading.`;
    const prompt2 =`  Write about the chemical company ${industryName2}. Include introduction, location, products and services and any relevant information. Please do not include anything you are not sure of and do not mention it in the text. limit to 500 words. Write the references as the text in brackets rather than a link. `
  
   // console.log("Prompt Sent to API:", prompt);
    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4",
          messages: [
            { role: "system", content: "You are an environmental safety expert." },
            { role: "user", content: prompt },
          ],
          max_tokens: 2000,
          temperature: 0.7,
        }),
      });
  
      const data = await response.json();
    //  console.log("API Response:", data);
  
  
       const aiGeneratedContentGrowth = data.choices?.[0]?.message?.content || "No response received.";
      //alert(aiGeneratedContentGrowth)
       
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
        const aiGeneratedCompanyInfoGrowth = data2.choices?.[0]?.message?.content || "No response received for company information.";
      //  alert(aiGeneratedCompanyInfoGrowth)
        setForm((prevForm) => ({
          ...prevForm,
           aiGeneratedConsGrowth :aiGeneratedContentGrowth,
          companyInfoGrowth: aiGeneratedCompanyInfoGrowth,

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


  const clearGrowthFormData = () => {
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
      environmentFootprintGrowth: 0,
      socialFootprint: 0,
      governanceFootprint: 0,
      aiGeneratedConsGrowth: "",
      companyInfoGrowth: "",
    });
     setScope1GrowthInputs([{}]);
    setScope2GrowthInputs([{}]);
    setScope3GrowthInputs([{}]);
     setMGEInputs([{}]);
    setMGSInputs([{}]);
    setMGGInputs([{}]);
    setCustomTextGrowth('');


    localStorage.removeItem("FormData");
    localStorage.removeItem("scope1GrowthInputs");
    localStorage.removeItem("scope2GrowthInputs");
    localStorage.removeItem("scope3GrowthInputs");
     localStorage.removeItem("MGEInputs");
    localStorage.removeItem("MGSInputs");
    localStorage.removeItem("MGGInputs");
    setHydratedFromDB(false);
  };

 const generateUpdatedscope1GrowthInputs = (scope1GrowthInputs, conversionOptions) => {
  return scope1GrowthInputs.map((input) => {
    const requiredFields = ["aspectGrowth", "secondOptionGrowth", "subSpecificTypeGrowth", "columnTextGrowth", "uom1Growth", "typeGrowth", "enterValue200"];
    const isComplete = requiredFields.every((field) => input[field]);

    if (!isComplete) return input;

    const {
      aspectGrowth,
      secondOptionGrowth,
      subSpecificTypeGrowth,
      columnTextGrowth,
      uom1Growth,
      typeGrowth,
      enterValue200,
    } = input;

    const scope = "scope1";
    const level1 = aspectGrowth?.trim();
    const level2 = secondOptionGrowth?.trim();
    const level3 = subSpecificTypeGrowth?.trim();
    const column = columnTextGrowth?.trim();
    const uom = uom1Growth?.trim();
    const ghgUnit = typeGrowth?.trim();

    const multiplier =
      conversionOptions?.[scope]?.[level1]?.[level2]?.[level3]?.[column]?.[uom]?.[ghgUnit] || 1;

    const value = parseFloat(enterValue200);
    const calculatedGrowthFootprint = isNaN(value) ? 0 : Math.round(value * multiplier);

    return { ...input, calculatedGrowthFootprint };
  });
};

 const generateUpdatedscope2GrowthInputs = (scope2GrowthInputs, conversionOptions) => {
  return scope2GrowthInputs.map((input) => {
    const requiredFields = ["aspect2Growth", "thirdOptionGrowth", "subSpecificTypeS2Growth", "columnTextS2Growth", "uom2Growth", "typeS2Growth", "enterValue291"];
    const isComplete = requiredFields.every((field) => input[field]);

    if (!isComplete) return input;

    const {
      aspect2Growth,
      thirdOptionGrowth,
      subSpecificTypeS2Growth,
      columnTextS2Growth,
      uom2Growth,
      typeS2Growth,
      enterValue291,
    } = input;

    const scope = "scope2";
    const level1 = aspect2Growth?.trim();
    const level2 = thirdOptionGrowth?.trim();
    const level3 = subSpecificTypeS2Growth?.trim();
    const column = columnTextS2Growth?.trim();
    const uom = uom2Growth?.trim();
    const ghgUnit = typeS2Growth?.trim();

    const multiplier =
      conversionOptions?.[scope]?.[level1]?.[level2]?.[level3]?.[column]?.[uom]?.[ghgUnit] || 1;

    const value = parseFloat(enterValue291);
    const calculatedGrowthFootprint2 = isNaN(value) ? 0 : Math.round(value * multiplier);
    return { ...input, calculatedGrowthFootprint2 };
  });
};
 const generateUpdatedscope3GrowthInputs = (scope3GrowthInputs, conversionOptions) => {
  return scope3GrowthInputs.map((input) => {
    const requiredFields = ["aspect3Growth", "fourthOptionGrowth", "subSpecificTypeS3Growth", "columnTextS3Growth", "uom3Growth", "typeS3Growth", "enterValue292"];
    const isComplete = requiredFields.every((field) => input[field]);

    if (!isComplete) return input;

    const {
      aspect3Growth,
      fourthOptionGrowth,
      subSpecificTypeS3Growth,
      columnTextS3Growth,
      uom3Growth,
      typeS3Growth,
      enterValue292,
    } = input;

    const scope = "scope3";
    const level1 = aspect3Growth?.trim();
    const level2 = fourthOptionGrowth?.trim();
    const level3 = subSpecificTypeS3Growth?.trim();
    const column = columnTextS3Growth?.trim();
    const uom = uom3Growth?.trim();
    const ghgUnit = typeS3Growth?.trim();

    const multiplier =
      conversionOptions?.[scope]?.[level1]?.[level2]?.[level3]?.[column]?.[uom]?.[ghgUnit] || 1;

    const value = parseFloat(enterValue292);
    const calculatedGrowthFootprint3 = isNaN(value) ? 0 : Math.round(value * multiplier);
    return { ...input, calculatedGrowthFootprint3 };
  });
};
  


  const handleSubmit = async (e) => {
  e.preventDefault();
  setaiLoading(true);

const updatedscope1GrowthInputs = generateUpdatedscope1GrowthInputs(scope1GrowthInputs, conversionOptions); 
const updatedscope2GrowthInputs = generateUpdatedscope2GrowthInputs(scope2GrowthInputs, conversionOptions); 
const updatedscope3GrowthInputs = generateUpdatedscope3GrowthInputs(scope3GrowthInputs, conversionOptions);


  const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/demo`;
  const payload = {
    ...form,
    customTextGrowth: customTextGrowth || '',
    scope1GrowthInputs: updatedscope1GrowthInputs,
     scope2GrowthInputs: updatedscope2GrowthInputs,
      scope3GrowthInputs: updatedscope3GrowthInputs, 
      MGEInputs,
      MGSInputs,
      MGGInputs,// Include all Scope 1 entries here
  };
  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    // Check if response is ok (HTTP 200–299)
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Server error: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    // console.log("Form submission successful:", data);

    fetchData1(); // Refresh fetched data
    setShowAiGeneratedConsGrowth(true); // Show AI cons
    setCurrentStep(20); // Move to dashboard
  //  clearGrowthFormData(); // Clear form

  } catch (error) {
    console.error("Form submission failed:", error.message);
   // alert("Failed to submit the form. Please check your connection and try again.");
  } finally {
    setaiLoading(false);
  }
};

  //changes made here
  const steps = [
    <Steps  userName={userName} form={form} handleChange={handleChange} fetchChemicalInfo={fetchChemicalInfo} userEmail={userEmail}/>,
    <AccountGrowth form={form} handleChange={handleChange} fetchChemicalInfo={fetchChemicalInfo} userEmail={userEmail}/>,

    <MaterialityAssessmentGrowth form={form} handleChange={handleChange} environmentalOptions={materialityOptions.environment}   socialOptions={materialityOptions.social} governanceOptions={materialityOptions.governance} MGEInputs={MGEInputs} setMGEInputs={setMGEInputs} MGSInputs={MGSInputs} setMGSInputs={setMGSInputs} MGGInputs={MGGInputs} setMGGInputs={setMGGInputs} activeTab="environment"/>,
  
    <MaterialityAssessmentGrowth form={form} handleChange={handleChange} environmentalOptions={materialityOptions.environment}   socialOptions={materialityOptions.social} governanceOptions={materialityOptions.governance} MGEInputs={MGEInputs} setMGEInputs={setMGEInputs} MGSInputs={MGSInputs} setMGSInputs={setMGSInputs} MGGInputs={MGGInputs} setMGGInputs={setMGGInputs} activeTab="social"/>,
 
    <MaterialityAssessmentGrowth form={form} handleChange={handleChange} environmentalOptions={materialityOptions.environment}   socialOptions={materialityOptions.social} governanceOptions={materialityOptions.governance} MGEInputs={MGEInputs} setMGEInputs={setMGEInputs} MGSInputs={MGSInputs} setMGSInputs={setMGSInputs} MGGInputs={MGGInputs} setMGGInputs={setMGGInputs} activeTab="governance"/>,
   
    <EnvironmentGrowth form={form} handleChange={handleChange} secondOptions={conversionOptions.scope1} thirdOptions={conversionOptions.scope2} fourthOptions={conversionOptions.scope3} scope1GrowthInputs={scope1GrowthInputs} setScope1GrowthInputs={setScope1GrowthInputs}  scope2GrowthInputs={scope2GrowthInputs} setScope2GrowthInputs={setScope2GrowthInputs} scope3GrowthInputs={scope3GrowthInputs} setScope3GrowthInputs={setScope3GrowthInputs} activeTab="scope1"/>,
  <EnvironmentGrowth form={form} handleChange={handleChange} secondOptions={conversionOptions.scope1} thirdOptions={conversionOptions.scope2} fourthOptions={conversionOptions.scope3} scope1GrowthInputs={scope1GrowthInputs} setScope1GrowthInputs={setScope1GrowthInputs}  scope2GrowthInputs={scope2GrowthInputs} setScope2GrowthInputs={setScope2GrowthInputs} scope3GrowthInputs={scope3GrowthInputs} setScope3GrowthInputs={setScope3GrowthInputs} activeTab="scope2" />,
  <EnvironmentGrowth form={form} handleChange={handleChange} secondOptions={conversionOptions.scope1} thirdOptions={conversionOptions.scope2} fourthOptions={conversionOptions.scope3} scope1GrowthInputs={scope1GrowthInputs} setScope1GrowthInputs={setScope1GrowthInputs}  scope2GrowthInputs={scope2GrowthInputs} setScope2GrowthInputs={setScope2GrowthInputs} scope3GrowthInputs={scope3GrowthInputs} setScope3GrowthInputs={setScope3GrowthInputs} activeTab="scope3" />,
    <EnvironmentGrowth form={form} handleChange={handleChange} secondOptions={secondOptions} thirdOptions={thirdOptions} fourthOptions={fourthOptions} activeTab="biodiversity"/>,
    <SocialGrowth form={form} handleChange={handleChange}  activeTab="employee"/>,
    <SocialGrowth form={form} handleChange={handleChange} activeTab="community" />,
    <SocialGrowth form={form} handleChange={handleChange} activeTab="customer" />,
    <SocialGrowth form={form} handleChange={handleChange}  activeTab="human"/>,
    <GovernanceGrowth form={form} handleChange={handleChange}  activeTab="regulatory" />,
    <GovernanceGrowth form={form} handleChange={handleChange}  activeTab="board" />,
    <GovernanceGrowth form={form} handleChange={handleChange}  activeTab="executive" />,
    <GovernanceGrowth form={form} handleChange={handleChange}  activeTab="governance" />,
    <FutureGoalsGrowth form={form} handleChange={handleChange}  activeTab="initial"/>,
    <FutureGoalsGrowth form={form} handleChange={handleChange}  activeTab="future"/>,
    <ReviewGrowth 
  form={form} 
  handleChange={handleChange}
  scope1GrowthInputs={scope1GrowthInputs}
  scope2GrowthInputs={scope2GrowthInputs}
  scope3GrowthInputs={scope3GrowthInputs}
  MGEInputs={MGEInputs}
  MGSInputs={MGSInputs}
  MGGInputs={MGGInputs}
  customTextGrowth={customTextGrowth}
  setCustomTextGrowth={setCustomTextGrowth}
 />,
    
  ];

   // Load saved data from localStorage on component mount
  //  useEffect(() => {
  //   const savedFormData = localStorage.getItem("FormData");
  //   if (savedFormData) {
  //     setForm(JSON.parse(savedFormData));
  //   }
  // }, []);

  


 
  const BuyReport = async () => {
    try {
      const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/payment`;

      const response = await axios.post(apiUrl,{email: userEmail, reportType: 'growth',});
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
      const response = await fetch("http://localhost:8080/download-pdfGrowth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ industryEmail2: userEmail }),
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
  const prepareMaterialityData = (data) => {
  const importanceMap = {
    "Very High ": 5,
    "High ": 4,
    "Moderate ": 3,
    "Low ": 2,
    "Very Low ": 1,
  };

  const datasets = [
    {
      label: "Environment",
      data: (data[0]?.MGEInputs || []).map((item) => ({
        x: importanceMap[item.businessImpact] || 0,
        y: importanceMap[item.stakeholderImportance] || 0,
        category: item.environmentCategoryGrowth || "N/A",
        subcategory: item.environmentSubCategoryGrowth || "N/A",
      })),
      backgroundColor: "rgba(0, 194, 203, 0.5)",
      borderColor: "rgba(0, 194, 203, 1)",
      pointRadius: 5,
    },
    {
      label: "Social",
      data: (data[0]?.MGSInputs || []).map((item) => ({
        x: importanceMap[item.businessImpact] || 0,
        y: importanceMap[item.stakeholderImportance] || 0,
        category: item.socialCategoryGrowth || "N/A",
        subcategory: item.socialSubCategoryGrowth || "N/A",
      })),
      backgroundColor: "rgba(67, 141, 185, 0.5)",
      borderColor: "rgba(67, 141, 185, 1)",
      pointRadius: 5,
    },
    {
      label: "Governance",
      data: (data[0]?.MGGInputs || []).map((item) => ({
        x: importanceMap[item.businessImpact] || 0,
        y: importanceMap[item.stakeholderImportance] || 0,
        category: item.governanceCategoryGrowth || "N/A",
        subcategory: item.governanceSubCategoryGrowth || "N/A",
      })),
      backgroundColor: "rgba(142, 68, 173, 0.5)",
      borderColor: "rgba(142, 68, 173, 1)",
      pointRadius: 5,
    },
  ];

  return {
    datasets: datasets.filter((dataset) => dataset.data.length > 0),
  };
};

const materialityMapOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: "top",
      labels: {
        color: "#ffffff",
      },
    },
    title: {
      display: true,
      text: "ESG Materiality Map",
      color: "#ffffff",
      font: {
        size: 18,
      },
    },
    tooltip: {
      callbacks: {
        label: function (context) {
          const dataPoint = context.raw;
          return [
            `Category: ${dataPoint.category}`,
            `Subcategory: ${dataPoint.subcategory}`,
            `Impact on Business: ${context.parsed.x}`,
            `Stakeholder Importance: ${context.parsed.y}`,
          ];
        },
      },
      backgroundColor: "#333",
      titleColor: "#fff",
      bodyColor: "#fff",
      borderColor: "#fff",
      borderWidth: 1,
    },
  },
  scales: {
    x: {
      title: {
        display: true,
        text: "Impact on Business",
        color: "#ffffff",
        font: {
          size: 14,
        },
      },
      ticks: {
        color: "#ffffff",
          stepSize: 1,       // ✅ Force whole number increments
      callback: function(value) {
        return value.toFixed(0); // Show only integers
      }
      },
      min: 0.5,
      max: 6,
    },
    y: {
      title: {
        display: true,
        text: "Stakeholder Importance",
        color: "#ffffff",
        font: {
          size: 14,
        },
      },
      ticks: {
        color: "#ffffff",
          stepSize: 1,       // ✅ Force whole number increments
      callback: function(value) {
        return value.toFixed(0); // Show only integers
      }
      },
      min: 0.5,
      max: 6,
    },
  },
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
            <div key={item._id || item.industryEmail} className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 " >
              {/* Charts Section */}
              <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Comparison of Your company's carbon emission with a Average Human Annual Carbon Footprint
                </h3>
                <div className="flex flex-col md:flex-row justify-around items-center space-y-6 md:space-y-0 md:space-x-4">
                                 <div className="w-full md:w-3/4 mx-auto">
                                  <Bar data={barChartData} options={barChartOptions} height={200} /> </div>
                                </div>
                              </div>
                              <div className="w-full h-2  lg:col-span-3  p-2 bg-white my-4 mx-auto rounded-md"/>
              {/* Account Card */}
              <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-8">
                <h3 className="text-lg font-bold mb-2 text-white text-left w-full lg:w-1/4">Account  Details</h3>
                <div className="space-y-2  w-full lg:w-3/4 flex-grow pl-2">
                  <p className="font-semibold text-white">
                    <span>Company Name:</span>{" "}
                    <span className="break-words">{item.industryName2 || "N/A"}</span>
                  </p>
                  <p className="font-semibold text-white">
                    <span>Company Email:</span>{" "}
                    <span className="break-words">{item.industryEmail2 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Company Headquarters:</span>{" "}
                    <span className="break-words">{item.CompanyHeadquarters2 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Company Website:</span>{" "}
                    <span className="break-words">{item.CompanyWebsite2 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Core Products:</span>{" "}
                    <span className="break-words">{item.CoreProducts2 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Chemicals Used:</span>{" "}
                    <span className="break-words">
                      {Array.isArray(item.chemicalsUsed2)
                        ? item.chemicalsUsed2.join(", ")
                        : item.chemicalsUsed2 || "No chemicals listed"}
                    </span>
                  </p>
                </div>
              </div>
              </div>
              <div className="w-full h-2  lg:col-span-3  p-2 bg-white my-4 mx-auto rounded-md"/>

             {/* Materiality Assessment Card */}
              <div className="p-6 rounded-xl col-span-1 lg:col-span-3 text-gray-900">
  <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
    <h3 className="text-xl font-bold mb-4 w-full lg:w-1/4 text-white">
      Materiality Assessment Data
    </h3>

    <div className="space-y-6 w-full lg:w-3/4">
      {/* Environment */}
      <div>
        <h4 className="text-xl font-semibold text-white mb-2">Environment</h4>
        {Array.isArray(item.MGEInputs) && item.MGEInputs.length > 0 ? (
          item.MGEInputs.map((entry, index) => (
            <div
              key={`env-${index}`}
              className="mb-4 p-4 bg-gray-100 rounded-md "
            >
              <p className="text-base font-medium mb-1">
                Category:{" "}
                <span className="font-normal">
                  {entry.environmentCategoryGrowth || "N/A"}
                </span>
              </p>
              <p className="text-base font-medium">
                Subcategory:{" "}
                <span className="font-normal">
                  {entry.environmentSubCategoryGrowth || "N/A"}
                </span>
              </p>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500">No Environment Data</p>
        )}
      </div>

      {/* Social */}
      <div>
        <h4 className="text-xl font-semibold text-white mb-2">Social</h4>
        {Array.isArray(item.MGSInputs) && item.MGSInputs.length > 0 ? (
          item.MGSInputs.map((entry, index) => (
            <div
              key={`soc-${index}`}
              className="mb-4 p-4 bg-gray-100 rounded-md "
            >
              <p className="text-base font-medium mb-1">
                Category:{" "}
                <span className="font-normal">
                  {entry.socialCategoryGrowth || "N/A"}
                </span>
              </p>
              <p className="text-base font-medium">
                Subcategory:{" "}
                <span className="font-normal">
                  {entry.socialSubCategoryGrowth || "N/A"}
                </span>
              </p>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500">No Social Data</p>
        )}
      </div>

      {/* Governance */}
      <div>
        <h4 className="text-xl font-semibold text-white mb-2">Governance</h4>
        {Array.isArray(item.MGGInputs) && item.MGGInputs.length > 0 ? (
          item.MGGInputs.map((entry, index) => (
            <div
              key={`gov-${index}`}
              className="mb-4 p-4 bg-gray-100 rounded-md "
            >
              <p className="text-base font-medium mb-1">
                Category:{" "}
                <span className="font-normal">
                  {entry.governanceCategoryGrowth || "N/A"}
                </span>
              </p>
              <p className="text-base font-medium">
                Subcategory:{" "}
                <span className="font-normal">
                  {entry.governanceSubCategoryGrowth || "N/A"}
                </span>
              </p>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500">No Governance Data</p>
        )}
      </div>

       {/*Map */}
      <div className="mt-6">
                          <h4 className="text-xl font-semibold text-white mb-2">
                            ESG Materiality Map
                          </h4>
                          <div className="w-full md:w-3/4 mx-auto">
                            <Scatter
                              data={prepareMaterialityData(data)}
                              options={materialityMapOptions}
                              height={300}
                            />
                          </div>
                        </div>
    </div>
  </div>
</div>
<div className="w-full h-2 lg:col-span-3 p-2 bg-white my-4 mx-auto rounded-md" />
              {/* Environment Card */}
                         <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-8">
                      <h3 className="text-xl font-bold mb-2 text-left w-full lg:w-1/4">
                        Environmental Data
                      </h3>
                      <div className="space-y-2  w-full lg:w-3/4 flex-grow pl-2">
                        <p className="font-semibold">
                          <span>Your Scope 1 Environment Footprint</span>
                        </p>
                        <ul className="list-disc ml-6">
                          {item.scope1GrowthInputs?.map((entry, index) => (
                            <li key={index}>
                              {entry.aspectGrowth || "N/A"} –{" "}
                              {entry.calculatedGrowthFootprint ?? "Not calculated"} {entry.typeGrowth}
                            </li>
                          ))}
                        </ul>
                        <p className="font-semibold mt-4">
                          <span>Your Scope 2 Environment Footprint</span>
                        </p>
                        <ul className="list-disc ml-6">
                          {item.scope2GrowthInputs?.map((entry, index) => (
                            <li key={index}>
                              {entry.aspect2Growth || "N/A"} –{" "}
                              {entry.calculatedGrowthFootprint2 ?? "Not calculated"}{" "}
                              {entry.typeS2Growth}
                            </li>
                          ))}
                        </ul>
                        <p className="font-semibold mt-4">
                          <span>Your Scope 3 Environment Footprint</span>
                        </p>
                        <ul className="list-disc ml-6">
                          {item.scope3GrowthInputs?.map((entry, index) => (
                            <li key={index}>
                              {entry.aspect3Growth || "N/A"} –{" "}
                              {entry.calculatedGrowthFootprint3 ?? "Not calculated"}{" "}
                              {entry.typeS3Growth}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="w-full h-2  lg:col-span-3  p-2 bg-white my-4 mx-auto rounded-md" />
      
              {/* Social Card */}
              <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-8">
                <h3 className="text-lg font-bold mb-2 text-left w-full lg:w-1/4">Social Data</h3>
                <div className="space-y-2  w-full lg:w-3/4 flex-grow pl-2">
                  <p className="font-semibold">
                    <span>Total Number of Employees:</span>{" "}
                    <span className="break-words">{item.enterValue211 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Total Number of Female Employees:</span>{" "}
                    <span className="break-words">{item.enterValue212}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Total number of workplace accidents:</span>{" "}
                    <span className="break-words">{item.enterValue213 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Average number of training hours per employee:</span>{" "}
                    <span className="break-words">{item.enterValue214}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Organization's Net Promoter Score (NPS)?</span>{" "}
                    <span className="break-words">{item.enterValue219}</span>
                  </p>
                </div>
              </div>
              </div>
      
              <div className="w-full h-2  lg:col-span-3  p-2 bg-white my-4 mx-auto rounded-md"/>
              {/* Governance Card */}
              <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-8">
                <h3 className="text-lg font-bold mb-2 text-left w-full lg:w-1/4">Governance Data</h3>
                <div className="space-y-2  w-full lg:w-3/4 flex-grow pl-2">
                  <p className="font-semibold">
                    <span>Whistleblower practices:</span>{" "}
                    <span className="break-words">{item.enterValue231 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Training program for workers:</span>{" "}
                    <span className="break-words">{item.enterValue232 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Independent directors percentage:</span>{" "}
                    <span className="break-words">{item.enterValue233 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Average board member tenure:</span>{" "}
                    <span className="break-words">{item.enterValue234 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Performance-based compensation percentage:</span>{" "}
                    <span className="break-words">{item.enterValue235 || "N/A"}</span>
                  </p>
                </div>
              </div>
              </div>
      
              <div className="w-full h-2  lg:col-span-3  p-2 bg-white my-4 mx-auto rounded-md"/>
             
              {/* Goals Card */}
              <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-8">
                <h3 className="text-lg font-bold mb-2 text-left  w-full lg:w-1/4">Goals</h3>
                <div className="space-y-2  w-full lg:w-3/4 flex-grow pl-2">
                  <p className="font-semibold">
                    <span>Short-Term Goals:</span>{" "}
                    <span className="break-words">
                      To Reduce your carbon emission by {item.enterValue251 || "N/A"}% by year{" "}
                      {item.enterValue252 || "N/A"}
                    </span>
                  </p>
                  <p className="font-semibold">
                    <span>Long-Term Goals:</span>{" "}
                    <span className="break-words">
                      To Reduce your carbon emission by {item.enterValue253 || "N/A"}% by year{" "}
                      {item.enterValue254 || "N/A"}
                    </span>
                  </p>
                </div>
              </div>
              </div>

              {/* Custom Text Card - Same styling as Goals */}
{item.customTextGrowth && (
  <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
    <div className="flex justify-between items-start ">
      <h3 className="text-xl font-bold mb-2 text-left w-1/4">Impact Priorities </h3>
      <div className="space-y-2 w-3/4 flex-grow pl-2">
        <p className="font-semibold break-words">
          {item.customTextGrowth}
        </p>
      </div>
    </div>
  </div>
)}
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
      window.location.href = `https://buy.stripe.com/4gMcN479k4gIaud5EQ57W0a?prefilled_email=${encodeURIComponent(userEmail)}&client_reference_id=growth`;
    }
  }}
>
  Download ESG Report
</button>
              
        </div>
      </div>
          )}
      
      </div>
    </div>
  );
}

export default Growth;

