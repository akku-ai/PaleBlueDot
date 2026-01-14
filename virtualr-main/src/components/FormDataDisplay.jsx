// import { ArcElement, BarController, BarElement, CategoryScale, Chart, Legend, LinearScale, PieController, Tooltip } from 'chart.js';
// import ChartDataLabels from 'chartjs-plugin-datalabels';
// import jsPDF from 'jspdf';
// import 'jspdf-autotable';
// import React, { useEffect, useRef } from "react";
// import { useLocation } from "react-router-dom";
// import Smg from "../assets/E.jpg";


// Chart.register(ArcElement, Tooltip, Legend, PieController, BarElement, BarController, CategoryScale, LinearScale,ChartDataLabels);

// function FormDataDisplay() {
//   const pieChartRef = useRef(null);
//   const barChartRef = useRef(null);
//   const pieChartInstance = useRef(null);
//   const barChartInstance = useRef(null);

//   useEffect(() => {
//     const ctx = pieChartRef.current.getContext('2d');
//      // Calculate male employees
//   const maleEmployees = data.enterValue1 - data.enterValue2;

//   pieChartInstance.current = new Chart(ctx, {
//       type: 'pie',
//       data: {
//         labels: ["Male Employees", "Female Employees"],
//         datasets: [
//           {
//             label: "Employee Ratio",
//             data: [maleEmployees, data.enterValue2],
//             backgroundColor: ['#6CA0DC', '#66CDAA'],
//           },
//         ],
//       },
//       options: {
//         responsive: true,
//         plugins: {
//           legend: {
//             position: 'top',
//           },
//           tooltip: {
//             enabled: true,
//           },
//         /*  datalabels: {
            
//             formatter: (value, context) => {
              
//               return `↑ ${value}`; // Arrow pointing towards the slice
//             },
//             anchor: 'end',
//             align: 'end',
//             font: {
//               weight: 'bold',
//               size: 16, // Increase font size for better visibility
//               family: 'Arial, sans-serif', // Use a clean, readable font
//               lineHeight: 1.2, // Adjust line height for better spacing
//             },
//             color: '#000000', // Set a solid color for better contrast
//             backgroundColor: 'rgba(255, 255, 255, 0.8)', // Add a semi-transparent background
//             borderRadius: 4, // Rounded corners for a smoother look
//             padding: 6, // Add padding for better readability
//           },*/
//         },
//       },
//     });
//     const barCtx = barChartRef.current.getContext('2d');
//     barChartInstance.current = new Chart(barCtx, {
//       type: 'bar',
//       data: {
//         labels: ["Average Human Footprint", "Industry Footprint"],
//         datasets: [
//           {
//             label:"CO2 Footprint (tons)",
//             data: [humanFootprint, environmentFootprint],
//             backgroundColor:  ['#6CA0DC', '#66CDAA'],
//           },
//         ],
//       },
//       options: {
//         responsive: true,
//         plugins: {
//           legend: {
//             position: 'top',
//           },
//           tooltip: {
//             enabled: true,
//           },
//           datalabels: {
            
//             formatter: (value, context) => {
             
//               return `↑ ${value}`; // Arrow pointing towards the bar
//             },
//             anchor: 'end',
//             align: 'end',
//             offset: 10, // Adjust to position the label above the bar
//             font: {
//               weight: 'bold',
//             },
//           },
//         },
//         scales: {
//           x: {
//             beginAtZero: true,
//           },
//           y: {
//             beginAtZero: true,
//           },
//         },
//       },
//     });

    
//     // Cleanup on unmount
//     return () => {
//       pieChartInstance.current.destroy();
//       barChartInstance.current.destroy();
//     };
//   }, []);

//   const location = useLocation();
//   const { data } = location.state; // Accessing the passed state (submitted form data)

//   // Calculate male employees
//   const maleEmployees = data.enterValue1 - data.enterValue2;

  

//  // Data for the Bar chart
//  const humanFootprint = 10; // Average human footprint in tons of CO2
//  const environmentFootprint = parseFloat(data.environmentFootprint);
//  const percentageDifference =
//    ((environmentFootprint - humanFootprint) / humanFootprint) * 100;
   


 

// //PDF generation function
//  const generatePdf = () => {
//   const doc = new jsPDF("p", "mm", "a4");

//   // Function to add a page border
//   const addPageBorder = () => {
//       doc.setDrawColor(100, 100, 100); // Gray border for a softer look
//       doc.setLineWidth(0.5);
//       doc.rect(10, 10, 190, 277, 'S'); // Draws a border around the page
//   };
 
//   // Function to add a background image
//   const addBackgroundImage = () => {
//     doc.addImage(Smg, 'JPEG', 0, 0, 210, 297); // Background image covering the whole page
//   };



//   // Function to add a header to each page
//   //  doc.text(title, 105, 20, null, null, "center");
//   const addHeader = (title) => {
//     // Set background color (green)
//     doc.setFillColor(102, 205, 102); // Green color
//     doc.rect(15, 10, 180, 15, 'F'); // Draw filled rectangle (x, y, width, height)

//     // Set text properties (white, bold)
//     doc.setFontSize(16); 
//     doc.setFont("helvetica", "bold");
//     doc.setTextColor(255, 255, 255); // White text color
//     doc.text(title, 20, 20);

//     // Optional line for styling (not required here)
//     // doc.setDrawColor(100, 100, 100);
//     // doc.line(15, 30, 195, 30); // Line below the header
// };


//   // Function to add a footer to each page with pagination
//   const addFooter = (pageNumber, totalPages) => {
//       doc.setDrawColor(100, 100, 100);
//       //doc.line(15, 282, 195, 282); // Line above the footer
//       doc.setFontSize(10);
//       doc.setFont("helvetica", "italic");
//       doc.setTextColor(100, 100, 100);
//       doc.text(`Page ${pageNumber} of ${totalPages}`, 105, 287, null, null, "center");
//   };

//   // Function to add section titles
//   const addSectionTitle = (title, yPosition) => {
//       doc.setFontSize(14);
//       doc.setFont("helvetica", "bold");
//       doc.setTextColor(64,64, 64);
//       doc.setFillColor(0, 0, 0); // Blue background for section title
//       //doc.rect(15, yPosition, 180, 8, 'F'); // Background for title
//       doc.text(title, 20, yPosition + 6);
//   };

//   // Function to add normal text with proper alignment and padding
//   const addAlignedText = (text, x, y, alignment = "left", maxWidth = 170) => {
//       doc.setFontSize(12);
//       doc.setFont("helvetica", "normal");
//       doc.setTextColor(60, 60, 60);
//       doc.text(text, x, y, { align: alignment, maxWidth });
//   };
//    // Table headers
//    const headers = [['SDG', 'Goal', 'Potential Impact Area']];

//    // Mapping data to rows
//    const rows = data1.map(item => [item.sdg, item.goal, item.impact]);
//   // Split data into two parts: first 10 and remaining 7
//   const firstPageData = rows.slice(0, 12);
//   const secondPageData = rows.slice(12);


  
//    // Add chart to PDF
//   const addChartsToPdf = () => {
//     if (pieChartInstance.current) {
//       const pieChartImage = pieChartInstance.current.toBase64Image();
//       doc.addImage(pieChartImage, 'PNG', 60, 140, 90, 70); // Adjust dimensions as needed
//     }
    
//   };
//   const barChart = () => {
//     if (barChartInstance.current) {
//       const barChartImage = barChartInstance.current.toBase64Image();
//       doc.addImage(barChartImage, 'PNG', 60, 140, 90, 70); // Adjust dimensions as needed
//     }

//   }


//   const totalPages = 28; // Total number of pages in the document
//   let currentPage = 1;

//   // Page 1: Title Page
//   addBackgroundImage();
//   doc.setFontSize(30);
//   doc.setFont("helvetica", "bold");
//   doc.setTextColor(64, 64, 64); // Dark blue text color
//   doc.text("Environmental, Social", 200, 35, null, null, "right");
//   doc.text("and Governance Report", 200, 47, null, null, "right");
//   doc.text("& Sustainability Strategy",200,59,null,null,"right")
//   doc.text("2024", 200, 74, null, null, "right");
//   doc.setFontSize(40);
//   doc.setFontSize(22);
//   doc.setFont("helvetica", "bold");
//   doc.setTextColor(64, 64, 64); // Dark blue text color
//   doc.addImage(SImg, 'JPEG', 10, 270, 20, 20);
//   doc.text("SPINNOVATE LTD", 30, 280, null, null, "left");
//   doc.text(`Date: ${new Date().toLocaleDateString()}`, 30, 290, null, null, "left");
 



//   // Page 2: Executive Summary
//   currentPage++;
//   doc.addPage();
//   addHeader("Company Information");
 
//   addAlignedText(`Company Name: ${data.industryName}`, 20, 55);
//   addAlignedText(`Company Email: ${data.industryEmail}`, 20, 65);
//   addAlignedText(`Company Overview: `, 20, 75);
//   addAlignedText(`Company Headquarters: ${data.CompanyHeadquarters} `, 20, 85);
//   addAlignedText(`Company Chemicals: ${data.chemicalsUsed}`, 20, 95);
//   addAlignedText(`Total Employees: ${data.enterValue1}`, 20, 105);
//   addAlignedText(`Gender Ratio (M/F): ${maleEmployees}: ${data.enterValue2}`, 20, 115);
//   addAlignedText(`Company Website ${data.CompanyWebsite}`, 20, 125);
//   addAlignedText(`Core Products ${data.CoreProducts}`, 20, 135);
//   addFooter(currentPage, totalPages);
 
  


//   // Page 3: Table of Contents 
//   currentPage++;
//   doc.addPage();
//   addHeader("Table of Contents");
//   addAlignedText(`1. Introduction-Sustainability and ESG        .................................... 4`, 20, 45);
//   addAlignedText(`2. ESG Strategy                                           .................................... 6`, 20, 55);
//   addAlignedText(`• Materiality assessment  `, 30, 65);
//   addAlignedText(`• Materiality Matrix`, 30, 75);
//   addAlignedText(`• Defining the ESG Strategy`, 30, 85);
//   addAlignedText(`3. Environment impact and case study       .................................... 8`, 20, 95);
//   addAlignedText(`4. Social impact and case study                 .................................... 11`, 20, 105);
//   addAlignedText(`5. Governance impact and case study       .................................... 14`, 20, 115);
//   addAlignedText(`6. Chemical/Material risk                            .................................... 17`, 20, 125);
//   addAlignedText(`7. Mitigation Strategies                               .................................... 18`, 20, 135);
//   addAlignedText(`8. Goals and Objectives                              .................................... 20`, 20, 145);
//   addAlignedText(`9. Targeted SDGs                                       .................................... 24`, 20, 155);
//   addAlignedText(`10. Disclaimer                                               .................................... 27`, 18, 165);
//   addAlignedText(`11. Appendices (GRI)                                   .................................... 28`, 18, 175);
//   addFooter(currentPage, totalPages);
  

//   //page 4: Introduction-Sustainability and ESG
//   currentPage++;
//   doc.addPage();
//   addHeader("INTRODUCTION: SUSTAINIBILTY AND ESG");
//   addAlignedText(`Environmental, Social, and Governance (ESG) and sustainability frameworks are critical components of modern business strategy, enabling organizations to evaluate and manage their broader impact on society, the environment, and governance practices. 

// ESG focuses on how companies address environmental concerns like climate change, navigate social issues such as employee welfare and community impact, and uphold governance standards through ethical business practices and transparent leadership. Meanwhile, sustainability emphasizes long-term environmental stewardship and the responsible use of resources to ensure that current business practices do not hinder future generations' ability to thrive. `,20,35)
// doc.setFillColor(230, 240, 216); // Green color
// doc.rect(15, 95, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
// doc.setFontSize(14);
// doc.setFont("helvetica", "bold");
// doc.setTextColor(0, 0, 0); // Highlight the title in red
// doc.text("Importance of ESG and Sustainability Reporting", 20,102);  
// addAlignedText(`1.Transparency and Trust: ESG reporting fosters accountability, helping businesses build trust with investors, customers, and regulators by showcasing their ethical practices and commitment to sustainability. 

// 2.Risk Management: It enables companies to identify and mitigate environmental, social, and governance risks, improving resilience against market disruptions and regulatory shifts. 

// 3.Investor Appeal: Clear ESG reporting attracts long-term, responsible investors by demonstrating a commitment to ethical and sustainable business practices. 

// 4.Regulatory Compliance: Meeting increasing regulatory requirements ensures competitiveness and avoids penalties, while positioning companies as leaders in corporate responsibility. `,20,115)
// doc.setFillColor(230, 240, 216); // Green color
// doc.rect(15, 185, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
// doc.setFont("helvetica", "bold");
// doc.setFontSize(14);
// doc.setTextColor(0, 0, 0); // Highlight the title in red
// doc.text("How ESG and sustainability reporting can benefit Chemical sector :", 20,192);  
// addAlignedText(`Chemical companies use a vast amount of energy to operate, which results in high fossil fuel consumption and substantial GHG emissions accordingly. In terms of sourcing, the production of chemicals also has a large emission factor, as the use of natural resources has a significant impact on the environment. 

