import React from 'react'
import Header from "../components/Header"
import Priccing from "../components/Priccing"
import Button from "../components/Button"
import Footer from '../components/Footer'
function Pricing() {
  return (
    <div className='container mx-auto'>
      <Header/>
      <div className='flex items-center justify-between my-[100px]'>
        <h1 className='text-[48px]'>Our Pricings</h1>
        <p className='text-[18px] w-[748px] text-[#59595A]'>Welcome to SkillBridge's Pricing Plan page, where we offer two comprehensive options to cater to your needs: Free and Pro. We believe in providing flexible and affordable pricing options for our services. Whether you're an individual looking to enhance your skills or a business seeking professional development solutions, we have a plan that suits you. Explore our pricing options below and choose the one that best fits your requirements.</p>
      </div>
    <Priccing/>
    <Button/>
    <Footer/>
    </div>
  )
}

export default Pricing
