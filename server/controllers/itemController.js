const Item = require('../models/Item');
const cloudinary = require('../config/cloudinary');

// @desc    Get all items
// @route   GET /api/items
// @access  Public
exports.getItems = async (req, res, next) => {
  try {
    const { search, status, categoryId, userId } = req.query;
    let query = {};

    // Search filter
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Status filter
    if (status && status !== 'all') {
      query.status = status;
    }

    // Category filter (now just string match)
    if (categoryId && categoryId !== 'all') {
      query.categoryId = categoryId;
    }

    // User filter
    if (userId) {
      query.userId = userId;
    }

    const items = await Item.find(query)
      .populate('userId', 'fullName phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single item
// @route   GET /api/items/:id
// @access  Public
exports.getItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id)
      .populate('userId', 'fullName phone');

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found',
      });
    }

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create item
// @route   POST /api/items
// @access  Private
exports.createItem = async (req, res, next) => {
  try {
    req.body.userId = req.user.id;

    // Handle image upload if present
    if (req.file) {
      // Upload to Cloudinary
      cloudinary.uploader
        .upload_stream(
          { folder: 'campus-find/items' },
          async (error, result) => {
            if (error) {
              return next(new Error('Image upload failed'));
            }

            try {
              req.body.imageUrl = result.secure_url;
              req.body.imagePublicId = result.public_id;

              const item = await Item.create(req.body);
              await item.populate('userId', 'fullName phone');

              res.status(201).json({
                success: true,
                data: item,
              });
            } catch (err) {
              next(err);
            }
          }
        )
        .end(req.file.buffer);
    } else {
      const item = await Item.create(req.body);
      await item.populate('userId', 'fullName phone');

      res.status(201).json({
        success: true,
        data: item,
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update item
// @route   PUT /api/items/:id
// @access  Private
exports.updateItem = async (req, res, next) => {
  try {
    let item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found',
      });
    }

    // Make sure user is item owner
    if (item.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this item',
      });
    }

    // Handle image upload if present
    if (req.file) {
      // Delete old image if exists
      if (item.imagePublicId) {
        await cloudinary.uploader.destroy(item.imagePublicId);
      }

      // Upload new image
      cloudinary.uploader
        .upload_stream(
          { folder: 'campus-find/items' },
          async (error, result) => {
            if (error) {
              return next(new Error('Image upload failed'));
            }

            try {
              req.body.imageUrl = result.secure_url;
              req.body.imagePublicId = result.public_id;

              item = await Item.findByIdAndUpdate(req.params.id, req.body, {
                new: true,
                runValidators: true,
              });
              await item.populate('userId', 'fullName phone');

              res.status(200).json({
                success: true,
                data: item,
              });
            } catch (err) {
              next(err);
            }
          }
        )
        .end(req.file.buffer);
    } else {
      item = await Item.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      await item.populate('userId', 'fullName phone');

      res.status(200).json({
        success: true,
        data: item,
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete item
// @route   DELETE /api/items/:id
// @access  Private
exports.deleteItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found',
      });
    }

    // Make sure user is item owner
    if (item.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this item',
      });
    }

    // Delete image from Cloudinary if exists
    if (item.imagePublicId) {
      await cloudinary.uploader.destroy(item.imagePublicId);
    }

    await item.deleteOne();

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
};
