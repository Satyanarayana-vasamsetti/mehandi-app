import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaPaintBrush } from 'react-icons/fa';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="glass sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3">
              <div className="bg-gradient-to-tr from-primary-500 to-purple-500 p-2 rounded-lg shadow-md text-white">
                <FaPaintBrush className="text-xl" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
                Satya Makeovers
              </span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === '/' 
                  ? 'text-primary-600 bg-primary-50' 
                  : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/admin/dashboard" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname.includes('/admin') 
                  ? 'text-primary-600 bg-primary-50' 
                  : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
              }`}
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
