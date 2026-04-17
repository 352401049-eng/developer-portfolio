const express = require('express');
const router = express.Router();
const projectsRouter = require('./projects');

router.get('/', (req, res) => {
  res.json({ message: 'API 路由工作正常' });
});

// 项目相关路由
router.use('/projects', projectsRouter);

module.exports = router;
