import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import login from "../assets/signup.jpg";

const Login = ({ setUserName, setUserEmail }) => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null); // Reset error on new submission

    try {
      const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/login`;
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });
  
      const data = await response.json();
  
      if (response.ok && data.user) {
        // Use user name from the basic user info in the response
        setUserName(data.user.name);
        setUserEmail(data.user.email);

          // Save user data in localStorage
          localStorage.setItem("userName", data.user.name);
          localStorage.setItem("userEmail", data.user.email);
     
          navigate("/services");
        
      } else {
        setError(data.message || "Invalid email or password");
      }
    } catch (err) {
      console.error("Error during login:", err);
      setError("An error occurred during login.");
    }
  };

  const handleSignupNavigation = () => {
    navigate("/signup");
  };

  return (
    <div className="md:h-[700px] 2xl:h-[768px] bg-[#00C2CB] flex flex-col md:flex-row items-center justify-center p-4 py-8">
      {/* Image Section */}
      <div className="w-full md:w-1/2 flex justify-center items-center mb-6 md:mb-0">
        <img
          src={login} // Replace with your image path
          alt="Signup"
          className="w-4/5 sm:w-3/5 md:w-[65%] max-w-[500px] h-auto object-contain"
        />
      </div>
  
      {/* Login Form Section */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-start space-y-4 md:pr-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-wide text-white font-bold text-center">
          Login
        </h2>
  
        <form
          onSubmit={handleSubmit}
          className="flex flex-col space-y-6 items-center w-full max-w-sm sm:max-w-md"
        >
          {/* Email Input */}
          <input
            type="email"
            name="email"
            id="email"
            className="w-full p-3 border border-gray-300 rounded bg-white text-gray-700"
            value={credentials.email}
            onChange={handleChange}
            placeholder="Enter your email"
            autoComplete="email"
            required
          />
  
          {/* Password Input */}
          <input
            type="password"
            name="password"
            id="password"
            className="w-full p-3 border border-gray-300 rounded bg-white text-gray-700"
            value={credentials.password}
            onChange={handleChange}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />
  
          {/* Error Message */}
          {error && <p className="text-red-500 text-sm">{error}</p>}
  
          {/* Login Button */}
          <button
            type="submit"
            className="w-full sm:w-3/4 md:w-1/2 bg-[#003479] text-white p-2 rounded-3xl font-bold transition-transform transform hover:scale-105"
          >
            LOGIN
          </button>
        </form>
  
        {/* Signup Redirect */}
        <p className="mt-4 text-white text-sm sm:text-base">
          Not registered?{" "}
          <button
            className="text-blue-900 underline"
            onClick={handleSignupNavigation}
          >
            Sign Up here
          </button>
        </p>
      </div>
    </div>
  );
  
};

export default Login;