import api from './api';

const conversationService = {
  // Get all conversations
  getConversations: async () => {
    const response = await api.get('/conversations');
    return response.data.data;
  },

  // Get single conversation
  getConversation: async (id) => {
    const response = await api.get(`/conversations/${id}`);
    return response.data.data;
  },

  // Create conversation
  createConversation: async (itemId, ownerId) => {
    const response = await api.post('/conversations', { itemId, ownerId });
    return response.data.data;
  },

  // Get messages for a conversation
  getMessages: async (conversationId) => {
    const response = await api.get(`/conversations/${conversationId}/messages`);
    return response.data.data;
  },

  // Send message
  sendMessage: async (conversationId, content) => {
    const response = await api.post(`/conversations/${conversationId}/messages`, {
      content,
    });
    return response.data.data;
  },

  // Mark messages as read
  markAsRead: async (conversationId) => {
    const response = await api.put(`/conversations/${conversationId}/messages/read`);
    return response.data;
  },
};

export default conversationService;