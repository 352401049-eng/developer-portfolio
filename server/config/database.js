const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// 数据库文件路径
const dbPath = path.join(__dirname, '../database.sqlite');

// 创建数据库连接
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('数据库连接失败:', err.message);
  } else {
    console.log('成功连接到 SQLite 数据库');
    initDatabase();
  }
});

// 初始化数据库表
function initDatabase() {
  db.run(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      image TEXT,
      tags TEXT,
      github TEXT,
      live TEXT,
      category TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) {
      console.error('创建 projects 表失败:', err.message);
    } else {
      console.log('projects 表初始化成功');
    }
  });

  db.run(`
    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      bio TEXT,
      tagline TEXT,
      workStatus TEXT,
      workStatusDescription TEXT,
      contactInfo TEXT,
      socialLinks TEXT,
      experiences TEXT,
      education TEXT,
      skills TEXT,
      achievements TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) {
      console.error('创建 profile 表失败:', err.message);
    } else {
      console.log('profile 表初始化成功');
      initDefaultProfile();
    }
  });
}

// 初始化默认个人信息
function initDefaultProfile() {
  db.get('SELECT COUNT(*) as count FROM profile', (err, row) => {
    if (err) {
      console.error('检查 profile 表失败:', err.message);
      return;
    }
    
    if (row.count === 0) {
      const defaultProfile = {
        name: '开发者',
        bio: '全栈开发者，热衷于构建优雅、高效的 Web 应用。我喜欢将复杂的问题简化，创造令人愉悦的用户体验。',
        tagline: '全栈开发者',
        workStatus: '目前开放合作机会',
        workStatusDescription: '我对有趣的项目和有意义的合作持开放态度。无论是全栈开发、技术咨询还是其他机会，都欢迎与我讨论！',
        contactInfo: JSON.stringify({
          email: 'hello@example.com',
          phone: '+86 138 0000 0000',
          location: '中国 · 北京'
        }),
        socialLinks: JSON.stringify({
          github: '',
          linkedin: '',
          twitter: '',
          website: ''
        }),
        experiences: JSON.stringify([
          { year: '2023 - 至今', title: '高级前端工程师', company: '科技公司 A', description: '负责核心产品的前端架构设计和开发，带领团队完成多个重要项目。' },
          { year: '2021 - 2023', title: '全栈开发工程师', company: '初创公司 B', description: '从零到一构建产品，负责前后端开发、数据库设计和部署运维。' },
          { year: '2019 - 2021', title: '前端开发工程师', company: '互联网公司 C', description: '参与多个大型项目的前端开发，积累了丰富的实战经验。' }
        ]),
        education: JSON.stringify([
          { year: '2015 - 2019', degree: '计算机科学与技术学士', school: '某重点大学' }
        ]),
        skills: JSON.stringify([
          { name: 'React / Vue', level: 95 },
          { name: 'TypeScript', level: 90 },
          { name: 'Node.js', level: 85 },
          { name: 'Python', level: 80 },
          { name: '数据库 (SQL/NoSQL)', level: 85 },
          { name: 'DevOps / CI/CD', level: 75 }
        ]),
        achievements: JSON.stringify([
          '开源项目 GitHub 超过 5000 Stars',
          '技术博客累计阅读量超过 100 万',
          '获得多个技术竞赛奖项',
          '担任多个技术社区的贡献者'
        ])
      };
      
      db.run(`
        INSERT INTO profile (name, bio, tagline, workStatus, workStatusDescription, contactInfo, socialLinks, experiences, education, skills, achievements)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        defaultProfile.name,
        defaultProfile.bio,
        defaultProfile.tagline,
        defaultProfile.workStatus,
        defaultProfile.workStatusDescription,
        defaultProfile.contactInfo,
        defaultProfile.socialLinks,
        defaultProfile.experiences,
        defaultProfile.education,
        defaultProfile.skills,
        defaultProfile.achievements
      ], (err) => {
        if (err) {
          console.error('插入默认 profile 失败:', err.message);
        } else {
          console.log('默认 profile 初始化成功');
        }
      });
    }
  });
}

module.exports = db;
