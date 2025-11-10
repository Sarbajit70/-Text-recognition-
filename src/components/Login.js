




import React, { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post("http://localhost:5000/api/auth/login", formData);
      setLoading(false);

      // Example: Save token to localStorage
      localStorage.setItem("token", response.data.token);

      // Show a success toast
      toast.success("Login successful!");

      // Navigate to the next page (e.g., Image Extraction Page)
      setTimeout(() => {
        navigate("/ExtractImage");
      }, 2000); // Wait for the toast to show
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.message || "An error occurred. Please try again.");
      toast.error(err.response?.data?.message || "Login failed.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-pink-500 to-purple-500 ">
      <ToastContainer />
      <div className="flex flex-col md:flex-row gap-5 bg-gradient-to-r from-blue-50 via-blue-100 to-blue-200 shadow-lg rounded-lg overflow-hidden w-11/12 max-w-4xl mx-auto my-10">
        <div className="hidden md:block md:w-1/2">
          <img
            src="https://c7.alamy.com/comp/2R2DBJH/login-icon-and-internet-network-security-technology-businessperson-touching-to-sign-in-for-protecting-personal-data-with-virtual-screen-interfaces-c-2R2DBJH.jpg"
            alt="Login"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="w-full md:w-1/2 p-8 bg-white">
          <h2 className="text-3xl font-extrabold text-gray-800 text-center">Welcome Back!</h2>
          <p className="text-sm text-gray-600 text-center mb-6">
            Enter your credentials to access your account.
          </p>

          {error && <p className="text-red-500 text-center">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-gray-700 font-semibold mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold shadow-md hover:bg-blue-500 transition duration-300"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <a href="/signup" className="text-blue-600 font-semibold hover:underline">
                Sign up here
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
