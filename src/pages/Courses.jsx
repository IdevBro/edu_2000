import React from 'react'
import Bilmiman from '../components/Bilmiman'
import Footer from '../components/Footer'
import Header from '../components/Header'
function Courses() {
  return (
    <div>
       <div className="container mx-auto"> 
       <Header/>   
      <div className='flex items-center justify-between my-[50px]'>
      <h1 className="w-[748px] text-[48px]">Online Courses on Design and Development</h1>
      
      <p className="w-[748px] text-[18px] text-[#59595A]">Welcome to our online course page, where you can enhance your skills in design and development. Choose from our carefully curated selection of 10 courses designed to provide you with comprehensive knowledge and practical experience. Explore the courses below and find the perfect fit for your learning journey.</p>
      </div>
     <Bilmiman title={"Web Design Fundamentals"} text={"Learn the fundamentals of web design, including HTML, CSS, and responsive design principles. Develop the skills to create visually appealing and user-friendly websites."} week={"4 weeks"} ur={"Beginner"}/>
     <Bilmiman title={"UI/UX Design"} text={"Master the art of creating intuitive user interfaces (UI) and enhancing user experiences (UX). Learn design principles, wireframing, prototyping, and usability testing techniques."} week={"6 weeks"} ur={"Intermediate"}/>
     <Bilmiman title={"Mobile App Development"} text={"Dive into the world of mobile app development. Learn to build native iOS and Android applications using industry-leading frameworks like Swift and Kotlin."} week={"8 weeks"} ur={"Intermediate"}/>
     <Bilmiman title={"Graphic Design for Beginners"} text={"Discover the fundamentals of graphic design, including typography, color theory, layout design, and image manipulation techniques. Create visually stunning designs for print and digital media."} week={"10 weeks"} ur={"Beginner"}/>
     <Bilmiman title={"Front-End Web Development"} text={"Become proficient in front-end web development. Learn HTML, CSS, JavaScript, and popular frameworks like Bootstrap and React. Build interactive and responsive websites."} week={"10 weeks"} ur={"Intermediate"}/>
    <Footer/>
    
    </div>
    </div>
  )
}

export default Courses
