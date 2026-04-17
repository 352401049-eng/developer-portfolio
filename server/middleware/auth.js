const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).json({ error: '未提供认证凭据' });
  }
  
  const token = authHeader.split(' ')[1];
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  
  if (token === adminPassword) {
    next();
  } else {
    return res.status(403).json({ error: '无效的认证凭据' });
  }
};

module.exports = authMiddleware;
