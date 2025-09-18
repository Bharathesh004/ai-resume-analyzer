import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-[#27e3e3] rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-black" />
              </div>
              <span className="text-2xl font-bold">Lexi</span>
            </Link>
            <p className="text-gray-300 leading-relaxed">
              AI-powered resume analysis and optimization platform helping job seekers land their dream jobs with confidence.
            </p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-[#27e3e3] rounded-lg flex items-center justify-center cursor-pointer hover:bg-[#1fd1d1] transition-colors">
                <span className="text-black font-semibold text-sm">T</span>
              </div>
              <div className="w-8 h-8 bg-[#27e3e3] rounded-lg flex items-center justify-center cursor-pointer hover:bg-[#1fd1d1] transition-colors">
                <span className="text-black font-semibold text-sm">L</span>
              </div>
              <div className="w-8 h-8 bg-[#27e3e3] rounded-lg flex items-center justify-center cursor-pointer hover:bg-[#1fd1d1] transition-colors">
                <span className="text-black font-semibold text-sm">I</span>
              </div>
            </div>
          </div>

          {/* Services Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#27e3e3]">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/analyze" className="text-gray-300 hover:text-[#27e3e3] transition-colors">
                  Resume Analysis
                </Link>
              </li>
              <li>
                <Link to="/generate" className="text-gray-300 hover:text-[#27e3e3] transition-colors">
                  ATS Builder
                </Link>
              </li>
              <li>
                <Link to="/analyze" className="text-gray-300 hover:text-[#27e3e3] transition-colors">
                  Job Matching
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-[#27e3e3] transition-colors">
                  Templates
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-[#27e3e3] transition-colors">
                  Cover Letters
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#27e3e3]">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-[#27e3e3] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-[#27e3e3] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-300 hover:text-[#27e3e3] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-300 hover:text-[#27e3e3] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-300 hover:text-[#27e3e3] transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#27e3e3]">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 text-gray-300">
                <Mail className="h-5 w-5 text-[#27e3e3]" />
                <span>sanihashetty2002@gmail.com</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-300">
                <Phone className="h-5 w-5 text-[#27e3e3]" />
                <span>+91 0000000000</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-300">
                <MapPin className="h-5 w-5 text-[#27e3e3]" />
                <span>Mangalore, Karnataka, India</span>
              </li>
            </ul>
            
            {/* Newsletter Signup */}
            <div className="mt-6">
              <p className="text-sm text-gray-300 mb-3">Subscribe to our newsletter</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-l-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-[#27e3e3]"
                />
                <button className="px-6 py-2 bg-[#27e3e3] text-black rounded-r-lg hover:bg-[#1fd1d1] transition-colors font-semibold">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Lexi. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-[#27e3e3] text-sm transition-colors">
                Privacy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-[#27e3e3] text-sm transition-colors">
                Terms
              </Link>
              <Link to="/cookies" className="text-gray-400 hover:text-[#27e3e3] text-sm transition-colors">
                Cookies
              </Link>
              <span className="text-gray-400 text-sm">Made with ❤️ for job seekers</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;