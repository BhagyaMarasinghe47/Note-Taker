const User = require('../models/User');
const fs = require('fs');
const path = require('path');

// @desc    Upload avatar
// @route   POST /api/auth/avatar
// @access  Private
const uploadAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload an image file' });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete old avatar if it exists and is not the default
    if (user.avatar && user.avatar !== '/default-avatar.png') {
      const oldAvatarPath = path.join(__dirname, '..', user.avatar);
      if (fs.existsSync(oldAvatarPath)) {
        fs.unlinkSync(oldAvatarPath);
      }
    }

    // Update user avatar with new file path
    user.avatar = `/uploads/avatars/${req.file.filename}`;
    await user.save();

    res.json({
      message: 'Avatar uploaded successfully',
      avatar: user.avatar
    });
  } catch (error) {
    console.error('Error uploading avatar:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete avatar (reset to default)
// @route   DELETE /api/auth/avatar
// @access  Private
const deleteAvatar = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete old avatar file if it exists and is not the default
    if (user.avatar && user.avatar !== '/default-avatar.png') {
      const avatarPath = path.join(__dirname, '..', user.avatar);
      if (fs.existsSync(avatarPath)) {
        fs.unlinkSync(avatarPath);
      }
    }

    // Reset to default avatar
    user.avatar = '/default-avatar.png';
    await user.save();

    res.json({
      message: 'Avatar reset to default',
      avatar: user.avatar
    });
  } catch (error) {
    console.error('Error deleting avatar:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  uploadAvatar,
  deleteAvatar
};
