const express = require('express');
const cors = require('cors');
require('dotenv').config();

// 引入数据库配置
require('./config/database');

const logger = require('./middleware/logger');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(logger);

app.use('/api', routes);

app.get('/', (req, res) => {
  res.json({ message: '后端服务器运行成功！' });
});

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});
