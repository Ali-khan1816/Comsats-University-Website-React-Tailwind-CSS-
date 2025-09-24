import React from 'react'
import gallery_1 from '../assets/gallery-1.png'
import gallery_2 from '../assets/gallery-2.png'
import gallery_3 from '../assets/gallery-3.png'
import gallery_4 from '../assets/gallery-4.png'

const Campus = () => {
  return (
    <div className='items-center justify-center'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-15'>
            <img className='w-full h-70 rounded-2xl transition-transform duration-150  hover:scale-105 ' src={gallery_1} alt='Gallery-picture'/>
            <img className='w-full h-70 rounded-2xl transition-transform duration-150  hover:scale-105 ' src={gallery_2} alt='Gallery-picture'/>
            <img className='w-full h-70 rounded-2xl transition-transform duration-150  hover:scale-105 ' src={gallery_3} alt='Gallery-picture'/>
            <img className='w-full h-70 rounded-2xl transition-transform duration-150  hover:scale-105 ' src={gallery_4} alt='Gallery-picture'/>
        </div>
         <button className="rounded-full h-10 sm:text-2xl lg:text-2xl lg:px-10   px-6 bg-gray-800 text-white  justify-center items-center mt-10 sm:mt-16 lg:mt-20 mb-20 block mx-auto hover:bg-gray-600 hover:font-bold" >See More Here →</button>
    </div>
  )
}

export default Campus
