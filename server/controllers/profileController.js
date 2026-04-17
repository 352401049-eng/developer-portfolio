const db = require('../config/database');

const profileController = {
  // 获取个人信息
  getProfile: (req, res) => {
    db.get('SELECT * FROM profile ORDER BY id DESC LIMIT 1', (err, row) => {
      if (err) {
        console.error('获取 profile 失败:', err);
        return res.status(500).json({ error: '获取个人信息失败' });
      }

      if (!row) {
        // 返回默认 profile
        const defaultProfile = {
          name: '开发者',
          bio: '全栈开发者，热衷于构建优雅、高效的 Web 应用。我喜欢将复杂的问题简化，创造令人愉悦的用户体验。',
          tagline: '全栈开发者',
          workStatus: '目前开放合作机会',
          workStatusDescription: '我对有趣的项目和有意义的合作持开放态度。无论是全栈开发、技术咨询还是其他机会，都欢迎与我讨论！',
          contactInfo: {
            email: 'hello@example.com',
            phone: '+86 138 0000 0000',
            location: '中国 · 北京'
          },
          socialLinks: {
            github: '',
            linkedin: '',
            twitter: '',
            website: ''
          },
          experiences: [
            { year: '2023 - 至今', title: '高级前端工程师', company: '科技公司 A', description: '负责核心产品的前端架构设计和开发，带领团队完成多个重要项目。' },
            { year: '2021 - 2023', title: '全栈开发工程师', company: '初创公司 B', description: '从零到一构建产品，负责前后端开发、数据库设计和部署运维。' },
            { year: '2019 - 2021', title: '前端开发工程师', company: '互联网公司 C', description: '参与多个大型项目的前端开发，积累了丰富的实战经验。' }
          ],
          education: [
            { year: '2015 - 2019', degree: '计算机科学与技术学士', school: '某重点大学' }
          ],
          skills: [
            { name: 'React / Vue', level: 95 },
            { name: 'TypeScript', level: 90 },
            { name: 'Node.js', level: 85 },
            { name: 'Python', level: 80 },
            { name: '数据库 (SQL/NoSQL)', level: 85 },
            { name: 'DevOps / CI/CD', level: 75 }
          ],
          achievements: [
            '开源项目 GitHub 超过 5000 Stars',
            '技术博客累计阅读量超过 100 万',
            '获得多个技术竞赛奖项',
            '担任多个技术社区的贡献者'
          ]
        };
        return res.json(defaultProfile);
      }

      const profile = {
        id: row.id,
        name: row.name,
        bio: row.bio,
        tagline: row.tagline,
        workStatus: row.workStatus,
        workStatusDescription: row.workStatusDescription,
        contactInfo: row.contactInfo ? JSON.parse(row.contactInfo) : {},
        socialLinks: row.socialLinks ? JSON.parse(row.socialLinks) : {},
        experiences: row.experiences ? JSON.parse(row.experiences) : [],
        education: row.education ? JSON.parse(row.education) : [],
        skills: row.skills ? JSON.parse(row.skills) : [],
        achievements: row.achievements ? JSON.parse(row.achievements) : [],
        createdAt: row.created_at,
        updatedAt: row.updated_at
      };

      res.json(profile);
    });
  },

  // 更新个人信息
  updateProfile: (req, res) => {
    const {
      name,
      bio,
      tagline,
      workStatus,
      workStatusDescription,
      contactInfo,
      socialLinks,
      experiences,
      education,
      skills,
      achievements
    } = req.body;

    db.get('SELECT id FROM profile ORDER BY id DESC LIMIT 1', (err, row) => {
      if (err) {
        console.error('检查 profile 失败:', err);
        return res.status(500).json({ error: '更新个人信息失败' });
      }

      const contactInfoStr = contactInfo ? JSON.stringify(contactInfo) : null;
      const socialLinksStr = socialLinks ? JSON.stringify(socialLinks) : null;
      const experiencesStr = experiences ? JSON.stringify(experiences) : null;
      const educationStr = education ? JSON.stringify(education) : null;
      const skillsStr = skills ? JSON.stringify(skills) : null;
      const achievementsStr = achievements ? JSON.stringify(achievements) : null;

      if (row) {
        db.run(
          `UPDATE profile 
           SET name = ?, bio = ?, tagline = ?, workStatus = ?, workStatusDescription = ?, 
               contactInfo = ?, socialLinks = ?, experiences = ?, education = ?, skills = ?, achievements = ?, 
               updated_at = CURRENT_TIMESTAMP
           WHERE id = ?`,
          [name, bio, tagline, workStatus, workStatusDescription, 
           contactInfoStr, socialLinksStr, experiencesStr, educationStr, skillsStr, achievementsStr, 
           row.id],
          function(err) {
            if (err) {
              console.error('更新 profile 失败:', err);
              return res.status(500).json({ error: '更新个人信息失败' });
            }
            res.json({ message: '个人信息更新成功', id: row.id });
          }
        );
      } else {
        db.run(
          `INSERT INTO profile 
           (name, bio, tagline, workStatus, workStatusDescription, contactInfo, socialLinks, experiences, education, skills, achievements)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [name, bio, tagline, workStatus, workStatusDescription, 
           contactInfoStr, socialLinksStr, experiencesStr, educationStr, skillsStr, achievementsStr],
          function(err) {
            if (err) {
              console.error('创建 profile 失败:', err);
              return res.status(500).json({ error: '创建个人信息失败' });
            }
            res.json({ message: '个人信息创建成功', id: this.lastID });
          }
        );
      }
    });
  }
};

module.exports = profileController;
