import React from 'react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ category, imageUrl }) => {
  return (
    <Link 
      to={`/category/${encodeURIComponent(category)}`}
      className="group block overflow-hidden rounded-2xl bg-white/80 backdrop-blur-sm border border-white/50 shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
    >
      <div className="aspect-[4/3] bg-gray-100 overflow-hidden relative">
        {imageUrl ? (
          <>
            <img 
              src={imageUrl} 
              alt={category} 
              className="object-contain w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full bg-primary-50/50 text-primary-300">
            <span className="text-sm font-medium tracking-wider uppercase">No Image</span>
          </div>
        )}
      </div>
      <div className="p-5 text-center relative bg-white/60">
        <h3 className="text-xl font-extrabold text-gray-800 group-hover:text-primary-600 transition-colors duration-300">
          {category}
        </h3>
      </div>
    </Link>
  );
};

export default CategoryCard;
