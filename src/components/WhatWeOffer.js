// import React from "react";

// const WhatWeOffer = () => {
//   return (
//     <section className="bg-blue-100 min-h-screen py-16 px-6 flex items-center">
//       <div className="max-w-5xl mx-auto">
//         {/* Section 1: What We Offer */}
//         <div className="mb-12">
//           <h2 className="text-3xl font-bold text-red-600 mb-4">What We Offer</h2>
//           <p className="text-gray-800 text-lg leading-relaxed">
//             Our core technology uses advanced deep learning models to
//             accurately recognize and convert handwriting from images into
//             editable, searchable text. From historical documents to everyday
//             writing, we support a wide range of handwriting styles, ensuring
//             reliability and ease of use.
//           </p>
//         </div>

//         {/* Section 2: Why Choose Us */}
//         <div className="mb-12">
//           <h2 className="text-3xl font-bold text-red-600 mb-4">Why Choose Us?</h2>
//           <ul className="list-disc pl-5 text-gray-800 text-lg space-y-4">
//             <li>
//               <strong>Accuracy:</strong> Our models are trained on vast amounts
//               of diverse handwriting samples, ensuring high recognition accuracy
//               across different writing styles.
//             </li>
//             <li>
//               <strong>Speed:</strong> Experience fast processing times, allowing
//               you to convert documents within seconds.
//             </li>
//             <li>
//               <strong>User-Friendly:</strong> Our platform is designed with
//               simplicity in mind, making it accessible to users of all
//               technical backgrounds.
//             </li>
//             <li>
//               <strong>Innovation:</strong> We continually update our recognition
//               algorithms to stay at the forefront of the latest AI and machine
//               learning developments.
//             </li>
//           </ul>
//         </div>

//         {/* Section 3: Join Us */}
//         <div>
//           <p className="text-gray-800 text-lg leading-relaxed">
//             <strong>Join Us on Our Journey</strong>
//             <br />
//             We're passionate about the potential of AI to transform the way we
//             interact with handwritten data. Join us as we continue to improve
//             and expand our services to better serve your needs.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WhatWeOffer;
import React from "react";

const WhatWeOffer = () => {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-blue-100 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section 1: What We Offer */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-extrabold text-blue-600 mb-6">
            What We Offer
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto">
            Our core technology uses advanced deep learning models to
            accurately recognize and convert handwriting from images into
            editable, searchable text. From historical documents to everyday
            writing, we support a wide range of handwriting styles, ensuring
            reliability and ease of use.
          </p>
        </div>

        {/* Section 2: Why Choose Us */}
        <div className="mb-12">
          <h2 className="text-4xl font-extrabold text-blue-600 text-center mb-6">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ul className="list-disc pl-5 text-gray-700 text-lg space-y-4">
              <li>
                <strong className="text-blue-800">Accuracy:</strong> Our models
                are trained on vast amounts of diverse handwriting samples,
                ensuring high recognition accuracy across different writing
                styles.
              </li>
              <li>
                <strong className="text-blue-800">Speed:</strong> Experience
                fast processing times, allowing you to convert documents within
                seconds.
              </li>
            </ul>
            <ul className="list-disc pl-5 text-gray-700 text-lg space-y-4">
              <li>
                <strong className="text-blue-800">User-Friendly:</strong> Our
                platform is designed with simplicity in mind, making it
                accessible to users of all technical backgrounds.
              </li>
              <li>
                <strong className="text-blue-800">Innovation:</strong> We
                continually update our recognition algorithms to stay at the
                forefront of the latest AI and machine learning developments.
              </li>
            </ul>
          </div>
        </div>

        {/* Section 3: Join Us */}
        <div className="text-center">
          <p className="text-gray-700 text-lg leading-relaxed max-w-4xl mx-auto">
            <strong className="text-blue-800 text-xl">
              Join Us on Our Journey
            </strong>
            <br />
            We're passionate about the potential of AI to transform the way we
            interact with handwritten data. Join us as we continue to improve
            and expand our services to better serve your needs.
          </p>
          <button className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhatWeOffer;