// A materiality analysis in sustainability reporting is a tool for directing corporate sustainability towards emerging economic, environmental, and social opportunities 

// Investors increasingly prioritize ESG factors when making investment decisions, making it essential for chemical companies to demonstrate their sustainability credentials. ESG reporting can also stimulate innovation by encouraging the development of sustainable products and processes. `,20,205)

// addFooter(currentPage, totalPages);

//   //pagw 2 of sustainibilty
//   currentPage++;
//   doc.addPage();
//   doc.setFillColor(230, 240, 216); // Green color
// doc.rect(15, 15, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
// doc.setFont("helvetica", "bold");
// doc.setFontSize(14);
// doc.setTextColor(0, 0, 0); // Highlight the title in red
// doc.text("ESG as a Strategic Imperative", 20,22);  
//   addAlignedText(`At our company, ESG is not simply a matter of compliance. It is a strategic imperative that shapes our approach to growth and value creation. By embedding ESG into our decision-making processes, we are better equipped to navigate risks, seize new opportunities, and build a sustainable future for our stakeholders.
    
//   In this report, we provide a comprehensive overview of our ESG strategy, progress, and future commitments, outlining the actions we are taking to reduce our environmental impact, foster social equity, and ensure responsible governance at every level of our organization.`,20,35)
  
//   doc.setFillColor(230, 240, 216); // Green color
//   doc.rect(15, 85, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(14);
//   doc.setTextColor(0, 0, 0); // Highlight the title in red
//   doc.text("Introduction to ESG (Environmental, Social, and Governance)", 20,92);  
// addAlignedText(`Our commitment to sustainability is reflected in our focus on Environmental, Social, and Governance (ESG) principles. ESG provides a comprehensive framework to measure and manage the non-financial factors that contribute to long-term value creation. By prioritizing environmental responsibility, social equity, and strong governance practices. 
  
//   We aim to ensure that our business remains resilient and adaptable in an evolving world. As investors, regulators, and customers increasingly look to ESG as a benchmark for responsible business practices, we are dedicated to meeting and exceeding these expectations by integrating ESG principles across our operations.`,20,105)

//   addFooter(currentPage, totalPages);

  
//   // page 5:ESG Strategy
//   currentPage++;
//   doc.addPage();
//   addHeader("ESG Strategy");
//   addAlignedText(`An ESG strategy is a comprehensive plan that integrates Environmental, Social, and Governance (ESG) factors into a company’s overall business operations, decision-making, and long-term objectives. It defines how a company plans to manage risks and seize opportunities related to sustainability, corporate responsibility, and ethical governance to create value for stakeholders.`,20,35)
//   doc.setFillColor(230, 240, 216); // Green color
//   doc.rect(15, 60, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(14);
//   doc.setTextColor(0, 0, 0); // Highlight the title in red
//   doc.text("Key Components of an ESG Strategy", 20,67);  
//   doc.setFont("helvetica", "bold");
//   doc.setTextColor(0, 0, 0); // Highlight the title in red
//   doc.text(" Environment (E) ", 20,75); 
// addAlignedText(`This part focuses on how a company impacts the environment and how it manages issues like climate change, resource use, emissions, and waste management.

// Detail the company’s approach to managing environmental risks and reducing its impact.
// Highlight specific actions like carbon reduction strategies, renewable energy adoption, waste minimization, and resource efficiency.
// Example: “Our environmental strategy focuses on achieving carbon neutrality by 2040, reducing water consumption by 30%, and minimizing chemical waste through innovative recycling technologies.`,20,85)
// doc.setFont("helvetica", "bold");
// doc.setTextColor(0, 0, 0); // Highlight the title in red
// doc.text(" Social (S) ", 20,140); 
// addAlignedText(`This component addresses the company’s relationships with employees, customers, suppliers, and communities. It includes issues such as labor practices, diversity and inclusion, and community engagement.

// Outline how the company manages social factors like employee well-being, diversity and inclusion, and community engagement.
// Highlight initiatives like improving workplace safety, fostering a diverse workforce, and supporting local communities through social programs.
// Example: “We are committed to providing a safe and inclusive workplace, where diversity thrives. Our strategy includes increasing female representation in leadership roles to 50% by 2025 and partnering with local education programs to support STEM initiatives.`,20,150)
// doc.setFont("helvetica", "bold");
// doc.setTextColor(0, 0, 0); // Highlight the title in red
// doc.text(" Governance (G) ", 20,220); 
// addAlignedText(`Governance refers to the company’s leadership, internal controls, transparency, business ethics, and accountability to shareholders..

// Explain how the company ensures strong corporate governance, ethical behavior, and transparency.
// Include policies on executive compensation, board oversight, anti-corruption measures, and shareholder rights.
// Example: “We are strengthening our governance framework by establishing an ESG Committee at the board level, ensuring greater oversight on sustainability initiatives and stakeholder engagement.”`,20,230) 

//   addFooter(currentPage, totalPages);
  

// //page 5 of 2 :ESG Strategy
// currentPage++;
// doc.addPage();
// doc.setFillColor(230, 240, 216); // Green color
//   doc.rect(15, 15, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(14);
//   doc.setTextColor(0, 0, 0); // Highlight the title in red
//   doc.text("Materiality Assessment", 20,22);  
//   addAlignedText(`Materiality assessments are formal exercises aimed at engaging all stakeholders to find out how material specific environmental, social, and governance (ESG) issues are to an organization. It is a vital step or tool, used by companies, to identify and prioritize the ESG issues that are the most critical for them. It is also a critical step for companies to become more sustainable.`,20,35)

//   doc.setFillColor(230, 240, 216); // Green color
//   doc.rect(15, 65, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(14);
//   doc.setTextColor(0, 0, 0); // Highlight the title in red
//   doc.text("Key material topics: ", 20,72);  
//   doc.setFont("helvetica", "bold");
//   doc.setTextColor(0, 0, 0); // Highlight the title in red
//   doc.text(" Environmental Issues ", 20,80); 

// addAlignedText(`Climate Change: Greenhouse gas emissions, renewable energy adoption, and climate-related risks. 

// Water Management: Water consumption, pollution, and conservation efforts. 

// Waste Management: Hazardous waste disposal, recycling, and waste reduction initiatives. 

// Pollution: Air and water pollution, emissions control, and compliance with environmental regulations. 

// Biodiversity: Impact on ecosystems, biodiversity conservation, and restoration efforts. `,20,90)


// doc.setFont("helvetica", "bold");
//   doc.setTextColor(0, 0, 0); // Highlight the title in red
//   doc.text(" Social Issues  ", 20,150); 

// addAlignedText(`Employee Health and Safety: Workplace safety, occupational health, and emergency response ,  

// accident rates, injury statistics, safety training records, and occupational health programs. 

// Human Rights: Labor practices, child labor, and human rights violations in the supply chain. 

// Community Engagement: Relationships with local communities, social impact programs, and community development initiatives. 

// Product Safety: Product safety assessments, recalls, and consumer protection.`,20,160) 
// doc.setFont("helvetica", "bold");
//   doc.setTextColor(0, 0, 0); // Highlight the title in red
//   doc.text("Governance Issues  ", 20,225); 


// addAlignedText(`Corporate Governance: Board composition, executive compensation, and ethical business practices. 

// Transparency and Disclosure: ESG reporting, transparency of operations, and compliance with regulatory requirements. 

// Supply Chain Management: Supplier diversity, ethical sourcing, and supplier sustainability assessments. 

// Anti-Corruption: Bribery, corruption, and compliance with anti-corruption laws `,20,235)
// addFooter(currentPage, totalPages);



//   // page 6:Environment impact and case study 
//   currentPage++;
//   doc.addPage();
//   const boxX = 55; // X-coordinate for the top-left corner of the rectangle
// const boxY = 135; // Y-coordinate for the top-left corner of the rectangle
// const boxWidth = 110; // Width of the rectangle
// const boxHeight = 80; // Height of the rectangle
// doc.setDrawColor(0, 255, 0); // RGB values for blue
// doc.rect(boxX, boxY, boxWidth, boxHeight);// Draw the small rectangle box
// addHeader(" Environment Impact and Case Study");
// addAlignedText(`The environmental section of an ESG (Environmental, Social, and Governance) report focuses on a company's impact on the natural world and its efforts to mitigate adverse effects. 
  
// It evaluates key areas such as greenhouse gas emissions, energy consumption, water usage, and waste management. This section outlines the company's environmental policies, goals, and achievements, providing a transparent view of its sustainability practices.`,20,30)
// doc.setFillColor(230, 240, 216); // Green color
// doc.rect(15, 70, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
// doc.setFont("helvetica", "bold");
// doc.setFontSize(14);
// doc.setTextColor(0, 0, 0); // Highlight the title in red
// doc.text("Carbon Footprint", 20,77);  
// addAlignedText(`The carbon footprint is a critical metric in environmental ESG (Environmental, Social, and Governance) reporting, reflecting the total amount of greenhouse gases (GHGs) emitted directly or indirectly by an organization. 
  
// It encompasses emissions across all scopes and stages of a company's operations, from raw material extraction to product end-of-life. Understanding and managing the carbon footprint is essential for companies committed to sustainability and reducing their environmental impact.`,20,85)
// doc.setFillColor(230, 240, 216); // Green color
// doc.rect(15, 125, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
// doc.setFont("helvetica", "bold");
// doc.setFontSize(14);
// doc.setTextColor(0, 0, 0); // Highlight the title in red
// doc.text("Comparative Analysis: Average Human vs. Industry Carbon Footprint", 20,132);  
// addAlignedText(`The comparative analysis of the average human carbon footprint versus industry carbon footprint reveals significant disparities in environmental impact. On average, an individual's carbon footprint is primarily driven by activities such as transportation, energy consumption, and lifestyle choices, resulting in an average of about 4.5 to 6 tons of CO2 per person annually. 
  
// This personal footprint reflects daily activities and consumption patterns, including electricity usage, travel habits, and dietary choices.In contrast, industry carbon footprints are considerably higher, as industrial processes, manufacturing, and energy production contribute significantly to greenhouse gas emissions.`,20,225)
// barChart();
//   addFooter(currentPage, totalPages);



//   //page 2 of 6 Envirnment
//   currentPage++;
//   doc.addPage();
// addAlignedText(` Industries are responsible for approximately 70% of global carbon emissions, driven by energy-intensive processes, heavy machinery, and large-scale production activities. For instance, the carbon footprint of a single industrial facility can dwarf the collective emissions of thousands of individuals.
  
// This stark difference underscores the broader and more substantial environmental impact of industrial activities compared to individual actions, highlighting the critical need for systemic changes and technological advancements in industry to mitigate climate change and achieve sustainability goals.`,20,20)
// doc.setFillColor(230, 240, 216); // Green color
// doc.rect(15, 65, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
// doc.setFont("helvetica", "bold");
// doc.setFontSize(14);
// doc.setTextColor(0, 0, 0); // Highlight the title in red 
//  doc.text("Waste Management ", 20,72); 

// addAlignedText(`Waste management is a crucial aspect of environmental stewardship in ESG (Environmental, Social, and Governance) reporting. It encompasses the strategies, practices, and policies an organization adopts to handle waste materials in an environmentally responsible manner.
  
// Effective waste management is integral to reducing environmental impact, enhancing resource efficiency, and demonstrating corporate responsibility.`,20,80)  
// doc.setFont("helvetica", "bold");
//   doc.setTextColor(0, 0, 0); // Highlight the title in red
//   doc.text(" Waste Reduction and Prevention: ", 20,130); 

// addAlignedText(`The first step in waste management is reducing the generation of waste at the source. This involves designing processes, products, and services to minimize waste production. Implementing measures such as optimizing manufacturing processes, improving packaging designs, and promoting sustainable product development can significantly reduce waste. Organizations should also encourage practices such as digital documentation to cut down on paper waste and promote a culture of waste minimization.`,20,140)
// doc.setFont("helvetica", "bold");
//   doc.setTextColor(0, 0, 0); // Highlight the title in red
//   doc.text(" Waste Segregation and Recycling:", 20,180); 
// addAlignedText(`Proper waste segregation is essential for effective recycling and disposal. Segregating waste into categories such as recyclables, organics, and hazardous materials allows for more efficient processing. Organizations should establish clear protocols for sorting waste and provide training to employees on proper disposal methods. Recycling programs should be integrated into daily operations to ensure that materials such as plastics, metals, glass, and paper are diverted from landfills and reprocessed into new products.`,20,190)
// doc.setFont("helvetica", "bold");
//   doc.setTextColor(0, 0, 0); // Highlight the title in red
//   doc.text("Composting and Organic Waste Management:", 20,230); 
//   addAlignedText(`Organic waste, including food scraps and garden waste, represents a significant portion of the total waste generated. Composting is an effective method for managing organic waste, as it transforms it into valuable compost that can be used to enrich soil. 
    
