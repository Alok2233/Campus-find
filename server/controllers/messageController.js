const Message = require('../models/Message');
const Conversation = require('../models/Conversation');

// @desc    Get messages for a conversation
// @route   GET /api/conversations/:conversationId/messages
// @access  Private
exports.getMessages = async (req, res, next) => {
  try {
    const { conversationId } = req.params;

    // Check if conversation exists and user is part of it
    const conversation = await Conversation.findById(conversationId);

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: 'Conversation not found',
      });
    }

    if (
      conversation.requesterId.toString() !== req.user.id &&
      conversation.ownerId.toString() !== req.user.id
    ) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access these messages',
      });
    }

    const messages = await Message.find({ conversationId })
      .populate('senderId', 'fullName')
      .sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Send message
// @route   POST /api/conversations/:conversationId/messages
// @access  Private
exports.sendMessage = async (req, res, next) => {
  try {
    const { conversationId } = req.params;
    const { content } = req.body;

    // Check if conversation exists and user is part of it
    const conversation = await Conversation.findById(conversationId);

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: 'Conversation not found',
      });
    }

    if (
      conversation.requesterId.toString() !== req.user.id &&
      conversation.ownerId.toString() !== req.user.id
    ) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to send messages in this conversation',
      });
    }

    const message = await Message.create({
      conversationId,
      senderId: req.user.id,
      content,
    });

    // Update conversation's updatedAt
    conversation.updatedAt = Date.now();
    await conversation.save();

    await message.populate('senderId', 'fullName');

    // Emit socket event (will be handled in server.js)
    if (req.io) {
      req.io.to(conversationId).emit('newMessage', message);
    }

    res.status(201).json({
      success: true,
      data: message,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Mark messages as read
// @route   PUT /api/conversations/:conversationId/messages/read
// @access  Private
exports.markAsRead = async (req, res, next) => {
  try {
    const { conversationId } = req.params;

    // Check if conversation exists and user is part of it
    const conversation = await Conversation.findById(conversationId);

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: 'Conversation not found',
      });
    }

    if (
      conversation.requesterId.toString() !== req.user.id &&
      conversation.ownerId.toString() !== req.user.id
    ) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this conversation',
      });
    }

    // Mark all messages as read where sender is not current user
    await Message.updateMany(
      {
        conversationId,
        senderId: { $ne: req.user.id },
        isRead: false,
      },
      { isRead: true }
    );

    res.status(200).json({
      success: true,
      message: 'Messages marked as read',
    });
  } catch (error) {
    next(error);
  }
};