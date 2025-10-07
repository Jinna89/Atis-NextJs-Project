import React from 'react'
import Hero from './component/Hero'
import Stats from './component/Stats'
import Work from './component/Work'
import FeaturedProject from './component/FeaturedProject'
import Contact from './component/Contact'
import Brands from './component/Brands'


const page = () => {


  return (
    <div>
      <Hero/>
      <Stats/>
      <Work/>
      <FeaturedProject/>
      <Contact/>
      <Brands/>
    </div>
  )
}

export default page