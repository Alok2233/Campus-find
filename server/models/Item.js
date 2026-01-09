const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide an item title'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },

    // ✅ Changed from ObjectId ref to simple string
    categoryId: {
      type: String,
      required: [true, 'Please select a category'],
      // optional: restrict allowed values if you’re using fixed IDs 1–8
      enum: ['1', '2', '3', '4', '5', '6', '7', '8'],
    },

    status: {
      type: String,
      enum: ['lost', 'found'],
      required: [true, 'Please specify if the item is lost or found'],
    },
    location: {
      type: String,
      required: [true, 'Please provide a location'],
      trim: true,
    },
    dateLostFound: {
      type: Date,
      required: [true, 'Please provide the date'],
    },
    imageUrl: {
      type: String,
      default: '',
    },
    imagePublicId: {
      type: String,
      default: '',
    },
    isResolved: {
      type: Boolean,
      default: false,
    },
    resolvedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Index for search functionality
itemSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Item', itemSchema);
