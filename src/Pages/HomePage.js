// // import React from "react";

// const HomePage = () => {
//   return (
//     <div className="relative h-screen w-full ">
//       {/* Full-Image Background */}
//       <img
//         src="https://planet-ai.com/wp-content/uploads/2024/08/2024.08.06_HTR.jpg" // Replace with your image URL
//         alt="Homepage Background"
//         className="absolute top-0 left-0 h-full w-full object-cover"
//       />
      
//       {/* Overlay Content
//       <div className="relative z-10 flex h-full items-center justify-center bg-black bg-opacity-50">
//         <h1 className="text-4xl font-bold text-white md:text-6xl">
//           Welcome to Our Website
//         </h1>
//       </div> */}
//     </div>
//   );
// };

// export default HomePage;
// import React from "react";

// const HomePage = () => {
//   return (
//     <div className="relative h-screen w-full">
//       {/* Full-Image Background */}
//       <img
//         src="https://planet-ai.com/wp-content/uploads/2024/08/2024.08.06_HTR.jpg" // Replace with your image URL
//         alt="Homepage Background"
//         className="absolute top-0 left-0 h-full w-full object-cover"
//       />
      
//       {/* Overlay Content */}
//       <div className="relative z-10 flex h-full items-center justify-center bg-black bg-opacity-50">
//         <h1 className="text-4xl font-bold text-white md:text-6xl text-center">
//           Welcome to Our Website
//         </h1>
//       </div>
//     </div>
//   );
// };

// export default HomePage;

import Footeer from "../components/home/Footeer";
import HomePage from "../components/home/Home";

const HomePage=()=> {
    return (
      <div>
      

       <Home />

      <Footeer/>
     
        </div>
    );
  }
  
  export default HomePage;