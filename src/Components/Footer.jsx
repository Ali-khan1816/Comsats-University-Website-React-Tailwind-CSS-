import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-[#181D25] text-gray-300 py-10 px-6 sm:px-10 lg:px-20'>
      {/* Top Section */}
      <div className='max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 text-center md:text-left'>
        
     
        <div>
          <h2 className='text-xl font-bold text-white mb-4'>Comsats University, Abbottabad</h2>
          <p className="text-sm leading-6">
            Building innovative and efficient software solutions to make 
            technology more impactful.
          </p>
        </div>

        <div>
          <h2 className='text-xl font-bold text-white mb-4'>Quick Links</h2>
          <ul className='space-y-2 text-sm'>
            <li><a href='#home' className="hover:text-white">Home</a></li>
            <li><a href='#program' className="hover:text-white">Program</a></li>
            <li><a href='#about' className="hover:text-white">About</a></li>
            <li><a href='#campus' className="hover:text-white">Campus</a></li>
            <li><a href='#testimonials' className="hover:text-white">Testimonials</a></li>
            <li><a href='#contact' className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        <div>
          <h2 className='text-xl font-bold text-white mb-4'>Contact</h2>
          <p className="text-sm leading-6">📍 Abbottabad, Pakistan</p>
          <p className="text-sm leading-6">📧 alimuhammadk360@email.com</p>
          <p className="text-sm leading-6">📞 +92 317 5585860</p>
        </div>
      </div>

     
      <div className='border-t border-gray-600 text-center mt-6 text-sm text-gray-400 pt-5'>
        ©{new Date().getFullYear()} Comsats. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
