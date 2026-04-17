import { useEffect, useState } from 'react'

function About() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/profile')
      const data = await response.json()
      setProfile(data)
    } catch (error) {
      console.error('获取个人信息失败:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p>加载中...</p>
          </div>
        </div>
      </section>
    )
  }

  const experiences = profile?.experiences || []
  const education = profile?.education || []
  const skills = profile?.skills || []
  const achievements = profile?.achievements || []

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

            {education.length > 0 && (
              <>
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
              </>
            )}
          </div>

          <div>
            {skills.length > 0 && (
              <>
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
              </>
            )}

            {achievements.length > 0 && (
              <div className="mt-8 bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl border border-blue-100">
                <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-yellow-500 text-2xl">🏆</span>
                  成就亮点
                </h4>
                <ul className="space-y-3">
                  {achievements.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-700">
                      <span className="text-blue-500 flex-shrink-0 mt-1 text-lg">➤</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
