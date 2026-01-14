import React from "react";
import net from "../assets/net.png";
import gri from "../assets/gri.png";
import ghg from "../assets/ghg.png";
import iuk from "../assets/iuk.jpeg";

const Docs = () => {
  const documentations = [
    {
      title: "2024 Government Greenhouse Gas Conversion Factors for company reporting ",
      description: "Methodology Paper for Conversion factors Final Report",
      image: net,
      category: "Basics",
      pdfPath:
        "/pdfs/Government ghg conversion factors for company reporting_ Methodology paper.pdf",
    },
    {
      title: "Consolidated Set of the GRI Standards",
      description: "This document contains the complete set of GRI Sustainability Reporting Standards (GRI Standards). It includes the most recent versions of the Standards available as of 30 June 2022. ",
      image: gri,
      category: "Technical",
      pdfPath:
        "/pdfs/GRI-Standards-.pdf",
    },
    {
      title: "UK CHEM 2050 Sustainable Carbon Ambition for the UK Chemicals Industry",
      description: "Sustainable Carbon Ambition for the UK Chemicals Industry ",
      image: iuk,
      category: "Administration",
      pdfPath:
        "/pdfs/IUK-Sustainable-Carbon-Report.pdf",
    },
    {
      title: "The Greenhouse Gas Protocol",
      description: "A Corporate Accounting and Reporting Standard ",
      image: ghg,
      category: "Advanced",
      pdfPath:
        "/pdfs/GHC info and calculation.pdf",
    },
  ];

  return (
    <div className="bg-gray-200 min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Documentation & Resources
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about our platform, from getting started
            to advanced features
          </p>
        </div>

        <div className="space-y-8">
          {documentations.map((doc, index) => (
            <div
              key={index}
              className="bg-[#FFFFFF] rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex flex-col md:flex-row">
                {/* Image Section */}
                <div className="w-full md:w-1/3"> {/* Changed to w-full for mobile */}
          <div className="aspect-video md:aspect-square"> {/* Added aspect ratio container */}
            <img
              src={doc.image}
              alt={doc.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

                {/* Content Section */}
                <div className="md:w-2/3 p-6 md:p-8">
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
                        {doc.category}
                      </span>
                      <h2 className="mt-2 text-2xl font-bold text-gray-900">
                        {doc.title}
                      </h2>
                      <p className="mt-4 text-gray-600 leading-relaxed">
                        {doc.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center">
                      <a
                        href={doc.pdfPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-6 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition-colors duration-200"
                      >
                        Read More
                        <svg
                          className="ml-2 w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Docs;
