const fs = require('fs');
const { jsPDF } = require("jspdf");
const path = require("path");
const Chart = require('chart.js/auto');
const { ChartJSNodeCanvas } = require('chartjs-node-canvas');

// Initialize Chart.js Node Canvas
const width = 800; // Chart width
const height = 600; // Chart height
const chartJSNodeCanvas = new ChartJSNodeCanvas({ width, height });


// Prepare Materiality Data (from your provided code)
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
      data: (data.MAEInputs || []).map((item) => ({
        x: importanceMap[item.businessImpact] || 0,
        y: importanceMap[item.stakeholderImportance] || 0,
        category: item.environmentCategory || "N/A",
        subcategory: item.environmentSubCategory || "N/A",
      })),
      backgroundColor: "rgba(0, 194, 203, 0.5)",
      borderColor: "rgba(0, 194, 203, 1)",
      pointRadius: 5,
    },
    {
      label: "Social",
      data: (data.MASInputs || []).map((item) => ({
        x: importanceMap[item.businessImpact] || 0,
        y: importanceMap[item.stakeholderImportance] || 0,
        category: item.socialCategory || "N/A",
        subcategory: item.socialSubCategory || "N/A",
      })),
      backgroundColor: "rgba(67, 141, 185, 0.5)",
      borderColor: "rgba(67, 141, 185, 1)",
      pointRadius: 5,
    },
    {
      label: "Governance",
      data: (data.MAGInputs || []).map((item) => ({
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

// Materiality Map Options (from your provided code)
const materialityMapOptions = {
  type: 'scatter',
  data: {}, // Will be set dynamically
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#000000", // Black for PDF visibility
        },
        font:{
          size :20,
        },
      },
      title: {
        display: true,
        text: "ESG Materiality Map",
        color: "#000000",
        font: {
          size: 18,
        },
      },
      tooltip: {
        enabled: false, // Tooltips not needed in PDF
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Impact on Business",
          color: "#000000",
          font: {
            size: 22,
          },
        },
        ticks: {
          color: "#000000",
          stepSize: 1,
          callback: function(value) {
            return value.toFixed(0);
          },
        },
        min: 0.4,
        max: 6,
      },
      y: {
        title: {
          display: true,
          text: "Stakeholder Importance",
          color: "#000000",
          font: {
            size: 22,
          },
        },
        ticks: {
          color: "#000000",
          stepSize: 1,
          callback: function(value) {
            return value.toFixed(0);
          },
        },
        min: 0.5,
        max: 6,
      },
    },
  },
};

// NEW: Prepare Materiality Tooltip Data
const prepareMaterialityTooltip = (companyData) => {
  const importanceMap = {
    "Very High ": 5,
    "High ": 4,
    "Moderate ": 3,
    "Low ": 2,
    "Very Low ": 1,
  };
  const tooltips = [];
  const datasets = [
    { name: "Environment", inputs: companyData.MAEInputs || [], prefix: "E" },
    { name: "Social", inputs: companyData.MASInputs || [], prefix: "S" },
    { name: "Governance", inputs: companyData.MAGInputs || [], prefix: "G" },
  ];

  datasets.forEach((dataset, datasetIndex) => {
    dataset.inputs.forEach((item, index) => {
      const x = importanceMap[item.businessImpact] || 0;
      const y = importanceMap[item.stakeholderImportance] || 0;
      if (x && y) {
        const category = item[`${dataset.prefix.toLowerCase()}nvironmentCategory`] || item[`${dataset.prefix.toLowerCase()}ocialCategory`] || item[`${dataset.prefix.toLowerCase()}overnanceCategory`] || "N/A";
        tooltips.push(`• ${dataset.prefix}${index + 1}: ${category} ( Imapct on Business : ${x}, Stakeholder Importance: ${y})`);
      }
    });
  });

  return tooltips;
};

// Generate Chart as Base64
async function generateMaterialityChart(companyData) {
  const chartData = prepareMaterialityData(companyData);
  materialityMapOptions.data = chartData;

  // Render chart to base64
  const imageBuffer = await chartJSNodeCanvas.renderToBuffer(materialityMapOptions);
  return imageBuffer.toString('base64');
}

// NEW: Bar Chart Data
const prepareBarChartData = (companyData) => {
  return {
    labels: ["Scope 1", "Scope 2", "Scope 3"],
    datasets: [
      {
        label: "Your Company's Emissions (kg CO₂)",
        data: [
          companyData?.scope1Inputs?.reduce((sum, i) => sum + (i.calculatedFootprint || 0), 0) || 0,
          companyData?.scope2Inputs?.reduce((sum, i) => sum + (i.calculatedFootprint2 || 0), 0) || 0,
          companyData?.scope3Inputs?.reduce((sum, i) => sum + (i.calculatedFootprint3 || 0), 0) || 0
        ],
        backgroundColor: ["#00C2CB", "#438DB9", "#8E44AD"],
        hoverBackgroundColor: ["#008A8F", "#2A5D7D", "#6C3483"],
        borderRadius: 6,
        borderWidth: 1,
      },
    ],
  };
};

