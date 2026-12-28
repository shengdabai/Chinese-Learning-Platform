import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Globe, ExternalLink, Briefcase } from 'lucide-react';

/**
 * 页脚组件（零 PII、零地域硬编码、合规引导至 zturnsgo.com 商业生态）
 */
export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    courses: [
      { name: '零基础入门', href: '/categories/beginner' },
      { name: 'HSK考试', href: '/categories/hsk' },
      { name: '商务中文', href: '/categories/business' },
      { name: '日常对话', href: '/categories/conversation' },
    ],
    platform: [
      { name: '全部课程', href: '/courses' },
      { name: '方案与定价', href: '/pricing' },
      { name: '本地选课单', href: '/cart' },
      { name: '关于我们', href: '/about' },
      { name: '联系与咨询', href: '/contact' },
    ],
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* 品牌信息 */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-8 w-8 text-teal-400" aria-hidden="true" />
              <span className="text-xl font-bold">中文学堂</span>
            </div>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              面向全球中文学习者的结构化学习平台，提供免费互动试听、声调拆解与商务中文实战路径。
            </p>
            <div className="space-y-2.5 text-sm text-gray-300">
              <div className="flex items-center space-x-2.5">
                <Globe className="h-4 w-4 text-teal-400 shrink-0" aria-hidden="true" />
                <span>全球在线教学 · Remote Worldwide</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Briefcase className="h-4 w-4 text-teal-400 shrink-0" aria-hidden="true" />
                <a
                  href="https://zturnsgo.com/for-business?utm_source=chinese-learning&utm_medium=footer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-teal-400 transition-colors inline-flex items-center gap-1"
                >
                  企业简报与 1v1 咨询 (zturnsgo.com)
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* 课程分类 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">课程分类</h3>
            <ul className="space-y-2">
              {footerLinks.courses.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-teal-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 站内导航 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">学习导航</h3>
            <ul className="space-y-2">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-teal-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* zturnsgo.com 正式方案 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">正式学习与企业通道</h3>
            <p className="text-gray-300 text-sm mb-4 leading-relaxed">
              需要完整商务中文课程、数字 HSK 包或企业团队简报？通过官方生态入口获取正式服务：
            </p>
            <div className="space-y-2.5">
              <a
                href="https://zturnsgo.com/pricing?utm_source=chinese-learning&utm_medium=footer-pricing"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-sm font-medium transition-colors"
              >
                <span>$119 商务中文实战方案</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="https://zturnsgo.com/for-business?utm_source=chinese-learning&utm_medium=footer-business"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-gray-700 hover:border-teal-400 text-gray-200 hover:text-teal-300 text-sm font-medium transition-colors"
              >
                <span>$490 企业简报与定制培训</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* 分割线 */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              © {currentYear} 中文学堂 · Powered by zturnsgo.com Learning Ecosystem.
            </div>
            <div className="text-xs text-gray-400">
              本地选课单与收藏保存在你的浏览器中，不向外部上传个人隐私数据。
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
