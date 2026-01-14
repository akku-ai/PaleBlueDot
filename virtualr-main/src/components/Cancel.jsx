import { useNavigate } from "react-router-dom";

const Cancel = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen  text-center p-6">
      <h2 className="text-2xl font-bold text-red-600">Payment Canceled</h2>
      <p className="text-lg text-gray-700 mt-2">
        Your payment was not completed. If this was a mistake, you can retry the payment.
      </p>

      <div className="mt-6 flex space-x-4">
        <button
          onClick={() => navigate("/lite")} // Redirect to the dashboard/home
          className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Go to Dashboard
        </button>

       
      </div>

      <p className="text-sm text-gray-500 mt-4">
        Need help? <a href="/contact" className="text-blue-500 underline">Contact Support</a>
      </p>
    </div>
  );
};

export default Cancel;
