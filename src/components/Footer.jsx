function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              开发者
            </h3>
            <p className="text-gray-400 mb-4">
              热衷于创建优雅、高效的解决方案。让我们一起构建美好的产品！
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-bold">
                GH
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-bold">
                LI
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-bold">
                TW
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-bold">
                ✉️
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">快速链接</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-white transition-colors">首页</a></li>
              <li><a href="#projects" className="text-gray-400 hover:text-white transition-colors">项目</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">关于</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">联系</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">联系方式</h4>
            <ul className="space-y-2 text-gray-400">
              <li>邮箱：hello@example.com</li>
              <li>地点：中国 · 北京</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} 开发者. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