//   Organizations can implement composting programs for their food waste and green waste, reducing landfill contributions and supporting sustainable agricultural practices.`,20,240)
// addFooter(currentPage, totalPages);
 

// //
// currentPage++;
// doc.addPage();
// doc.setFont("helvetica", "bold");
//   doc.setTextColor(0, 0, 0); // Highlight the title in red
//   doc.text("Hazardous Waste Management:", 20,30); 
// addAlignedText(`Hazardous waste requires special handling due to its potential risks to health and the environment. This includes waste materials that are flammable, corrosive, toxic, or reactive. Proper disposal methods for hazardous waste include specialized treatment, containment, and disposal through licensed facilities.

// Compliance with regulatory requirements and ensuring safe handling and storage practices are critical components of hazardous waste management.`,20,40)
// doc.setFont("helvetica", "bold");
//   doc.setTextColor(0, 0, 0); // Highlight the title in red
//   doc.text("Waste-to-Energy Technologies::", 20,90); 
// addAlignedText(`In some cases, waste that cannot be recycled or composted may be converted into energy through waste-to-energy technologies. This process involves incinerating waste materials to produce electricity or heat. While waste-to-energy can reduce landfill use.`,20,100)


// addFooter(currentPage, totalPages);

//   //page 7: Social impact and case study 
//   currentPage++;
//   doc.addPage();
//   addHeader(" Social Impact and Case study ");
//   addAlignedText(`Social factors in ESG (Environmental, Social, and Governance) reporting focus on how an organization manages its relationships with employees, suppliers, customers, and the communities where it operates. These aspects are crucial for understanding the broader impact of business practices beyond financial metrics and environmental performance.

// The social dimension of ESG encompasses a range of issues related to human capital and social responsibility. It includes employee welfare, diversity and inclusion, labor practices, and community engagement.`,20,30)
// doc.setFillColor(230, 240, 216); // Green color
// doc.rect(15, 70, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
// doc.setFont("helvetica", "bold");
// doc.setFontSize(14);
// doc.setTextColor(0, 0, 0); // Highlight the title in red 
//  doc.text("Comparative Analysis: Male Employees vs. Female Employees", 20,77); 
//  addAlignedText(`In ESG reporting, a comparative analysis of male versus female employees highlights critical gender disparities and their implications for organizational equity. This analysis typically examines various metrics such as representation, compensation, career progression, and workplace conditions across genders.
  
// Gender balance within an organization is a fundamental aspect. Analyzing the percentage of male versus female employees across different levels can reveal gender imbalances, particularly in leadership roles.`,20,85)
// addAlignedText(`Total Employees: ${data.enterValue1}`, 10, 205);
// addAlignedText(`Compensation: Comparing average salaries and benefits between male and female employees helps identify pay gaps. Addressing these disparities is crucial for ensuring fair compensation practices and fostering gender equality.

// Career Progression: Evaluating the career advancement opportunities for male and female employees reveals potential barriers faced by women. This includes examining promotion rates and career development programs to ensure equal opportunities for growth.`,20,235)  
// addAlignedText(`Gender Ratio: ${maleEmployees}: ${data.enterValue2}`, 10, 215);
//   doc.setDrawColor(0, 255, 0); // RGB values for blue
//   doc.rect(boxX, boxY, boxWidth, boxHeight);
//   addChartsToPdf();
//   addFooter(currentPage, totalPages);

//   //page 2 of social 
//   currentPage++;
//   doc.addPage();
//   addAlignedText(`Workplace Conditions: Assessing job satisfaction, work-life balance, and access to resources highlights differences in workplace experiences between genders. Ensuring equitable access to supportive measures and resources is essential for creating an inclusive work environment.`, 20,20);
//   doc.setFillColor(230, 240, 216); // Green color
//   doc.rect(15, 55, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(14);
//   doc.setTextColor(0, 0, 0); // Highlight the title in red 
//    doc.text("Employee Wellbeing", 20,62); 
// addAlignedText(`Employee well-being is a critical component of social responsibility in ESG reporting, reflecting an organization’s commitment to fostering a supportive and healthy work environment. This aspect encompasses physical health, mental wellness, job satisfaction, and overall work-life balance

// Physical Health: Ensuring employees have access to health benefits, wellness programs, and safe working conditions is fundamental. This includes offering health insurance, providing ergonomic workspaces, and implementing programs that promote physical activity and healthy lifestyles.

// Mental Wellness: Mental health support is increasingly recognized as essential for overall employee well-being. Organizations should provide resources such as counseling services, stress management programs, and a supportive work culture that reduces stigma around mental health issues. This contributes to a healthier, more productive workforce.

// Job Satisfaction: Employee satisfaction can be measured through regular surveys and feedback mechanisms. Understanding and addressing factors that influence job satisfaction, such as career development opportunities, recognition, and a positive work environment, are vital for retaining talent and maintaining high morale.`,20,70)
// doc.setFillColor(230, 240, 216); // Green color
// doc.rect(15, 170, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
// doc.setFont("helvetica", "bold");
// doc.setFontSize(14);
// doc.setTextColor(0, 0, 0); // Highlight the title in red 
//  doc.text("Community Enagagement", 20,177); 
// addAlignedText(`Community engagement is a cornerstone of social responsibility within ESG reporting, reflecting an organization’s commitment to positively impacting the communities in which it operates. This aspect involves proactive efforts to build strong, mutually beneficial relationships with local stakeholders and address community needs through various initiatives.

// Local Partnerships: Effective community engagement often involves forming partnerships with local organizations, non-profits, and civic groups. These collaborations can support a range of activities, from educational programs and health services to environmental conservation and cultural events. By aligning with local needs, organizations can leverage their resources and expertise to drive meaningful change.

// Volunteerism and Philanthropy: Encouraging employee volunteerism and corporate philanthropy are key components of community engagement. Companies can facilitate employee participation in community service by offering paid volunteer days, organizing team volunteer events, or matching employee donations to charitable causes. This not only supports local initiatives but also fosters a culture of giving and social responsibility within the organization.`,20,185)

// addFooter(currentPage, totalPages);


// //
// currentPage++;
//   doc.addPage();
//   doc.setFillColor(230, 240, 216); // Green color
// doc.rect(15, 25, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
// doc.setFont("helvetica", "bold");
// doc.setFontSize(14);
// doc.setTextColor(0, 0, 0); // Highlight the title in red 
//  doc.text("Diversity and Inclusion", 20,32); 
//   addAlignedText(`Diversity and inclusion (D&I) are fundamental aspects of social responsibility in ESG reporting, representing an organization’s commitment to fostering a workplace where all individuals, regardless of their background, are valued and provided with equal opportunities. This commitment goes beyond mere compliance with legal requirements; it reflects a deep-seated organizational culture that promotes respect, equity, and a sense of belonging.
  
//  Workforce Diversity: Workforce diversity encompasses the representation of various demographic groups, including gender, race, ethnicity, age, sexual orientation, disability, and more. An inclusive organization actively recruits and retains employees from diverse backgrounds, ensuring that the workforce mirrors the diversity of the community and customer base. This diversity enhances innovation and problem-solving by bringing different perspectives and experiences to the table.

// Inclusive Culture: Inclusion involves creating a work environment where all employees feel respected, supported, and empowered to contribute fully. This includes implementing policies and practices that prevent discrimination, harassment, and bias. `,20,40)  
//   addFooter(currentPage, totalPages);


//   //page 8:Governance impact and case study
//   currentPage++;
//   doc.addPage();
//   addHeader(" Governance Impact and Case study");
//   addAlignedText(`Governance is a crucial component of ESG (Environmental, Social, and Governance) reporting, focusing on the systems, processes, and practices that guide an organization’s operations and decision-making. Effective governance ensures that companies operate with integrity, accountability, and transparency, thereby fostering trust among stakeholders and contributing to long-term sustainability.

// Good governance encompasses the structures and practices that enable an organization to achieve its objectives while managing risks and complying with legal and regulatory requirements. This includes a well-defined board structure, clear roles and responsibilities, and robust internal controls.

// The board of directors plays a pivotal role in overseeing the company’s strategic direction, financial performance, and adherence to ethical standards.`,20,30)
//   addAlignedText("Employee Welfare:", 20, 175);
//   addAlignedText(`Whistleblower Practices: ${data.enterValue3}`, 20, 185);
//   addAlignedText(`Training Programs: ${data.enterValue4}`, 20, 195);
//   addAlignedText("Community Engagement:", 20, 205);
//   addAlignedText(`Overview: ${data.communityEngagement}`, 20, 215);
//   addAlignedText(`Key Projects: ${data.keyProjects}`, 20, 225);
//   addFooter(currentPage, totalPages);
  

//   //page 2 of governance
//   currentPage++;
//   doc.addPage();
//   doc.setFillColor(230, 240, 216); // Green color
//   doc.rect(15, 15, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(14);
//   doc.setTextColor(0, 0, 0); // Highlight the title in red 
//    doc.text("Board Composition", 20,22); 
// addAlignedText(`Board composition is a vital aspect of social responsibility within ESG reporting, reflecting a company’s commitment to diverse and equitable governance structures. An effective board composition ensures a balance of skills, experiences, and perspectives, which is essential for informed decision-making and addressing a broad range of stakeholder interests.

//  Diversity in board composition includes gender, race, ethnicity, and professional background, promoting varied viewpoints that enhance the board’s ability to address complex social issues and drive inclusive strategies. A diverse board is better equipped to understand and respond to the needs of a diverse workforce and customer base, fostering an organizational culture of inclusivity and respect.

// Equally important is the balance of executive and non-executive directors, which provides independent oversight and reduces potential conflicts of interest. Non-executive directors contribute to the board’s accountability and transparency by offering impartial judgment and guidance.`,20,30)
// doc.setFillColor(230, 240, 216); // Green color
// doc.rect(15, 115, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
// doc.setFont("helvetica", "bold");
// doc.setFontSize(14);
// doc.setTextColor(0, 0, 0); // Highlight the title in red 
//  doc.text("Ethical Practices", 20,122); 
// addAlignedText(`Ethical practices are crucial in the social dimension of ESG reporting, reflecting a company’s commitment to integrity and responsibility in its interactions with employees, customers, and communities. These practices encompass a broad range of behaviors and policies designed to uphold high standards of conduct, transparency, and fairness.

// A core aspect of ethical practices is the implementation of robust codes of conduct and ethics policies that guide employee behavior and decision-making. These codes address issues such as conflicts of interest, anti-corruption measures, and fair treatment, ensuring that all actions align with the company’s values and legal requirements.

// Equally important is fostering an ethical workplace culture where employees feel empowered to report unethical behavior without fear of retaliation. This involves establishing clear channels for reporting, providing regular ethics training, and conducting thorough investigations into any alleged misconduct.

// In ESG reports, detailing ethical practices highlights a company’s dedication to maintaining trust and credibility with stakeholders. It demonstrates a proactive approach to addressing ethical challenges and reinforces the company’s commitment to operating with integrity and respect for social norms. By prioritizing ethical practices, companies not only comply with legal and regulatory requirements but also enhance their reputation and long-term sustainability..`,20,130)
// addFooter(currentPage, totalPages);
 

//   //
//   currentPage++;
//   doc.addPage();
//   doc.setFillColor(230, 240, 216); // Green color
// doc.rect(15, 25, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
// doc.setFont("helvetica", "bold");
// doc.setFontSize(14);
// doc.setTextColor(0, 0, 0); // Highlight the title in red 
//  doc.text("Compilance", 20,32); 
// addAlignedText(`Compliance in the context of governance refers to a company's adherence to laws, regulations, and internal policies that govern its operations and management practices. This facet of governance is critical for maintaining corporate integrity and avoiding legal or regulatory penalties.

// Effective compliance involves establishing and enforcing comprehensive policies and procedures that ensure all aspects of the business operate within the legal framework and ethical standards. This includes adhering to financial regulations, environmental laws, labor standards, and industry-specific regulations. Regular audits and assessments are essential components of a robust compliance program, helping to identify potential risks and areas of non-compliance before they escalate into significant issues.

// Transparency in reporting compliance efforts is also crucial. ESG reports should detail the company's approach to compliance, including the mechanisms in place for monitoring adherence and addressing violations. This transparency not only reflects the company’s commitment to good governance but also builds stakeholder trust by demonstrating accountability and proactive management of regulatory risks. `,20,40)  
//   addFooter(currentPage, totalPages);


//   //page 9 :Chemical/Material risk
//   currentPage++;
//   doc.addPage();
//   addHeader("Chemical/Material risk");
//   doc.setFillColor(230, 240, 216); // Green color
//   doc.rect(15, 35, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
//   doc.setFont("helvetica", "bold");
//   doc.setTextColor(0, 0, 0); // Highlight the title in red 
//    doc.text("Risks", 15,42); 

