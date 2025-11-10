 
// import {NavLink} from "react-router-dom"
// import React from 'react';



// const Navbar=()=>
// {
//     return (

    

//       <nav className="bg-[#202020]">
         
//         <ul className=" pt-2 flex flex-row items-center text-white gap-5 justify-evenly  rounded-md border-spacing-4">
//           <li>
//           <div className="">
//           <h1 className=" text-white place-items-start ">logo</h1>
//         </div>
//           </li>
//           <li className="hover:text-blue-400 transition-all duration-200 transition-property-easein ">
//             <NavLink to="/">Home
          
//             </NavLink>
//           </li>
          
//           <li  className="hover:text-blue-400 transition-all duration-200 transition-property-easein">
//             <NavLink to="/About">About</NavLink>
          
//           </li>
// <li  className="hover:text-blue-400 transition-all duration-200 transition-property-easein">

//             <NavLink to="/ExtractImage">Extract Image</NavLink>
         
//           </li>
         
//           <li  className="hover:text-blue-400 transition-all duration-200 transition-property-easein">
//             <NavLink to="/Contact"> Contact</NavLink>
         
//           </li>







//           <li  className="hover:text-blue-400 transition-all duration-200 transition-property-easein">
//             <NavLink to="/Login">login</NavLink>
           

//           </li>
//           <li  className="hover:text-blue-400 transition-all duration-200 transition-property-easein">
//             <NavLink to="/signup">Signup</NavLink>
          
//           </li>

//         </ul>
//       </nav>

       
//     );
// }
// export default Navbar;














import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-[#5928ed] text-white Fixed">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        {/* <div className="">
          <img src="https://static.vecteezy.com/system/resources/previews/009/030/497/non_2x/htr-logo-htr-letter-htr-letter-logo-design-initials-htr-logo-linked-with-circle-and-uppercase-monogram-logo-htr-typography-for-technology-business-and-real-estate-brand-vector.jpg" alt="logo"></img>
        </div> */}
 <div className="flex items-center">
      <img
        src="https://static.vecteezy.com/system/resources/previews/009/030/497/non_2x/htr-logo-htr-letter-htr-letter-logo-design-initials-htr-logo-linked-with-circle-and-uppercase-monogram-logo-htr-typography-for-technology-business-and-real-estate-brand-vector.jpg"
        alt="logo"
        className=" h-10 w-auto w-[85px] rounded-2xl  "
      />
    
    </div>
        {/* Hamburger Button */}
        <button
          onClick={toggleMenu}
          className="lg:hidden focus:outline-none text-white"
          aria-label="Toggle menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8">
          <li>
            <NavLink
              to="/"
              className="hover:text-blue-400 transition duration-200 ease-in-out"
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/About"
              className="hover:text-blue-400 transition duration-200 ease-in-out"
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/ExtractImage"
              className="hover:text-blue-400 transition duration-200 ease-in-out"
            >
              Extract Image
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/Contact"
              className="hover:text-blue-400 transition duration-200 ease-in-out"
            >
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/Login"
              className="hover:text-blue-400 transition duration-200 ease-in-out"
            >
              Login
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/Signup"
              className="hover:text-blue-400 transition duration-200 ease-in-out"
            >
              Signup
            </NavLink>
          </li>
        </ul>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <ul className="absolute top-16 left-0 w-full bg-[#202020] text-center flex flex-col gap-4 p-4 lg:hidden">
            <li>
              <NavLink
                to="/"
                className="hover:text-blue-400 transition duration-200 ease-in-out"
                onClick={toggleMenu}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/About"
                className="hover:text-blue-400 transition duration-200 ease-in-out"
                onClick={toggleMenu}
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/ExtractImage"
                className="hover:text-blue-400 transition duration-200 ease-in-out"
                onClick={toggleMenu}
              >
                Extract Image
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/Contact"
                className="hover:text-blue-400 transition duration-200 ease-in-out"
                onClick={toggleMenu}
              >
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/Login"
                className="hover:text-blue-400 transition duration-200 ease-in-out"
                onClick={toggleMenu}
              >
                Login
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/Signup"
                className="hover:text-blue-400 transition duration-200 ease-in-out"
                onClick={toggleMenu}
              >
                Signup
              </NavLink>
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
};

export default Navbar;





