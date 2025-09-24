import React from 'react'
import about from '../assets/about.png'
import play_icon from '../assets/play-icon.png'

const About = () => {
  return (

    <div id='about' className='flex flex-col lg:flex-row lg:px-20 items-center gap-10 mt-20 mb-16'>
        <div className='relative w-full lg:w-1/2 flex justify-center'>
            <img className='w-full max-w-[500px] rounded-3xl ' src={about} alt='About picture'/>
            <img className='absolute w-16 h-16 sm:w-20 sm:h-20 cursor-pointer top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' src={play_icon} alt='Play-icon'/>
        </div>
        <div className='w-full lg:w-1/2 px-8'>
            <p className='text-lg sm:text-xl lg:text-2xl text-gray-600 '>ABOUT UNIVERSITY</p>
            <h1 className='font-bold w-full sm:w-1/2.1 text-xl sm:text-2xl lg:text-3xl text-gray-800  mb-3'>Naturing Tomorrow's Leader Today</h1>
            <p className=' text-sm sm:text-base lg:text-[16px] leading-5 opacity-80'>COMSATS University Abbottabad (CUI) is one of the leading campuses of COMSATS University Islamabad, dedicated to providing
                world-class education and research opportunities. Established to foster innovation and excellence, CUI Abbottabad offers a wide range of undergraduate and
                postgraduate programs in engineering,
                computing, management sciences, and more.<br/>
                With state-of-the-art facilities, experienced 
                faculty, and a vibrant campus life, COMSATS aims
                to produce skilled professionals who contribute 
                to technological and socio-economic development at
                national and global levels.<br/>
                The campus emphasizes research-driven learning, industry 
                linkages, and entrepreneurship to equip students with practical
                skills.It also encourages extracurricular and co-curricular activities to
                promote personal growth and leadership qualities. By combining academic rigor with innovation,
                CUI Abbottabad continues to shape future leaders who can meet the challenges of an evolving world.
            </p>
        </div>
    </div>
  )
}

export default About
