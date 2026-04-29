import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FaTimes, FaWhatsapp, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const ItemDetailsModal = ({ item, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  if (!item) return null;

  const images = item.images && item.images.length > 0 ? item.images : (item.imageUrl ? [item.imageUrl] : []);
  const phoneNumber = "916305294330"; 
  const message = `Hi, I'm interested in this Mehendi design: ${item.title}`;
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const handlePrev = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    // Prevent scrolling on the body when modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-white/80 hover:bg-white text-gray-800 rounded-full shadow-md transition-colors"
        >
          <FaTimes className="text-xl" />
        </button>

        {/* Image Section */}
        <div className="w-full md:w-3/5 bg-gray-100 relative flex items-center justify-center min-h-[300px] md:min-h-[500px]">
          {images.length > 0 ? (
            <>
              <img 
                src={images[currentImageIndex]} 
                alt={`${item.title} - view ${currentImageIndex + 1}`}
                className="w-full h-full max-h-[60vh] md:max-h-[90vh] object-contain transition-opacity duration-300"
              />
              {images.length > 1 && (
                <>
                  <button onClick={handlePrev} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors">
                    <FaChevronLeft />
                  </button>
                  <button onClick={handleNext} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors">
                    <FaChevronRight />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-black/50 px-3 py-1.5 rounded-full">
                    {images.map((_, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`w-2.5 h-2.5 rounded-full transition-colors ${idx === currentImageIndex ? 'bg-white' : 'bg-white/40'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center text-gray-400">
              <span className="uppercase tracking-widest font-medium">No Images</span>
            </div>
          )}
        </div>

        {/* Details Section */}
        <div className="w-full md:w-2/5 p-8 flex flex-col bg-white">
          <div className="mb-auto">
            <span className="inline-block px-3 py-1 bg-primary-50 text-primary-600 font-medium text-xs rounded-full uppercase tracking-wider mb-4">
              {item.category}
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">
              {item.title}
            </h2>
            <div className="text-3xl font-bold text-gray-900 mb-6">
              ₹{item.price}
            </div>
            
            <div className="prose prose-sm text-gray-600 mb-8">
              <p>Explore all angles and variations of this beautiful Mehendi design. If you'd like to book this exact style or customize it, click the button below to reach us directly on WhatsApp.</p>
            </div>
          </div>

          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn flex items-center justify-center gap-2 w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <FaWhatsapp className="text-2xl group-hover/btn:scale-110 transition-transform duration-300" />
            <span className="tracking-wide text-lg">Book Now</span>
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ItemDetailsModal;
