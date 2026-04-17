const db = require('../config/database');

// 获取所有项目
const getAllProjects = (req, res) => {
  db.all('SELECT * FROM projects ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    // 解析 tags JSON 字符串
    const projects = rows.map(row => ({
      ...row,
      tags: row.tags ? JSON.parse(row.tags) : []
    }));
    res.json({ data: projects });
  });
};

// 创建新项目
const createProject = (req, res) => {
  const { title, description, image, tags, github, live, category } = req.body;
  
  if (!title) {
    return res.status(400).json({ error: '项目标题不能为空' });
  }
  
  const tagsStr = tags ? JSON.stringify(tags) : null;
  
  const sql = `INSERT INTO projects (title, description, image, tags, github, live, category) VALUES (?, ?, ?, ?, ?, ?, ?)`;
  const params = [title, description, image, tagsStr, github, live, category];
  
  db.run(sql, params, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ 
      message: '项目创建成功', 
      data: { 
        id: this.lastID, 
        title, 
        description, 
        image, 
        tags, 
        github, 
        live, 
        category 
      } 
    });
  });
};

// 更新项目
const updateProject = (req, res) => {
  const { id } = req.params;
  const { title, description, image, tags, github, live, category } = req.body;
  
  if (!title) {
    return res.status(400).json({ error: '项目标题不能为空' });
  }
  
  const tagsStr = tags ? JSON.stringify(tags) : null;
  
  const sql = `UPDATE projects SET title = ?, description = ?, image = ?, tags = ?, github = ?, live = ?, category = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
  const params = [title, description, image, tagsStr, github, live, category, id];
  
  db.run(sql, params, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: '项目不存在' });
      return;
    }
    res.json({ 
      message: '项目更新成功', 
      data: { 
        id: parseInt(id), 
        title, 
        description, 
        image, 
        tags, 
        github, 
        live, 
        category 
      } 
    });
  });
};

// 删除项目
const deleteProject = (req, res) => {
  const { id } = req.params;
  
  db.run('DELETE FROM projects WHERE id = ?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: '项目不存在' });
      return;
    }
    res.json({ message: '项目删除成功' });
  });
};

module.exports = {
  getAllProjects,
  createProject,
  updateProject,
  deleteProject
};
