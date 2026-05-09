import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../customhooks/useTheme";
import { useAuth } from "../../customhooks/useAuth";
import { FaSun } from "react-icons/fa";
import { MdDarkMode } from "react-icons/md";

const Navbar = () => {
  const { toggleTheme, theme } = useTheme();
  const {isLoggedIn,activeUser}=useAuth()
  console.log(isLoggedIn)
  // const handleInput = (e) => {
  //   const { value } = e.target;
  //   toggleTheme();
  // };
  return (
    <nav className="bg-[#2C6496] shadow-md sticky top-0 z-50 dark:bg-black dark:text-white dark:border-gray-600 dark:border-b-2">
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-indigo-600">
          <Link to="/">
            <div className=" px-5 py-3">
        <h2 className="flex items-baseline text-3xl sm:text-3xl font-extrabold tracking-tight">
        
        
         <span className="text-white ">
           Ree
        </span>

        
         <span className="text-white -mr-1 ">
           l
         </span>

         
         <span className="text-orange-500">
           Baazi
         </span>
       </h2>
     </div>
          </Link>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium text-white">
          <li className="hover:text-orange-500 hover:underline-offset-4 hover:underline decoration-white cursor-pointer">Home</li>
          <li className="hover:text-orange-500 hover:underline-offset-4 hover:underline decoration-white cursor-pointer">Features</li>
          <li className="hover:text-orange-500 hover:underline-offset-4 hover:underline decoration-white cursor-pointer">Pricing</li>
          <li className="hover:text-orange-500 hover:underline-offset-4 hover:underline decoration-white cursor-pointer">Contact</li>
        </ul>

        {/* Buttons */}
        <div className="hidden md:flex gap-4">
          {
            !isLoggedIn ? <button className="px-4 py-2  bg-white text-orange-500 font-bold text-[15px] rounded-lg hover:bg-orange-500 hover:text-white">
            <Link to="/login">Login</Link>
          </button> : <div className="w-[42px] h-[42px] rounded-full bg-orange-500 font-bold dark:bg-orange-200 dark:text-orange-500 flex items-center justify-center text-white text-2xl">{activeUser?.fullname?.slice(0,1)}</div>
          }

          <div className="relative ">
            <button
          onClick={toggleTheme}
          className="px-3 py-2 text-xl text-white font-bold rounded-md bg-orange-500 hover:bg-white hover:text-orange-500"
        >
          {theme === "light" ? <FaSun /> :<MdDarkMode /> }
        </button>
            {/* <select
              value={theme}
              onChange={handleInput}
              className="appearance-none px-4 py-2 pr-10 rounded-xl bg-white/70 dark:bg-gray-900/60 backdrop-blur-xl text-gray-900 dark:text-gray-100 border border-white/30 dark:border-gray-700 shadow-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300">
              <option value="light">☀️ Light</option>
              <option value="dark">🌙 Dark</option>
            </select> */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;