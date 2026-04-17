import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogOut, Settings, Users, FileText, BarChart3, FolderKanban, User } from 'lucide-react';
import ProjectManagement from './ProjectManagement';
import ProfileManagement from './ProfileManagement';

function AdminDashboard() {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('dashboard'); // 'dashboard' or 'projects' or 'profile'

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('authTime');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 顶部导航栏 */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <LayoutDashboard className="w-8 h-8 text-indigo-600 mr-3" />
              <h1 className="text-xl font-semibold text-gray-900">管理后台</h1>
            </div>
            <div className="flex items-center">
              <button
                onClick={handleLogout}
                className="flex items-center px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition duration-150 ease-in-out"
              >
                <LogOut className="w-4 h-4 mr-2" />
                退出登录
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="flex gap-6">
          {/* 侧边栏导航 */}
          <aside className="w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <nav className="p-4 space-y-2">
                <button
                  onClick={() => setActiveView('dashboard')}
                  className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-colors ${
                    activeView === 'dashboard'
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <LayoutDashboard className="w-5 h-5 mr-3" />
                  仪表板
                </button>
                <button
                  onClick={() => setActiveView('profile')}
                  className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-colors ${
                    activeView === 'profile'
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <User className="w-5 h-5 mr-3" />
                  个人信息
                </button>
                <button
                  onClick={() => setActiveView('projects')}
                  className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-colors ${
                    activeView === 'projects'
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <FolderKanban className="w-5 h-5 mr-3" />
                  项目管理
                </button>
                <button
                  className="w-full flex items-center px-4 py-3 rounded-lg text-left text-gray-400 cursor-not-allowed"
                  disabled
                >
                  <Users className="w-5 h-5 mr-3" />
                  用户管理
                </button>
                <button
                  className="w-full flex items-center px-4 py-3 rounded-lg text-left text-gray-400 cursor-not-allowed"
                  disabled
                >
                  <Settings className="w-5 h-5 mr-3" />
                  设置
                </button>
              </nav>
            </div>
          </aside>

          {/* 主内容区 */}
          <main className="flex-1">
            <div className="px-4 py-6 sm:px-0">
              {activeView === 'dashboard' ? (
                <>
                  {/* 欢迎卡片 */}
                  <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center">
                          <BarChart3 className="w-8 h-8 text-indigo-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <h2 className="text-2xl font-bold text-gray-900">欢迎回来，管理员！</h2>
                        <p className="text-gray-600 mt-1">这是您的管理仪表板，您可以在这里管理您的网站内容。</p>
                      </div>
                    </div>
                  </div>

                  {/* 功能卡片网格 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200 cursor-pointer" onClick={() => setActiveView('profile')}>
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <User className="w-6 h-6 text-blue-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-medium text-gray-500">个人信息</p>
                          <p className="text-2xl font-semibold text-gray-900">点击管理</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200 cursor-pointer" onClick={() => setActiveView('projects')}>
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-6 h-6 text-green-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-medium text-gray-500">项目数量</p>
                          <p className="text-2xl font-semibold text-gray-900">点击管理</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                            <Settings className="w-6 h-6 text-purple-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-medium text-gray-500">设置</p>
                          <p className="text-2xl font-semibold text-gray-900">已配置</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 最近活动 */}
                  <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">最近活动</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between py-3 border-b border-gray-100">
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                          <span className="text-gray-700">新项目已添加</span>
                        </div>
                        <span className="text-sm text-gray-500">2小时前</span>
                      </div>
                      <div className="flex items-center justify-between py-3 border-b border-gray-100">
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                          <span className="text-gray-700">用户资料已更新</span>
                        </div>
                        <span className="text-sm text-gray-500">5小时前</span>
                      </div>
                      <div className="flex items-center justify-between py-3">
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                          <span className="text-gray-700">系统备份完成</span>
                        </div>
                        <span className="text-sm text-gray-500">1天前</span>
                      </div>
                    </div>
                  </div>
                </>
              ) : activeView === 'profile' ? (
                <ProfileManagement />
              ) : (
                <ProjectManagement />
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
