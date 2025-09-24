import React from 'react'

const Title = ({ id, subtitle, title }) => {
  return (
    <div id={id} className='px-4 sm:px-6 lg:px-12 text-center'>
      <p className='text-lg text-gray-600 sm:text-xl lg:text-2xl  justify-center text-center mt-16 sm:mt-20 lg:mt-25'>{subtitle}</p>
      <h1 className='text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-gray-800 font-bold justify-center text-center mt-3 mb-20'>{title}</h1>
    </div>
  )
}

export default Title
