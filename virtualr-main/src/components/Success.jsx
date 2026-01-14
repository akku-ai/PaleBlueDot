import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const Success = () => {
  const [searchParams] = useSearchParams();
  const reportType = searchParams.get("reportType");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const hasDownloaded = useRef(false);

  useEffect(() => {
    const downloadReport = async () => {
      if (hasDownloaded.current) return;
      hasDownloaded.current = true;

      try {
        // Determine endpoint, redirect path, and email field
        let downloadEndpoint = "";
        let redirectPath = "";
        let emailFieldName = "";

        if (reportType === "master") {
          downloadEndpoint = "/download-pdf";
          redirectPath = "/master";
          emailFieldName = "industryEmail";
        } else if (reportType === "growth") {
          downloadEndpoint = "/download-pdfGrowth";
          redirectPath = "/growth";
          emailFieldName = "industryEmail2";
        } else {
          downloadEndpoint = "/download-pdfLite";
          redirectPath = "/lite";
          emailFieldName = "industryEmail1";
        }

        // Get email from localStorage
        const userEmail = localStorage.getItem("userEmail");

        if (!userEmail) {
          throw new Error("User email not found. Cannot download report.");
        }

        // Delay before downloading
        setTimeout(async () => {
          const downloadResponse = await fetch(
            `${import.meta.env.VITE_API_BASE_URL}${downloadEndpoint}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ [emailFieldName]: userEmail }),
            }
          );

          if (!downloadResponse.ok) {
            throw new Error("Failed to download the PDF report");
          }

          const blob = await downloadResponse.blob();
          const url = window.URL.createObjectURL(blob);

          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", "ESG_Report.pdf");
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          setLoading(false);

          // Redirect after download
          setTimeout(() => navigate(redirectPath), 3000);
        }, 2000);
      } catch (error) {
        console.error("Error downloading report:", error);
        alert("Something went wrong. Please contact support.");
        navigate("/");
      }
    };

    downloadReport();
  }, [reportType, navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-xl font-bold">Preparing your report...</h2>
      {loading ? (
        <div className="flex flex-col items-center">
          <p>Please wait while we download the report.</p>
          <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin mt-4"></div>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <p>Redirecting...</p>
          <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin mt-4"></div>
        </div>
      )}
    </div>
  );
};

export default Success;
