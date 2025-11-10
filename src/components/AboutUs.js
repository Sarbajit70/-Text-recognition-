
// // const AboutUs = () => {
// //     return (
// //       <div>
// //         <section className="bg-gradient-to-b from-blue-400 to-purple-400 text-white py-16 px-6  ">
// //       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
// //         {/* Text Section */}
// //         <div>
// //           <h2 className="text-4xl font-bold mb-4 text-black">ABOUT US</h2>
// //           <p className="text-lg leading-relaxed">
// //             Welcome to our Handwritten Recognition System! Our project focuses
// //             on transforming handwritten text into digital form using advanced
// //             machine learning algorithms. Handwriting recognition is crucial in
// //             today’s digital age, where converting physical text to electronic
// //             formats saves time, increases efficiency, and makes data more
// //             accessible.
// //           </p>
// //         </div>

// //         {/* Image Section */}
// //         <div className="flex justify-center">
// //           <img
// //             src="your-image-path.png" // Replace with your image path
// //             alt="Handwriting Recognition"
// //             className="rounded-lg shadow-lg max-w-full h-auto"
// //           />
// //         </div>
// //       </div>
// //       </div>
// //     </section>


     




// import React from "react";

// const AboutUs = () => {
//   return (
//     <section className="bg-gradient-to-b from-blue-400 to-purple-400 text-white min-h-screen py-16 px-6">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
//         {/* Text Section */}
//         <div>
//           <h2 className="text-4xl font-bold mb-4 text-black">ABOUT US</h2>
//           <p className="text-lg leading-relaxed">
//             Welcome to our Handwritten Recognition System! Our project focuses
//             on transforming handwritten text into digital form using advanced
//             machine learning algorithms. Handwriting recognition is crucial in
//             today’s digital age, where converting physical text to electronic
//             formats saves time, increases efficiency, and makes data more
//             accessible.
//           </p>
//         </div>

//         {/* Image Section */}
//         <div className="flex justify-center">
//           <img
//             src="your-image-path.png" // Replace with your image path
//             alt="Handwriting Recognition"
//             className="rounded-lg shadow-lg max-w-full h-auto"
//           />
//         </div>
//       </div>
//     </section>
//   );
// }

// export default AboutUs;



import React from "react";

const AboutUs = () => {
  return (
    <section className="bg-gradient-to-b from-blue-500 via-purple-500 to-indigo-600 text-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        {/* Text Section */}
        <div className="space-y-6">
          <h2 className="text-5xl font-extrabold mb-4 text-white leading-tight">
            ABOUT US
          </h2>
          <p className="text-lg leading-relaxed text-gray-100">
            Welcome to our Handwritten Recognition System! Our project focuses
            on transforming handwritten text into digital form using advanced
            machine learning algorithms. In today’s fast-paced digital world,
            handwriting recognition bridges the gap between physical and digital
            text, ensuring accessibility, efficiency, and scalability for your
            data.
          </p>
          <p className="text-lg leading-relaxed text-gray-100">
            Whether you're digitizing historical documents, managing notes, or
            streamlining workflows, our cutting-edge system ensures high
            accuracy and seamless integration for all your handwriting
            recognition needs.
          </p>
          <button className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-lg shadow-lg hover:bg-gray-100 transition">
            Learn More
          </button>
        </div>

        {/* Image Section */}
        <div className="flex justify-center">
          <img
            src="https://s3.eu-central-1.amazonaws.com/readcoop.cis.public-assets.prod/WP/uploads/2022/08/hwr.jpg"
            alt="Handwriting Recognition"
            className="rounded-lg shadow-xl max-w-full h-auto transition transform hover:scale-105 duration-300"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;




