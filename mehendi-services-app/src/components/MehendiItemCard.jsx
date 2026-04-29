import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const MehendiItemCard = ({ item, onClick }) => {
  const phoneNumber = "916305294330"; // Includes India country code (91)
  const message = `Hi, I'm interested in this Mehendi design: ${item.title}`;
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div 
      className="group bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-white/50 flex flex-col h-full transform hover:-translate-y-1 cursor-pointer"
      onClick={() => onClick && onClick(item)}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100">
        {item.imageUrl ? (
          <>
            <img 
              src={item.images && item.images.length > 0 ? item.images[0] : item.imageUrl} 
              alt={item.title} 
              className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400 bg-primary-50/50">
            <span className="text-sm font-medium tracking-wider uppercase">No Image</span>
          </div>
        )}
        <div className="absolute top-4 right-4 glass px-4 py-1.5 rounded-full shadow-lg">
          <span className="font-bold text-gray-900 tracking-tight">₹{item.price}</span>
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col relative bg-white/60">
        <h3 className="text-xl font-extrabold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors duration-300 line-clamp-2">{item.title}</h3>
        <p className="text-sm font-medium text-primary-500/80 mb-5 tracking-wide uppercase">{item.category}</p>
        
        <div className="mt-auto pt-2">
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="group/btn flex items-center justify-center gap-2 w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <FaWhatsapp className="text-2xl group-hover/btn:scale-110 transition-transform duration-300" />
            <span className="tracking-wide">Book Now</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default MehendiItemCard;
