const express = require('express');
const {
  getConversations,
  getConversation,
  createConversation,
} = require('../controllers/conversationController');
const {
  getMessages,
  sendMessage,
  markAsRead,
} = require('../controllers/messageController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(protect, getConversations)
  .post(protect, createConversation);

router.route('/:id').get(protect, getConversation);

router
  .route('/:conversationId/messages')
  .get(protect, getMessages)
  .post(protect, sendMessage);

router.route('/:conversationId/messages/read').put(protect, markAsRead);

module.exports = router;