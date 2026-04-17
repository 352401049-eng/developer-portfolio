import { useEffect, useState } from 'react'

function Contact() {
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
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p>加载中...</p>
          </div>
        </div>
      </section>
    )
  }

  const contactInfo = profile?.contactInfo || {}
  const socialLinks = profile?.socialLinks || {}

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">联系我</h2>
          <p className="text-xl text-gray-600">有项目想法或合作机会？随时联系我！</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactInfo.email && (
            <div className="flex flex-col items-center p-8 bg-gray-50 rounded-2xl hover:bg-blue-50 transition-colors">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">✉️</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">邮箱</h3>
              <a href={`mailto:${contactInfo.email}`} className="text-gray-600 hover:text-blue-600 transition-colors">
                {contactInfo.email}
              </a>
            </div>
          )}

          {contactInfo.phone && (
            <div className="flex flex-col items-center p-8 bg-gray-50 rounded-2xl hover:bg-green-50 transition-colors">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">📞</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">电话</h3>
              <a href={`tel:${contactInfo.phone}`} className="text-gray-600 hover:text-green-600 transition-colors">
                {contactInfo.phone}
              </a>
            </div>
          )}

          {contactInfo.location && (
            <div className="flex flex-col items-center p-8 bg-gray-50 rounded-2xl hover:bg-purple-50 transition-colors">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">📍</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">地点</h3>
              <p className="text-gray-600">{contactInfo.location}</p>
            </div>
          )}
        </div>

        <div className="mt-12 p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-4">工作状态</h3>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
              <span className="font-medium text-gray-700">{profile?.workStatus || '目前开放合作机会'}</span>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {profile?.workStatusDescription || '我对有趣的项目和有意义的合作持开放态度。无论是全栈开发、技术咨询还是其他机会，都欢迎与我讨论！'}
            </p>
          </div>
        </div>

        <div className="mt-12 flex justify-center gap-6">
          {socialLinks.github && (
            <a 
              href={socialLinks.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center text-gray-700 hover:bg-gray-200 hover:text-gray-900 transition-all"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
              </svg>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
