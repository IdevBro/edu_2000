import React from 'react'
import Header from "../components/Header"
import Footer from '../components/Footer'
import Dizayn from "../components/Dizayn"
import img from "../assets/img.png"
function OpenCourses() {
  return (
    <div className='container mx-auto'>
      <Header/>
      <div className='flex items-center justify-between my-[100px]'>
        <h1 className='text-[48px] w-[748px ]'>UI/UX Design Course</h1>
        <p className='w-[748px] text-[18px] text-[#59595A]'>Welcome to our UI/UX Design course! This comprehensive program will equip you with the knowledge and skills to create exceptional user interfaces (UI) and enhance user experiences (UX). Dive into the world of design thinking, wireframing, prototyping, and usability testing. Below is an overview of the curriculum</p>
      </div>
      <div className='my-[50px]'>
        <img src={img} alt="" />
      </div>
     <div className='flex items-center justify-between flex-wrap my-[100px]'>
     <Dizayn title={"Introduction to UI/UX Design"} text={"Understanding UI/UX Design Principles"} tet={"Importance of User-Centered Design"} textt={"The Role of UI/UX Design in Product Development"} id={"1"}/>
     <Dizayn title={"User Research and Analysis"} text={"Conducting User Research and Interviews"} tet={"Analyzing User Needs and Behavior"} textt={"Creating User Personas and Scenarios"} id={"2"}/>
     <Dizayn title={"Wireframing and Prototyping"} text={"Introduction to Wireframing Tools and Techniques"} tet={"Creating Low-Fidelity Wireframes"} textt={"Prototyping and Interactive Mockups"} id={"3"}/>
     <Dizayn title={"Visual Design and Branding"} text={"Color Theory and Typography in UI Design"} tet={"Visual Hierarchy and Layout Design"} textt={"Creating a Strong Brand Identity"} id={"4"}/>
     <Dizayn title={"Usability Testing and Iteration"} text={"Usability Testing Methods and Techniques"} tet={"Analyzing Usability Test Results"} textt={"Iterating and Improving UX Designs"} id={"5"}/>
     </div>
    <Footer/>
    </div>
  )
}

export default OpenCourses