// NEW: Bar Chart Options
const barChartOptions = {
  type: 'bar',
  data: {},
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: "Company Emissions by Scope",
        color: "#000000", // CHANGED: Set to black for PDF visibility
        font: {
          size: 22
        }
      },
    },
    scales: {
      y: {
        ticks: {
          color: "#000000" // CHANGED: Set to black for PDF visibility
        },
        title: {
          display: true,
          text: "Carbon Footprint (kg CO₂)",
          color: "#000000", // CHANGED: Set to black for PDF visibility
          font: {
            size: 22
          }
        }
      },
      x: {
        ticks: {
          color: "#000000" // CHANGED: Set to black for PDF visibility
        }
      }
    }
  }
};

// NEW: Prepare Bar Chart Tooltip
const prepareBarChartTooltip = (companyData) => {
  const emissions = [
    companyData?.scope1Inputs?.reduce((sum, i) => sum + (i.calculatedFootprint || 0), 0) || 0,
    companyData?.scope2Inputs?.reduce((sum, i) => sum + (i.calculatedFootprint2 || 0), 0) || 0,
    companyData?.scope3Inputs?.reduce((sum, i) => sum + (i.calculatedFootprint3 || 0), 0) || 0
  ];
  return [
    `• Scope 1: ${emissions[0].toFixed(2)} kg CO₂`,
    `• Scope 2: ${emissions[1].toFixed(2)} kg CO₂`,
    `• Scope 3: ${emissions[2].toFixed(2)} kg CO₂`
  ];
};

// NEW: Generate Bar Chart
async function generateBarChart(companyData) {
  const chartData = prepareBarChartData(companyData);
  barChartOptions.data = chartData;
  const imageBuffer = await chartJSNodeCanvas.renderToBuffer(barChartOptions);
  return imageBuffer.toString('base64');
}

/**
 * Generate ESG Report as a Buffer using jsPDF
 * @param {Object} companyData - Data about the company to be included in the PDF
 * @param {Array} chartImages - Array of base64-encoded chart images
 * @returns {Promise<Buffer>} - Resolves with the PDF Buffer
 */
