const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const authMiddleware = require('../middleware/auth');

// GET /api/projects - 获取所有项目（公开访问）
router.get('/', projectController.getAllProjects);

// POST /api/projects - 创建项目（需要认证）
router.post('/', authMiddleware, projectController.createProject);

// PUT /api/projects/:id - 更新项目（需要认证）
router.put('/:id', authMiddleware, projectController.updateProject);

// DELETE /api/projects/:id - 删除项目（需要认证）
router.delete('/:id', authMiddleware, projectController.deleteProject);

module.exports = router;