//   let yOffset = 55;
//   yOffset += +5;
//   addAlignedText(`Carbon Footprint: ${data.environmentFootprint} CO2(kg)`, 20, yOffset);
//   yOffset += 10;
//   addAlignedText(`ChemicalsUsed: ${data.chemicalsUsed}`, 20, yOffset);
//   yOffset += 10;
//   addAlignedText("Risks:", 20, yOffset);
//   yOffset += 10;

//   // Example text wrapped within maxWidth
//   const maxWidth = 170;
//   const exampleText = `${data.aiGeneratedCons}`;
//   const wrappedText = doc.splitTextToSize(exampleText, maxWidth);
//   doc.text(wrappedText, 20, yOffset);
//   yOffset += wrappedText.length * 10; // Adjust yOffset based on the number of lines
//   addFooter(currentPage, totalPages);

//   //page 10:Mitigation Strategies
//   currentPage++;
//   doc.addPage();
//   addHeader("Mitigation Strategies");
//   addAlignedText(`Mitigation strategies are actions and plans designed to reduce or eliminate risks associated with Environmental, Social, and Governance (ESG) factors. In an ESG report, mitigation strategies are crucial for demonstrating how a company is actively addressing potential challenges related to sustainability, ethical practices, and governance risks.`,20,30)
//   doc.setFillColor(230, 240, 216); // Green color
//   doc.rect(15, 55, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(14);
//   doc.setTextColor(0, 0, 0); // Highlight the title in red 
//    doc.text("Environmental Mitigation Strategies", 20,62); 
//   addAlignedText(`These strategies focus on reducing the environmental impact of operations, resource use, and emissions.

// Energy Efficiency Initiatives:
// Strategy: Invest in energy-efficient machinery and technologies to lower energy consumption.
// Content: Detail efforts such as upgrading to LED lighting, optimizing production processes, and adopting renewable energy sources like solar or wind.

// Carbon Emissions Reduction:
// Strategy: Implement carbon offset programs and carbon capture technologies to reduce greenhouse gas (GHG) emissions.
// Content: Outline projects such as reforestation, investment in carbon capture technologies, or participating in carbon credit markets.

// Waste Reduction and Circular Economy:
// Strategy: Implement a zero-waste-to-landfill program and improve waste recycling practices.
// Content: Describe how the company recycles chemical byproducts, minimizes hazardous waste, and designs products with circular economy principles.

// Water Management:
// Strategy: Adopt water recycling and reuse systems to reduce freshwater consumption.
// Content: Provide details on water efficiency improvements, closed-loop water systems, and measures to prevent water contamination.`,20,70)
// doc.setFillColor(230, 240, 216); // Green color
//   doc.rect(15, 195, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(14);
//   doc.setTextColor(0, 0, 0); // Highlight the title in red 
//    doc.text("Social Mitigation Strategies",20,202); 
// addAlignedText(`These strategies ensure that a company addresses risks related to social responsibility, labor practices, and community engagement.

// Workplace Safety Programs:
// Strategy: Strengthen health and safety protocols to minimize workplace injuries.
// Content: Include details on safety training, emergency response drills, safety audits, and improvements in protective equipment and safety monitoring.

// Diversity, Equity, and Inclusion (DEI) Programs:
// Strategy: Implement targeted DEI initiatives to create a more inclusive workplace.
// Content: Describe DEI training programs, mentorship for underrepresented groups, and efforts to create equitable hiring practices and promote diversity at all levels.`,20,210)


  
//   addFooter(currentPage, totalPages);


//   //page 12 of 2:Mitigation Strategies
//   currentPage++;
//   doc.addPage();
//   addAlignedText(`Employee Well-being and Mental Health:
//     Strategy: Develop mental health and wellness programs to improve employee well-being.
// Content: Detail initiatives such as employee assistance programs, mental health days, wellness resources, and flexible working arrangements.

// Community Engagement and Social Impact:
// Strategy: Develop programs to positively impact the local communities.
// Content: Highlight philanthropic initiatives, partnerships with local organizations, and programs aimed at education, healthcare, and environmental conservation in local communities.`,20,40)
// doc.setFillColor(230, 240, 216); // Green color
//   doc.rect(15, 95, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(14);
//   doc.setTextColor(0, 0, 0); // Highlight the title in red 
//    doc.text("Governance Mitigation Strategies", 20,102); 
// addAlignedText(`These strategies target risks related to corporate governance, transparency, and ethical business practices.

// Risk Management Framework:
// Strategy: Strengthen the company's risk management framework to address financial, regulatory, and ESG-related risks.
// Content: Provide information on the risk management systems, internal audits, and third-party evaluations to ensure compliance and risk mitigation.

// Anti-corruption and Compliance Programs:
// Strategy: Implement strong anti-corruption policies and ensure compliance with global standards.
// Content: Detail the company’s code of ethics, anti-bribery training for employees, and measures to ensure compliance with international regulations.

// Board Diversity and Oversight:
// Strategy: Increase diversity on the board of directors and establish specialized ESG committees.
// Content: Explain the role of the ESG committee in overseeing sustainability efforts, and how the board’s diversity contributes to more balanced decision-making.

// Transparency and Stakeholder Engagement:
// Strategy: Improve transparency and communication with stakeholders through regular reporting and engagement.
// Content: Highlight efforts to provide transparent ESG reporting, regular stakeholder meetings, and mechanisms for gathering feedback on ESG performance.`,20,110)

// addFooter(currentPage, totalPages);


  
//   //page 11:Goals and Objectives
//   currentPage++;
//   doc.addPage();
//   addHeader("Goals and Objectives");
//   doc.setFillColor(230, 240, 216); // Green color
//   doc.rect(15, 30, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(14);
//   doc.setTextColor(0, 0, 0); // Highlight the title in red
//   doc.text("ENVIRONMENT", 20, 37);
// addAlignedText(`The carbon emissions due to electricity usage are  ${environmentFootprint}KgCO2e   which is ${percentageDifference } ${percentageDifference < 0 ? "% less" : "% more"} than the average human footprint.

// This indicates a significant area for improvement in our sustainability efforts.`,20,45)

// doc.setFillColor(230, 240, 216); // Green color
// doc.rect(15, 90, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
// doc.setFont("helvetica", "bold");
// doc.setFontSize(14);
// doc.setTextColor(0, 0, 0); // Highlight the title in red
// doc.text("SOCIAL", 20,97); 
// addAlignedText(` The total number of workplace accidents that occurred over the past year was ${data.enterValue11}.

//    Analysing the causes will help us target safety improvements effectively.`,20,105)

//    doc.setFillColor(230, 240, 216); // Green color
//    doc.rect(15, 160, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
//    doc.setFont("helvetica", "bold");
//    doc.setFontSize(14);
//    doc.setTextColor(0, 0, 0); // Highlight the title in red
//    doc.text("GOVERNANCE", 20,167);  
// addAlignedText(`Training sessions related to the whistleblower policy were conducted in the past year: ${data.enterValue3}

// Do your company Follows certain Safety standards: ${data.enterValue4}
// `,20,175)
//   addFooter(currentPage, totalPages);
  

//  //page 2 of Goals:
//   currentPage++;
//   doc.addPage();
//   const centerX = 60; // X-coordinate for the center of the circle
//   const centerY = 125; // Y-coordinate for the center of the circle
//   const radius = 10; // Radius of the circle
//   doc.setDrawColor(0, 255, 0); // RGB values for green
//   //doc.circle(centerX, centerY, radius); // Draw the circle
//   //doc.circle(60, 145,8);
  
//   addAlignedText(`You want to reduce your Carbon Emission with ${data.enterValue51} percent by ${data.enterValue52}`,20,40)
//   addAlignedText(`You want to reduce your Carbon Emission with ${data.enterValue53} percent by ${data.enterValue54}`,20,60)
//   doc.setFont("helvetica", "bold");
//   doc.setTextColor(64, 64, 64); // Highlight the title in red 
//   //addAlignedText(`Industry Name: ${data.industryName}`, 50, 185);
//   //doc.text(`Year ${data.enterValue52}`,50,180)
//   //doc.addImage(flow, 'JPEG', 30,170, 210, 297); 
//  // doc.addImage(flow, 'JPEG', 30, 170, 160, 70); // SDG 4 Image
//   addFooter(currentPage, totalPages);
 

//   //page 3 of Goals:
//   currentPage++;
//   doc.addPage();
//   addHeader("STEPS TO ACHIEVE YOUR GOALS");
//   doc.setFillColor(230, 240, 216); // Green color
//   doc.rect(15, 25, 180, 10, 'F'); // Draw filled rectangle (x, y, width, height)
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(14);
//   doc.setTextColor(0, 0, 0); // Highlight the title in red 
//    doc.text("Environment", 20,32); 
// addAlignedText(`1.Energy Efficiency Improvements 
// • Conduct energy audits to identify inefficiencies. 
// • Install energy-efficient lighting, machinery, and HVAC systems. 
// • Shift to energy management systems to monitor and reduce energy waste. 

// 2. Renewable Energy Integration 
// • Initiate pilot projects for solar or wind power installations. 
// • Explore green energy contracts with local suppliers. 
// • Promote awareness of renewable energy use across the organization. 

// 3.Carbon Footprint Awareness 
// • Organize training sessions on sustainable practices in energy use. 
// • Establish employee challenges to reduce energy consumption. Offer incentives for eco-friendly practices in daily operations.

// 4.Upgrading to Energy-Efficient Machinery
// • Replace outdated machinery with energy-efficient alternatives, such as upgrading motors, pumps, and heating systems.

// 5.Switching to LED Lighting
// • Transition to LED lighting and install motion sensors in low-traffic areas to reduce unnecessary electricity usage.

// 6.Promoting Employee Energy-Saving Initiatives
// • Implement energy-saving initiatives for employees, such as promoting power-down policies and training staff on energy-efficient practices.

// 7.Transitioning to Renewable Energy Sources
// • Begin transitioning a portion of electricity consumption to renewable sources, such as green energy suppliers or installing on-site solar panels. `,20,40)

// doc.setFillColor(230, 240, 216); // Green color
// doc.rect(15, 185, 185, 10, 'F'); // Draw filled rectangle (x, y, width, height)
// doc.setFont("helvetica", "bold");
// doc.setFontSize(14);
// doc.setTextColor(0, 0, 0); // Highlight the title in red 
//  doc.text("Social", 20,192); 
// addAlignedText(`1. Workplace Safety Initiatives 
// • Conduct safety drills and hazard awareness campaigns. 
// •Perform regular maintenance and inspections on equipment. 
// •Implement a near-miss reporting system for proactive accident prevention. 

// 2. Safety Training Programs 
// •Increase the frequency of safety training sessions. 
// •Tailor training content to high-risk areas or job roles. 
// •Utilize case studies of past incidents to prevent future accidents. 

// 3. Employee Well-being Programs 
// •Offer mental health support and counseling. 
// •Implement flexible work hours or remote work options where feasible.
// •Provide health and wellness programs to encourage physical activity. `,20,200)


//   addFooter(currentPage, totalPages);
 

// //page 4 of Goals
// currentPage++;
// doc.addPage();
// addAlignedText(`4.Root-Cause Analysis of Accidents
// •Conduct a root-cause analysis of the 12 accidents reported in the past year to identify
// trends and risks.
// 5.Enhancing Safety Training Programs
// •Enhance safety training programs, focusing on identified risks and preventative
// measures.

// 6.Implementing Real-Time Hazard Detection and Monitoring
// •Implement systems such as real-time hazard detection, safety alarms, and monitoring
// cameras in high-risk areas `,20,40)

// doc.setFillColor(230, 240, 216); // Green color
// doc.rect(15, 115, 185, 10, 'F'); // Draw filled rectangle (x, y, width, height)
// doc.setFont("helvetica", "bold");
// doc.setFontSize(14);
// doc.setTextColor(0, 0, 0); // Highlight the title in red 
//  doc.text("Governance", 20,122); 
// addAlignedText(`1. Ethics and Compliance Training 
// •Increase the frequency of whistleblower policy training sessions. 
// •Ensure mandatory compliance training for all new hires. 
// •Develop easy-to-access reporting channels for ethics concerns. 

// 2. Enhanced Safety Protocols 
// •Update safety protocols to align with international best practices. 
// •Establish a cross-department safety committee for oversight. 
// •Perform third-party audits to ensure compliance. 

// 3. Quarterly Progress Reviews 
// •Conduct quarterly reviews of emissions data and safety metrics. 
// •Provide ESG progress updates to stakeholders in quarterly reports. 
// •Host internal ESG workshops to update employees on progress. 

// 4.Whistleblower Policy Training 
// •Increase the number of whistleblower policy training sessions and encourage employee participation.

// 5.Reviewing Safety Protocols
// •Review current safety protocols to ensure alignment with the best industry practices and incorporate employee feedback`,20,130)

// addFooter(currentPage,totalPages);


