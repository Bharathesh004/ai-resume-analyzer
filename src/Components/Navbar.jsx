"use client";
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, FileText } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-[#27e3e3] rounded-lg flex items-center justify-center">
              <FileText className="h-6 w-6 text-black" />
            </div>
            <span className="text-2xl font-bold text-black">
              Lexi
            </span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-black hover:text-[#27e3e3] transition-colors font-medium">Home</Link>
            <Link to="/services" className="text-black hover:text-[#27e3e3] transition-colors font-medium">Services</Link>
            <Link to="/analyze" className="text-black hover:text-[#27e3e3] transition-colors font-medium">Analyze</Link>
            <Link to="/generate" className="text-black hover:text-[#27e3e3] transition-colors font-medium">Generate</Link>
            <Link to="/login" className="text-black hover:text-[#27e3e3] transition-colors font-medium">Login</Link>
            <Link to="/register" className="text-black hover:text-[#27e3e3] transition-colors font-medium">Register</Link>
            <Link 
              to="/analyze"
              className="bg-[#27e3e3] text-black px-6 py-2 rounded-full hover:bg-[#1fd1d1] transition-all duration-300 transform hover:scale-105 font-semibold"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="p-2 text-black hover:text-[#27e3e3] transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-200 py-4 shadow-lg">
            <div className="flex flex-col space-y-4 px-4">
              <Link 
                to="/" 
                className="text-black hover:text-[#27e3e3] transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/services" 
                className="text-black hover:text-[#27e3e3] transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
              <Link 
                to="/analyze" 
                className="text-black hover:text-[#27e3e3] transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                Analyze
              </Link>
              <Link 
                to="/generate" 
                className="text-black hover:text-[#27e3e3] transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                Generate
              </Link>
              <Link 
                to="/login" 
                className="text-black hover:text-[#27e3e3] transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="text-black hover:text-[#27e3e3] transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                Register
              </Link>
              <Link 
                to="/analyze"
                className="bg-[#27e3e3] text-black px-6 py-2 rounded-full w-fit font-semibold hover:bg-[#1fd1d1] transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;