const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

// @desc    Get user conversations
// @route   GET /api/conversations
// @access  Private
exports.getConversations = async (req, res, next) => {
  try {
    const conversations = await Conversation.find({
      $or: [
        { requesterId: req.user.id },
        { ownerId: req.user.id }
      ]
    })
      .populate('itemId', 'title')
      .populate('requesterId', 'fullName')
      .populate('ownerId', 'fullName')
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: conversations.length,
      data: conversations,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single conversation
// @route   GET /api/conversations/:id
// @access  Private
exports.getConversation = async (req, res, next) => {
  try {
    const conversation = await Conversation.findById(req.params.id)
      .populate('itemId', 'title')
      .populate('requesterId', 'fullName')
      .populate('ownerId', 'fullName');

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: 'Conversation not found',
      });
    }

    // Check if user is part of conversation
    if (
      conversation.requesterId._id.toString() !== req.user.id &&
      conversation.ownerId._id.toString() !== req.user.id
    ) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this conversation',
      });
    }

    res.status(200).json({
      success: true,
      data: conversation,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create conversation
// @route   POST /api/conversations
// @access  Private
exports.createConversation = async (req, res, next) => {
  try {
    const { itemId, ownerId } = req.body;
    
    // Check if conversation already exists
    let conversation = await Conversation.findOne({
      itemId,
      requesterId: req.user.id,
      ownerId,
    });

    if (conversation) {
      return res.status(200).json({
        success: true,
        data: conversation,
      });
    }

    // Create new conversation
    conversation = await Conversation.create({
      itemId,
      requesterId: req.user.id,
      ownerId,
    });

    await conversation.populate('itemId', 'title');
    await conversation.populate('requesterId', 'fullName');
    await conversation.populate('ownerId', 'fullName');

    res.status(201).json({
      success: true,
      data: conversation,
    });
  } catch (error) {
    next(error);
  }
};