//   //page 12:Targeted SDGs
//   currentPage++;
//   doc.addPage();
//   addHeader("Targeted SDGs");
//   doc.autoTable({
//     head: headers,
//     body: firstPageData,
//     theme: 'grid',
//     styles: {
//       fillColor: [255, 255, 255],
//       textColor: 0,
//       lineColor: [0, 0, 0],
//       lineWidth: 0.5,
//       cellPadding: 5, // Increase cell padding for larger row height
//     },
//     headStyles: {
//       fillColor: [255, 255, 255],
//       textColor: 0,
//       lineColor: [0, 0, 0],
//       lineWidth: 0.5,
//     },
//     columnStyles: {
//       0: { cellWidth: 50 },
//       1: { cellWidth: 60 },
//       2: { cellWidth: 80 },
//     },
//     startY: 40,
//     margin: { left: 10 },
//     tableLineColor: [0, 0, 0],
//     tableLineWidth: 0.5,
//   });

//  addFooter(currentPage, totalPages);

 
//   //page 2 of targeted SDG
//   currentPage++;
//   doc.addPage();
//   doc.autoTable({
//     head: headers,
//     body: secondPageData,
//     theme: 'grid',
//     styles: {
//       fillColor: [255, 255, 255],
//       textColor: 0,
//       lineColor: [0, 0, 0],
//       lineWidth: 0.5,
//       cellPadding: 5, // Increase cell padding for larger row height
//     },
//     headStyles: {
//       fillColor: [255, 255, 255],
//       textColor: 0,
//       lineColor: [0, 0, 0],
//       lineWidth: 0.5,
//     },
//     columnStyles: {
//       0: { cellWidth: 30 },
//       1: { cellWidth: 60 },
//       2: { cellWidth: 100 },
//       3:{  cellWidth: 80,
//         lineColor: [255, 255, 255], // Set the border color to white (invisible)
//         lineWidth: 0 // Remove the border line width
        
//       }
//     },
//     startY: 40,
//     margin: { left: 10 },
//     tableLineColor: [0, 0, 0],
//     tableLineWidth: 0.5,
//   });
//   addFooter(currentPage, totalPages);

//   //page 3 of sdg
//   currentPage++;
//   doc.addPage();
  
//  if (data.enterValue5 === 'Climate Change Mitigation and Adaptation') {
//   doc.text('SDG 1 and SDG 2', 20, 90);
//   doc.addImage(sdg1, 'JPEG', 20, 100, 30, 30); // SDG 1 Image
//   doc.addImage(sdg2, 'JPEG', 60, 100, 30, 30); // SDG 2 Image

// }
// if (data.enterValue5 === 'Energy Efficiency') {
//   doc.text('SDG 3 and SDG 4', 20, 90);
//   const sdg3Image = new Image();
//   sdg3Image.src = sdg3;
//   doc.addImage(sdg3Image, 'PNG', 20, 100, 30, 30); // SDG 3 Image
//   const sdg4Image = new Image();
//   sdg4Image.src = sdg4;
//   doc.addImage(sdg4Image, 'PNG', 60, 100, 30, 30); // SDG 4 Image
// }
// if (data.enterValue5 === 'Greenhouse Gas (GHG) Emissions') {
//   doc.text('SDG 5 and SDG 6', 20, 90);
//   const sdg5Image = new Image();
//   sdg5Image.src = sdg5;
//   doc.addImage(sdg5Image, 'PNG', 20, 100, 30, 30); // SDG 3 Image
//   const sdg6Image = new Image();
//   sdg6Image.src = sdg6;
//   doc.addImage(sdg6Image, 'PNG', 60, 100, 30, 30); // SDG 4 Image
// }
// if (data.enterValue5 === 'Water Management') {
//   doc.text('SDG 7 and SDG 8', 20, 90);
//   const sdg7Image = new Image();
//   sdg7Image.src = sdg7;
//   doc.addImage(sdg7Image, 'PNG', 20, 100, 30, 30); // SDG 3 Image
//   const sdg8Image = new Image();
//   sdg8Image.src = sdg8;
//   doc.addImage(sdg8Image, 'PNG', 60, 100, 30, 30); // SDG 4 Image
// }
// if (data.enterValue5 === 'Waste Management and Circular Economy') {
//   doc.text('SDG 9 and SDG 10', 20, 90);
//   const sdg9Image = new Image();
//   sdg9Image.src = sdg9;
//   doc.addImage(sdg9Image, 'PNG', 20, 100, 30, 30); // SDG 3 Image
//   const sdg10Image = new Image();
//   sdg10Image.src = sdg10;
//   doc.addImage(sdg10Image, 'PNG', 60, 100, 30, 30); // SDG 4 Image
// }
// if (data.enterValue5 === 'Labor Practices and Human Rights ') {
//   doc.text('SDG 11 and SDG 12', 20, 90);
//   const sdg11Image = new Image();
//   sdg11Image.src = sdg11;
//   doc.addImage(sdg11Image, 'PNG', 20, 100, 30, 30); // SDG 3 Image
//   const sdg12Image = new Image();
//   sdg12Image.src = sdg12;
//   doc.addImage(sdg12Image, 'PNG', 60, 100, 30, 30); // SDG 4 Image
// }
// if (data.enterValue5 === 'Diversity, Equity, and Inclusion (DEI)') {
//   doc.text('SDG 13 and SDG 14', 20, 90);
//   const sdg13Image = new Image();
//   sdg13Image.src = sdg13;
//   doc.addImage(sdg13Image, 'PNG', 20, 100, 30, 30); // SDG 3 Image
//   const sdg14Image = new Image();
//   sdg14Image.src = sdg14;
//   doc.addImage(sdg14Image, 'PNG', 60, 100, 30, 30); // SDG 4 Image
// }
// if (data.enterValue5 === 'Health and Safety') {
//   doc.text('SDG 15 and SDG 16', 20, 90);
//   const sdg15Image = new Image();
//   sdg15Image.src = sdg15;
//   doc.addImage(sdg15Image, 'PNG', 20, 100, 30, 30); // SDG 3 Image
//   const sdg16Image = new Image();
//   sdg16Image.src = sdg16;
//   doc.addImage(sdg16Image, 'PNG', 60, 100, 30, 30); // SDG 4 Image
// }
// if (data.enterValue5 === 'Community Engagement and Impact') {
//   doc.text('SDG 17 and SDG 1', 20, 90);
//   const sdg17Image = new Image();
//   sdg17Image.src = sdg17;
//   doc.addImage(sdg17Image, 'PNG', 150, 42, 30, 30); // SDG 3 Image
//   const sdg1Image = new Image();
//   sdg1Image.src = sdg1;
//   doc.addImage(sdg1Image, 'PNG', 110, 42, 30, 30); // SDG 4 Image
// }
// if (data.enterValue5 === 'Product Responsibility and Safety') {
//   doc.text('SDG 1 and SDG 2', 20, 90);
//   const sdg1Image = new Image();
//   sdg1Image.src = sdg1;
//   doc.addImage(sdg1Image, 'PNG', 150, 42, 30, 30); // SDG 4 Image
//   const sdg2Image = new Image();
//   sdg2Image.src = sdg2;
//   doc.addImage(sdg2Image, 'PNG', 110, 42, 30, 30); // SDG 3 Image
// }
// if (data.enterValue5 === 'Data Privacy and Cybersecurity') {
//   doc.text('SDG 3 and SDG 4', 20, 90);
//   const sdg3Image = new Image();
//   sdg3Image.src = sdg3;
//   doc.addImage(sdg3Image, 'PNG', 150, 42, 30, 30); // SDG 4 Image
//   const sdg4Image = new Image();
//   sdg4Image.src = sdg4;
//   doc.addImage(sdg4Image, 'PNG', 110, 42, 30, 30); // SDG 3 Image
// }
// if (data.enterValue5 === 'Executive Compensation and Incentives') {
//   doc.text('SDG 5 and SDG 6', 20, 90);
//   const sdg5Image = new Image();
//   sdg5Image.src = sdg5;
//   doc.addImage(sdg5Image, 'PNG', 150, 42, 30, 30); // SDG 4 Image
//   const sdg6Image = new Image();
//   sdg6Image.src = sdg6;
//   doc.addImage(sdg6Image, 'PNG', 110, 42, 30, 30); // SDG 3 Image
// }
// if (data.enterValue5 === 'Transparency and Reporting') {
//   doc.text('SDG 7 and SDG 8', 20, 90);
//   const sdg7Image = new Image();
//   sdg7Image.src = sdg7;
//   doc.addImage(sdg7Image, 'PNG', 150, 42, 30, 30); // SDG 4 Image
//   const sdg8Image = new Image();
//   sdg8Image.src = sdg8;
//   doc.addImage(sdg8Image, 'PNG', 110, 42, 30, 30); // SDG 3 Image
// }
// if (data.enterValue5 === 'Shareholder Rights and Engagement') {
//   doc.text('SDG 9 and SDG 10', 20, 90);
//   const sdg9Image = new Image();
//   sdg9Image.src = sdg9;
//   doc.addImage(sdg9Image, 'PNG', 150, 42, 30, 30); // SDG 4 Image
//   const sdg10Image = new Image();
//   sdg10Image.src = sdg10;
//   doc.addImage(sdg10Image, 'PNG', 110, 42, 30, 30); // SDG 3 Image
// }
// if (data.enterValue5 === 'Tax Transparency') {
//   doc.text('SDG 11 and SDG 12', 20, 90);
//   const sdg11Image = new Image();
//   sdg11Image.src = sdg11;
//   doc.addImage(sdg11Image, 'PNG', 150, 42, 30, 30); // SDG 3 Image
//   const sdg12Image = new Image();
//   sdg12Image.src = sdg12;
//   doc.addImage(sdg12Image, 'PNG', 110, 42, 30, 30); // SDG 4 Image
// }

// doc.text(`Related SDGs for ${data.enterValue6}:`, 20, 80);
//  if (data.enterValue6 === 'Climate Change Mitigation and Adaptation') {
//   doc.text('SDG 1 and SDG 2', 20, 90);
//   const sdg1Image = new Image();
//   sdg1Image.src = sdg1;
//   doc.addImage(sdg1Image, 'PNG', 20, 135, 30, 30); // SDG 1 Image
//   const sdg2Image = new Image();
//   sdg2Image.src = sdg2;
//   doc.addImage(sdg2Image, 'PNG', 60, 135, 30, 30); // SDG 2 Image
// }

