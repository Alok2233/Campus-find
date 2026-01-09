import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';
import { Upload, Loader2, AlertCircle, Calendar as CalendarIcon } from 'lucide-react';
import { toast } from 'sonner';
import itemService from '../services/itemService';

const ReportItem = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Static categories (Frontend only)
  const [categories] = useState([
    { _id: '1', name: 'Electronics' },
    { _id: '2', name: 'Bags' },
    { _id: '3', name: 'Books' },
    { _id: '4', name: 'Clothing' },
    { _id: '5', name: 'Accessories' },
    { _id: '6', name: 'Documents' },
    { _id: '7', name: 'Keys' },
    { _id: '8', name: 'Others' },
  ]);

  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    categoryId: '',
    status: 'lost',
    location: '',
    dateLostFound: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size must be less than 5MB');
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.categoryId || !formData.location) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      await itemService.createItem({
        ...formData,
        image: imageFile,
      });
      toast.success('Item reported successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Error reporting item:', error);
      toast.error(error.response?.data?.error || 'Failed to report item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-heading font-bold mb-2">Report Item</h1>
          <p className="text-gray-600">Help reunite lost items with their owners</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-8">
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Status Toggle */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-2xl">
                  {formData.status === 'lost' ? '❌' : '✅'}
                </span>
                <div>
                  <div className="font-semibold">
                    {formData.status === 'lost' ? 'Lost Item' : 'Found Item'}
                  </div>
                  <div className="text-sm text-gray-600">
                    {formData.status === 'lost' ? 'I lost something' : 'I found something'}
                  </div>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.status === 'found'}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.checked ? 'found' : 'lost',
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-cyan-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
              </label>
            </div>

            {/* Item Title */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Item Name *
              </label>
              <input
                type="text"
                placeholder="e.g., Blue backpack, iPhone 13"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-cyan-500"
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                placeholder="Provide more details about the item..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border rounded-lg outline-none resize-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Category *
              </label>
              <select
                value={formData.categoryId}
                onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                required
                className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Location *
              </label>
              <input
                type="text"
                placeholder="e.g., Library, Campus Area"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
                className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            {/* Date */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Date {formData.status === 'lost' ? 'Lost' : 'Found'} *
              </label>
              <div className="relative">
                <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="date"
                  value={formData.dateLostFound}
                  onChange={(e) => setFormData({ ...formData, dateLostFound: e.target.value })}
                  max={new Date().toISOString().split('T')[0]}
                  required
                  className="w-full pl-10 pr-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </div>

            {/* Image Upload */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Upload Photo (Optional)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-cyan-500 transition-colors">
                {imagePreview ? (
                  <div className="space-y-4">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="max-h-64 mx-auto rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setImageFile(null);
                        setImagePreview('');
                      }}
                      className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                    >
                      Remove Image
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer block">
                    <Upload className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                    <p className="text-gray-600 mb-1">Click to upload image</p>
                    <p className="text-xs text-gray-500">Max size: 5MB</p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>

            {/* Info Alert */}
            <div className="flex gap-3 p-4 bg-cyan-50 border border-cyan-200 rounded-xl text-sm text-gray-700">
              <AlertCircle className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
              Your contact information will only be visible to interested users.
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="w-5 h-5 animate-spin" />}
              Report {formData.status === 'lost' ? 'Lost' : 'Found'} Item
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default ReportItem;
