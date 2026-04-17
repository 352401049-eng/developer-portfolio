import { useState } from 'react'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { name: '首页', href: '#home' },
    { name: '项目', href: '#projects' },
    { name: '关于', href: '#about' },
    { name: '联系', href: '#contact' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              开发者
            </span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <a href="#" className="text-gray-500 hover:text-blue-600 transition-colors text-sm font-bold">
              GH
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-600 transition-colors text-sm font-bold">
              LI
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-600 transition-colors text-sm font-bold">
              TW
            </a>
          </div>

          <button
            className="md:hidden p-2 text-gray-700 hover:text-blue-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="text-2xl">{isMenuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-gray-700 hover:text-blue-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center space-x-4 pt-4 border-t border-gray-100">
              <a href="#" className="text-gray-500 hover:text-blue-600 text-sm font-bold">
                GH
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-600 text-sm font-bold">
                LI
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-600 text-sm font-bold">
                TW
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
