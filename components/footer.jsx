// components/Footer.jsx
import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#8f8348] text-white py-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-0">
        {/* Logo & Description */}
        <div className="flex flex-col gap-3 md:w-1/3">
          <h1 className="text-2xl font-bold">Renovyte</h1>
          <p className="text-sm md:text-base">
            Innovating spaces and ideas. <br /> Renovation solutions with a modern touch.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-3 md:w-1/3">
          <h2 className="font-semibold text-lg">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/about" className="hover:underline">About Us</a></li>
            <li><a href="/ourservices" className="hover:underline">Services</a></li>
            <li><a href="/projects" className="hover:underline">Projects</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="flex flex-col gap-3 md:w-1/3">
          <h2 className="font-semibold text-lg">Follow Us</h2>
          <div className="flex gap-4 mt-2">
            <a href="#" className="hover:text-gray-300"><FaFacebookF /></a>
            <a href="#" className="hover:text-gray-300"><FaTwitter /></a>
            <a href="#" className="hover:text-gray-300"><FaInstagram /></a>
            <a href="#" className="hover:text-gray-300"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/30 mt-8 pt-4 text-center text-sm">
        &copy; {new Date().getFullYear()} Renovyte. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
