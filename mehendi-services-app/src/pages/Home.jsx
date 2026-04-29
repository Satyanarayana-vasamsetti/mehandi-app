import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase/config';
import { CATEGORIES } from '../utils/constants';
import CategoryCard from '../components/CategoryCard';

const Home = () => {
  const [categoryImages, setCategoryImages] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryImages = async () => {
      try {
        const q = query(collection(db, 'mehendi_items'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        
        const items = querySnapshot.docs.map(doc => doc.data());
        const imagesMap = {};
        
        // Find the first image for each category
        CATEGORIES.forEach(category => {
          const item = items.find(i => i.category === category);
          if (item && item.imageUrl) {
            imagesMap[category] = item.imageUrl;
          }
        });
        
        setCategoryImages(imagesMap);
      } catch (error) {
        console.error("Error fetching items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryImages();
  }, []);

  return (
    <div className="min-h-screen pt-10 pb-20 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
            Welcome to <br className="hidden md:block" />
            <span className="text-gradient drop-shadow-sm">Satya Makeovers</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Experience elegance and beauty with our exclusive collection of exquisite mehendi patterns and bridal services.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {CATEGORIES.map((category, index) => (
              <div 
                key={category} 
                className="animate-slide-up" 
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <CategoryCard 
                  category={category} 
                  imageUrl={categoryImages[category]} 
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
