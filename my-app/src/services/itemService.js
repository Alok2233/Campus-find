import api from './api';

const itemService = {
  // Get all items
  getItems: async (filters = {}) => {
    const { search, status, categoryId, userId } = filters;
    const params = new URLSearchParams();
    
    if (search) params.append('search', search);
    if (status && status !== 'all') params.append('status', status);
    if (categoryId && categoryId !== 'all') params.append('categoryId', categoryId);
    if (userId) params.append('userId', userId);

    const response = await api.get(`/items?${params.toString()}`);
    return response.data;
  },

  // Get single item
  getItem: async (id) => {
    const response = await api.get(`/items/${id}`);
    return response.data.data;
  },

  // Create item
  createItem: async (itemData) => {
    const formData = new FormData();
    
    Object.keys(itemData).forEach((key) => {
      if (key === 'image' && itemData[key]) {
        formData.append('image', itemData[key]);
      } else if (itemData[key]) {
        formData.append(key, itemData[key]);
      }
    });

    const response = await api.post('/items', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.data;
  },

  // Update item
  updateItem: async (id, itemData) => {
    const formData = new FormData();
    
    Object.keys(itemData).forEach((key) => {
      if (key === 'image' && itemData[key]) {
        formData.append('image', itemData[key]);
      } else if (itemData[key]) {
        formData.append(key, itemData[key]);
      }
    });

    const response = await api.put(`/items/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.data;
  },

  // Delete item
  deleteItem: async (id) => {
    const response = await api.delete(`/items/${id}`);
    return response.data;
  },
};

export default itemService;