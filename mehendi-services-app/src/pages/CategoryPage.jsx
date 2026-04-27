import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../firebase/config';
import MehendiItemCard from '../components/MehendiItemCard';
import { FaArrowLeft } from 'react-icons/fa';

const CategoryPage = () => {
  const { categoryName } = useParams();
  const decodedCategory = decodeURIComponent(categoryName);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategoryItems = async () => {
      try {
        setLoading(true);
        const q = query(
          collection(db, 'mehendi_items'),
          where('category', '==', decodedCategory),
          // orderBy('createdAt', 'desc') // Requires composite index in Firestore if combined with where
        );
        const querySnapshot = await getDocs(q);
        
        let fetchedItems = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        // Sort client-side to avoid needing a Firestore composite index immediately
        fetchedItems.sort((a, b) => b.createdAt?.toMillis() - a.createdAt?.toMillis());
        
        setItems(fetchedItems);
      } catch (err) {
        console.error("Error fetching category items:", err);
        setError("Failed to load designs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryItems();
  }, [decodedCategory]);

  return (
    <div className="min-h-screen pt-8 pb-20 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to="/" 
          className="inline-flex items-center text-primary-600 hover:text-primary-700 font-bold mb-8 transition-colors bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm hover:shadow-md border border-primary-100"
        >
          <FaArrowLeft className="mr-2" /> Back to Categories
        </Link>
        
        <div className="mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3 tracking-tight">
            <span className="text-gradient drop-shadow-sm">{decodedCategory}</span> Designs
          </h1>
          <p className="text-lg text-gray-600 font-medium max-w-2xl">
            Explore our handpicked collection of breathtaking {decodedCategory.toLowerCase()} patterns.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg text-center">
            {error}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-medium text-gray-900 mb-2">No designs found</h3>
            <p className="text-gray-500">We are adding new designs soon. Stay tuned!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {items.map((item) => (
              <MehendiItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
