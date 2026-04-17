function About() {
  const experiences = [
    {
      year: '2023 - 至今',
      title: '高级前端工程师',
      company: '科技公司 A',
      description: '负责核心产品的前端架构设计和开发，带领团队完成多个重要项目。'
    },
    {
      year: '2021 - 2023',
      title: '全栈开发工程师',
      company: '初创公司 B',
      description: '从零到一构建产品，负责前后端开发、数据库设计和部署运维。'
    },
    {
      year: '2019 - 2021',
      title: '前端开发工程师',
      company: '互联网公司 C',
      description: '参与多个大型项目的前端开发，积累了丰富的实战经验。'
    }
  ]

  const education = [
    {
      year: '2015 - 2019',
      degree: '计算机科学与技术学士',
      school: '某重点大学'
    }
  ]

  const skills = [
    { name: 'React / Vue', level: 95 },
    { name: 'TypeScript', level: 90 },
    { name: 'Node.js', level: 85 },
    { name: 'Python', level: 80 },
    { name: '数据库 (SQL/NoSQL)', level: 85 },
    { name: 'DevOps / CI/CD', level: 75 }
  ]

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">关于我</h2>
          <p className="text-xl text-gray-600">了解我的背景和专业技能</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <span className="text-blue-600 text-2xl">💼</span>
              工作经历
            </h3>
            
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative pl-8 border-l-2 border-blue-200">
                  <div className="absolute -left-2.5 top-0 w-5 h-5 bg-blue-600 rounded-full"></div>
                  <div className="bg-white p-6 rounded-xl shadow-md">
                    <span className="text-sm font-medium text-blue-600">{exp.year}</span>
                    <h4 className="text-xl font-bold text-gray-900 mt-1">{exp.title}</h4>
                    <p className="text-gray-600 font-medium">{exp.company}</p>
                    <p className="text-gray-500 mt-2">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-8 flex items-center gap-3">
              <span className="text-purple-600 text-2xl">🎓</span>
              教育背景
            </h3>
            
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                  <span className="text-sm font-medium text-purple-600">{edu.year}</span>
                  <h4 className="text-xl font-bold text-gray-900 mt-1">{edu.degree}</h4>
                  <p className="text-gray-600">{edu.school}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <span className="text-green-600 text-2xl">💻</span>
              专业技能
            </h3>
            
            <div className="bg-white p-8 rounded-2xl shadow-md">
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-700">{skill.name}</span>
                      <span className="text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl border border-blue-100">
              <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-yellow-500 text-2xl">🏆</span>
                成就亮点
              </h4>
              <ul className="space-y-3">
                {[
                  '开源项目 GitHub 超过 5000 Stars',
                  '技术博客累计阅读量超过 100 万',
                  '获得多个技术竞赛奖项',
                  '担任多个技术社区的贡献者'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-700">
                    <span className="text-blue-500 flex-shrink-0 mt-1 text-lg">➤</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
