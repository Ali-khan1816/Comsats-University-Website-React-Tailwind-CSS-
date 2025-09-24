import React from 'react'
import program_1 from '../assets/program-1.png'
import program_2 from '../assets/program-2.png'
import program_3 from '../assets/program-3.png'
import program_icon_1 from '../assets/program-icon-1.png'
import program_icon_2 from '../assets/program-icon-2.png'
import program_icon_3 from '../assets/program-icon-3.png'

const programs=[
    {
        img: program_1, icon:program_icon_1, title: "Bachelor  Degree"
    },
    {
        img: program_2, icon:program_icon_2, title: "Master   Degree"
    },
    {
        img: program_3, icon:program_icon_3,  title: "PhD Program"
    }
]
const Program = () => {
  return (
    <div  className=' grid grid-cols-1  gap-8 mb-10
                    sm:grid-cols-2 sm:px-10 sm:gap-40
                    lg:grid-cols-3 lg:px-35 lg:mr-10 lg:gap-40 '>
        {programs.map((program, index)=> (
            <div 
                key={index}
                className="relative group w-90  rounded-3xl overflow-hidden shadow-lg h-[250px] sm:h-[300px] lg:h-[350px]"
                >
                <img className='w-full max-w-[500px] rounded-3xl object-cover transition-transform duration-500 group-hover:scale-110'
                    src={program.img}
                    alt={program.title}
                />
                <div  className='absolute inset-0 bg-blue-600/70 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100  duration-500'>
                    <img className="w-12 h-12 mb-3" src={program.icon} alt="Icon" />
                    <p className="text-white font-bold text-lg sm:text-xl lg:text-2xl">{program.title}</p>
                </div>
            </div>
        ))}
        
    </div>
  )
}

export default Program
