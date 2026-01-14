import axios from 'axios';
import { Chart as ChartJS, registerables } from "chart.js";
import "jspdf-autotable";
import { useEffect, useRef, useState } from "react";
import { Bar, Scatter } from "react-chartjs-2";
import { useLocation, useNavigate } from "react-router-dom"; // Import useLocation
import AccountMaster from "./AccountMaster";
import EnvironmentMaster from "./EnvironmentMaster";
import FutureGoalsMaster from "./FutureGoalsMaster";
import GovernanceMaster from "./GovernanceMaster";
import MaterialityAssessmentMaster from "./MaterialityAssessmentMaster";
import ReviewMaster from './ReviewMaster';
import Sidebar from "./Sidebar";
import SocialMaster from "./SocialMaster";
import Steps from "./Steps";


ChartJS.register(...registerables);

function Master({ userEmail,userName }) {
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

  // Refs to store chart images for PDF generation
  const chartRef1 = useRef(null);
  const chartRef2 = useRef(null);
  const chartRef3 = useRef(null);

  //
  const location = useLocation(); // Hook to get the current route path
  const navigate = useNavigate();
  
  const [customText, setCustomText] = useState('');

  // useEffect(() => {
  //   const unlisten = () => {
  //     // Use modern Navigation Timing API
  //     const [navigationEntry] = performance.getEntriesByType("navigation");
  
  //     // Check if the page was reloaded
  //     const isReload = navigationEntry && navigationEntry.type === "reload";
  
  //     if (!isReload) {
  //       clearFormData(); // Clear form data only if not a reload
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
      `${apiUrl}/demo?industryEmail=${encodeURIComponent(userEmail)}`
    );
    const result = await response.json();

    if (result && Array.isArray(result)) {
      setData(result);
    } else if (result) {
      setData([result]);
    } else {
      setData([]);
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
    industryName: item.industryName ?? "",
    industryEmail: item.industryEmail ?? userEmail ?? "",
    CompanyWebsite: item.CompanyWebsite ?? "",
    CompanyHeadquarters: item.CompanyHeadquarters ?? "",
    CoreProducts: item.CoreProducts ?? "",
    chemicalsUsed: Array.isArray(item.chemicalsUsed)
      ? item.chemicalsUsed.join(", ")
      : (item.chemicalsUsed ?? ""),
    enterValue11: item.enterValue11 ?? "",
    enterValue12: item.enterValue12 ?? "",
    enterValue13: item.enterValue13 ?? "",
    enterValue14: item.enterValue14 ?? "",
    enterValue19: item.enterValue19 ?? "",
    enterValue51: item.enterValue51 ?? "",
    enterValue52: item.enterValue52 ?? "",
    enterValue53: item.enterValue53 ?? "",
    enterValue54: item.enterValue54 ?? "",
    aiGeneratedCons: item.aiGeneratedCons ?? "",
    companyInfo: item.companyInfo ?? "",
  };

  const seededScope1 = item.scope1Inputs?.length ? item.scope1Inputs : [{}];
  const seededScope2 = item.scope2Inputs?.length ? item.scope2Inputs : [{}];
  const seededScope3 = item.scope3Inputs?.length ? item.scope3Inputs : [{}];
  const seededMAE   = item.MAEInputs?.length   ? item.MAEInputs   : [{}];
  const seededMAS   = item.MASInputs?.length   ? item.MASInputs   : [{}];
  const seededMAG   = item.MAGInputs?.length   ? item.MAGInputs   : [{}];

  // ✅ Put DB into state (inputs will render these)
  setForm((prev) => ({ ...prev, ...seededForm }));
  setScope1Inputs(seededScope1);
  setScope2Inputs(seededScope2);
  setScope3Inputs(seededScope3);
  setMAEInputs(seededMAE);
  setMASInputs(seededMAS);
  setMAGInputs(seededMAG);
  setCustomText(item.customText ?? "");

  // ✅ Seed *per-user* localStorage with the DB record
  localStorage.setItem(lsKey("formData"), JSON.stringify(seededForm));
  localStorage.setItem(lsKey("scope1Inputs"), JSON.stringify(seededScope1));
  localStorage.setItem(lsKey("scope2Inputs"), JSON.stringify(seededScope2));
  localStorage.setItem(lsKey("scope3Inputs"), JSON.stringify(seededScope3));
  localStorage.setItem(lsKey("MAEInputs"),   JSON.stringify(seededMAE));
  localStorage.setItem(lsKey("MASInputs"),   JSON.stringify(seededMAS));
  localStorage.setItem(lsKey("MAGInputs"),   JSON.stringify(seededMAG));

  setHydratedFromDB(true);
}, [data, userEmail, hydratedFromDB]);