// if (data.enterValue6 === 'Energy Efficiency') {
//   doc.text('SDG 3 and SDG 4', 20, 90);
//   const sdg3Image = new Image();
//   sdg3Image.src = sdg3;
//   doc.addImage(sdg3Image, 'PNG', 20, 135, 30, 30); // SDG 3 Image
//   const sdg4Image = new Image();
//   sdg4Image.src = sdg4;
//   doc.addImage(sdg4Image, 'PNG', 60, 135, 30, 30); // SDG 4 Image
// }
// if (data.enterValue6 === 'Greenhouse Gas (GHG) Emissions') {
//   doc.text('SDG 5 and SDG 6', 20, 90);
//   const sdg5Image = new Image();
//   sdg5Image.src = sdg5;
//   doc.addImage(sdg5Image, 'PNG', 20, 135, 30, 30); // SDG 3 Image
//   const sdg6Image = new Image();
//   sdg6Image.src = sdg6;
//   doc.addImage(sdg6Image, 'PNG', 60, 135, 30, 30); // SDG 4 Image
// }
// if (data.enterValue6 === 'Water Management') {
//   doc.text('SDG 7 and SDG 8', 20, 90);
//   const sdg7Image = new Image();
//   sdg7Image.src = sdg7;
//   doc.addImage(sdg7Image, 'PNG', 20, 135, 30, 30); // SDG 3 Image
//   const sdg8Image = new Image();
//   sdg8Image.src = sdg8;
//   doc.addImage(sdg8Image, 'PNG', 60, 135, 30, 30); // SDG 4 Image
// }
// if (data.enterValue6 === 'Waste Management and Circular Economy') {
//   doc.text('SDG 9 and SDG 10', 20, 90);
//   const sdg9Image = new Image();
//   sdg9Image.src = sdg9;
//   doc.addImage(sdg9Image, 'PNG', 20, 135, 30, 30); // SDG 3 Image
//   const sdg10Image = new Image();
//   sdg10Image.src = sdg10;
//   doc.addImage(sdg10Image, 'PNG', 60, 135, 30, 30); // SDG 4 Image
// }
// if (data.enterValue6 === 'Labor Practices and Human Rights ') {
//   doc.text('SDG 11 and SDG 12', 20, 90);
//   const sdg11Image = new Image();
//   sdg11Image.src = sdg11;
//   doc.addImage(sdg11Image, 'PNG', 20, 135, 30, 30); // SDG 3 Image
//   const sdg12Image = new Image();
//   sdg12Image.src = sdg12;
//   doc.addImage(sdg12Image, 'PNG', 60, 135, 30, 30); // SDG 4 Image
// }
// if (data.enterValue6 === 'Diversity, Equity, and Inclusion (DEI)') {
//   doc.text('SDG 13 and SDG 14', 20, 90);
//   const sdg13Image = new Image();
//   sdg13Image.src = sdg13;
//   doc.addImage(sdg13Image, 'PNG', 20, 135, 30, 30); // SDG 3 Image
//   const sdg14Image = new Image();
//   sdg14Image.src = sdg14;
//   doc.addImage(sdg14Image, 'PNG', 60, 135, 30, 30); // SDG 4 Image
// }
// if (data.enterValue6 === 'Health and Safety') {
//   doc.text('SDG 15 and SDG 16', 20, 90);
//   const sdg15Image = new Image();
//   sdg15Image.src = sdg15;
//   doc.addImage(sdg15Image, 'PNG', 20, 135, 30, 30); // SDG 3 Image
//   const sdg16Image = new Image();
//   sdg16Image.src = sdg16;
//   doc.addImage(sdg16Image, 'PNG', 60, 135, 30, 30); // SDG 4 Image
// }
// if (data.enterValue6 === 'Community Engagement and Impact') {
//   doc.text('SDG 17 and SDG 1', 20, 90);
//   const sdg17Image = new Image();
//   sdg17Image.src = sdg17;
//   doc.addImage(sdg17Image, 'PNG', 20, 135, 30, 30); // SDG 3 Image
//   const sdg1Image = new Image();
//   sdg1Image.src = sdg1;
//   doc.addImage(sdg1Image, 'PNG', 60, 135, 30, 30); // SDG 4 Image
// }
// if (data.enterValue6 === 'Product Responsibility and Safety') {
//   doc.text('SDG 1 and SDG 2', 20, 90);
//   const sdg1Image = new Image();
//   sdg1Image.src = sdg1;
//   doc.addImage(sdg1Image, 'PNG', 20, 135, 30, 30); // SDG 4 Image
//   const sdg2Image = new Image();
//   sdg2Image.src = sdg2;
//   doc.addImage(sdg2Image, 'PNG', 60, 135, 30, 30); // SDG 3 Image
// }
// if (data.enterValue6 === 'Data Privacy and Cybersecurity') {
//   doc.text('SDG 3 and SDG 4', 20, 90);
//   const sdg3Image = new Image();
//   sdg3Image.src = sdg3;
//   doc.addImage(sdg3Image, 'PNG', 20, 135, 30, 30); // SDG 4 Image
//   const sdg4Image = new Image();
//   sdg4Image.src = sdg4;
//   doc.addImage(sdg4Image, 'PNG', 60, 135, 30, 30); // SDG 3 Image
// }
// if (data.enterValue6 === 'Executive Compensation and Incentives') {
//   doc.text('SDG 5 and SDG 6', 20, 90);
//   const sdg5Image = new Image();
//   sdg5Image.src = sdg5;
//   doc.addImage(sdg5Image, 'PNG', 20, 135, 30, 30); // SDG 4 Image
//   const sdg6Image = new Image();
//   sdg6Image.src = sdg6;
//   doc.addImage(sdg6Image, 'PNG', 60, 135, 30, 30); // SDG 3 Image
// }
// if (data.enterValue6 === 'Transparency and Reporting') {
//   doc.text('SDG 7 and SDG 8', 20, 90);
//   const sdg7Image = new Image();
//   sdg7Image.src = sdg7;
//   doc.addImage(sdg7Image, 'PNG', 20, 135, 30, 30); // SDG 4 Image
//   const sdg8Image = new Image();
//   sdg8Image.src = sdg8;
//   doc.addImage(sdg8Image, 'PNG', 60, 135, 30, 30); // SDG 3 Image
// }
// if (data.enterValue6 === 'Shareholder Rights and Engagement') {
//   doc.text('SDG 9 and SDG 10', 20, 90);
//   const sdg9Image = new Image();
//   sdg9Image.src = sdg9;
//   doc.addImage(sdg9Image, 'PNG', 20, 135, 30, 30); // SDG 4 Image
//   const sdg10Image = new Image();
//   sdg10Image.src = sdg10;
//   doc.addImage(sdg10Image, 'PNG', 60, 135, 30, 30); // SDG 3 Image
// }
// if (data.enterValue6 === 'Tax Transparency') {
//   doc.text('SDG 11 and SDG 12', 20, 90);
//   const sdg11Image = new Image();
//   sdg11Image.src = sdg11;
//   doc.addImage(sdg11Image, 'PNG', 20, 135, 30, 30); // SDG 3 Image
//   const sdg12Image = new Image();
//   sdg12Image.src = sdg12;
//   doc.addImage(sdg12Image, 'PNG', 60, 135, 30, 30); // SDG 4 Image
// }


// doc.text(`Related SDGs for ${data.enterValue7}:`, 20, 80);
//  if (data.enterValue7 === 'Climate Change Mitigation and Adaptation') {
//   doc.text('SDG 1 and SDG 2', 20, 90);
//   const sdg1Image = new Image();
//   sdg1Image.src = sdg1;
//   doc.addImage(sdg1Image, 'PNG', 20, 170, 30, 30); // SDG 1 Image
//   const sdg2Image = new Image();
//   sdg2Image.src = sdg2;
//   doc.addImage(sdg2Image, 'PNG', 60, 170, 30, 30); // SDG 2 Image
// }
// if (data.enterValue7 === 'Energy Efficiency') {
//   doc.text('SDG 3 and SDG 4', 20, 90);
//   const sdg3Image = new Image();
//   sdg3Image.src = sdg3;
//   doc.addImage(sdg3Image, 'PNG', 20, 170, 30, 30); // SDG 3 Image
//   const sdg4Image = new Image();
//   sdg4Image.src = sdg4;
//   doc.addImage(sdg4Image, 'PNG', 60, 170, 30, 30); // SDG 4 Image
// }
// if (data.enterValue7 === 'Greenhouse Gas (GHG) Emissions') {
//   doc.text('SDG 5 and SDG 6', 20, 90);
//   const sdg5Image = new Image();
//   sdg5Image.src = sdg5;
//   doc.addImage(sdg5Image, 'PNG', 20, 170, 30, 30); // SDG 3 Image
//   const sdg6Image = new Image();
//   sdg6Image.src = sdg6;
//   doc.addImage(sdg6Image, 'PNG', 60, 170, 30, 30); // SDG 4 Image
// }
// if (data.enterValue7 === 'Water Management') {
//   doc.text('SDG 7 and SDG 8', 20, 90);
//   const sdg7Image = new Image();
//   sdg7Image.src = sdg7;
//   doc.addImage(sdg7Image, 'PNG', 20, 170, 30, 30); // SDG 3 Image
//   const sdg8Image = new Image();
//   sdg8Image.src = sdg8;
//   doc.addImage(sdg8Image, 'PNG', 60, 170, 30, 30); // SDG 4 Image
// }
// if (data.enterValue7 === 'Waste Management and Circular Economy') {
//   doc.text('SDG 9 and SDG 10', 20, 90);
//   const sdg9Image = new Image();
//   sdg9Image.src = sdg9;
//   doc.addImage(sdg9Image, 'PNG', 20, 170, 30, 30); // SDG 3 Image
//   const sdg10Image = new Image();
//   sdg10Image.src = sdg10;
//   doc.addImage(sdg10Image, 'PNG', 60, 170, 30, 30); // SDG 4 Image
// }
// if (data.enterValue7 === 'Labor Practices and Human Rights ') {
//   doc.text('SDG 11 and SDG 12', 20, 90);
//   const sdg11Image = new Image();
//   sdg11Image.src = sdg11;
//   doc.addImage(sdg11Image, 'PNG', 20, 170, 30, 30); // SDG 3 Image
//   const sdg12Image = new Image();
//   sdg12Image.src = sdg12;
//   doc.addImage(sdg12Image, 'PNG', 60, 170, 30, 30); // SDG 4 Image
// }
// if (data.enterValue7 === 'Diversity, Equity, and Inclusion (DEI)') {
//   doc.text('SDG 13 and SDG 14', 20, 90);
//   const sdg13Image = new Image();
//   sdg13Image.src = sdg13;
//   doc.addImage(sdg13Image, 'PNG', 20, 170, 30, 30); // SDG 3 Image
//   const sdg14Image = new Image();
//   sdg14Image.src = sdg14;
//   doc.addImage(sdg14Image, 'PNG', 60, 170, 30, 30); // SDG 4 Image
// }
// if (data.enterValue7 === 'Health and Safety') {
//   doc.text('SDG 15 and SDG 16', 20, 90);
//   const sdg15Image = new Image();
//   sdg15Image.src = sdg15;
//   doc.addImage(sdg15Image, 'PNG', 20, 170, 30, 30); // SDG 3 Image
//   const sdg16Image = new Image();
//   sdg16Image.src = sdg16;
//   doc.addImage(sdg16Image, 'PNG', 60, 170, 30, 30); // SDG 4 Image
// }
// if (data.enterValue7 === 'Community Engagement and Impact') {
//   doc.text('SDG 17 and SDG 1', 20, 90);
//   const sdg17Image = new Image();
//   sdg17Image.src = sdg17;
//   doc.addImage(sdg17Image, 'PNG', 20, 170, 30, 30); // SDG 3 Image
//   const sdg1Image = new Image();
//   sdg1Image.src = sdg1;
//   doc.addImage(sdg1Image, 'PNG', 60, 170, 30, 30); // SDG 4 Image
// }
// if (data.enterValue7 === 'Product Responsibility and Safety') {
//   doc.text('SDG 1 and SDG 2', 20, 90);
//   const sdg1Image = new Image();
//   sdg1Image.src = sdg1;
//   doc.addImage(sdg1Image, 'PNG', 60, 170, 30, 30); // SDG 4 Image
//   const sdg2Image = new Image();
//   sdg2Image.src = sdg2;
//   doc.addImage(sdg2Image, 'PNG', 20, 170, 30, 30); // SDG 3 Image
// }
// if (data.enterValue7 === 'Data Privacy and Cybersecurity') {
//   doc.text('SDG 3 and SDG 4', 20, 90);
//   const sdg3Image = new Image();
//   sdg3Image.src = sdg3;
//   doc.addImage(sdg3Image, 'PNG', 60, 170, 30, 30); // SDG 4 Image
//   const sdg4Image = new Image();
//   sdg4Image.src = sdg4;
//   doc.addImage(sdg4Image, 'PNG', 20, 170, 30, 30); // SDG 3 Image
// }
// if (data.enterValue7 === 'Executive Compensation and Incentives') {
//   doc.text('SDG 5 and SDG 6', 20, 90);
//   const sdg5Image = new Image();
//   sdg5Image.src = sdg5;
//   doc.addImage(sdg5Image, 'PNG', 60, 170, 30, 30); // SDG 4 Image
//   const sdg6Image = new Image();
//   sdg6Image.src = sdg6;
//   doc.addImage(sdg6Image, 'PNG', 20, 170, 30, 30); // SDG 3 Image
// }
// if (data.enterValue7 === 'Transparency and Reporting') {
//   doc.text('SDG 7 and SDG 8', 20, 90);
//   const sdg7Image = new Image();
//   sdg7Image.src = sdg7;
//   doc.addImage(sdg7Image, 'PNG', 60, 170, 30, 30); // SDG 4 Image
//   const sdg8Image = new Image();
//   sdg8Image.src = sdg8;
//   doc.addImage(sdg8Image, 'PNG', 20, 170, 30, 30); // SDG 3 Image
// }
// if (data.enterValue7 === 'Shareholder Rights and Engagement') {
//   doc.text('SDG 9 and SDG 10', 20, 90);
//   const sdg9Image = new Image();
//   sdg9Image.src = sdg9;
//   doc.addImage(sdg9Image, 'PNG', 60, 170, 30, 30); // SDG 4 Image
//   const sdg10Image = new Image();
//   sdg10Image.src = sdg10;
//   doc.addImage(sdg10Image, 'PNG', 20, 170, 30, 30); // SDG 3 Image
// }
// if (data.enterValue7 === 'Tax Transparency') {
//   doc.text('SDG 11 and SDG 12', 20, 90);
//   const sdg11Image = new Image();
//   sdg11Image.src = sdg11;
//   doc.addImage(sdg11Image, 'PNG', 20, 170, 30, 30); // SDG 3 Image
//   const sdg12Image = new Image();
//   sdg12Image.src = sdg12;
//   doc.addImage(sdg12Image, 'PNG', 60, 170, 30, 30); // SDG 4 Image
// }


