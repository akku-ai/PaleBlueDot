const fs = require('fs');
const { jsPDF } = require("jspdf");
const path = require("path");

/**
 * Generate ESG Report as a Buffer using jsPDF
 * @param {Object} companyData - Data about the company to be included in the PDF
 * @param {Array} chartImages - Array of base64-encoded chart images
 * @returns {Promise<Buffer>} - Resolves with the PDF Buffer
 */
async function generatePDFLite(companyData, chartImages = []) {
    return new Promise((resolve, reject) => {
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
               const L1 = fs.readFileSync(path.join(__dirname,"images/51.jpg"),{ encoding: "base64"});
               const L2 = fs.readFileSync(path.join(__dirname,"images/52.jpg"),{ encoding: "base64"});
               const L3 = fs.readFileSync(path.join(__dirname,"images/53.jpg"),{ encoding: "base64"});
               const L4 = fs.readFileSync(path.join(__dirname,"images/54.jpg"),{ encoding: "base64"});
               const L5 = fs.readFileSync(path.join(__dirname,"images/55.jpg"),{ encoding: "base64"});
               const L6 = fs.readFileSync(path.join(__dirname,"images/56.jpg"),{ encoding: "base64"});
               const L7 = fs.readFileSync(path.join(__dirname,"images/57.jpg"),{ encoding: "base64"});
               const L8 = fs.readFileSync(path.join(__dirname,"images/58.jpg"),{ encoding: "base64"});
               const L9 = fs.readFileSync(path.join(__dirname,"images/59.jpg"),{ encoding: "base64"});
               const L10 = fs.readFileSync(path.join(__dirname,"images/60.jpg"),{ encoding: "base64"});
               const L11 = fs.readFileSync(path.join(__dirname,"images/61.jpg"),{ encoding: "base64"});
               const L12 = fs.readFileSync(path.join(__dirname,"images/62.jpg"),{ encoding: "base64"});
               const L13 = fs.readFileSync(path.join(__dirname,"images/63.jpg"),{ encoding: "base64"});
               const L14 = fs.readFileSync(path.join(__dirname,"images/64.jpg"),{ encoding: "base64"});
               const L15 = fs.readFileSync(path.join(__dirname,"images/65.jpg"),{ encoding: "base64"});
               const L16 = fs.readFileSync(path.join(__dirname,"images/66.jpg"),{ encoding: "base64"});
               const L17 = fs.readFileSync(path.join(__dirname,"images/67.jpg"),{ encoding: "base64"});
               const L18 = fs.readFileSync(path.join(__dirname,"images/68.jpg"),{ encoding: "base64"});
               const L19 = fs.readFileSync(path.join(__dirname,"images/69.jpg"),{ encoding: "base64"});
               const L20 = fs.readFileSync(path.join(__dirname,"images/70.jpg"),{ encoding: "base64"});
               const L21 = fs.readFileSync(path.join(__dirname,"images/71.jpg"),{ encoding: "base64"});
               const L22 = fs.readFileSync(path.join(__dirname,"images/72.jpg"),{ encoding: "base64"});
               const L23 = fs.readFileSync(path.join(__dirname,"images/73.jpg"),{ encoding: "base64"});
               const L24 = fs.readFileSync(path.join(__dirname,"images/74.jpg"),{ encoding: "base64"});
               const L25 = fs.readFileSync(path.join(__dirname,"images/75.jpg"),{ encoding: "base64"});
               const L26 = fs.readFileSync(path.join(__dirname,"images/76.jpg"),{ encoding: "base64"});
               const L27 = fs.readFileSync(path.join(__dirname,"images/77.jpg"),{ encoding: "base64"});
               const L28 = fs.readFileSync(path.join(__dirname,"images/78.jpg"),{ encoding: "base64"});
                const D = fs.readFileSync(path.join(__dirname,"images/D.jpg"),{ encoding: "base64"});
            

           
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

      

            // Title Page
            doc.addImage(L1, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
            doc.setFontSize(18); // Set the font size to 18
       if (companyData.industryName1 && companyData.industryName1.trim() !== "") {
  // Centered position
  doc.text(`${companyData.industryName1}`, 37, 105);
}
         
         // Page 2
            doc.addPage();
            doc.addImage(L2, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
                  
          

   // Page 3 (L3)
doc.addPage();
doc.addImage(L3, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
doc.setFont("helvetica", "normal"); 
doc.setFontSize(11); // Set the font size to 18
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
 
const text = `${companyData.companyInfoLite || ""}`; // AI data
  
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





          

           

             // Page 6
             doc.addPage();
             doc.addImage(L6, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
            

              // Page 7
            doc.addPage();
            doc.addImage(L7, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
         
             // Page 8
             doc.addPage();
             doc.addImage(L8, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
         
              // Page 9
            doc.addPage();
            doc.addImage(L9, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole p
          
             // Page 10
             doc.addPage();
             doc.addImage(L10, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
            
         // Page 11
doc.addPage();
doc.addImage(L11, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page

doc.setFontSize(14); // Set font size
doc.setFont("helvetica", "normal");
doc.setFontSize(12);

let yPos = 90; // Initial Y position

// Only print the "For ... the following topics are important:" line if industryName1 exists
if (companyData.industryName1 && companyData.industryName1.trim() !== "") {
  doc.text(`For ${companyData.industryName1}, the following materiality topics are important:`, 34.5, yPos);
  yPos += 10;
}

// Environment Category and Subcategory
if (
  (companyData.environmentCategoryLite && companyData.environmentCategoryLite.trim() !== "") ||
  (companyData.environmentSubCategoryLite && companyData.environmentSubCategoryLite.trim() !== "")
) {
  if (companyData.environmentCategoryLite && companyData.environmentCategoryLite.trim() !== "") {
    doc.text(`• ${companyData.environmentCategoryLite}`, 34.5, yPos);
    yPos += 5;
  }
  if (companyData.environmentSubCategoryLite && companyData.environmentSubCategoryLite.trim() !== "") {
    doc.text(`   - ${companyData.environmentSubCategoryLite}`, 38.5, yPos + 5);
    yPos += 10;
  } else {
    yPos += 5;
  }
}

// Social Category and Subcategory
if (
  (companyData.socialCategoryLite && companyData.socialCategoryLite.trim() !== "") ||
  (companyData.socialSubCategoryLite && companyData.socialSubCategoryLite.trim() !== "")
) {
  if (companyData.socialCategoryLite && companyData.socialCategoryLite.trim() !== "") {
    doc.text(`• ${companyData.socialCategoryLite}`, 34.5, yPos);
    yPos += 5;
  }
  if (companyData.socialSubCategoryLite && companyData.socialSubCategoryLite.trim() !== "") {
    doc.text(`   - ${companyData.socialSubCategoryLite}`, 38.5, yPos + 5);
    yPos += 10;
  } else {
    yPos += 5;
  }
}

// Governance Category and Subcategory
if (
  (companyData.governanceCategoryLite && companyData.governanceCategoryLite.trim() !== "") ||
  (companyData.governanceSubCategoryLite && companyData.governanceSubCategoryLite.trim() !== "")
) {
  if (companyData.governanceCategoryLite && companyData.governanceCategoryLite.trim() !== "") {
   
    doc.text(`• ${companyData.governanceCategoryLite}`, 34.5, yPos);
    yPos += 5;
  }
  if (companyData.governanceSubCategoryLite && companyData.governanceSubCategoryLite.trim() !== "") {
    doc.text(`   - ${companyData.governanceSubCategoryLite}`, 38.5, yPos + 5);
    yPos += 10;
  } else {
    yPos += 5;
  }
}



           
            
              // Page 12
              doc.addPage();
              doc.addImage(L12, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
              
              // Define font settings
               if (companyData.environmentFootprintLite && companyData.environmentFootprintLite.trim() !== "") {
              doc.setFont("helvetica", "normal");
              doc.setFontSize(12);
              doc.text(`${companyData.industryName1 || "N/A"} Environmental Metrics`, 25, 160); // Heading
            
              // Environmental Footprint
              doc.setFontSize(12);
              doc.setFont("helvetica", "normal");
              doc.text("• Your company's carbon emission(Scope 1):", 20, 170); // Subheading
              doc.setFont("helvetica", "normal");
              doc.setFontSize(12);
               
             doc.text(
  companyData.environmentFootprintLite && !isNaN(companyData.environmentFootprintLite)
    ? `${Math.round(Number(companyData.environmentFootprintLite))}`
    : "N/A",
  28,
  180
);

              doc.text( ` ${companyData.typeLite || "N/A"}`, 33, 180);
                }
            
              
              
            

              // Page 13
            doc.addPage();
            doc.addImage(L13, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
             if (companyData.enterValue115 && companyData.enterValue115.trim() !== "") {
            doc.setFontSize(12);
            doc.setFont("helvetica", "normal");
            doc.text(`${companyData.industryName1 || "N/A"} Social Metrics`, 28, 145); // Heading
            
            // Social Footprint
            doc.setFontSize(12);
            doc.setFont("helvetica", "normal");
            doc.text("• Volunteering Hours:", 30, 160); // Subheading
            doc.setFont("helvetica", "normal");
            doc.setFontSize(14);
            doc.text(`${companyData.enterValue115 || "N/A"}`, 40, 170); // Indented value
            
             }

          

             // Page 14
             doc.addPage();
             doc.addImage(L14, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
              if (companyData.enterValue134 && companyData.enterValue134.trim() !== "") {
             doc.setFontSize(12);
             doc.setFont("helvetica", "normal");
             doc.text(`${companyData.industryName1 || "N/A"} Governance Metrics`, 28, 145); // Heading
             
             // Social Footprint
             doc.setFontSize(12);
             doc.setFont("helvetica", "normal");
             doc.text("• Average tenure of board members", 30, 160); // Subheading
             doc.setFont("helvetica", "normal");
             doc.setFontSize(14);
             doc.text(`${companyData.enterValue134 || "N/A"} Hours`, 40, 170); // Indented value
    
              }
            

              // Page 15
            doc.addPage();
            doc.addImage(L15, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
       

             // Page 16
             doc.addPage();
             doc.addImage(L16, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
      

             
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
              if (companyData.environmentCategoryLite && companyData.environmentCategoryLite.trim() !== ""
           && companyData.socialSubCategoryLite && companyData.socialSubCategoryLite.trim() !== "" ) {
             doc.setFont("helvetica", "normal"); // Set bold font for main headings
doc.setFontSize(12); // Set font size for headings
doc.text(`For ${companyData.industryName1 || "N/A"}, the following materiality topics are important:`, 28, 130);
doc.setFontSize(12); // Larger font for main heading
doc.text(`• ${companyData.environmentCategoryLite || "Environment"}`, 34.5, 140); // Main heading with bullet point
            
             doc.text(`• ${companyData.socialSubCategoryLite || "N/A"}`,34.5,150)
           }

              // Page 21: Table of Contents
            doc.addPage();
            doc.addImage(L21, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
          
             // Page 22
             doc.addPage();
             doc.addImage(L22, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page
          
        

              // Page 23
            doc.addPage();
            doc.addImage(L23, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole pag
      

               // Page 24
               doc.addPage();
               doc.addImage(L24, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole pag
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
  if (companyData.enterValue151 && companyData.enterValue151.trim() !== ""
           && companyData.enterValue152 && companyData.enterValue152.trim() !== "" ) {
doc.setFontSize(12);
doc.setFont("helvetica", "normal");
doc.text("Initial Goal:", 28, 205); // Subheading for initial goal
doc.text(`${companyData.industryName1 || "N/A"} aims to reduce carbon emissions by ${companyData.enterValue151 || "N/A"}% by ${companyData.enterValue152 || "N/A"}.`, 35, 215); // Initial goal details
           }

// Future Goal
  if (companyData.enterValue153 && companyData.enterValue153.trim() !== ""
           && companyData.enterValue154 && companyData.enterValue154.trim() !== "" ) {
doc.setFontSize(12);
doc.setFont("helvetica", "normal");
doc.text("Future Goal:", 28, 225); // Subheading for future goal
doc.text(`${companyData.industryName1 || "N/A"} aims to reduce carbon emissions by ${companyData.enterValue153 || "N/A"}% by ${companyData.enterValue154 || "N/A"}.`, 35, 235); // Future goal details
           }
        

           

              // Page 25
            doc.addPage();
            doc.addImage(L25, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole pag
         
             // Page 26
             doc.addPage();
             doc.addImage(L26, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page 
            

              // Page 27: 
            doc.addPage();
            doc.addImage(L27, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page     
     

               // Page 28: 
               doc.addPage();
               doc.addImage(L28, "JPEG", 0, 0, pageWidth, pageHeight); // Cover the whole page     
            

            // Convert PDF to Buffer
            const pdfArrayBuffer = doc.output("arraybuffer");
            const pdfBuffer = Buffer.from(pdfArrayBuffer);

            resolve(pdfBuffer); // Return the PDF as Buffer
        } catch (error) {
            reject(error);
        }
    });
}

module.exports = { generatePDFLite };

