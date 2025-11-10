import FeatureCard from "./FeaturesCard";

const Features=()=> {
    return (
      <div>
     <FeatureCard/>
      </div>
    );
  }
  
  export default Features;
// import React from "react";

// const Features = () => {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
//       <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 bg-white shadow-lg rounded-lg overflow-hidden">
//         {/* Left Section */}
//         <div className="p-6 space-y-4">
//           <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//             Convert handwritten and printed documents into digital text
//           </h1>
//           <p className="text-gray-600">
//             Transkribus uses AI-powered handwriting and text recognition
//             technology to decipher both handwritten historical documents and
//             printed texts.
//           </p>
//         </div>

//         {/* Right Section */}
//         <div className="relative">
//           <video
//             className="w-full h-full object-cover rounded-lg"
//             src="https://s3.eu-central-1.amazonaws.com/readcoop.cis.public-assets.prod/transkribus-recognition.mp4"
//             autoPlay
//             loop
//             muted
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Features;