const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema(
  {
    itemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Item',
    },
    requesterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Ensure unique conversation per item and users
conversationSchema.index(
  { itemId: 1, requesterId: 1, ownerId: 1 },
  { unique: true }
);

module.exports = mongoose.model('Conversation', conversationSchema);