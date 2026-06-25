import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='bg-blue-950 text-white pt-10 px-4 md:px-20 lg:px-32 w-full overflow-hidden'>
      <div className='flex container mx-auto flex-col md:flex-row justify-between items-start'>
      <div className='w-full md:w-1/3 mb-10 mt-0 md:mb-0'>
        <img src={assets.logo_dark} alt="" />
        <p className='text-white mt-2'>Reach out to us! Crafting Spaces, Building Legacies-Explore Our Portfolio  </p>
      </div>
      <div className='w-full md:w-1/5 mb-8 md:mb-0'>
        <h3 className='text-white text-lg font-bold mb-4'>Company</h3>
        <ul className='flex flex-col gap-2 text-white'>
            <a href="#Header" className='hover:text-blue-500'>Home</a>
            <a href="#About" className='hover:text-blue-500'>About</a>
            <a href="#Projects" className='hover:text-blue-500'>Projects</a>
            <a href="#Testimonials" className='hover:text-blue-500'>Testimonials</a>
        </ul>
      </div>
      <div className='w-full md:w-1/3'>
      <h3 className='text-white text-lg font-bold mb-4'>Subscribe our newsletter</h3>
    <p className='text-white mb-4 max-w-80'>The latest news, articles, and resources, sent to your inbox weekly.</p>
     
      </div>
       
      </div>


      <div>
         <p className='text-white mb-4 text-center w-full mt-10' >Copyright © , All rights Reserved - Estate</p>
      </div>
      </div>
    
  )
}

export default Footer
