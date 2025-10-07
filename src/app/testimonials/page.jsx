import React from 'react'
import Contacts from '../component/Contact'
import Work from '../component/Work'
import Testimonial from '../component/Testimonial'

export const page = () => {
  return (
    <div>
      <Testimonial/>
      <Work/>
      <Contacts/>
    </div>
  )
}


export default page