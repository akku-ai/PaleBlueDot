import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Add this line
import signup from "../assets/signup.jpg";


function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [users, setUsers] = useState([]);
  const navigate = useNavigate(); // Initialize useNavigate

  //This is commonly used in forms to handle user input dynamically.
  const handleForm = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/register`;
    const response = await fetch(apiUrl, {
      method: "POST",
      body: JSON.stringify(form),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    if (response.status === 401) {
      alert(data.message); // This will show "Email already exists"
      return;
    }
    // console.log(data);

    // Navigate to a different page after successful registration
    navigate("/login", { state: { data: form } });
  };

  const getUsers = async () => {
    const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/register`;
    const response = await fetch(apiUrl, {
      method: "GET",
    });
    const data = await response.json();
    setUsers(data);
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="md:h-[700px] 2xl:h-[768px] bg-[#003479] flex flex-col md:flex-row items-center justify-center p-4 py-8">
      {/* Left Section - Image */}
      <div className="w-full md:w-1/2 flex justify-center items-center mb-8 md:mb-0">
        <img
          src={signup} // Replace with your image path
          alt="Signup"
          className="w-4/5 sm:w-3/5 md:w-[65%] max-w-[500px] h-auto object-contain"
        />
      </div>
  
      {/* Right Section - Form */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center space-y-4 md:pr-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl text-white font-bold text-center pb-2">
          Sign Up Today
        </h2>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col space-y-6 items-center w-full max-w-sm sm:max-w-md"
        >
          {/* Name Input */}
          <input
            type="text"
            name="name"
            id="name"
            className="w-full p-3 border border-gray-300 bg-white text-gray-700 rounded"
            value={form.name}
            onChange={handleForm}
            placeholder="Enter your name"
            required
          />
          {/* Email Input */}
          <input
            type="email"
            name="email"
            id="email"
            className="w-full p-3 border border-gray-300 bg-white text-gray-700 rounded"
            value={form.email}
            onChange={handleForm}
            placeholder="Enter your email"
            autoComplete="email"
            required
          />
          {/* Password Input */}
          <input
            type="password"
            name="password"
            id="password"
            className="w-full p-3 border border-gray-300 bg-white text-gray-700 rounded"
            value={form.password}
            onChange={handleForm}
            placeholder="Enter your password"
            autoComplete="new-password"
            required
          />
          {/* Confirm Password Input */}
          <input
            type="password"
            name="confirmPassword"
            id="confirmPassword"
            className="w-full p-3 border border-gray-300 bg-white text-gray-700 rounded"
            value={form.confirmPassword}
            onChange={handleForm}
            placeholder="Confirm your password"
            autoComplete="new-password"
            required
          />
          {/* Submit Button */}
          <button
            type="submit"
            className="w-full sm:w-3/4 md:w-1/2 bg-[#00C2CB] text-white py-2 px-16 rounded-3xl font-bold hover:scale-105 transition-transform"
          >
            SIGN UP
          </button>
        </form>
      </div>
    </div>
  );
  
}

export default Signup;