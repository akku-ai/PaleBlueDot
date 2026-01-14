// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom"; // Import useNavigate for navigation

// function BasicProductForm() {
//   const [form, setForm] = useState({});
//   const [users, setUsers] = useState([]);
//   const navigate = useNavigate(); // Initialize useNavigate

//   const handleForm = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const response = await fetch("http://localhost:8080/demo", {
//       method: "POST",
//       body: JSON.stringify(form),
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });
//     const data = await response.json();
//     console.log(data);

//     // Navigate to the new page and pass the form data as state
//     navigate("/form-data", { state: { data: form } });
//   };

//   const getUsers = async () => {
//     const response = await fetch("http://localhost:8080/demo", {
//       method: "GET",
//     });
//     const data = await response.json();
//     setUsers(data);
//   };

//   useEffect(() => {
//     getUsers();
//   }, []);

//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <div className="form-group">
//           <input
//             type="text"
//             name="industryName"
//             className="form-input"
//             placeholder="Industry Name"
//             onChange={handleForm}
//           />
//           <input
//             type="email"
//             name="industryEmail"
//             className="form-input"
//             placeholder="Industry Email"
//             onChange={handleForm}
//           />
//         </div>

//         <div className="form-group">
//           <input
//             type="text"
//             name="industryType"
//             className="form-input"
//             placeholder="Industry Type"
//             onChange={handleForm}
//           />
//           <input
//             type="text"
//             name="industryContact"
//             className="form-input"
//             placeholder="Industry Contact"
//             onChange={handleForm}
//           />
//         </div>

//         <div className="form-group">
//           <input
//             type="text"
//             name="industrySize"
//             className="form-input"
//             placeholder="Industry Size"
//             onChange={handleForm}
//           />
//           <textarea
//             name="chemicalsUsed"
//             className="form-input"
//             placeholder="Chemicals Used"
//             onChange={handleForm}
//           ></textarea>
//         </div>

//         <div className="form-group">
//           <input
//             type="text"
//             name="industryLocation"
//             className="form-input"
//             placeholder="Industry Location"
//             onChange={handleForm}
//           />
//         </div>

//         <button type="submit" className="form-submit-btn">
//           Submit
//         </button>
//       </form>
     
//     </div>
//   );
// }

// export default BasicProductForm;