// doc.text(`Related SDGs for ${data.enterValue8}:`, 20, 80);
//  if (data.enterValue8 === 'Climate Change Mitigation and Adaptation') {
//   doc.text('SDG 1 and SDG 2', 20, 90);
//   const sdg1Image = new Image();
//   sdg1Image.src = sdg1;
//   doc.addImage(sdg1Image, 'PNG', 20, 205, 30, 30); // SDG 1 Image
//   const sdg2Image = new Image();
//   sdg2Image.src = sdg2;
//   doc.addImage(sdg2Image, 'PNG', 60, 205, 30, 30); // SDG 2 Image
// }
// if (data.enterValue8 === 'Energy Efficiency') {
//   doc.text('SDG 3 and SDG 4', 20, 90);
//   const sdg3Image = new Image();
//   sdg3Image.src = sdg3;
//   doc.addImage(sdg3Image, 'PNG', 20, 205, 30, 30); // SDG 3 Image
//   const sdg4Image = new Image();
//   sdg4Image.src = sdg4;
//   doc.addImage(sdg4Image, 'PNG', 60, 205, 30, 30); // SDG 4 Image
// }
// if (data.enterValue8 === 'Greenhouse Gas (GHG) Emissions') {
//   doc.text('SDG 5 and SDG 6', 20, 90);
//   const sdg5Image = new Image();
//   sdg5Image.src = sdg5;
//   doc.addImage(sdg5Image, 'PNG', 20, 205, 30, 30); // SDG 3 Image
//   const sdg6Image = new Image();
//   sdg6Image.src = sdg6;
//   doc.addImage(sdg6Image, 'PNG', 60, 205, 30, 30); // SDG 4 Image
// }
// if (data.enterValue8 === 'Water Management') {
//   doc.text('SDG 7 and SDG 8', 20, 90);
//   const sdg7Image = new Image();
//   sdg7Image.src = sdg7;
//   doc.addImage(sdg7Image, 'PNG', 20, 205, 30, 30); // SDG 3 Image
//   const sdg8Image = new Image();
//   sdg8Image.src = sdg8;
//   doc.addImage(sdg8Image, 'PNG', 60, 205, 30, 30); // SDG 4 Image
// }
// if (data.enterValue8 === 'Waste Management and Circular Economy') {
//   doc.text('SDG 9 and SDG 10', 20, 90);
//   const sdg9Image = new Image();
//   sdg9Image.src = sdg9;
//   doc.addImage(sdg9Image, 'PNG', 20, 205, 30, 30); // SDG 3 Image
//   const sdg10Image = new Image();
//   sdg10Image.src = sdg10;
//   doc.addImage(sdg10Image, 'PNG', 60, 205, 30, 30); // SDG 4 Image
// }
// if (data.enterValue8 === 'Labor Practices and Human Rights ') {
//   doc.text('SDG 11 and SDG 12', 20, 90);
//   const sdg11Image = new Image();
//   sdg11Image.src = sdg11;
//   doc.addImage(sdg11Image, 'PNG', 20, 205, 30, 30); // SDG 3 Image
//   const sdg12Image = new Image();
//   sdg12Image.src = sdg12;
//   doc.addImage(sdg12Image, 'PNG', 60, 205, 30, 30); // SDG 4 Image
// }
// if (data.enterValue8 === 'Diversity, Equity, and Inclusion (DEI)') {
//   doc.text('SDG 13 and SDG 14', 20, 90);
//   const sdg13Image = new Image();
//   sdg13Image.src = sdg13;
//   doc.addImage(sdg13Image, 'PNG', 20, 205, 30, 30); // SDG 3 Image
//   const sdg14Image = new Image();
//   sdg14Image.src = sdg14;
//   doc.addImage(sdg14Image, 'PNG', 60, 205, 30, 30); // SDG 4 Image
// }
// if (data.enterValue8 === 'Health and Safety') {
//   doc.text('SDG 15 and SDG 16', 20, 90);
//   const sdg15Image = new Image();
//   sdg15Image.src = sdg15;
//   doc.addImage(sdg15Image, 'PNG', 20, 205, 30, 30); // SDG 3 Image
//   const sdg16Image = new Image();
//   sdg16Image.src = sdg16;
//   doc.addImage(sdg16Image, 'PNG', 60, 205, 30, 30); // SDG 4 Image
// }
// if (data.enterValue8 === 'Community Engagement and Impact') {
//   doc.text('SDG 17 and SDG 1', 20, 90);
//   const sdg17Image = new Image();
//   sdg17Image.src = sdg17;
//   doc.addImage(sdg17Image, 'PNG', 20, 205, 30, 30); // SDG 3 Image
//   const sdg1Image = new Image();
//   sdg1Image.src = sdg1;
//   doc.addImage(sdg1Image, 'PNG', 60, 205, 30, 30); // SDG 4 Image
// }
// if (data.enterValue8 === 'Product Responsibility and Safety') {
//   doc.text('SDG 1 and SDG 2', 20, 90);
//   const sdg1Image = new Image();
//   sdg1Image.src = sdg1;
//   doc.addImage(sdg1Image, 'PNG', 60, 205, 30, 30); // SDG 4 Image
//   const sdg2Image = new Image();
//   sdg2Image.src = sdg2;
//   doc.addImage(sdg2Image, 'PNG', 20, 205, 30, 30); // SDG 3 Image
// }
// if (data.enterValue8 === 'Data Privacy and Cybersecurity') {
//   doc.text('SDG 3 and SDG 4', 20, 90);
//   const sdg3Image = new Image();
//   sdg3Image.src = sdg3;
//   doc.addImage(sdg3Image, 'PNG', 60, 205, 30, 30); // SDG 4 Image
//   const sdg4Image = new Image();
//   sdg4Image.src = sdg4;
//   doc.addImage(sdg4Image, 'PNG', 20, 205, 30, 30); // SDG 3 Image
// }
// if (data.enterValue8 === 'Executive Compensation and Incentives') {
//   doc.text('SDG 5 and SDG 6', 20, 90);
//   const sdg5Image = new Image();
//   sdg5Image.src = sdg5;
//   doc.addImage(sdg5Image, 'PNG', 60, 205, 30, 30); // SDG 4 Image
//   const sdg6Image = new Image();
//   sdg6Image.src = sdg6;
//   doc.addImage(sdg6Image, 'PNG', 20, 205, 30, 30); // SDG 3 Image
// }
// if (data.enterValue8 === 'Transparency and Reporting') {
//   doc.text('SDG 7 and SDG 8', 20, 90);
//   const sdg7Image = new Image();
//   sdg7Image.src = sdg7;
//   doc.addImage(sdg7Image, 'PNG', 60, 205, 30, 30); // SDG 4 Image
//   const sdg8Image = new Image();
//   sdg8Image.src = sdg8;
//   doc.addImage(sdg8Image, 'PNG', 20, 205, 30, 30); // SDG 3 Image
// }
// if (data.enterValue8 === 'Shareholder Rights and Engagement') {
//   doc.text('SDG 9 and SDG 10', 20, 90);
//   const sdg9Image = new Image();
//   sdg9Image.src = sdg9;
//   doc.addImage(sdg9Image, 'PNG', 60, 205, 30, 30); // SDG 4 Image
//   const sdg10Image = new Image();
//   sdg10Image.src = sdg10;
//   doc.addImage(sdg10Image, 'PNG', 20, 205, 30, 30); // SDG 3 Image
// }
// if (data.enterValue8 === 'Tax Transparency') {
//   doc.text('SDG 11 and SDG 12', 20, 90);
//   const sdg11Image = new Image();
//   sdg11Image.src = sdg11;
//   doc.addImage(sdg11Image, 'PNG', 20, 205, 30, 30); // SDG 3 Image
//   const sdg12Image = new Image();
//   sdg12Image.src = sdg12;
//   doc.addImage(sdg12Image, 'PNG', 60, 205, 30, 30); // SDG 4 Image
// }

// doc.text(`Related SDGs for ${data.enterValue9}:`, 20, 80);
//  if (data.enterValue9 === 'Climate Change Mitigation and Adaptation') {
//   doc.text('SDG 1 and SDG 2', 20, 90);
//   const sdg1Image = new Image();
//   sdg1Image.src = sdg1;
//   doc.addImage(sdg1Image, 'PNG', 20, 240, 30, 30); // SDG 1 Image
//   const sdg2Image = new Image();
//   sdg2Image.src = sdg2;
//   doc.addImage(sdg2Image, 'PNG', 60, 240, 30, 30); // SDG 2 Image
// }
// if (data.enterValue9 === 'Energy Efficiency') {
//   doc.text('SDG 3 and SDG 4', 20, 90);
//   const sdg3Image = new Image();
//   sdg3Image.src = sdg3;
//   doc.addImage(sdg3Image, 'PNG', 20, 240, 30, 30); // SDG 3 Image
//   const sdg4Image = new Image();
//   sdg4Image.src = sdg4;
//   doc.addImage(sdg4Image, 'PNG', 60,240, 30, 30); // SDG 4 Image
// }
// if (data.enterValue9 === 'Greenhouse Gas (GHG) Emissions') {
//   doc.text('SDG 5 and SDG 6', 20, 90);
//   const sdg5Image = new Image();
//   sdg5Image.src = sdg5;
//   doc.addImage(sdg5Image, 'PNG', 20, 240, 30, 30); // SDG 3 Image
//   const sdg6Image = new Image();
//   sdg6Image.src = sdg6;
//   doc.addImage(sdg6Image, 'PNG', 60, 240, 30, 30); // SDG 4 Image
// }
// if (data.enterValue9 === 'Water Management') {
//   doc.text('SDG 7 and SDG 8', 20, 90);
//   const sdg7Image = new Image();
//   sdg7Image.src = sdg7;
//   doc.addImage(sdg7Image, 'PNG', 20, 240, 30, 30); // SDG 3 Image
//   const sdg8Image = new Image();
//   sdg8Image.src = sdg8;
//   doc.addImage(sdg8Image, 'PNG', 60, 240, 30, 30); // SDG 4 Image
// }
// if (data.enterValue9 === 'Waste Management and Circular Economy') {
//   doc.text('SDG 9 and SDG 10', 20, 90);
//   const sdg9Image = new Image();
//   sdg9Image.src = sdg9;
//   doc.addImage(sdg9Image, 'PNG', 20, 240, 30, 30); // SDG 3 Image
//   const sdg10Image = new Image();
//   sdg10Image.src = sdg10;
//   doc.addImage(sdg10Image, 'PNG', 60, 240, 30, 30); // SDG 4 Image
// }
// if (data.enterValue9 === 'Labor Practices and Human Rights ') {
//   doc.text('SDG 11 and SDG 12', 20, 90);
//   const sdg11Image = new Image();
//   sdg11Image.src = sdg11;
//   doc.addImage(sdg11Image, 'PNG', 20, 240, 30, 30); // SDG 3 Image
//   const sdg12Image = new Image();
//   sdg12Image.src = sdg12;
//   doc.addImage(sdg12Image, 'PNG', 60, 240, 30, 30); // SDG 4 Image
// }
// if (data.enterValue9 === 'Diversity, Equity, and Inclusion (DEI)') {
//   doc.text('SDG 13 and SDG 14', 20, 90);
//   const sdg13Image = new Image();
//   sdg13Image.src = sdg13;
//   doc.addImage(sdg13Image, 'PNG', 20, 240, 30, 30); // SDG 3 Image
//   const sdg14Image = new Image();
//   sdg14Image.src = sdg14;
//   doc.addImage(sdg14Image, 'PNG', 60, 240, 30, 30); // SDG 4 Image
// }
// if (data.enterValue9 === 'Health and Safety') {
//   doc.text('SDG 15 and SDG 16', 20, 90);
//   const sdg15Image = new Image();
//   sdg15Image.src = sdg15;
//   doc.addImage(sdg15Image, 'PNG', 20, 240, 30, 30); // SDG 3 Image
//   const sdg16Image = new Image();
//   sdg16Image.src = sdg16;
//   doc.addImage(sdg16Image, 'PNG', 60, 240, 30, 30); // SDG 4 Image
// }
// if (data.enterValue9 === 'Community Engagement and Impact') {
//   doc.text('SDG 17 and SDG 1', 20, 90);
//   const sdg17Image = new Image();
//   sdg17Image.src = sdg17;
//   doc.addImage(sdg17Image, 'PNG', 20, 240, 30, 30); // SDG 3 Image
//   const sdg1Image = new Image();
//   sdg1Image.src = sdg1;
//   doc.addImage(sdg1Image, 'PNG', 60, 240, 30, 30); // SDG 4 Image
// }
// if (data.enterValue9 === 'Product Responsibility and Safety') {
//   doc.text('SDG 1 and SDG 2', 20, 90);
//   const sdg1Image = new Image();
//   sdg1Image.src = sdg1;
//   doc.addImage(sdg1Image, 'PNG', 60, 240, 30, 30); // SDG 4 Image
//   const sdg2Image = new Image();
//   sdg2Image.src = sdg2;
//   doc.addImage(sdg2Image, 'PNG', 20, 240, 30, 30); // SDG 3 Image
// }
// if (data.enterValue9 === 'Data Privacy and Cybersecurity') {
//   doc.text('SDG 3 and SDG 4', 20, 90);
//   const sdg3Image = new Image();
//   sdg3Image.src = sdg3;
//   doc.addImage(sdg3Image, 'PNG', 60, 240, 30, 30); // SDG 4 Image
//   const sdg4Image = new Image();
//   sdg4Image.src = sdg4;
//   doc.addImage(sdg4Image, 'PNG', 20, 240, 30, 30); // SDG 3 Image
// }
// if (data.enterValue9 === 'Executive Compensation and Incentives') {
//   doc.text('SDG 5 and SDG 6', 20, 90);
//   const sdg5Image = new Image();
//   sdg5Image.src = sdg5;
//   doc.addImage(sdg5Image, 'PNG', 60, 240, 30, 30); // SDG 4 Image
//   const sdg6Image = new Image();
//   sdg6Image.src = sdg6;
//   doc.addImage(sdg6Image, 'PNG', 20, 240, 30, 30); // SDG 3 Image
// }
// if (data.enterValue9 === 'Transparency and Reporting') {
//   doc.text('SDG 7 and SDG 8', 20, 90);
//   const sdg7Image = new Image();
//   sdg7Image.src = sdg7;
//   doc.addImage(sdg7Image, 'PNG', 60, 240, 30, 30); // SDG 4 Image
//   const sdg8Image = new Image();
//   sdg8Image.src = sdg8;
//   doc.addImage(sdg8Image, 'PNG', 20, 240, 30, 30); // SDG 3 Image
// }
// if (data.enterValue9 === 'Shareholder Rights and Engagement') {
//   doc.text('SDG 9 and SDG 10', 20, 90);
//   const sdg9Image = new Image();
//   sdg9Image.src = sdg9;
//   doc.addImage(sdg9Image, 'PNG', 60, 240, 30, 30); // SDG 4 Image
//   const sdg10Image = new Image();
//   sdg10Image.src = sdg10;
//   doc.addImage(sdg10Image, 'PNG', 20, 240, 30, 30); // SDG 3 Image
// }
// if (data.enterValue9 === 'Tax Transparency') {
//   doc.text('SDG 11 and SDG 12', 20, 90);
//   const sdg11Image = new Image();
//   sdg11Image.src = sdg11;
//   doc.addImage(sdg11Image, 'PNG', 20, 240, 30, 30); // SDG 3 Image
//   const sdg12Image = new Image();
//   sdg12Image.src = sdg12;
//   doc.addImage(sdg12Image, 'PNG', 60, 240, 30, 30); // SDG 4 Image
// }
// addFooter(currentPage,totalPages);

