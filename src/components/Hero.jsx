import { useEffect, useState } from 'react'

function Hero() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  const displaySkills = [
    { name: 'React', color: 'from-blue-500 to-cyan-500', icon: '⚛️' },
    { name: 'Vue', color: 'from-green-500 to-emerald-500', icon: '💚' },
    { name: 'Node.js', color: 'from-green-600 to-lime-500', icon: '🟢' },
    { name: 'TypeScript', color: 'from-blue-600 to-indigo-500', icon: '🔷' },
    { name: 'Tailwind CSS', color: 'from-cyan-500 to-blue-500', icon: '💨' },
    { name: 'Python', color: 'from-blue-500 to-yellow-500', icon: '🐍' },
  ]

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
      <section id="home" className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
        <div className="text-center">
          <p>加载中...</p>
        </div>
      </section>
    )
  }

  const socialLinks = profile?.socialLinks || {}

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200 mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-sm font-medium text-gray-700">开放合作</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              你好，我是
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block mt-2">
                {profile?.name || '开发者'}
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {profile?.bio || '全栈开发者，热衷于构建优雅、高效的 Web 应用。我喜欢将复杂的问题简化，创造令人愉悦的用户体验。'}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <a href="#projects" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all transform hover:-translate-y-1">
                查看项目
              </a>
              <a href="#contact" className="px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold border-2 border-gray-200 hover:border-blue-500 hover:text-blue-600 transition-all">
                联系我
              </a>
            </div>

            <div className="flex justify-center lg:justify-start gap-6">
              {socialLinks.github && (
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900 transition-colors">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
                  </svg>
                </a>
              )}
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
              <div className="absolute -bottom-8 -right-4 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
              <div className="absolute -top-8 right-8 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
              
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 max-w-md">
                <div className="flex flex-wrap justify-center gap-4">
                  {displaySkills.map((skill, index) => (
                    <div
                      key={skill.name}
                      className="group relative"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className={`w-20 h-20 bg-gradient-to-br ${skill.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform cursor-pointer`}>
                        <span className="text-4xl">{skill.icon}</span>
                      </div>
                      <p className="text-center mt-2 text-sm font-medium text-gray-700">{skill.name}</p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 text-center">
                  <p className="text-gray-500 text-sm">熟练使用多种技术栈</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
