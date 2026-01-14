import React, { useState, useEffect } from "react";

function Reports({ userEmail }) {
  const [savedReports, setSavedReports] = useState([]);

  const fetchSavedReports = async () => {
    try {
        // Use the environment variable for the base URL
    const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/saved-reports-all/${userEmail}`;
      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error("Failed to fetch saved reports");
      const data = await response.json();
      setSavedReports(data.reports || []);
    } catch (error) {
      console.error("Error fetching saved reports:", error);
    }
  };

  const downloadReport = async (fileId, type) => {
    try {
      const reportTypeEndpoint = type === "Lite" ? "Lite" : type === "Growth" ? "Growth" : "";
        // Use the environment variable for the base URL
    const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/retrieve-pdf${reportTypeEndpoint}/${fileId}`;
      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error("Failed to download report");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `ESG_Report_${fileId}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error downloading the report:", error);
    }
  };

  useEffect(() => {
    if (userEmail) fetchSavedReports();
  }, [userEmail]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-semibold mb-6">Saved ESG Reports</h2>
      {savedReports.length > 0 ? (
        <ul className="space-y-4">
          {savedReports.map((report, index) => (
            <li
              key={`${report.fileId}-${index}`}
              className="flex justify-between items-center bg-gray-100 p-4 rounded-lg"
            >
              <div>
                <span className="font-semibold">Type:</span> {report.type} Report
                <br />
                <span className="font-semibold">Report Date:</span> {new Date(report.createdAt).toLocaleDateString()}
              </div>
              <div className="flex gap-4">
                {/* View Button */}
                <button
                  className="bg-blue-500 text-white px-4 py-2 rounded"
                  onClick={() => {
                    let reportType = "";
                    if (report.type === "Lite") reportType = "Lite";
                    if (report.type === "Growth") reportType = "Growth";

                    window.open(
                      `${import.meta.env.VITE_API_BASE_URL}/retrieve-pdf${reportType ? reportType : ""}/${report.fileId}`,
                      "_blank"
                    );
                  }}
                >
                  View Report
                </button>
                {/* Download Button */}
                <button
                  className="bg-green-500 text-white px-4 py-2 rounded"
                  onClick={() => downloadReport(report.fileId, report.type)}
                >
                  Download Report
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p>No saved reports found.</p>
      )}
    </div>
  );
}

export default Reports;