//  //page 14:Disclaimer
//  currentPage++;
//  doc.addPage();
//  addHeader("Disclaimer");
//  addAlignedText(`The ESG reports generated by GSP Sustain are intended for informational purposes only and do not constitute financial, legal, or investment advice. While we strive for accuracy, we cannot guarantee the completeness, accuracy, or timeliness of the information provided. 

// The reports are based on publicly available data and user inputs. GSP Sustain is not responsible for any errors, omissions, or actions taken based on the information contained within. Users assume full responsibility for any decisions made using the data generated from this platform. 

// GSP Sustain utilizes AI-powered APIs to analyze data and generate content. While these AI tools are designed to provide valuable insights, they may not always produce completely accurate or comprehensive details. The results are based on the algorithms and data available at the time of generation, and there may be limitations or errors in the analysis. 

// Users should not solely rely on these reports for making critical business, financial, or investment decisions. We recommend consulting with industry experts or conducting additional research to verify the information provided. `,20,45)
// addFooter(currentPage, totalPages);
 

//   //page 13:Appendices (GRI)
//   currentPage++;
//   doc.addPage();
//   addHeader("Appendices (GRI)");
//   addSectionTitle("1.Glossary of Terms", 45); 
//   addAlignedText(`Definitions of technical ESG-related terms used throughout the report.
//    Explanation of acronyms (e.g., GHG, SDG, ESG, etc.).`, 20, 55);
//   addSectionTitle("Methodology and Calculation Details", 80); // Adjust Y value to avoid overlap
//   addAlignedText(`Explanation of the methodologies used to calculate ESG metrics (e.g., carbon footprint, waste management data).
//    Detailed information on data collection processes and sources.
//    Any assumptions made in the report’s calculations.`, 20, 90);
//   addSectionTitle("2.Data Tables and Metrics", 115); // Continue with spacing adjustment
//   addAlignedText(`Detailed ESG performance data and metrics that were summarized in the report.
// Year-on-year performance comparisons.
// Breakdown of environmental, social, and governance data by region, business unit, or other factors.`, 20, 125);
//   addFooter(currentPage, totalPages);


//   doc.save("ESG_Report.pdf");
// };



//   return (
    
//     <div className="bg-[#eaf8fa] min-h-screen flex flex-col items-center py-8">
//       <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-4xl">
      
//         <h2 className="text-2xl font-bold text-center mb-4">Dashboard</h2>
//         <p className="text-center text-gray-600 mb-6">
//           Here is your submitted industry information
//         </p>

//         <div className="flex flex-col md:flex-row justify-between items-start">
//           {/* Left side: Industry Information */}
//           <div className="w-full md:w-1/2 bg-white shadow-md rounded-lg p-6 mb-8 md:mb-0">
//             <h3 className="text-xl font-bold text-orange-500 mb-4 text-center">
//               Company Information
//             </h3>
//             <ul className="space-y-2 text-gray-700">
//               <li><strong>Company Name:</strong> {data.industryName}</li>
//               <li><strong>Company Email:</strong> {data.industryEmail}</li>
//               <li><strong>Chemicals Used:</strong> {data.chemicalsUsed}</li>
//               <li><strong>Company Headquarters:</strong> {data.CompanyHeadquarters}</li>
//               <li><strong>Core Products:</strong> {data.CoreProducts}</li>
//               <li><strong>Company Website:</strong> {data.CompanyWebsite}</li>
             
            
              
//                 {/* Conditional rendering for SDG info based on organisation value */}
             
//   {data.enterValue5 === 'Climate Change Mitigation and Adaptation' && (
//   <li>
//     <strong>Related SDGs:</strong> SDG 1 and SDG 2
//     <div className="mt-4">
//     <img src={sdg1} alt="SDG 1" className="inline-block w-16 h-16 mr-4" />
//     <img src={sdg2} alt="SDG 2" className="inline-block w-16 h-16" />
//     </div>
//   </li>
// )}
//   {data.enterValue5 === 'Energy Efficiency' && (
//   <li>
//     <strong>Related SDGs:</strong> SDG 3 and SDG 4
//     <div className="mt-4">
//     <img src={sdg3} alt="SDG 1" className="inline-block w-16 h-16 mr-4" />
//     <img src={sdg4} alt="SDG 2" className="inline-block w-16 h-16" />
//     </div>
//   </li>
// )}
//   {data.enterValue5 === 'Greenhouse Gas (GHG) Emissions' && (
//   <li>
//     <strong>Related SDGs:</strong> SDG 5 and SDG 6
//     <div className="mt-4">
//     <img src={sdg5} alt="SDG 1" className="inline-block w-16 h-16 mr-4" />
//     <img src={sdg6} alt="SDG 2" className="inline-block w-16 h-16" />
//     </div>
//   </li>
// )}
//   {data.enterValue5 === 'Water Management' && (
//   <li>
//     <strong>Related SDGs:</strong> SDG 7 and SDG 8
//     <div className="mt-4">
//     <img src={sdg7} alt="SDG 1" className="inline-block w-16 h-16 mr-4" />
//     <img src={sdg8} alt="SDG 2" className="inline-block w-16 h-16" />
//     </div>
//   </li>
// )}
//   {data.enterValue5 === 'Waste Management and Circular Economy' && (
//   <li>
//     <strong>Related SDGs:</strong> SDG 9 and SDG 10
//     <div className="mt-4">
//     <img src={sdg9} alt="SDG 1" className="inline-block w-16 h-16 mr-4" />
//     <img src={sdg10} alt="SDG 2" className="inline-block w-16 h-16" />
//     </div>
//   </li>
// )}
//   {data.enterValue5 === 'Labor Practices and Human Rights ' && (
//   <li>
//     <strong>Related SDGs:</strong> SDG 11 and SDG 12
//     <div className="mt-4">
//     <img src={sdg11} alt="SDG 1" className="inline-block w-16 h-16 mr-4" />
//     <img src={sdg12} alt="SDG 2" className="inline-block w-16 h-16" />
//     </div>
//   </li>
// )}
//   {data.enterValue5 === 'Diversity, Equity, and Inclusion (DEI)' && (
//   <li>
//     <strong>Related SDGs:</strong> SDG 13 and SDG 14
//     <div className="mt-4">
//     <img src={sdg13} alt="SDG 1" className="inline-block w-16 h-16 mr-4" />
//     <img src={sdg14} alt="SDG 2" className="inline-block w-16 h-16" />
//     </div>
//   </li>
// )}
//   {data.enterValue5 === 'Health and Safety' && (
//   <li>
//     <strong>Related SDGs:</strong> SDG 15 and SDG 16
//     <div className="mt-4">
//     <img src={sdg15} alt="SDG 15" className="inline-block w-16 h-16 mr-4" />
//     <img src={sdg16} alt="SDG 16" className="inline-block w-16 h-16" />
//     </div>
//   </li>
// )}
//   {data.enterValue5 === 'Community Engagement and Impact' && (
//   <li>
//     <strong>Related SDGs:</strong> SDG 1 and SDG 17
//     <div className="mt-4">
//     <img src={sdg1} alt="SDG 1" className="inline-block w-16 h-16 mr-4" />
//     <img src={sdg17} alt="SDG 2" className="inline-block w-16 h-16" />
//     </div>
//   </li>
// )}
//   {data.enterValue5 === 'Product Responsibility and Safety' && (
//   <li>
//     <strong>Related SDGs:</strong> SDG 1 and SDG 2
//     <div className="mt-4">
//     <img src={sdg1} alt="SDG 1" className="inline-block w-16 h-16 mr-4" />
//     <img src={sdg2} alt="SDG 2" className="inline-block w-16 h-16" />
//     </div>
//   </li>
// )}
//   {data.enterValue5 === 'Data Privacy and Cybersecurity' && (
//   <li>
//     <strong>Related SDGs:</strong> SDG 3 and SDG 4
//     <div className="mt-4">
//     <img src={sdg3} alt="SDG 1" className="inline-block w-16 h-16 mr-4" />
//     <img src={sdg4} alt="SDG 2" className="inline-block w-16 h-16" />
//     </div>
//   </li>
// )}
//   {data.enterValue5 === 'Executive Compensation and Incentives' && (
//   <li>
//     <strong>Related SDGs:</strong> SDG 5 and SDG 6
//     <div className="mt-4">
//     <img src={sdg5} alt="SDG 1" className="inline-block w-16 h-16 mr-4" />
//     <img src={sdg6} alt="SDG 2" className="inline-block w-16 h-16" />
//     </div>
//   </li>
// )}
//   {data.enterValue5 === 'Transparency and Reporting' && (
//   <li>
//     <strong>Related SDGs:</strong> SDG 7 and SDG 8
//     <div className="mt-4">
//     <img src={sdg7} alt="SDG 1" className="inline-block w-16 h-16 mr-4" />
//     <img src={sdg8} alt="SDG 2" className="inline-block w-16 h-16" />
//     </div>
//   </li>
// )}
//   {data.enterValue5 === 'Shareholder Rights and Engagement' && (
//   <li>
//     <strong>Related SDGs:</strong> SDG 9 and SDG 10
//     <div className="mt-4">
//     <img src={sdg9} alt="SDG 1" className="inline-block w-16 h-16 mr-4" />
//     <img src={sdg10} alt="SDG 2" className="inline-block w-16 h-16" />
//     </div>
//   </li>
// )}
//  {data.enterValue5 === 'Tax Transparency' && (
//   <li>
//     <strong>Related SDGs:</strong> SDG 11 and SDG 12
//     <div className="mt-4">
//     <img src={sdg11} alt="SDG 1" className="inline-block w-16 h-16 mr-4" />
//     <img src={sdg12} alt="SDG 2" className="inline-block w-16 h-16" />
//     </div>
//   </li>
// )}
            

//             </ul>
//           </div>

//           {/* Right side: Pie Chart */}
//           <div className="w-full md:w-1/2 flex justify-center items-center">
//             <div className="w-full">
//               <h3 className="text-xl font-bold text-green-500 mb-4 text-center">Employee Gender Ratio</h3>
//               <canvas ref={pieChartRef} width={1920} height={1080} ></canvas>
//               <canvas ref={barChartRef} width={1920} height={1080}></canvas>
             
//               <div className="text-center mt-6">
//                 <p className="text-2xl font-bold">
//                   Your carbon footprint is {environmentFootprint} CO2(kg) per year
//                 </p>
//                 <p className="text-lg text-gray-600 mt-2">
//                   That's <span className={percentageDifference < 0 ? "text-green-600" : "text-red-600"}>
//                     {Math.abs(percentageDifference).toFixed(1)}%
//                   </span> {percentageDifference < 0 ? "less" : "more"} than the average human footprint.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="text-center mt-8">
//           <button
//             onClick={generatePdf}
//             style={{
//               backgroundColor: '#007BFF',
//               color: 'white',
//               border: 'none',
//               padding: '10px 20px',
//               borderRadius: '5px',
//               cursor: 'pointer',
//               fontSize: '16px',
//               marginTop: '20px'
//             }}
//           >
//             Generate ESG Report
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default FormDataDisplay;