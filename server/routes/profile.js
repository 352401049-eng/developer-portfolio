const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const authMiddleware = require('../middleware/auth');

// 获取个人信息（公开）
router.get('/', profileController.getProfile);

// 更新个人信息（需要认证）
router.put('/', authMiddleware, profileController.updateProfile);

module.exports = router;
