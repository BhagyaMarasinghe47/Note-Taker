const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');
const { uploadAvatar, deleteAvatar } = require('../controllers/avatarController');
const { protect } = require('../middleware/auth');
const upload = require('../config/multer');

// @route   POST /api/auth/register
router.post('/register', registerUser);

// @route   POST /api/auth/login
router.post('/login', loginUser);

// @route   POST /api/auth/avatar  
const avatarUpload = upload.single('avatar');
router.post('/avatar', protect, avatarUpload, uploadAvatar);

// @route   DELETE /api/auth/avatar
router.delete('/avatar', protect, deleteAvatar);

module.exports = router;