async function generatePDF(companyData, chartImages = []) {
  
        try {
            const doc = new jsPDF();
            const totalPages = 28; // Assume each industry entry represents a separate page
            let currentPage = 1;
        
            // Helper Functions
            const addHeader = (text) => {
                doc.setFillColor(102, 205, 102); // Green header
                doc.rect(10, 10, 190, 15, "F");
                doc.setFont("helvetica", "bold");
                doc.setFontSize(14);
                doc.setTextColor(255, 255, 255);
                doc.text(text, 15, 20);
            };

            const addFooter = (pageNumber) => {
                doc.setFont("helvetica", "italic");
                doc.setFontSize(10);
                doc.setTextColor(100, 100, 100);
                doc.text(`Page ${pageNumber}`, 105, 290, { align: "center" });
            };

            const addAlignedText = (text, x = 10, y = 30) => {
                doc.setFont("helvetica", "normal");
                doc.setFontSize(12);
                doc.setTextColor(0, 0, 0);
                doc.text(text, x, y);
                return y + 10; // Update y position
            };

               // Path for a sample image (replace with actual base64 data if needed)
               const imagePath = path.resolve(__dirname, 'images/E.jpg');
               const L1 = fs.readFileSync(path.join(__dirname,"images/1.jpg"),{ encoding: "base64"});
               const L2 = fs.readFileSync(path.join(__dirname,"images/2.jpg"),{ encoding: "base64"});
               const L3 = fs.readFileSync(path.join(__dirname,"images/3.jpg"),{ encoding: "base64"});
               const L4 = fs.readFileSync(path.join(__dirname,"images/4.jpg"),{ encoding: "base64"});
               const L5 = fs.readFileSync(path.join(__dirname,"images/5.jpg"),{ encoding: "base64"});
               const L6 = fs.readFileSync(path.join(__dirname,"images/6.jpg"),{ encoding: "base64"});
               const L7 = fs.readFileSync(path.join(__dirname,"images/7.jpg"),{ encoding: "base64"});
               const L8 = fs.readFileSync(path.join(__dirname,"images/8.jpg"),{ encoding: "base64"});
               const L9 = fs.readFileSync(path.join(__dirname,"images/9.jpg"),{ encoding: "base64"});
               const L10 = fs.readFileSync(path.join(__dirname,"images/10.jpg"),{ encoding: "base64"});
               const L11 = fs.readFileSync(path.join(__dirname,"images/11.jpg"),{ encoding: "base64"});
               const L12 = fs.readFileSync(path.join(__dirname,"images/12.jpg"),{ encoding: "base64"});
               const L13 = fs.readFileSync(path.join(__dirname,"images/13.jpg"),{ encoding: "base64"});
               const L17 = fs.readFileSync(path.join(__dirname,"images/17.jpg"),{ encoding: "base64"});
               const L18 = fs.readFileSync(path.join(__dirname,"images/18.jpg"),{ encoding: "base64"});
               const L19 = fs.readFileSync(path.join(__dirname,"images/19.jpg"),{ encoding: "base64"});
               const L20 = fs.readFileSync(path.join(__dirname,"images/20.jpg"),{ encoding: "base64"});
               const L21 = fs.readFileSync(path.join(__dirname,"images/21.jpg"),{ encoding: "base64"});
               const L22 = fs.readFileSync(path.join(__dirname,"images/22.jpg"),{ encoding: "base64"});
               const L23 = fs.readFileSync(path.join(__dirname,"images/23.jpg"),{ encoding: "base64"});
               const L24 = fs.readFileSync(path.join(__dirname,"images/24.jpg"),{ encoding: "base64"});
               const L25 = fs.readFileSync(path.join(__dirname,"images/25.jpg"),{ encoding: "base64"});
                const D = fs.readFileSync(path.join(__dirname,"images/D.jpg"),{ encoding: "base64"});
                const D2 = fs.readFileSync(path.join(__dirname,"images/D2.jpg"),{ encoding: "base64"});
                const materialityChartBase64 = await generateMaterialityChart(companyData); // generate materiality chart
                const barChartBase64 = await generateBarChart(companyData); //generate bar chart
              
            

           
               const addImage = (base64, x, y, width) => {
                doc.addImage(base64, "JPEG", x, y, width, (width / 4) * 3); // Maintain aspect ratio
            };

             //
    const addLeftColumnText = (doc, leftText, leftX = 20, startY = 30, lineHeight = 10, maxWidth = 70) => {
        const leftLines = doc.splitTextToSize(leftText, maxWidth); // Wrap text for the left column
        leftLines.forEach((line, index) => {
          doc.text(line, leftX, startY + index * lineHeight); // Draw text line by line
        });
      };
  
      //
      const addRightColumnText = (doc, rightText, rightX = 110, startY = 30, lineHeight = 10, maxWidth = 70) => {
        const rightLines = doc.splitTextToSize(rightText, maxWidth); // Wrap text for the right column
        rightLines.forEach((line, index) => {
          doc.text(line, rightX, startY + index * lineHeight); // Draw text line by line
        });
      };

      // Get PDF page dimensions
const pageWidth = doc.internal.pageSize.getWidth(); // Full width of the page
const pageHeight = doc.internal.pageSize.getHeight(); // Full height of the page

      
//page 1
         // --- First Page: Title with Company Name ---
doc.addImage(L1, 'JPEG', 0, 0, pageWidth, pageHeight); // Background image (your uploaded 1.jpg)

// Set font style to match "Sustainability Report"
doc.setFont("helvetica", "bold");
doc.setFontSize(28); // Slightly larger for visibility
doc.setTextColor(9, 58, 99); // Deep blue (same as title)

// Centered position
if (companyData.industryName && companyData.industryName.trim() !== "") {
  // Centered position
  doc.text(`${companyData.industryName}`, 70, 70);
}



         
         // Page 2
            doc.addPage();
            doc.addImage(L2, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
          
   

   // Page 3 
doc.addPage();
doc.addImage(L3, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
doc.setFont("helvetica", "normal"); 
doc.setTextColor(0, 0, 0); // Black text
doc.setFontSize(12); // Set the font size to 18
// Define margins and text formatting
const marginLeft = 25; // Left margin
const marginRight = 25; // Right margin
const maxWidth1 = pageWidth - marginLeft - marginRight; // Width adjusted for margins
const lineHeight = 5; // Height of each line
const startX = marginLeft; // Starting X coordinate
let startY = 200; // Starting Y coordinate for the first page (L3)

// Define the vertical range for text placement
const firstPageMaxHeight = 280; // Ending Y position on the first page (L3)
const newPageStartY = 50; // Starting Y position on new pages (L4)
const newPageMaxHeight = 200; // Ending Y position for the text on new pages (L4)

// Format the text from AI-generated data to fit within the page
const text = `${companyData.companyInfo }`; // AI data
const lines = doc.splitTextToSize(text, maxWidth1); // Split text into lines based on available width

// Handle text placement for the first page (L3)
lines.forEach((line, index) => {
    // Check if the current line will exceed the height of L3
    if (startY + lineHeight > firstPageMaxHeight) {
        // Stop handling for L3 and switch to L4 logic
        return false; // Break out of the loop for L3
    }
    // Add text to L3
    doc.text(line, startX, startY); // Add the line to the document at the current position
    startY += lineHeight; // Increment Y position for the next line
});

// Handle remaining text for subsequent pages (L4)
lines.slice(Math.ceil((firstPageMaxHeight - 200) / lineHeight)).forEach((line) => {
    // Check if adding another line will exceed the height for L4
    if (startY + lineHeight > newPageMaxHeight) {
        doc.addPage(); // Add a new page
        doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight); // Add the background image for subsequent pages
        startY = newPageStartY; // Reset Y position for the new page
    }
    // Add text to the new page (L4)
    doc.text(line, startX, startY); // Add the line to the document
    startY += lineHeight; // Increment Y position for the next line
});





         




             // Page 4
             doc.addPage();
             doc.addImage(L4, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page


             // Page 5
             doc.addPage();
             doc.addImage(L5, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page

              // Page 6
             doc.addPage();
             doc.addImage(L6, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
            

              // Page 7
            doc.addPage();
            doc.addImage(L7, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
         
           // --- Page 8 ---
 doc.addPage();
    doc.addImage(L8, "JPEG", 0, 0, pageWidth, pageHeight);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    let u = 120;
    const lh = 10;
    const marginBottom = 270;

    const drawBulletText = (textLines, x, y) => {
      doc.setFont("helvetica", "bold");
      doc.text("•", x, y);
      doc.setFont("helvetica", "normal");
      doc.text(textLines, x + 5, y);
    };

    // NEW: Declare variables to prevent ReferenceError
    let hasEnvironmental = false;
    let hasSocial = false;
    let hasGovernance = false;

    // Environmental Topics (unchanged)
    if (Array.isArray(companyData.MAEInputs) && companyData.MAEInputs.length > 0) {
      doc.setTextColor(0, 0, 0);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("Environmental Materiality Topics are –", 28, 110);
      u += 10;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      companyData.MAEInputs.forEach((entry) => {
        if (
          entry.environmentCategory && entry.environmentCategory.trim() !== "" &&
          entry.environmentSubCategory && entry.environmentSubCategory.trim() !== ""
        ) {
          if (u + lh > marginBottom) {
            doc.addPage();
            doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
            doc.setTextColor(0, 0, 0);
            u = 50;
          }
          const lineArray = [
            `Category – ${entry.environmentCategory}`,
            `Subcategory – ${entry.environmentSubCategory}`,
          ];
          drawBulletText(lineArray, 30, u);
          u += lh * lineArray.length;
          hasEnvironmental = true;
        }
      });
    }

    // Social Topics (unchanged)
    if (u + 30 > marginBottom) {
      doc.addPage();
      doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
      doc.setTextColor(0, 0, 0);
      u = 50;
    }
    if (Array.isArray(companyData.MASInputs) && companyData.MASInputs.length > 0) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("Social Materiality Topics are –", 28, u);
      u += 10;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      companyData.MASInputs.forEach((entry) => {
        if (
          entry.socialCategory && entry.socialCategory.trim() !== "" &&
          entry.socialSubCategory && entry.socialSubCategory.trim() !== ""
        ) {
          if (u + lh > marginBottom) {
            doc.addPage();
            doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
            doc.setTextColor(0, 0, 0);
            u = 50;
          }
          const lineArray = [
            `Category – ${entry.socialCategory}`,
            `Subcategory – ${entry.socialSubCategory}`,
          ];
          drawBulletText(lineArray, 30, u);
          u += lh * lineArray.length;
          hasSocial = true;
        }
      });
    }

    // Governance Topics (CHANGE: Removed incorrect chart placement)
    if (u + 30 > marginBottom) {
      doc.addPage();
      doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
      doc.setTextColor(0, 0, 0);
      u = 50;
    }
    if (Array.isArray(companyData.MAGInputs) && companyData.MAGInputs.length > 0) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("Governance Materiality Topics are –", 28, u);
      u += 10;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      companyData.MAGInputs.forEach((entry) => {
        if (
          entry.governanceCategory && entry.governanceCategory.trim() !== "" &&
          entry.governanceSubCategory && entry.governanceSubCategory.trim() !== ""
        ) {
          if (u + lh > marginBottom) {
            doc.addPage();
            doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
            doc.setTextColor(0, 0, 0);
            u = 50;
          }
          const lineArray = [
            `Category – ${entry.governanceCategory}`,
            `Subcategory – ${entry.governanceSubCategory}`,
          ];
          drawBulletText(lineArray, 30, u);
          u += lh * lineArray.length;
          hasGovernance = true;
        }
      });
    }

    // NEW: Add Materiality Chart after all inputs
    if (u + 130 > marginBottom) { // 130 = 10 (title) + 10 (spacing) + 112.5 (chart height)
      doc.addPage();
      doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
      u = 50;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("ESG Materiality Map", 28, u);
    u += 10;
    doc.addImage(materialityChartBase64, "JPEG", 30, u, 150, 112.5);
    u += 112.5;

    // NEW: Add Materiality Tooltip
    const materialityTooltips = prepareMaterialityTooltip(companyData);
    if (materialityTooltips.length > 0) {
      if (u + materialityTooltips.length * 8 + 10 > marginBottom) {
        doc.addPage();
        doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
        u = 50;
      }
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      u+= 10;
      doc.text("Note: E - Environmental topics, S - Social topics , G - Governance topics, listed in order of input data.", 30, u);
      u += 12;
      doc.text("Key Data Points:", 30, u);
      u += 8;
      materialityTooltips.forEach(tooltip => {
        doc.text(tooltip, 35, u);
        u += 8;
      });
    }




         
// --- Page 9 ---
// Page 9 (CHANGE: Updated to include bar chart after scope inputs)
    doc.addPage();
    doc.addImage(L9, "JPEG", 0, 0, pageWidth, pageHeight);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    let v = 100;
    const lh3 = 8;
    const marginBottom3 = 270;

    function writeEntryLines(entryNum, valuesArray) {
      doc.setFont("helvetica", "bold");
      doc.text(`• Entry ${entryNum} –`, 30, v);
      doc.setFont("helvetica", "normal");
      v += lh3;
      valuesArray.forEach(val => {
        if (val && val.toString().trim() !== "") {
          doc.text(`  - ${val}`, 35, v);
          v += lh3;
        }
      });
      v += 2;
    }

    function hasScopeData(entries, fields) {
      return entries.some(entry =>
        fields.some(field => entry[field] && entry[field].toString().trim() !== "")
      );
    }

    // Scope 1 (unchanged)
    if (
      Array.isArray(companyData.scope1Inputs) &&
      companyData.scope1Inputs.length > 0 &&
      hasScopeData(companyData.scope1Inputs, ["aspect", "secondOption", "uom1", "enterValue", "calculatedFootprint"])
    ) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("GHG Emissions - Scope 1", 25, v);
      v += 10;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      companyData.scope1Inputs.forEach((entry, index) => {
        if (v + lh3 * 6 > marginBottom3) {
          doc.addPage();
          doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
          v = 50;
        }
        writeEntryLines(index + 1, [
          entry.aspect,
          entry.secondOption,
          entry.uom1,
          entry.enterValue,
          entry.calculatedFootprint != null ? entry.calculatedFootprint + entry.type : ""
        ]);
      });
    }

    // Scope 2 (unchanged)
    if (v + 30 > marginBottom3) {
      doc.addPage();
      doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
      v = 50;
    }
    if (
      Array.isArray(companyData.scope2Inputs) &&
      companyData.scope2Inputs.length > 0 &&
      hasScopeData(companyData.scope2Inputs, ["aspect2", "thirdOption", "uom2", "enterValue91", "calculatedFootprint2"])
    ) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("GHG Emissions - Scope 2", 25, v);
      v += 10;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      companyData.scope2Inputs.forEach((entry, index) => {
        if (v + lh3 * 6 > marginBottom3) {
          doc.addPage();
          doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
          v = 50;
        }
        writeEntryLines(index + 1, [
          entry.aspect2,
          entry.thirdOption,
          entry.uom2,
          entry.enterValue91,
          entry.calculatedFootprint2 != null ? entry.calculatedFootprint2 + entry.typeS2 : ""
        ]);
      });
    }

    // Scope 3 (CHANGE: Removed incorrect bar chart placement)
    if (v + 30 > marginBottom3) {
      doc.addPage();
      doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
      v = 50;
    }
    if (
      Array.isArray(companyData.scope3Inputs) &&
      companyData.scope3Inputs.length > 0 &&
      hasScopeData(companyData.scope3Inputs, ["aspect3", "fourthOption", "uom3", "enterValue92", "calculatedFootprint3"])
    ) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("GHG Emissions - Scope 3", 25, v);
      v += 10;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      companyData.scope3Inputs.forEach((entry, index) => {
        if (v + lh3 * 6 > marginBottom3) {
          doc.addPage();
          doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
          v = 50;
        }
        writeEntryLines(index + 1, [
          entry.aspect3,
          entry.fourthOption,
          entry.uom3,
          entry.enterValue92,
          entry.calculatedFootprint3 != null ? entry.calculatedFootprint3 + entry.typeS3 : ""
        ]);
      });
    }

    // NEW: Add Bar Chart after all scope inputs
    if (v + 130 > marginBottom3) { // 130 = 10 (title) + 10 (spacing) + 112.5 (chart height)
      doc.addPage();
      doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
      v = 50;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("Company Emissions by Scope", 25, v);
    v += 10;
    doc.addImage(barChartBase64, "JPEG", 30, v, 150, 112.5);
    v += 112.5;

     // NEW: Add Bar Chart Tooltip
    const barTooltips = prepareBarChartTooltip(companyData);
    if (barTooltips.length > 0) {
      v+=10;
      if (v + barTooltips.length * 8 + 10 > marginBottom3) {
        doc.addPage();
        doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
        v = 50;
      }
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text("Emissions Summary:", 30, v);
      v += 8;
      barTooltips.forEach(tooltip => {
        doc.text(tooltip, 35, v);
        v += 8;
      });
    }



          
           // --- Page 10 ---
doc.addPage();
doc.addImage(L10, "JPEG", 0, 0, pageWidth, pageHeight); // Full background

doc.setFont("helvetica", "normal");
doc.setFontSize(12);
doc.setTextColor(0, 0, 0);

let y = 120;
const lh4 = 10; // line height

if (companyData.enterValue12 && companyData.enterValue12.trim() !== "") {
doc.text(`• Total number of employees: ${companyData.enterValue12 || "N/A"}`, 30, y);
y += lh4;}

if (companyData.enterValue18 && companyData.enterValue18.trim() !== "") {
doc.text(`• Beneficiaries from healthcare or social programs: ${companyData.enterValue18 || "N/A"}`, 30, y);
y += lh4;}

if (companyData.enterValue19 && companyData.enterValue19.trim() !== "") {
doc.text(`• Net Promoter Score (NPS): ${companyData.enterValue19 || "N/A"}`, 30, y);
y += lh4;}

if (companyData.enterValue24 && companyData.enterValue24.trim() !== "") {
doc.text(`• Labor policy compliance monitored: ${companyData.enterValue24 || "N/A"}`, 30, y);
y += lh4;
}

if (companyData.enterValue21 && companyData.enterValue21.trim() !== "") {
doc.text(`• ESG-audited suppliers (%): ${companyData.enterValue21 || "N/A"}`, 30, y);
}
            
             // --- Page 11 ---
doc.addPage();
doc.addImage(L11, "JPEG", 0, 0, pageWidth, pageHeight); // Full background

doc.setFont("helvetica", "normal");
doc.setFontSize(12);
doc.setTextColor(0, 0, 0);

let z = 120;
const lh5 = 10; // Reduced line height with new variable name

if (companyData.enterValue31 && companyData.enterValue31.trim() !== "") {
    doc.text(`• Whistleblower practices: ${companyData.enterValue31}`, 30, z);
    z += lh5;
}
if (companyData.enterValue32 && companyData.enterValue32.trim() !== "") {
doc.text(`• Training program for workers: ${companyData.enterValue32 || "N/A"}`, 30, z);
z += lh5;}

if (companyData.enterValue33 && companyData.enterValue33.trim() !== "") {
doc.text(`• Independent directors (%): ${companyData.enterValue33 || "N/A"}`, 30, z);
z += lh5;}

if (companyData.enterValue34 && companyData.enterValue34.trim() !== "") {
doc.text(`• Average board member tenure: ${companyData.enterValue34 || "N/A"}`, 30, z);
z += lh5;}

if (companyData.enterValue35 && companyData.enterValue35.trim() !== "") {
doc.text(`• Performance-based compensation (%): ${companyData.enterValue35 || "N/A"}`, 30, z);
}

           
            
           // --- Page 12 ---
doc.addPage();
doc.addImage(L12, "JPEG", 0, 0, pageWidth, pageHeight); // Full background

doc.setFont("helvetica", "normal");
doc.setFontSize(12);
doc.setTextColor(0, 0, 0);

let y1 = 120;
const lh6 = 10; // renamed from lh



// One Environmental topic
if (Array.isArray(companyData.MAEInputs) && companyData.MAEInputs.length > 0) {
  const env = companyData.MAEInputs[0];
  if (env.environmentCategory && env.environmentCategory.trim() !== "") {
  doc.text(`• Environmental Topic – ${env.environmentCategory || "N/A"}`, 30, y1);
  y1 += lh6;
}}

// One Social topic
if (Array.isArray(companyData.MASInputs) && companyData.MASInputs.length > 0) {
  const soc = companyData.MASInputs[0];
   if (soc.socialCategory && soc.socialCategory.trim() !== "") {
  doc.text(`• Social Topic – ${soc.socialCategory || "N/A"}`, 30, y1);
  y1 += lh6;
}}

// One Governance topic
if (Array.isArray(companyData.MAGInputs) && companyData.MAGInputs.length > 0) {
  const gov = companyData.MAGInputs[0];
   if (gov.governanceCategory && gov.governanceCategory.trim() !== "") {
  doc.text(`• Governance Topic – ${gov.governanceCategory || "N/A"}`, 30, y1);
}}

             
              
            
              
              
            

          // Page 13 -14,15,16 - AI-Generated Risks and Mitigation Strategies
doc.addPage();
doc.addImage(L13, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page

// Set text formatting
doc.setFont("helvetica", "normal");
doc.setTextColor(0, 0, 0);
doc.setFontSize(12);

// Define margins and text dimensions
const marginLeftD = 25;
const marginRightD = 25;
const maxWidthD = pageWidth - marginLeftD - marginRightD;
const lineHeightD = 5;
const startXD = marginLeftD;

// Vertical range
const firstPageMaxHeightD = 280; // Ending Y on first D background page
const newPageStartYD = 50;       // Y start for new pages
const newPageMaxHeightD = 200;   // Y max for new pages
let startYD = 70;                // Starting Y on first D page

// Format and split text
const aiText = `${companyData.aiGeneratedCons}`;
const linesD = doc.splitTextToSize(aiText, maxWidthD);

// First page text fitting logic
let lineIndexD = 0;
while (lineIndexD < linesD.length && startYD + lineHeightD <= firstPageMaxHeightD) {
  doc.text(linesD[lineIndexD], startXD, startYD);
  startYD += lineHeightD;
  lineIndexD++;
}

// Remaining text on subsequent D pages
while (lineIndexD < linesD.length) {
  doc.addPage();
  doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight); // Repeat D background
  startYD = newPageStartYD;

  while (lineIndexD < linesD.length && startYD + lineHeightD <= newPageMaxHeightD) {
    doc.text(linesD[lineIndexD], startXD, startYD);
    startYD += lineHeightD;
    lineIndexD++;
  }
}
      

             
              // Page 17
            doc.addPage();
            doc.addImage(L17, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
      

             // Page 18
             doc.addPage();
             doc.addImage(L18, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
 

              // Page 19
            doc.addPage();
            doc.addImage(L19, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
      

             // Page 20: Table of Contents
             doc.addPage();
             doc.addImage(L20, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
            
          

              // Page 21
               doc.addPage();
               doc.addImage(L21, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole pag
               doc.setFont("helvetica", "normal"); // Set bold font for main headings
               doc.setFontSize(12); // Set font size for headings
           // Define font settings for section heading
doc.setFont("helvetica", "normal");
doc.setFontSize(12);
doc.text("Carbon Emission Reduction Goals", 28, 190); // Section heading

// Add a horizontal line for separation
doc.setDrawColor(0); // Black color
doc.setLineWidth(0.5);
doc.line(28, 195, pageWidth - 28, 195); // Draw a line

// Initial Goal
if (
    companyData.enterValue51 && companyData.enterValue51.trim() !== "" &&
    companyData.enterValue52 && companyData.enterValue52.trim() !== ""
){
doc.setFontSize(12);
doc.setFont("helvetica", "normal");
doc.text("Initial Goal:", 28, 205); // Subheading for initial goal
doc.text(`${companyData.industryName || "N/A"} aims to reduce carbon emissions by ${companyData.enterValue51 || "N/A"}% by ${companyData.enterValue52 || "N/A"}.`, 35, 215); // Initial goal details
}

// Future Goal
if (
    companyData.enterValue53 && companyData.enterValue53.trim() !== "" &&
    companyData.enterValue54 && companyData.enterValue54.trim() !== ""
) {
doc.setFontSize(12);
doc.setFont("helvetica", "normal");
doc.text("Future Goal:", 28, 225); // Subheading for future goal
doc.text(`${companyData.industryName || "N/A"} aims to reduce carbon emissions by ${companyData.enterValue53 || "N/A"}% by ${companyData.enterValue54 || "N/A"}.`, 35, 235); // Future goal details
}
        
          
             // Page 22
             doc.addPage();
             doc.addImage(L22, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
          
        

              // Page 23
              doc.addPage();
              doc.addImage(L23, "JPEG", 0, 0, pageWidth, pageHeight);

              // Start Y below your paragraph — adjust if needed:
              startY = 110; // 240 is a good safe value; you can test 230 / 250 also

              // Estimate required height for section BEFORE starting it
              const estimateSDGHeight = (sdgArray) => {
                  let height = lineHeight * 2; // Section title
                  sdgArray.forEach((item) => {
                      height += lineHeight * 2; // SDG title
                      const descLines = doc.splitTextToSize(item.description, maxWidth1 - 20);
                      height += descLines.length * lineHeight;
                      height += lineHeight; // spacing between SDG entries
                  });
                  height += lineHeight * 2; // spacing between sections
                  return height;
              };

              // Check overflow for whole section BEFORE printing header:
              const printSDGSection = (title, sdgArray) => {
                  if (sdgArray.length === 0) return;

                  const sectionHeight = estimateSDGHeight(sdgArray);

                  // If not enough space for this section → go to new page (D.jpg)
                  if (startY + sectionHeight > pageHeight - 50) {
                      doc.addPage();
                      doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
                      startY = 80; // Safe starting Y on D.jpg
                  }

                  // Now safe to print section
                  doc.setFontSize(14);
                  doc.setFont("helvetica", "bold");
                  doc.text(title, startX, startY);
                  startY += lineHeight * 2;

                  sdgArray.forEach((item) => {
                      // SDG title
                      doc.setFontSize(12);
                      doc.setFont("helvetica", "normal");
                      doc.text(`• ${item.sdg}`, startX + 10, startY);
                      startY += lineHeight * 2;

                      // SDG description lines
                      const descLines = doc.splitTextToSize(item.description, maxWidth1 - 20);
                      descLines.forEach((line) => {
                          if (startY > pageHeight - 50) {
                              doc.addPage();
                              doc.addImage(D, "JPEG", 0, 0, pageWidth, pageHeight);
                              startY = 80;
                          }
                          doc.text(line, startX + 20, startY);
                          startY += lineHeight;
                      });

                      startY += lineHeight; // small space between SDG entries
                  });

                  startY += lineHeight * 2; // space between sections
              };

              // Build SDG arrays
              const environmentSDGs = (companyData.MAEInputs || [])
                  .filter(entry => entry.M1storeSDGs && entry.M1storeSDGs !== "N/A")
                  .map(entry => ({
                      sdg: entry.M1storeSDGs,
                      description: entry.M1storeSDGdisc
                  }));

              const socialSDGs = (companyData.MASInputs || [])
                  .filter(entry => entry.M2storeSDGs && entry.M2storeSDGs !== "N/A")
                  .map(entry => ({
                      sdg: entry.M2storeSDGs,
                      description: entry.M2storeSDGdisc
                  }));

              const governanceSDGs = (companyData.MAGInputs || [])
                  .filter(entry => entry.M3storeSDGs && entry.M3storeSDGs !== "N/A")
                  .map(entry => ({
                      sdg: entry.M3storeSDGs,
                      description: entry.M3storeSDGdisc
                  }));

              // Now print SDGs below your static text
              printSDGSection("Environment SDGs", environmentSDGs);
              printSDGSection("Social SDGs", socialSDGs);
              printSDGSection("Governance SDGs", governanceSDGs);


      
            if (companyData.customText && companyData.customText.trim() !== "") {
                doc.addPage();
                doc.addImage(D2, "JPEG", 0, 0, pageWidth, pageHeight);

                doc.setFont("helvetica", "normal");
                doc.setFontSize(12);
                doc.setTextColor(0, 0, 0);

                const marginLeftD = 25;
                const marginRightD = 25;
                const maxWidthD = pageWidth - marginLeftD - marginRightD;
                const lineHeightD = 10;
                const startXD = marginLeftD;
                let startYD = 80;

                const textD = companyData.customText;
                const linesD = doc.splitTextToSize(textD, maxWidthD);

                linesD.forEach((line) => {
                    doc.text(line, startXD, startYD);
                    startYD += lineHeightD;
                });
            }

               // Page 24
               doc.addPage();
               doc.addImage(L24, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole pag
             
           

              // Page 25
            doc.addPage();
            doc.addImage(L25, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole pag
         
            

            // Convert PDF to Buffer
            const pdfArrayBuffer = doc.output("arraybuffer");
            const pdfBuffer = Buffer.from(pdfArrayBuffer);

           return pdfBuffer; // CHANGE: Direct return instead of resolve
    } catch (error) {
        throw error; // CHANGE: Throw error instead of reject
    }
    };


module.exports = { generatePDF };

