import React from 'react'
import section from "../assets/section.png"
function Bilmiman({ title, text, week, ur }) {
  return (
    <div className=" bg-white rounded-2xl shadow-sm p-8 my-[100px]">
      
      <div className="flex justify-between items-start flex-wrap gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">
            {title}
          </h2>
          <p className="text-gray-500 max-w-2xl mt-2">
            {text}
          </p>
        </div>
        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
          View Course
        </button>
      </div>

     
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <img src={section} alt="" />
        <img src={section} alt="" />
        <img src={section} alt="" />    
      </div>

     
      <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
        <div className="flex gap-3">
          <span className="px-3 py-1 bg-gray-100 rounded-lg">{week}</span>
          <span className="px-3 py-1 bg-gray-100 rounded-lg">{ur}</span>
        </div>
        <p className="font-medium text-gray-600">By John Smith</p>
      </div>

     
      <div className=" p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Curriculum</h3>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 text-center">
          <h4 className='text-[50px]'>1</h4>
          <h4 className='text-[50px]'>2</h4>
          <h4 className='text-[50px]'>3</h4>
          <h4 className='text-[50px]'>4</h4>
          <h4 className='text-[50px]'>5</h4>
          <p>Introduction to HTML</p>
          <p>Styling with CSS</p>
          <p>Introduction to Responsive Design</p>
          <p>Design Principles for Web</p>
          <p>Building a Basic Website</p>
        </div>
      </div>
    </div>
  )
}

export default Bilmiman
