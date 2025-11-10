// import React, { useState } from "react";
// import axios from "axios";

// const SignupPage = () => {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [successMessage, setSuccessMessage] = useState("");

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!formData.fullName.trim()) newErrors.fullName = "Full name is required.";
//     if (!formData.email.trim()) {
//       newErrors.email = "Email is required.";
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = "Enter a valid email.";
//     }
//     if (!formData.password.trim()) newErrors.password = "Password is required.";
//     else if (formData.password.length < 6)
//       newErrors.password = "Password must be at least 6 characters.";
//     if (!formData.confirmPassword.trim())
//       newErrors.confirmPassword = "Confirm your password.";
//     else if (formData.password !== formData.confirmPassword)
//       newErrors.confirmPassword = "Passwords do not match.";
//     return newErrors;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const validationErrors = validate();
//     setErrors(validationErrors);

//     if (Object.keys(validationErrors).length === 0) {
//       try {
//         const response = await axios.post("http://localhost:5000/api/auth/signup", {
//           fullName: formData.fullName,
//           email: formData.email,
//           password: formData.password,
//         });

//         if (response.status === 201) {
//           setSuccessMessage("Signup successful! Please log in.");
//           setFormData({
//             fullName: "",
//             email: "",
//             password: "",
//             confirmPassword: "",
//           });
//         }
//       } catch (error) {
//         console.error(error);
//         setErrors({ server: error.response?.data?.message || "Server error" });
//       }
//     }
//   };

//   return (
//     <div className="bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center min-h-screen">
//       <div className="bg-blue-50 shadow-md rounded-lg overflow-hidden md:flex max-w-4xl w-full">
//         {/* Image Section */}
//         <div className="hidden md:block md:w-1/2">
//           <img
//             src="https://cdni.iconscout.com/illustration/premium/thumb/sign-up-illustration-download-in-svg-png-gif-file-formats--account-login-miscellaneous-pack-illustrations-5230178.png?f=webp"
//             alt="Signup"
//             className="object-cover h-full w-full"
//           />
//         </div>

//         {/* Signup Form Section */}
//         <div className="w-full md:w-1/2 p-8">
//           <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
//             Create an Account
//           </h2>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div>
//               <label className="block text-gray-600 mb-2">Full Name</label>
//               <input
//                 type="text"
//                 name="fullName"
//                 value={formData.fullName}
//                 onChange={handleChange}
//                 className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
//                   errors.fullName ? "border-red-500 focus:ring-red-500" : "focus:ring-blue-500"
//                 }`}
//               />
//               {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}
//             </div>
//             <div>
//               <label className="block text-gray-600 mb-2">Email</label>
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
//                   errors.email ? "border-red-500 focus:ring-red-500" : "focus:ring-blue-500"
//                 }`}
//               />
//               {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
//             </div>
//             <div>
//               <label className="block text-gray-600 mb-2">Password</label>
//               <input
//                 type="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
//                   errors.password ? "border-red-500 focus:ring-red-500" : "focus:ring-blue-500"
//                 }`}
//               />
//               {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
//             </div>
//             <div>
//               <label className="block text-gray-600 mb-2">Confirm Password</label>
//               <input
//                 type="password"
//                 name="confirmPassword"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
//                   errors.confirmPassword ? "border-red-500 focus:ring-red-500" : "focus:ring-blue-500"
//                 }`}
//               />
//               {errors.confirmPassword && (
//                 <p className="text-red-500 text-sm">{errors.confirmPassword}</p>
//               )}
//             </div>
//             {errors.server && <p className="text-red-500 text-sm">{errors.server}</p>}
//             {successMessage && <p className="text-green-500 text-sm">{successMessage}</p>}
//             <button
//               type="submit"
//               className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
//             >
//               Sign Up
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignupPage;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email.";
    }
    if (!formData.password.trim()) newErrors.password = "Password is required.";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters.";
    if (!formData.confirmPassword.trim())
      newErrors.confirmPassword = "Confirm your password.";
    else if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match.";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        const response = await axios.post("http://localhost:5000/api/auth/signup", {
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
        });

        if (response.status === 201) {
          toast.success("Signup successful! Redirecting to login...", {
            position: "top-right",
          });
          setTimeout(() => navigate("/login"), 2000); // Redirect after 2 seconds
        }
      } catch (error) {
        console.error(error);
        setErrors({ server: error.response?.data?.message || "Server error" });
      }
    }
  };

  return (
    <div className="bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center min-h-screen">
      <div className="bg-blue-50 shadow-md rounded-lg overflow-hidden md:flex max-w-4xl w-full">
        {/* Image Section */}
        <div className="hidden md:block md:w-1/2">
          <img
            src="https://cdni.iconscout.com/illustration/premium/thumb/sign-up-illustration-download-in-svg-png-gif-file-formats--account-login-miscellaneous-pack-illustrations-5230178.png?f=webp"
            alt="Signup"
            className="object-cover h-full w-full"
          />
        </div>

        {/* Signup Form Section */}
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
            Create an Account
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-600 mb-2">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                  errors.fullName ? "border-red-500 focus:ring-red-500" : "focus:ring-blue-500"
                }`}
              />
              {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}
            </div>
            <div>
              <label className="block text-gray-600 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                  errors.email ? "border-red-500 focus:ring-red-500" : "focus:ring-blue-500"
                }`}
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-gray-600 mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                  errors.password ? "border-red-500 focus:ring-red-500" : "focus:ring-blue-500"
                }`}
              />
              {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
            </div>
            <div>
              <label className="block text-gray-600 mb-2">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                  errors.confirmPassword ? "border-red-500 focus:ring-red-500" : "focus:ring-blue-500"
                }`}
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm">{errors.confirmPassword}</p>
              )}
            </div>
            {errors.server && <p className="text-red-500 text-sm">{errors.server}</p>}
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default SignupPage;

