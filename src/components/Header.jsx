import React from "react";
import Logo from "../assets/logo.svg"; 
const Navbar = () => {
  return (
    <div className="container mx-auto px-4">
      
      <div className="bg-[#FF9500] text-center rounded-[8px] py-[14px] my-[20px]">
        <p className="text-white font-medium">
          Free Courses 🌟 Sale Ends Soon, Get It Now
        </p>
      </div>

      
      <div className="flex items-center justify-between">
        
        <div className="flex items-center gap-[40px]">
          <img src={Logo} alt="Logo"  />

          <ul className="flex items-center gap-[26px] text-[16px] font-medium text-[#262626]">
            <li>
              <a href="#" className="hover:text-[#FF9500] transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#FF9500] transition">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#FF9500] transition">
                Courses
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#FF9500] transition">
                Pricing
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#FF9500] transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        
        <div className="flex items-center gap-[20px]">
          <button className="text-[#262626] font-medium">Sign Up</button>
          <button className="bg-[#FF9500] py-[12px] px-[30px] text-white rounded-[8px] font-medium hover:bg-[#e68500] transition">
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
