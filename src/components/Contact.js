

// import React from "react";

// const ContactUs = () => {
//   return (
//     <div
//       className="min-h-screen flex items-center justify-center bg-cover bg-center"
//       style={{
//         backgroundImage: `url('/path-to-your-background-image.jpg')`, // Replace with the correct image path
//       }}
//     >
//       <div className="bg-black bg-opacity-60 p-6 sm:p-12 rounded-lg max-w-4xl w-full text-white flex flex-col sm:flex-row justify-between items-center">
//         {/* Contact Info Section */}
//         <div className="space-y-6 text-center sm:text-left sm:w-1/2">
//           <h1 className="text-3xl font-bold mb-2">Contact Us</h1>
          
//           <div>
//             <div className="flex items-center mb-4">
//               <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white text-black">
//                 <i className="fas fa-home"></i>
//               </div>
//               <div className="ml-4">
//                 <h2 className="font-bold text-blue-600">Address</h2>
//                 <p className="">4671 Sugar Camp Road, Owatonna, Minnesota, 55060</p>
//               </div>
//             </div>
//             <div className="flex items-center mb-4">
//               <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white text-black">
//                 <i className="fas fa-phone"></i>
//               </div>
//               <div className="ml-4">
//                 <h2 className="font-bold text-blue-600">Phone</h2>
//                 <p>571-457-2321</p>
//               </div>
//             </div>
//             <div className="flex items-center">
//               <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white text-black">
//                 <i className="fas fa-envelope"></i>
//               </div>
//               <div className="ml-4">
//                 <h2 className="font-bold text-blue-600">Email</h2>
//                 <p>ntamerrwael@mfano.ga</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Form Section */}
//         <div className="bg-white text-black p-6 sm:p-8 rounded-lg shadow-lg sm:w-1/2 w-full">
//           <h2 className="text-xl font-bold mb-4">Send Message</h2>
//           <form>
//             <div className="mb-4">
//               <input
//                 type="text"
//                 placeholder="Full Name"
//                 className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//             <div className="mb-4">
//               <input
//                 type="email"
//                 placeholder="Email"
//                 className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//             <div className="mb-4">
//               <textarea
//                 placeholder="Type your Message..."
//                 rows="4"
//                 className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//               ></textarea>
//             </div>
//             <button
//               type="submit"
//               className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-300"
//             >
//               Send
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ContactUs;

import React, { useState } from "react";
import axios from "axios";

const ContactUs = () => {
  // State for form fields
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  // State for form feedback
  const [status, setStatus] = useState("");


  const [responseMessage, setResponseMessage] = useState('');



    // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(""); // Reset status message

  //   try {
  //     // Send data to the backend
  //     const response = await axios.post("http://localhost:5001/api/contact/contact", formData);
  //     setStatus(response.data.message); // Success message from backend
  //     setFormData({ fullName: "", email: "", message: "" }); // Reset form fields
  //   } catch (error) {
  //     setStatus(error.response?.data?.error || "Something went wrong. Please try again.");
  //   }
  // };
  try {
    const token = localStorage.getItem('authToken'); // Assuming user logs in and token is stored

    const response = await axios.post(
        'http://localhost:5000/api/contact/contact',
        formData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    setResponseMessage(response.data.message);
} catch (error) {
    console.error(error);
    setResponseMessage(
        error.response?.data?.message || 'Submission failed'
    );
}
};

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url('/path-to-your-background-image.jpg')`, // Replace with the correct image path
      }}
    >
      <div className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-opacity-90 p-6 sm:p-12 rounded-lg max-w-6xl w-full text-white flex flex-col sm:flex-row justify-between items-center shadow-lg">
        {/* Contact Info Section */}
        <div className="space-y-8 text-center sm:text-left sm:w-1/2">
          <h1 className="text-4xl font-extrabold mb-4">
            Get in <span className="text-yellow-300">Touch</span>
          </h1>
          <p className="text-lg leading-relaxed">
            We're here to assist you! Feel free to reach out to us through any
            of the options below or send us a message. Let's connect and create
            something amazing together.
          </p>
        </div>

        {/* Form Section */}
        <div className="bg-white text-gray-800 p-6 sm:p-8 rounded-lg shadow-lg sm:w-1/2 w-full mt-8 sm:mt-0">
          <h2 className="text-2xl font-bold mb-6 text-center sm:text-left">
            Send Us a Message
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
            <div className="mb-4">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
            <div className="mb-4">
              <textarea
                name="message"
                placeholder="Your Message..."
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-blue-500 text-white py-2 px-4 rounded-md hover:bg-gradient-to-l hover:from-blue-500 hover:to-indigo-600 transition duration-300"
            >
              Send Message
            </button>
          </form>
          {status && (
            <p className="mt-4 text-center text-sm font-semibold text-yellow-300">
              {status}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactUs;


  