// src/Components/Navbar.jsx
import React, { useState, useEffect } from "react";
import logo7 from "../assets/logo7.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-gray-900/90 shadow-md backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
        
          <a href="#home" className="flex items-center">
            <img src={logo7} alt="Logo" className="w-32 h-auto" />
          </a>

        
          <ul className="hidden md:flex items-center gap-6 text-white">
            <li><a href="#home" className="px-2 py-1 hover:text-gray-300">Home</a></li>
            <li><a href="#program" className="px-2 py-1 hover:text-gray-300">Program</a></li>
            <li><a href="#about" className="px-2 py-1 hover:text-gray-300">About</a></li>
            <li><a href="#campus" className="px-2 py-1 hover:text-gray-300">Campus</a></li>
            <li><a href="#testimonials" className="px-2 py-1 hover:text-gray-300">Testimonials</a></li>
            <li>
              <a
                href="#contact"
                className="rounded-full h-10 px-5 bg-white text-black font-semibold flex items-center justify-center"
              >
                Contact
              </a>
            </li>
          </ul>

         
          <button
            className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-white"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            
            <span className={`block w-6 h-0.5 bg-white transition-transform duration-200 ${open ? "translate-y-[6px] rotate-45" : ""}`}></span>
            <span className={`block w-6 h-0.5 bg-white my-1 transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-transform duration-200 ${open ? "-translate-y-[6px] -rotate-45" : ""}`}></span>
          </button>
        </div>
      </div>

      <div className={`md:hidden bg-gray-800 text-white overflow-hidden transition-all duration-300 ${open ? "max-h-[400px] py-4" : "max-h-0"}`}>
        <ul className="flex flex-col items-center gap-3">
          <li><a href="#home" onClick={() => setOpen(false)} className="px-4 py-2 w-full text-center">Home</a></li>
          <li><a href="#program" onClick={() => setOpen(false)} className="px-4 py-2 w-full text-center">Program</a></li>
          <li><a href="#about" onClick={() => setOpen(false)} className="px-4 py-2 w-full text-center">About</a></li>
          <li><a href="#campus" onClick={() => setOpen(false)} className="px-4 py-2 w-full text-center">Campus</a></li>
          <li><a href="#testimonials" onClick={() => setOpen(false)} className="px-4 py-2 w-full text-center">Testimonials</a></li>
          <li>
            <a href="#contact" onClick={() => setOpen(false)} className="mx-4 w-[70px] block rounded-2xl h-10 bg-white text-black font-semibold text-center leading-10">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
