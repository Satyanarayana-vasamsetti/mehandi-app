import React, { useState, useEffect } from 'react';
import { signOut } from 'firebase/auth';
import { auth, db } from '../firebase/config';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, serverTimestamp, query, orderBy } from 'firebase/firestore';
// Cloudinary configuration
// TODO: Replace with your actual Cloudinary details
const CLOUDINARY_CLOUD_NAME = "dzy9egjvl";
const CLOUDINARY_UPLOAD_PRESET = "mehendi_preset";
import { CATEGORIES } from '../utils/constants';
import { FaSignOutAlt, FaTrash, FaEdit, FaPlus, FaImage } from 'react-icons/fa';

const AdminDashboard = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  // Form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [price, setPrice] = useState('');
  const [imageFiles, setImageFiles] = useState([]);
  const [existingImages, setExistingImages] = useState([]);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'mehendi_items'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setItems(data);
    } catch (error) {
      console.error("Error fetching items:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const resetForm = () => {
    setTitle('');
    setCategory(CATEGORIES[0]);
    setPrice('');
    setImageFiles([]);
    setExistingImages([]);
    setIsEditing(false);
    setCurrentId(null);
    // Reset file input visually
    const fileInput = document.getElementById('image-upload');
    if (fileInput) fileInput.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);

    try {
      let uploadedImageUrls = [...existingImages];

      // Handle image upload to Cloudinary if new files are selected
      if (imageFiles.length > 0) {
        if (CLOUDINARY_CLOUD_NAME === "YOUR_CLOUD_NAME") {
          alert("Please configure your Cloudinary credentials in AdminDashboard.jsx first!");
          setFormLoading(false);
          return;
        }

        const uploadPromises = Array.from(imageFiles).map(async (file) => {
          const formData = new FormData();
          formData.append('file', file);
          formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

          const cloudinaryResponse = await fetch(
            `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
            {
              method: 'POST',
              body: formData,
            }
          );

          if (!cloudinaryResponse.ok) {
            throw new Error('Failed to upload image to Cloudinary');
          }

          const cloudinaryData = await cloudinaryResponse.json();
          return cloudinaryData.secure_url;
        });

        const newUrls = await Promise.all(uploadPromises);
        
        if (isEditing) {
            // Depending on requirements, we either replace or append. Let's replace for simplicity
            uploadedImageUrls = newUrls; 
        } else {
            uploadedImageUrls = newUrls;
        }
      }

      const itemData = {
        title,
        category,
        price: Number(price),
        images: uploadedImageUrls,
        // Keep imageUrl for backwards compatibility with existing frontend code if needed
        imageUrl: uploadedImageUrls.length > 0 ? uploadedImageUrls[0] : null,
      };

      if (isEditing) {
        const itemRef = doc(db, 'mehendi_items', currentId);
        await updateDoc(itemRef, itemData);
      } else {
        await addDoc(collection(db, 'mehendi_items'), {
          ...itemData,
          createdAt: serverTimestamp()
        });
      }

      resetForm();
      fetchItems();
    } catch (error) {
      console.error("Error saving item:", error);
      alert("Failed to save item. See console for details.");
    } finally {
      setFormLoading(false);
    }
  };

  const handleEdit = (item) => {
    setIsEditing(true);
    setCurrentId(item.id);
    setTitle(item.title);
    setCategory(item.category);
    setPrice(item.price);
    setExistingImages(item.images || (item.imageUrl ? [item.imageUrl] : []));
    setImageFiles([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id, imageUrl) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        // Delete document from Firestore
        await deleteDoc(doc(db, 'mehendi_items', id));

        // Note: For a free tier Cloudinary setup with unsigned uploads, 
        // we generally don't delete images from Cloudinary directly from the frontend
        // for security reasons. We just delete the document from Firestore.
        // The orphaned image won't impact your generous free storage limit.
        fetchItems();
      } catch (error) {
        console.error("Error deleting item:", error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Admin Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium text-sm"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Form Section */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              {isEditing ? <FaEdit className="text-primary-500" /> : <FaPlus className="text-primary-500" />}
              {isEditing ? 'Edit Design' : 'Add New Design'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="e.g. Traditional Bridal Set"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                <input
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="e.g. 150"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-primary-400 transition-colors bg-gray-50">
                  <div className="space-y-1 text-center">
                    <FaImage className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600 justify-center">
                      <label htmlFor="image-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none px-2 py-1">
                        <span>Upload files</span>
                        <input
                          id="image-upload"
                          type="file"
                          accept="image/*"
                          multiple
                          className="sr-only"
                          onChange={(e) => setImageFiles(prev => [...prev, ...Array.from(e.target.files)])}
                          required={!isEditing && imageFiles.length === 0} // Image required only if new and none selected
                        />
                      </label>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG supported (Multiple allowed)</p>
                    {imageFiles.length > 0 && (
                      <div className="flex flex-col items-center mt-2">
                        <p className="text-sm text-green-600 font-medium mb-1">{imageFiles.length} new file(s) selected</p>
                        <button 
                          type="button" 
                          onClick={() => {
                            setImageFiles([]);
                            const fileInput = document.getElementById('image-upload');
                            if (fileInput) fileInput.value = '';
                          }}
                          className="text-xs text-red-500 hover:text-red-700 underline"
                        >
                          Clear Selection
                        </button>
                      </div>
                    )}
                    {imageFiles.length === 0 && existingImages.length > 0 && (
                      <p className="text-sm text-blue-600 font-medium mt-2">Keeping {existingImages.length} existing image(s)</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="submit"
                  disabled={formLoading}
                  className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:bg-primary-300"
                >
                  {formLoading ? 'Saving...' : (isEditing ? 'Update Design' : 'Save Design')}
                </button>
                {isEditing && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* List Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Manage Designs</h2>
              <span className="bg-primary-50 text-primary-700 py-1 px-3 rounded-full text-sm font-medium">
                {items.length} items
              </span>
            </div>

            {loading ? (
              <div className="p-8 flex justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-600"></div>
              </div>
            ) : items.length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                No designs added yet. Use the form to add one.
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {items.map((item) => (
                  <div key={item.id} className="p-6 flex flex-col sm:flex-row gap-6 items-center hover:bg-gray-50 transition-colors">
                    <img
                      src={item.images && item.images.length > 0 ? item.images[0] : item.imageUrl}
                      alt={item.title}
                      className="w-24 h-24 object-contain rounded-lg shadow-sm bg-gray-100"
                    />
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                      <p className="text-sm text-gray-500 mb-1">{item.category}</p>
                      <p className="font-medium text-gray-900">₹{item.price}</p>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto mt-4 sm:mt-0">
                      <button
                        onClick={() => handleEdit(item)}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                      >
                        <FaEdit /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id, item.imageUrl)}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
                      >
                        <FaTrash /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
