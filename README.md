# Developer Portfolio

一个现代化的个人作品集网站，带有后台管理系统，使用 React + Express + SQLite 构建。

## 功能特性

- 🎨 **响应式设计 - 支持各种设备尺寸
- 📁 **项目展示 - 展示你的个人项目作品集
- 🔐 **后台管理 - 安全的密码认证系统
- 📝 **项目管理 - 增删改查项目信息
- 📧 **联系表单 - 访问者可以与你联系
- 📄 **关于页面 - 展示你的技能、工作经历和教育背景

## 技术栈

### 前端
- React 18
- Vite
- Tailwind CSS
- React Router

### 后端
- Node.js
- Express
- SQLite3
- CORS

## 快速开始

### 前置要求

- Node.js (v16 或更高版本)
- npm 或 yarn

### 安装和运行

1. 克隆仓库
```bash
git clone https://github.com/你的用户名/你的仓库名.git
cd developer-portfolio
```

2. 安装前端依赖
```bash
npm install
```

3. 安装后端依赖
```bash
cd server
npm install
```

4. 配置环境变量

在 `server` 目录下创建 `.env` 文件：
```
ADMIN_PASSWORD=your_password_here
```

5. 启动后端服务器
```bash
cd server
npm start
```
后端将运行在 http://localhost:5000

6. 启动前端开发服务器（新开一个终端）
```bash
npm run dev
```
前端将运行在 http://localhost:5173

## 使用说明

### 访问网站
打开浏览器访问 http://localhost:5173 查看你的作品集。

### 后台管理
1. 访问 http://localhost:5173/admin/login
2. 输入你在 `.env` 中设置的管理员密码（默认：admin123）
3. 登录后可以管理你的项目

## 项目结构

```
developer-portfolio/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # 导航栏
│   │   ├── Hero.jsx            # 首页英雄区域
│   │   ├── Projects.jsx        # 项目展示
│   │   ├── About.jsx         # 关于页面
│   │   ├── Contact.jsx       # 联系表单
│   │   ├── Footer.jsx        # 页脚
│   │   ├── AdminLogin.jsx    # 后台登录
│   │   ├── AdminDashboard.jsx # 后台仪表板
│   │   └── ProjectManagement.jsx # 项目管理
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── server/
│   ├── config/
│   │   └── database.js       # 数据库配置
│   ├── controllers/
│   │   └── projectController.js # 项目控制器
│   ├── middleware/
│   │   └── auth.js         # 认证中间件
│   ├── routes/
│   │   └── projects.js     # 项目路由
│   ├── index.js
│   └── package.json
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## API 接口

### 获取所有项目
```
GET /api/projects
```

### 创建项目（需要认证）
```
POST /api/projects
Headers: Authorization: Bearer <password>
Body: { title, description, image, tags, link }
```

### 更新项目（需要认证）
```
PUT /api/projects/:id
Headers: Authorization: Bearer <password>
```

### 删除项目（需要认证）
```
DELETE /api/projects/:id
Headers: Authorization: Bearer <password>
```

## 许可证

MIT

## 作者

你的名字

## 贡献

欢迎提交 Issue 和 Pull Request！
