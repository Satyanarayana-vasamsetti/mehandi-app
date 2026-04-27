import React from 'react';
import { FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-gray-500 flex items-center justify-center gap-1">
          Made with <FaHeart className="text-red-500" /> for beautiful Mehendi designs.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
