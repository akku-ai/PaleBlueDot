import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import myImg from "../assets/Picture12.png";
import { handleProductClick } from "../utils/navigation";

const Contact = ({userName}) => {
   const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/send-email`;
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (response.ok) {
        setStatus("Email sent successfully!");
        setFormData({ firstName: "", lastName: "", email: "", message: "" });
      } else {
        setStatus(result.error || "Failed to send email.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("An error occurred. Please try again.");
    }
  };
  return (
    <div className="relative">
      {/* Hero Section */}
      <div className="bg-[#003479] flex flex-col items-center justify-center p-4 xl:h-[700px] 2xl:h-[768px] px-4 md:px-8 lg:px-28">
        <h1 className="text-3xl md:text-4xl lg:text-6xl tracking-wide text-white font-extrabold pt-2 text-center">
          Ready To Make A Difference?
        </h1>
        <p className="pt-6 md:pt-12 text-base md:text-xl text-center text-white leading-relaxed pb-10 md:pb-20 max-w-6xl px-4 md:px-28">
          At Pale Blue Dot, we're committed to helping organisations achieve
          their sustainability goals. Whether you're looking to reduce your
          carbon footprint, seek guidance on ESG reporting, or explore our
          innovative tools and services, we are here to assist you every step of
          the way.
        </p>
        <button className="bg-[#00C2CB] text-white py-2 px-8 md:px-16 rounded-3xl uppercase font-bold"
            onClick={() => handleProductClick(navigate, userName, "/services", "target-section")}>
          Get started
        </button>
      </div>

      {/* Contact Form Section */}
      <div>
        <div className="pt-12 md:pt-24 pb-10 md:pb-20 flex flex-col md:flex-row bg-[#00C2CB] min-h-[700px]">
          {/* Left Side */}
          <div className="p-4 md:p-10 w-full md:w-1/2 flex flex-col">
            <h1 className="text-3xl md:text-4xl font-sans font-bold mb-1 text-center md:text-left md:pl-28 pb-2 md:pb-4 text-white">
              Get in Touch 
            </h1>
            <p className="text-lg md:text-xl font-sans font-semibold text-center md:text-left md:pl-28 text-white  px-4 py-2 rounded-lg w-fit mx-auto md:mx-0">
      hello@palebluedot.world
    </p>
           
        
     
            <div className="flex justify-center w-full">
              <img
                src={myImg}
                alt="Profile picture"
                className="h-48 md:h-64 object-cover shadow-lg"
              />
            </div>
          </div>

          {/* Right Side */}
          <div className="w-full md:w-1/2 px-4 md:px-0">
          <p className="text-base md:text-lg mb-8 md:mb-16 pt-6 md:pt-10 font-semibold text-white text-center md:text-left">
              We'd love to hear from you! Fill out the form below to <br className="hidden md:block" />
              send us a message.
            </p>

      <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto md:w-3/4 md:mx-0">
        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="firstName"
              type="text"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
            />
          </div>
          <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="lastName"
              type="text"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3 mb-6 md:mb-0">
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="email"
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3 mb-6 md:mb-0">
            <textarea
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500 h-32"
              id="message"
              placeholder="Type your message here..."
              value={formData.message}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="flex justify-center ">
          <button
            className="bg-[#003479] text-white font-bold py-2 px-12 md:px-20 rounded-3xl hover:scale-105 transition-transform"
            type="submit"
          >
            SEND
          </button>
        </div>
      </form>
      {status && <p className="text-white mt-4">{status}</p>}
    </div>
        </div>

        {/* Map Section */}
        <div className="min-h-[700px] flex flex-col items-center justify-center bg-[#003479] py-8 md:py-0">
          <div >
            <h1 className="font-semibold pb-4 md:pb-8 text-3xl md:text-5xl text-white">Locate Us</h1>
          </div>
          <iframe
            className="mx-auto w-[90%] md:w-[80%] h-[300px] md:h-[450px]"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2300.4882429535046!2d-1.5854777999999998!3d54.788962299999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487e7d8d7f325e03%3A0x4994150e5636d9e0!2sDurham%20City%20Incubator!5e0!3m2!1sen!2sin!4v1729674954614!5m2!1sen!2sin"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;