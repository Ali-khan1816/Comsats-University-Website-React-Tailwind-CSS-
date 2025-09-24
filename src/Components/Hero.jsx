import React from 'react'
import hero1 from '../assets/hero1.jpg'

const Hero = () => {
  return (
    <div id='home' className="relative h-screen bg-cover bg-center" style={{backgroundImage: `url(${hero1})`}}>
        <div className='absolute inset-0 bg-black/50 backdrop-blur-sm opacity-100'></div>
        <div className='relative z-10 flex flex-col items-center justify-center h-full text-white w-full'>
          <h1 className="text-2xl max-w-[90%]   text-center p-2
                        sm:text-3xl sm:max-w-[500px] sm:opacity-100 sm:font-bold
                        lg:text-4xl lg:max-w-[600px] lg:font-bold
                        xl:text-5xl xl:max-w-[1000px] xl:font-bold
                         ">
                        Welcome to COMSATS University Abbottabad
          </h1>

            <p className='pt-5 pb-5 p-20 text-xl mb-10 text-center
                          sm:font-bold sm:opacity-60
                          lg:text-xl lg:leading-8 '>
                Empowering students with knowledge, research, and innovation for a brighter future.
            </p>
            <button className="rounded-3xl  h-10 px-6 bg-white text-black font-bold flex justify-center items-center mb-5 hover:bg-gray-800  hover:text-white" >Explore More →</button>

        </div>
    </div>
  )
}

export default Hero
