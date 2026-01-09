import api from './api';

const categoryService = {
  // Get all categories
  getCategories: async () => {
    try {
      const response = await api.get('/categories');
      console.log('Category API response:', response.data); // Debug log
      // Backend returns { success: true, count: X, data: [...] }
      return response.data.data || [];
    } catch (error) {
      console.error('Category service error:', error);
      throw error;
    }
  },

  // Create category
  createCategory: async (name, icon) => {
    try {
      const response = await api.post('/categories', { name, icon });
      return response.data.data;
    } catch (error) {
      console.error('Create category error:', error);
      throw error;
    }
  },
};

export default categoryService;