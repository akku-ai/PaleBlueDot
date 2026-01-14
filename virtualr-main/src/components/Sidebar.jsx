import { Menu, X } from "lucide-react";
import React, { useState } from "react";

function Sidebar({ onTabClick, currentStep, expandedTab, setExpandedTab }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleSubTabs = (tab) => {
    setExpandedTab((prevTab) => (prevTab === tab ? null : tab));
  };

  const getActiveMainCategory = () => {
    if (currentStep >= 2 && currentStep <= 4) return "materiality";
    if (currentStep >= 5 && currentStep <= 8) return "environment";
    if (currentStep >= 9 && currentStep <= 12) return "social";
    if (currentStep >= 13 && currentStep <= 16) return "governance";
    if (currentStep >= 17 && currentStep <= 18) return "goals";
    return null;
  };

  const activeMainCategory = getActiveMainCategory();

  const handleTabClick = (step, category = null) => {
    if (category) {
      toggleSubTabs(category);
    }
    onTabClick(step);
     setIsMobileMenuOpen(false); //  Close mobile menu after selection
  };

  const handleMobileClose = () => {
    setIsMobileMenuOpen(false);
  };

  const sidebarContent = (
    <ul className="mt-2 space-y-2">
       <li
        onClick={() => handleTabClick(0)}
        className={`cursor-pointer p-4 font-semibold text-lg  relative top-0 ${
          currentStep === 0 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
        } rounded-md shadow-md transition duration-200 py-6`}
      >
       Your Journey
      </li>
      {/* Account */}
      <li
        onClick={() => handleTabClick(1)}
        className={`cursor-pointer p-4 font-semibold text-lg ${
          currentStep === 1 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
        } rounded-md shadow-md transition duration-200`}
      >
        Account
      </li>

      {/* Materiality Assessment */}
      <li
        onClick={(e) => {
          e.stopPropagation();
          handleTabClick(2, "materiality");
        }}
        className={`cursor-pointer p-4 font-semibold text-lg ${
          activeMainCategory === "materiality" ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
        } rounded-md shadow-md transition duration-200`}
      >
        Materiality Assessment
      </li>
      {expandedTab === "materiality" && (
        <ul className="ml-4 mt-2 space-y-2">
          <li
            onClick={() => handleTabClick(2)}
            className={`cursor-pointer p-3 ${
              currentStep === 2 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Environmental Assessment
          </li>
          <li
            onClick={() => handleTabClick(3)}
            className={`cursor-pointer p-3 ${
              currentStep === 3 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Social Assessment
          </li>
          <li
            onClick={() => handleTabClick(4)}
            className={`cursor-pointer p-3 ${
              currentStep === 4 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Governance Assessment
          </li>
        </ul>
      )}

      {/* Environment */}
      <li
        onClick={(e) => {
          e.stopPropagation();
          handleTabClick(5, "environment");
        }}
        className={`cursor-pointer p-4 font-semibold text-lg ${
          activeMainCategory === "environment" ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
        } rounded-md shadow-md transition duration-200`}
      >
        Environment
      </li>
      {expandedTab === "environment" && (
        <ul className="ml-4 mt-2 space-y-2">
          <li
            onClick={() => handleTabClick(5)}
            className={`cursor-pointer p-3 ${
              currentStep === 5 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Scope 1
          </li>
          <li
            onClick={() => handleTabClick(6)}
            className={`cursor-pointer p-3 ${
              currentStep === 6 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Scope 2
          </li>
          <li
            onClick={() => handleTabClick(7)}
            className={`cursor-pointer p-3 ${
              currentStep === 7 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Scope 3
          </li>
          <li
            onClick={() => handleTabClick(8)}
            className={`cursor-pointer p-3 ${
              currentStep === 8 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Biodiversity
          </li>
        </ul>
      )}

      {/* Social */}
      <li
        onClick={(e) => {
          e.stopPropagation();
          handleTabClick(9, "social");
        }}
        className={`cursor-pointer p-4 font-semibold text-lg ${
          activeMainCategory === "social" ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
        } rounded-md shadow-md transition duration-200`}
      >
        Social
      </li>
      {expandedTab === "social" && (
        <ul className="ml-4 mt-2 space-y-2">
          <li
            onClick={() => handleTabClick(9)}
            className={`cursor-pointer p-3 ${
              currentStep === 9 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Employee Metrics
          </li>
          <li
            onClick={() => handleTabClick(10)}
            className={`cursor-pointer p-3 ${
              currentStep === 10 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Community Impact
          </li>
          <li
            onClick={() => handleTabClick(11)}
            className={`cursor-pointer p-3 ${
              currentStep === 11 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Customer & Supplier Metrics
          </li>
          <li
            onClick={() => handleTabClick(12)}
            className={`cursor-pointer p-3 ${
              currentStep === 12 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Human Rights Compliance
          </li>
        </ul>
      )}

      {/* Governance */}
      <li
        onClick={(e) => {
          e.stopPropagation();
          handleTabClick(13, "governance");
        }}
        className={`cursor-pointer p-4 font-semibold text-lg ${
          activeMainCategory === "governance" ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
        } rounded-md shadow-md transition duration-200`}
      >
        Governance
      </li>
      {expandedTab === "governance" && (
        <ul className="ml-4 mt-2 space-y-2">
          <li
            onClick={() => handleTabClick(13)}
            className={`cursor-pointer p-3 ${
              currentStep === 13 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Regulatory Compliance
          </li>
          <li
            onClick={() => handleTabClick(14)}
            className={`cursor-pointer p-3 ${
              currentStep === 14 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Board Composition
          </li>
          <li
            onClick={() => handleTabClick(15)}
            className={`cursor-pointer p-3 ${
              currentStep === 15 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Executive Compensation
          </li>
          <li
            onClick={() => handleTabClick(16)}
            className={`cursor-pointer p-3 ${
              currentStep === 16 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Governance Policies
          </li>
        </ul>
      )}

      {/* Goals */}
      <li
        onClick={(e) => {
          e.stopPropagation();
          handleTabClick(17, "goals");
        }}
        className={`cursor-pointer p-4 font-semibold text-lg ${
          activeMainCategory === "goals" ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
        } rounded-md shadow-md transition duration-200`}
      >
        Goals
      </li>
      {expandedTab === "goals" && (
        <ul className="ml-4 mt-2 space-y-2">
          <li
            onClick={() => handleTabClick(17)}
            className={`cursor-pointer p-3 ${
              currentStep === 17 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Initial Target
          </li>
          <li
            onClick={() => handleTabClick(18)}
            className={`cursor-pointer p-3 ${
              currentStep === 18 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
            } rounded-md shadow-sm transition duration-200`}
          >
            Future Target
          </li>
        </ul>
      )}

      <li
        onClick={() => handleTabClick(19)}
        className={`cursor-pointer p-4 font-semibold text-lg ${
          currentStep === 19 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
        } rounded-md shadow-md transition duration-200`}
      >
        Review
      </li>
      <li
        onClick={() => handleTabClick(20)}
        className={`cursor-pointer p-4 font-semibold text-lg ${
          currentStep === 20 ? "bg-white text-[#003479]" : "bg-[#003479] text-white"
        } rounded-md shadow-md transition duration-200`}
      >
        Results
      </li>
    </ul>
  );

  return (
    <>
      {/* Mobile Menu Button - Only visible on small screens */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-20 left-4 z-40 p-2 bg-[#003479] text-white rounded-md "
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Container */}
      <div className="lg:block lg:w-80">
      <div
        className={`${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }  lg:translate-x-0 fixed p-4 top-16 lg:top-20 left-0 z-30 bg-[#00C2CB] text-white h-[calc(100vh-4rem)] lg:h-screen w-80 shadow-lg overflow-y-auto transition-transform duration-300 ease-in-out`}
      >
        {/* <div className="text-center py-5 font-bold bg-black text-3xl text-teal-50 border-b border-gray-700 rounded-md shadow-md transition duration-200">
          Your Journey
        </div> */}
        {sidebarContent}
        <div className="h-16"></div>
      </div>
      </div>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-20"
          onClick={handleMobileClose}
        />
      )}
    </>
  );
}

export default Sidebar;