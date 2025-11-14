import React from "react";
import logo from "../assets/logo.svg"
import email from "../assets/email.svg"
import facebook from "../assets/facebook.svg"
import twiter from "../assets/twiter.svg"
import inn from "../assets//in.svg"

export default function Footer() {
  return (
 <div>
     <footer className="bg-white border-t border-gray-200 py-12 my-[100px]">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        
        <div>
          
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="" />
            <h2 className="font-semibold text-lg text-gray-800">Skillbridge</h2>
          </div>

          
          <div className="space-y-3 text-gray-600 text-sm">
              <img src={email} alt="" />
              <p>hello@skillbridge.com</p>
          </div>
        </div>

        

        

        
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Home</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li>Benefits</li>
            <li>Our Courses</li>
            <li>Our Testimonials</li>
            <li>Our FAQ</li>
          </ul>
        </div>

        
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">About Us</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li>Company</li>
            <li>Achievements</li>
            <li>Our Goals</li>
          </ul>
        </div>

       
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Social Profiles</h3>
          <div className="flex gap-3">
            
              <img src={facebook} alt="" />
            
              <img src={twiter} alt="" />
           
              <img src={inn} alt="" />

          </div>
        </div>
      </div>

      
      <div className="border-t border-gray-200 mt-10 pt-6 text-center text-gray-500 text-sm">
        © 2023 Skillbridge. All rights reserved.
      </div>
    </footer>
 </div>
  );
}