// LocalStorage → State (runs on mount / user change). If present, skip DB overwrite.
useEffect(() => {
  if (!userEmail) return;

  const draft = getLS("formData", null);
  if (draft) {
    // Rehydrate every piece from localStorage
    setForm((prev) => ({ ...prev, ...draft }));
    setScope1Inputs(getLS("scope1Inputs", [{}]));
    setScope2Inputs(getLS("scope2Inputs", [{}]));
    setScope3Inputs(getLS("scope3Inputs", [{}]));
    setMAEInputs(getLS("MAEInputs", [{}]));
    setMASInputs(getLS("MASInputs", [{}]));
    setMAGInputs(getLS("MAGInputs", [{}]));

    const savedCustomText = localStorage.getItem(lsKey("customText"));
    if (savedCustomText !== null) setCustomText(savedCustomText);

    // ✅ This tells the DB hydration effect to NOT overwrite the local draft
    setHydratedFromDB(true);
  } else {
    // No local draft? Allow DB to seed state + localStorage
    setHydratedFromDB(false);
  }
}, [userEmail]);



useEffect(() => {
  if (!userEmail) return;
  localStorage.setItem(lsKey("customText"), customText ?? "");
}, [customText, userEmail]);



//   useEffect(() => {
//   if (data.length > 0) {
//     const item = data[0];
//     setMAEInputs(item.MAEInputs || []);
//     setMASInputs(item.MASInputs || []);
//     setMAGInputs(item.MAGInputs || []);
//   }
// }, [data]);

  const barChartData = {
  labels: ["Scope 1", "Scope 2", "Scope 3"],
  datasets: [
    {
      label: "Your Company's Emissions (kg CO₂)",
      data: [
        data[0]?.scope1Inputs?.reduce((sum, i) => sum + (i.calculatedFootprint || 0), 0) || 0,
        data[0]?.scope2Inputs?.reduce((sum, i) => sum + (i.calculatedFootprint2 || 0), 0) || 0,
        data[0]?.scope3Inputs?.reduce((sum, i) => sum + (i.calculatedFootprint3 || 0), 0) || 0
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
 
  const [form, setForm] = useState(() => {
    // Load saved data from localStorage on mount
    const savedFormData = localStorage.getItem(lsKey("formData"));
    return savedFormData ? JSON.parse(savedFormData) : {
       stakeholderImportance: "",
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
      aiGeneratedCons: "",
      companyInfo: "",
      columnText: "",
columnTextS2: "",
columnTextS3: "",
    };
  });

  const [currentStep, setCurrentStep] = useState(0);
  const [ailoading, setaiLoading] = useState(false);
  const [showAiGeneratedCons, setShowAiGeneratedCons] = useState(false);
  const [carbonFootprintStatus, setCarbonFootprintStatus] = useState(""); // New state to store the carbon footprint status

  // ✅ all per-user


const [scope1Inputs, setScope1Inputs] = useState(() => {
  const saved = localStorage.getItem(lsKey("scope1Inputs"));
  return saved ? JSON.parse(saved) : [{}];
});
const [scope2Inputs, setScope2Inputs] = useState(() => {
  const saved = localStorage.getItem(lsKey("scope2Inputs")); // <- was un-namespaced
  return saved ? JSON.parse(saved) : [{}];
});
const [scope3Inputs, setScope3Inputs] = useState(() => {
  const saved = localStorage.getItem(lsKey("scope3Inputs")); // <- was un-namespaced
  return saved ? JSON.parse(saved) : [{}];
});
const [MAEInputs, setMAEInputs] = useState(() => {
  const saved = localStorage.getItem(lsKey("MAEInputs"));   // <- was un-namespaced
  return saved ? JSON.parse(saved) : [{}];
});
const [MASInputs, setMASInputs] = useState(() => {
  const saved = localStorage.getItem(lsKey("MASInputs"));   // <- was un-namespaced
  return saved ? JSON.parse(saved) : [{}];
});
const [MAGInputs, setMAGInputs] = useState(() => {
  const saved = localStorage.getItem(lsKey("MAGInputs"));   // <- was un-namespaced
  return saved ? JSON.parse(saved) : [{}];
});

useEffect(() => {
  localStorage.setItem(lsKey("scope1Inputs"), JSON.stringify(scope1Inputs));
}, [scope1Inputs, userEmail]);

useEffect(() => {
  localStorage.setItem(lsKey("scope2Inputs"), JSON.stringify(scope2Inputs)); // <- was global
}, [scope2Inputs, userEmail]);

useEffect(() => {
  localStorage.setItem(lsKey("scope3Inputs"), JSON.stringify(scope3Inputs)); // <- was global
}, [scope3Inputs, userEmail]);

useEffect(() => {
  localStorage.setItem(lsKey("MAEInputs"), JSON.stringify(MAEInputs)); // <- was global
}, [MAEInputs, userEmail]);

useEffect(() => {
  localStorage.setItem(lsKey("MASInputs"), JSON.stringify(MASInputs)); // <- was global
}, [MASInputs, userEmail]);

useEffect(() => {
  localStorage.setItem(lsKey("MAGInputs"), JSON.stringify(MAGInputs)); // <- was global
}, [MAGInputs, userEmail]);



 
  const handleTabClick = (stepIndex) => {
    setCurrentStep(stepIndex);
  }; // Function to handle tab click

  const secondOptions = {}

  const thirdOptions = {  };
  const fourthOptions = {};
  const environmentalOptions = {} ;
  const  socialOptions ={};
  const governanceOptions ={};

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
     

      structured[categoryKey][Subtopic][Metric][Type] = {
      LinkedSDGs: item.LinkedSDGs || "N/A",
      SDGDescription: item.SDGDescription || "N/A"
    };
  }
   

    setMaterialityOptions(structured);
    // alert("Structured materiality data:"+ JSON.stringify(structured, null, 2));
  };

 //alert(JSON.stringify(materialityOptions.environment, null, 2));

  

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
  const { chemicalsUsed, industryName } = form;

  if (industryName?.trim() && chemicalsUsed?.trim()) {
    fetchData(chemicalsUsed, industryName);
  } else {
    alert("Please fill in both Strategic Chemical and Company Name fields before fetching.");
  }
};




  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  const apiUrl = import.meta.env.VITE_OPENAI_API_URL;
  
 
  
  const fetchData = async (chemicalsUsed,industryName) => {
   //
    setaiLoading(true);
    setShowAiGeneratedCons("");
    
    const prompt = `For each chemical in the following list: ${chemicalsUsed} (separated by commas), write a detailed report containing the Environmental Risks, Ecological Risks, Health Risks, and Mitigation Strategies. Each chemical’s section must be approximately 750 words in length, ensuring comprehensive detail with multiple paragraphs per subheading. Use UK English and do not use unusual characters. Perform serious validation based on known scientific and regulatory sources. If data for any aspect is not available, leave the section blank without stating that it is unavailable. Do not include a 'Conclusion' section and do not add any pretext or subtext at the beginning or end. Do not include hyperlinks or reference links in the text. Present each chemical under its own clear heading.`
 ;
    const prompt2 =`  Write about the chemical company ${industryName}. Include introduction, location, products and services and any relevant information. Please do not include anything you are not sure of and do not mention it in the text. limit to 500 words. Write the references as the text in brackets rather than a link. `
  
    //console.log("Prompt Sent to API:", prompt);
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
     // console.log("API Response:", data);
  
  
       const aiGeneratedContent = data.choices?.[0]?.message?.content || "No response received.";
      //alert(aiGeneratedContent)
       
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
        const aiGeneratedCompanyInfo = data2.choices?.[0]?.message?.content || "No response received for company information.";
      // alert(aiGeneratedCompanyInfo)
        setForm((prevForm) => ({
          ...prevForm,
           aiGeneratedCons : aiGeneratedContent,
          companyInfo: aiGeneratedCompanyInfo,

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


  const clearFormData = () => {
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
      aiGeneratedCons: "",
      companyInfo: "", 
    });
    setScope1Inputs([{}]);
    setScope2Inputs([{}]);
    setScope3Inputs([{}]);
     setMAEInputs([{}]);
    setMASInputs([{}]);
    setMAGInputs([{}]);
   setCustomText('');

    localStorage.removeItem("formData");
    localStorage.removeItem("scope1Inputs");
    localStorage.removeItem("scope2Inputs");
    localStorage.removeItem("scope3Inputs");
     localStorage.removeItem("MAEInputs");
    localStorage.removeItem("MASInputs");
    localStorage.removeItem("MAGInputs");
      setHydratedFromDB(false);
  };

  const generateUpdatedScope1Inputs = (scope1Inputs, conversionOptions) => {
  return scope1Inputs.map((input) => {
    const requiredFields = ["aspect", "secondOption", "subSpecificType", "columnText", "uom1", "type", "enterValue"];
    const isComplete = requiredFields.every((field) => input[field]);

    if (!isComplete) return input;

    const {
      aspect,
      secondOption,
      subSpecificType,
      columnText,
      uom1,
      type,
      enterValue,
    } = input;

    const scope = "scope1";
    const level1 = aspect?.trim();
    const level2 = secondOption?.trim();
    const level3 = subSpecificType?.trim();
    const column = columnText?.trim();
    const uom = uom1?.trim();
    const ghgUnit = type?.trim();

    const multiplier =
      conversionOptions?.[scope]?.[level1]?.[level2]?.[level3]?.[column]?.[uom]?.[ghgUnit] || 1;

    const value = parseFloat(enterValue);
    const calculatedFootprint = isNaN(value) ? 0 : Math.round(value * multiplier);

    return { ...input, calculatedFootprint };
  });
};
 const generateUpdatedScope2Inputs = (scope2Inputs, conversionOptions) => {
  return scope2Inputs.map((input) => {
    const requiredFields = ["aspect2", "thirdOption", "subSpecificTypeS2", "columnTextS2", "uom2", "typeS2", "enterValue91"];
    const isComplete = requiredFields.every((field) => input[field]);

    if (!isComplete) return input;

    const {
      aspect2,
      thirdOption,
      subSpecificTypeS2,
      columnTextS2,
      uom2,
      typeS2,
      enterValue91,
    } = input;

    const scope = "scope2";
    const level1 = aspect2?.trim();
    const level2 = thirdOption?.trim();
    const level3 = subSpecificTypeS2?.trim();
    const column = columnTextS2?.trim();
    const uom = uom2?.trim();
    const ghgUnit = typeS2?.trim();

    const multiplier =
      conversionOptions?.[scope]?.[level1]?.[level2]?.[level3]?.[column]?.[uom]?.[ghgUnit] || 1;

    const value = parseFloat(enterValue91);
    const calculatedFootprint2 = isNaN(value) ? 0 : Math.round(value * multiplier);
    return { ...input, calculatedFootprint2 };
  });
};
 const generateUpdatedScope3Inputs = (scope3Inputs, conversionOptions) => {
  return scope3Inputs.map((input) => {
    const requiredFields = ["aspect3", "fourthOption", "subSpecificTypeS3", "columnTextS3", "uom3", "typeS3", "enterValue92"];
    const isComplete = requiredFields.every((field) => input[field]);

    if (!isComplete) return input;

    const {
      aspect3,
      fourthOption,
      subSpecificTypeS3,
      columnTextS3,
      uom3,
      typeS3,
      enterValue92,
    } = input;

    const scope = "scope3";
    const level1 = aspect3?.trim();
    const level2 = fourthOption?.trim();
    const level3 = subSpecificTypeS3?.trim();
    const column = columnTextS3?.trim();
    const uom = uom3?.trim();
    const ghgUnit = typeS3?.trim();

    const multiplier =
      conversionOptions?.[scope]?.[level1]?.[level2]?.[level3]?.[column]?.[uom]?.[ghgUnit] || 1;

    const value = parseFloat(enterValue92);
    const calculatedFootprint3 = isNaN(value) ? 0 : Math.round(value * multiplier);
    return { ...input, calculatedFootprint3 };
  });
};


const handleSubmit = async (e) => {
  e.preventDefault();
  setaiLoading(true);

  const updatedScope1Inputs = generateUpdatedScope1Inputs(scope1Inputs, conversionOptions); 
  const updatedScope2Inputs = generateUpdatedScope2Inputs(scope2Inputs, conversionOptions); 
  const updatedScope3Inputs = generateUpdatedScope3Inputs(scope3Inputs, conversionOptions);

  const payload = {
    ...form,
    customText: customText || '',
    scope1Inputs: updatedScope1Inputs,
    scope2Inputs: updatedScope2Inputs,
    scope3Inputs: updatedScope3Inputs,
    MAEInputs,
    MASInputs,
    MAGInputs,
  };

  try {
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/demo`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Server error: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    // console.log("Form submission successful:", data);

    fetchData1();
    setShowAiGeneratedCons(true);
    setCurrentStep(20);
   // clearFormData();

  } catch (error) {
    console.error("Form submission failed:", error.message);
  } finally {
    setaiLoading(false);
  }
};

  //changes made here
  const steps = [
    <Steps  userName={userName} form={form} handleChange={handleChange} fetchChemicalInfo={fetchChemicalInfo} userEmail={userEmail}/>,
    <AccountMaster form={form} handleChange={handleChange} fetchChemicalInfo={fetchChemicalInfo} userEmail={userEmail}/>,

    <MaterialityAssessmentMaster form={form} handleChange={handleChange} environmentalOptions={materialityOptions.environment}   socialOptions={materialityOptions.social} governanceOptions={materialityOptions.governance} MAEInputs={MAEInputs} setMAEInputs={setMAEInputs} MASInputs={MASInputs} setMASInputs={setMASInputs} MAGInputs={MAGInputs} setMAGInputs={setMAGInputs} activeTab="environment"/>,
  
    <MaterialityAssessmentMaster form={form} handleChange={handleChange}  environmentalOptions={materialityOptions.environment}  socialOptions={materialityOptions.social} governanceOptions={materialityOptions.governance}  MAEInputs={MAEInputs} setMAEInputs={setMAEInputs} MASInputs={MASInputs} setMASInputs={setMASInputs} MAGInputs={MAGInputs} setMAGInputs={setMAGInputs} activeTab="social"/>,
 
    <MaterialityAssessmentMaster form={form} handleChange={handleChange}  environmentalOptions={materialityOptions.environment}  socialOptions={materialityOptions.social} governanceOptions={materialityOptions.governance}   MAEInputs={MAEInputs} setMAEInputs={setMAEInputs} MASInputs={MASInputs} setMASInputs={setMASInputs} MAGInputs={MAGInputs} setMAGInputs={setMAGInputs} activeTab="governance"/>,
   
    <EnvironmentMaster form={form} handleChange={handleChange} secondOptions={conversionOptions.scope1} thirdOptions={conversionOptions.scope2} fourthOptions={conversionOptions.scope3}  scope1Inputs={scope1Inputs} setScope1Inputs={setScope1Inputs}  scope2Inputs={scope2Inputs} setScope2Inputs={setScope2Inputs} scope3Inputs={scope3Inputs} setScope3Inputs={setScope3Inputs} activeTab="scope1"/>,
  <EnvironmentMaster form={form} handleChange={handleChange} secondOptions={conversionOptions.scope1} thirdOptions={conversionOptions.scope2} fourthOptions={conversionOptions.scope3}   scope1Inputs={scope1Inputs} setScope1Inputs={setScope1Inputs}  scope2Inputs={scope2Inputs} setScope2Inputs={setScope2Inputs} scope3Inputs={scope3Inputs} setScope3Inputs={setScope3Inputs} activeTab="scope2" />,
  <EnvironmentMaster form={form} handleChange={handleChange} secondOptions={conversionOptions.scope1} thirdOptions={conversionOptions.scope2} fourthOptions={conversionOptions.scope3}  scope1Inputs={scope1Inputs} setScope1Inputs={setScope1Inputs}  scope2Inputs={scope2Inputs} setScope2Inputs={setScope2Inputs} scope3Inputs={scope3Inputs} setScope3Inputs={setScope3Inputs} activeTab="scope3" />,
    <EnvironmentMaster form={form} handleChange={handleChange} secondOptions={secondOptions} thirdOptions={thirdOptions} fourthOptions={fourthOptions} activeTab="biodiversity"/>,
    <SocialMaster form={form} handleChange={handleChange}  activeTab="employee"/>,
    <SocialMaster form={form} handleChange={handleChange} activeTab="community" />,
    <SocialMaster form={form} handleChange={handleChange} activeTab="customer" />,
    <SocialMaster form={form} handleChange={handleChange}  activeTab="human"/>,
    <GovernanceMaster form={form} handleChange={handleChange}  activeTab="regulatory" />,
    <GovernanceMaster form={form} handleChange={handleChange}  activeTab="board" />,
    <GovernanceMaster form={form} handleChange={handleChange}  activeTab="executive" />,
    <GovernanceMaster form={form} handleChange={handleChange}  activeTab="governance" />,
    <FutureGoalsMaster form={form} handleChange={handleChange}  activeTab="initial"/>,
    <FutureGoalsMaster form={form} handleChange={handleChange}  activeTab="future"/>,
  <ReviewMaster form={form} handleChange={handleChange} scope1Inputs={scope1Inputs} scope2Inputs={scope2Inputs} scope3Inputs={scope3Inputs}
  MAEInputs={MAEInputs} MASInputs={MASInputs} MAGInputs={MAGInputs}customText={customText} setCustomText={setCustomText}/>
    
  ];
 // alert(JSON.stringify(secondOptions, null, 2))
  

   // Load saved data from localStorage on component mount
  //  useEffect(() => {
  //   const savedFormData = localStorage.getItem("formData");
  //   if (savedFormData) {
  //     setForm(JSON.parse(savedFormData));
  //   }
  // }, []);

  


 
  const BuyReport = async () => {
    try {
      const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/payment`;

      const response = await axios.post(apiUrl,{email: userEmail, reportType: 'master',});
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
      const response = await fetch("http://localhost:8080/download-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ industryEmail: userEmail }),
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
      data: (data[0]?.MAEInputs || []).map((item) => ({
        x: importanceMap[item.businessImpact] || 0,
        y: importanceMap[item.stakeholderImportance] || 0,
        // Add category and subcategory as custom data for tooltips
        category: item.environmentCategory || "N/A",
        subcategory: item.environmentSubCategory || "N/A",
      })),
      backgroundColor: "rgba(0, 194, 203, 0.5)",
      borderColor: "rgba(0, 194, 203, 1)",
      pointRadius: 5,
    },
    {
      label: "Social",
      data: (data[0]?.MASInputs || []).map((item) => ({
        x: importanceMap[item.businessImpact] || 0,
        y: importanceMap[item.stakeholderImportance] || "N/A",
        category: item.socialCategory || "N/A",
        subcategory: item.socialSubCategory || "N/A",
      })),
      backgroundColor: "rgba(67, 141, 185, 0.5)",
      borderColor: "rgba(67, 141, 185, 1)",
      pointRadius: 5,
    },
    {
      label: "Governance",
      data: (data[0]?.MAGInputs || []).map((item) => ({
        x: importanceMap[item.businessImpact] || 0,
        y: importanceMap[item.stakeholderImportance] || 0,
        category: item.governanceCategory || "N/A",
        subcategory: item.governanceSubCategory || "N/A",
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
      min: 0.4,
      max: 6,
    },
    y: {
      title: {
        display: true,
        text: "Stakeholder Importance",
        color: "#ffffff",
         stepSize: 1, 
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
                <h3 className="text-xl font-semibold text-white mb-4">
                  Comparison of Your company's carbon emission across all three scopes:
                </h3>
                <div className="flex flex-col md:flex-row justify-around items-center space-y-6 md:space-y-0 md:space-x-4">
                 <div className="w-full md:w-3/4 mx-auto">
                  <Bar data={barChartData} options={barChartOptions} height={200} /> </div>
                </div>
              </div>
              <div className="w-full h-2  lg:col-span-3  p-2 bg-white my-4 mx-auto rounded-md"/>
              {/* Account Card */}
              <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
              <div className="flex flex-col sm:flex-row  justify-between items-start gap-8">
                <h3 className="text-xl font-bold mb-2 text-white text-left w-full lg:w-1/4">Account  Details</h3>
                <div className="space-y-2 w-full lg:w-3/4 flex-grow pl-2">
                  <p className="font-semibold text-white">
                    <span>Company Name:</span>{" "}
                    <span className="break-words">{item.industryName || "N/A"}</span>
                  </p>
                  <p className="font-semibold text-white">
                    <span>Company Email:</span>{" "}
                    <span className="break-words">{item.industryEmail || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Company Headquarters:</span>{" "}
                    <span className="break-words">{item.CompanyHeadquarters || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Company Website:</span>{" "}
                    <span className="break-words">{item.CompanyWebsite || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Core Products:</span>{" "}
                    <span className="break-words">{item.CoreProducts || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Chemicals Used:</span>{" "}
                    <span className="break-words">
                      {Array.isArray(item.chemicalsUsed)
                        ? item.chemicalsUsed.join(", ")
                        : item.chemicalsUsed || "No chemicals listed"}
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
        {Array.isArray(item.MAEInputs) && item.MAEInputs.length > 0 ? (
          item.MAEInputs.map((entry, index) => (
            <div
              key={`env-${index}`}
              className="mb-4 p-4 bg-gray-100 rounded-md "
            >
              <p className="text-base font-medium mb-1">
                Category:{" "}
                <span className="font-normal">
                  {entry.environmentCategory || "N/A"}
                </span>
              </p>
              <p className="text-base font-medium">
                Subcategory:{" "}
                <span className="font-normal">
                  {entry.environmentSubCategory || "N/A"}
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
        {Array.isArray(item.MASInputs) && item.MASInputs.length > 0 ? (
          item.MASInputs.map((entry, index) => (
            <div
              key={`soc-${index}`}
              className="mb-4 p-4 bg-gray-100 rounded-md "
            >
              <p className="text-base font-medium mb-1">
                Category:{" "}
                <span className="font-normal">
                  {entry.socialCategory || "N/A"}
                </span>
              </p>
              <p className="text-base font-medium">
                Subcategory:{" "}
                <span className="font-normal">
                  {entry.socialSubCategory || "N/A"}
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
        {Array.isArray(item.MAGInputs) && item.MAGInputs.length > 0 ? (
          item.MAGInputs.map((entry, index) => (
            <div
              key={`gov-${index}`}
              className="mb-4 p-4 bg-gray-100 rounded-md "
            >
              <p className="text-base font-medium mb-1">
                Category:{" "}
                <span className="font-normal">
                  {entry.governanceCategory || "N/A"}
                </span>
              </p>
              <p className="text-base font-medium">
                Subcategory:{" "}
                <span className="font-normal">
                  {entry.governanceSubCategory || "N/A"}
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
                          {item.scope1Inputs?.map((entry, index) => (
                            <li key={index}>
                              {entry.aspect || "N/A"} –{" "}
                              {entry.calculatedFootprint ?? "Not calculated"} {entry.type}
                            </li>
                          ))}
                        </ul>
                        <p className="font-semibold mt-4">
                          <span>Your Scope 2 Environment Footprint</span>
                        </p>
                        <ul className="list-disc ml-6">
                          {item.scope2Inputs?.map((entry, index) => (
                            <li key={index}>
                              {entry.aspect2 || "N/A"} –{" "}
                              {entry.calculatedFootprint2 ?? "Not calculated"}{" "}
                              {entry.typeS2}
                            </li>
                          ))}
                        </ul>
                        <p className="font-semibold mt-4">
                          <span>Your Scope 3 Environment Footprint</span>
                        </p>
                        <ul className="list-disc ml-6">
                          {item.scope3Inputs?.map((entry, index) => (
                            <li key={index}>
                              {entry.aspect3 || "N/A"} –{" "}
                              {entry.calculatedFootprint3 ?? "Not calculated"}{" "}
                              {entry.typeS3}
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
                <h3 className="text-xl font-bold mb-2 text-left w-full lg:w-1/4">Social Data</h3>
                <div className="space-y-2 w-full lg:w-3/4 flex-grow pl-2">
                  <p className="font-semibold">
                    <span>Total Number of Employees:</span>{" "}
                    <span className="break-words">{item.enterValue11 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Total Number of Female Employees:</span>{" "}
                    <span className="break-words">{item.enterValue12}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Total number of workplace accidents:</span>{" "}
                    <span className="break-words">{item.enterValue13 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Average number of training hours per employee:</span>{" "}
                    <span className="break-words">{item.enterValue14}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Organization's Net Promoter Score (NPS)?</span>{" "}
                    <span className="break-words">{item.enterValue19}</span>
                  </p>
                </div>
              </div>
              </div>
      
              <div className="w-full h-2  lg:col-span-3  p-2 bg-white my-4 mx-auto rounded-md"/>
              {/* Governance Card */}
              <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-8">
                <h3 className="text-xl font-bold mb-2 text-left w-full lg:w-1/4">Governance Data</h3>
                <div className="space-y-2 w-full lg:w-3/4 flex-grow pl-2">
                  <p className="font-semibold">
                    <span>Whistleblower practices:</span>{" "}
                    <span className="break-words">{item.enterValue31 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Training program for workers:</span>{" "}
                    <span className="break-words">{item.enterValue32 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Independent directors percentage:</span>{" "}
                    <span className="break-words">{item.enterValue33 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Average board member tenure:</span>{" "}
                    <span className="break-words">{item.enterValue34 || "N/A"}</span>
                  </p>
                  <p className="font-semibold">
                    <span>Performance-based compensation percentage:</span>{" "}
                    <span className="break-words">{item.enterValue35 || "N/A"}</span>
                  </p>
                </div>
              </div>
              </div>
      
              <div className="w-full h-2  lg:col-span-3  p-2 bg-white my-4 mx-auto rounded-md"/>
             
              {/* Goals Card */}
              <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-8">
                <h3 className="text-xl font-bold mb-2 text-left w-full lg:w-1/4">Goals</h3>
                <div className="space-y-2 w-full lg:w-3/4 flex-grow pl-2">
                  <p className="font-semibold">
                    <span>Short-Term Goals:</span>{" "}
                    <span className="break-words">
                      To Reduce your carbon emission by {item.enterValue51 || "N/A"}% by year{" "}
                      {item.enterValue52 || "N/A"}
                    </span>
                  </p>
                  <p className="font-semibold">
                    <span>Long-Term Goals:</span>{" "}
                    <span className="break-words">
                      To Reduce your carbon emission by {item.enterValue53 || "N/A"}% by year{" "}
                      {item.enterValue54 || "N/A"}
                    </span>
                  </p>
                </div>
              </div>
              </div>

              {/* Custom Text Card - Same styling as Goals */}
                {item.customText && (
                  <div className="p-4 rounded-lg shadow-md col-span-1 lg:col-span-3 text-white">
                    <div className="flex justify-between items-start ">
                      <h3 className="text-xl font-bold mb-2 text-left w-1/4">Impact Priorities </h3>
                      <div className="space-y-2 w-3/4 flex-grow pl-2">
                        <p className="font-semibold break-words">
                          {item.customText}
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
            onClick={downloadPDF}
            className="btn bg-[#00C2CB] hover:bg-[#008B92] focus:ring-2 focus:ring-[#005F63] px-4 py-2 rounded-lg text-white"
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

export default Master;

