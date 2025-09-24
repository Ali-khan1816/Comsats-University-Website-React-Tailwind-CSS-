import React from 'react'
import mail_icon from '../assets/mail-icon.png'
import msg_icon from '../assets/msg-icon.png'
import phone_icon from '../assets/phone-icon.png'
import location_icon from '../assets/location-icon.png'

const Contact = () => {
  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 px-6 sm:px-10 lg:px-20 py-10'>
      
      <div className='w-full'>
        <h2 className='text-2xl sm:text-3xl lg:text-4xl flex gap-2 font-bold mb-6'>
          Send us a message 
          <img className='w-6  sm:w-10 ' src={msg_icon} alt="Message Icon"/>
        </h2>
        <p className='mb-6 text-gray-600'>
          Feel free to reach out through contact form or find our contact information below. 
          Your feedback, questions, and suggestions are important to us as we strive to provide 
          exceptional service to our university community.
        </p>
        <p className='mb-4 flex items-center gap-2 text-gray-600'>
          <img className='w-6 invert-[8%] sepia-[10%] saturate-[500%] hue-rotate-[180deg] brightness-[85%]' src={mail_icon} alt="Mail Icon"/>
          alimuhammadk360@gmail.com
        </p>
        <p className='mb-4 flex items-center gap-2 text-gray-600'>
          <img className='w-5 invert-[8%] sepia-[10%] saturate-[500%] hue-rotate-[180deg] brightness-[85%]' src={phone_icon} alt="Phone Icon"/>
          +92 317 5585860
        </p>
        <p className='flex items-center gap-2 text-gray-600'>
          <img className='w-5 invert-[8%] sepia-[10%] saturate-[500%] hue-rotate-[180deg] brightness-[85%]' src={location_icon} alt="Location Icon"/>
          Mundia Complex, Abbottabad, 22010, Pakistan
        </p>
      </div>

     
      <div className='w-full'>
        <form className='space-y-4'>
          <div>
            <label className='text-lg font-medium'>Your Name</label>
            <input className='w-full h-10 rounded-xl bg-gray-200 p-2 mt-1' type='text' placeholder='Ali Muhammad'/>
          </div>
          <div>
            <label className='text-lg font-medium'>Phone Number</label>
            <input className='w-full h-10 rounded-xl bg-gray-200 p-2 mt-1' type='tel' placeholder='Enter your Number'/>
          </div>
          <div>
            <label className='text-lg font-medium'>Your Email</label>
            <input className='w-full h-10 rounded-xl bg-gray-200 p-2 mt-1' type='email' placeholder='Enter your Email'/>
          </div>
          <div>
            <label className='text-lg font-medium'>Write your message</label>
            <textarea className='w-full rounded-xl bg-gray-200 p-2 mt-1' rows="4" placeholder='Type your message here...'></textarea>
          </div>
        </form>
        <button className="rounded-2xl px-6 py-2 bg-gray-800 text-white font-bold mt-6 hover:bg-gray-700 transition">
          Submit Now
        </button>
      </div>
    </div>
  )
}

export default Contact
