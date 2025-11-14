import React from "react";

const CourseSection = ({ id, title, text, tet, textt }) => {
  return (
    <div className="bg-white p-10 rounded-2xl  max-w-3xl w-[783px]">
      
      <div className="flex items-start gap-5">
        <div>
          <h2 className="text-[20px] font-semibold text-gray-900">
          {title}
          </h2>

          
          <div className="mt-6 border border-gray-200 rounded-xl p-4 flex justify-between items-center hover:shadow-md transition">
            <div>
              <h3 className="text-gray-800 font-medium">
                {text}
              </h3>
              <p className="text-sm text-gray-500 mt-1">Lesson 01</p>
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              
              45 Minutes
            </div>
          </div>

          
          <div className="mt-3 border border-gray-200 rounded-xl p-4 flex justify-between items-center hover:shadow-md transition">
            <div>
              <h3 className="text-gray-800 font-medium">
                {tet}
              </h3>
              <p className="text-sm text-gray-500 mt-1">Lesson 02</p>
            </div>
            <div className="flex items-center gap-2 text-gray-500 font-medium text-sm  px-3 py-1 rounded-md">
              
              1 Hour
            </div>
          </div>

          
          <div className="mt-3 border border-gray-200 rounded-xl p-4 flex justify-between items-center hover:shadow-md transition">
            <div>
              <h3 className="text-gray-800 font-medium">
              {textt}
              </h3>
              <p className="text-sm text-gray-500 mt-1">Lesson 03</p>
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              
              45 Minutes
            </div>
          </div>
        </div>

        
        <div className="text-[56px] font-bold text-gray-800 leading-none">{id}</div>
      </div>
    </div>
  );
};

export default CourseSection;
