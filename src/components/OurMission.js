// import React from "react";

// const OurMission = () => {
//   return (
//     <section className="bg-blue-500 text-white py-16 px-6 min-h-screen flex items-center">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
//         {/* Text Section */}
//         <div>
//           <h2 className="text-4xl font-bold mb-4 text-white">Our Mission</h2>
//           <p className="text-lg leading-relaxed text-black">
//             At Handwritten Recognition, we aim to bridge the gap between
//             handwritten and digital information. Whether you're a student
//             digitizing notes, a professional streamlining document processing,
//             or a business automating data entry, our solution is designed to
//             make the process effortless and efficient.
//           </p>
//         </div>

//         {/* Image Section */}
//         <div className="flex justify-center">
//           <img
//             src="your-image-path.png" // Replace with your image path
//             alt="Python Project - Handwritten Digit Recognition"
//             className="rounded-lg shadow-lg max-w-full h-auto"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default OurMission;

import React from "react";

const OurMission = () => {
  return (
    <section className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        {/* Text Section */}
        <div className="space-y-6">
          <h2 className="text-5xl font-extrabold mb-4 text-white">
            Our Mission
          </h2>
          <p className="text-lg leading-relaxed text-gray-100">
            At Handwritten Recognition, we aim to bridge the gap between
            handwritten and digital information. Whether you're a student
            digitizing notes, a professional streamlining document processing,
            or a business automating data entry, our solution is designed to
            make the process effortless and efficient.
          </p>
          <button className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow-md hover:bg-gray-100 transition">
            Learn More
          </button>
        </div>

        {/* Image Section */}
        <div className="flex justify-center">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLfpYn4vVne26mw23idk0BBcPLH-CaW8ZhKQ&s"
            alt="Handwritten to Digital Transformation"
            className="rounded-lg shadow-lg max-w-full h-auto transition transform hover:scale-105 duration-300"
          />
        </div>
      </div>
    </section>
  );
};

export default OurMission;
