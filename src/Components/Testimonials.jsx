import React from 'react'
import user_1 from '../assets/user-1.png'
import user_2 from '../assets/user-2.png'
import user_3 from '../assets/user-3.png'
import user_4 from '../assets/user-4.png'

const Testimonials = () => {
  const data = [
    {
      img: user_4,
      name: "Ali Muhammad",
      role: "Frontend Developer",
      text: "I am a Software Engineering student at COMSATS University Abbottabad with a passion for building innovative and efficient software solutions. I aim to grow as a skilled engineer and contribute to impactful technological advancements."
    },
    {
      img: user_1,
      name: "Eeman Noor",
      role: "Backend Developer",
      text: "I am a Software Engineering student at COMSATS University Abbottabad with a passion for building innovative and efficient software solutions. I aim to grow as a skilled engineer and contribute to impactful technological advancements."
    },
    {
      img: user_2,
      name: "Fahimullah",
      role: "Tester Debuger",
      text: "I am a Software Engineering student at COMSATS University Abbottabad with a passion for building innovative and efficient software solutions. I aim to grow as a skilled engineer and contribute to impactful technological advancements."
    },
    {
      img: user_3,
      name: "Maryam ",
      role: "Project Manager",
      text: "I am a Software Engineering student at COMSATS University Abbottabad with a passion for building innovative and efficient software solutions. I aim to grow as a skilled engineer and contribute to impactful technological advancements."
    }
  ]
  return (
    <div>
        <div className='flex gap-8 sm:gap-10 md:gap-12 overflow-x-auto px-4 sm:px-10 md:px-20 scrollbar-thin scrollbar-thumb-blue-600 scrollbar-track-gray-500  '>
            {data.map((item,index)=>(
                  <div className='w-[85%] sm:w-[380px] md:w-[450px] lg:w-[650px]  bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 flex-shrink-0 hover:bg-gray-300' key={index}>
                    <div className='flex'>
                          <img className="w-20 h-20 sm:w-25 sm:h-25 lg:w-30 lg:h-30 rounded-full border-2 border-gray-700" src={item.img} />
                          <div className='flex flex-col gap-1'>
                              <h3 className=' ml-4 font-semibold sm:text-2xl'>{item.name}</h3>
                              <p className='ml-4'>{item.role}</p>
                          </div>
                    </div>
                      <p className='mt-3 text-gray-700 text-sm sm:text-base whitespace-normal break-words'>{item.text}</p>
                  </div>
               ))}
        </div>
    </div>
  )
}

export default Testimonials;
