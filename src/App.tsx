import { BrowserRouter as Router, Routes, Route, Navigate, Link, useParams } from 'react-router-dom';
import { ShieldAlert, ExternalLink, Briefcase, BookOpen } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { NetworkStatusBanner } from '@/components/NetworkStatusBanner';
import { Home } from '@/pages/Home';
import { Login } from '@/pages/Login';
import { CourseDetail } from '@/pages/CourseDetail';
import { CourseList } from '@/pages/CourseList';
import { Pricing } from '@/pages/Pricing';
import { Cart } from '@/pages/Cart';
import { About } from '@/pages/About';

function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center max-w-md bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">页面未找到</h1>
        <p className="text-gray-600 mb-6">该页面不存在或链接已变更，可返回课程目录继续浏览免费试听内容。</p>
        <Link to="/courses" className="text-teal-600 hover:underline font-medium">
          浏览全部课程
        </Link>
      </div>
    </main>
  );
}

function PermissionRequired({ sectionTitle }: { sectionTitle: string }) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div
        role="alert"
        data-state="permission_denied"
        className="max-w-lg w-full bg-white rounded-xl border border-amber-200 shadow-sm p-8 text-center"
      >
        <div className="mx-auto w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center mb-4">
          <ShieldAlert className="h-6 w-6 text-amber-600" aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-700 mb-1">
          403 · 无权限访问
        </p>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">{sectionTitle}</h1>
        <p className="text-gray-600 text-sm mb-6 leading-relaxed">
          当前为公开试听模式，尚未接入学员个人账号认证（permission_denied）。你可以直接免费试听课程、管理本地选课单，或前往 zturnsgo.com 开通正式学员权益。
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/courses"
            className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <BookOpen className="h-4 w-4 mr-1.5" aria-hidden="true" />
            浏览免费试听
          </Link>
          <a
            href="https://zturnsgo.com/pricing?utm_source=chinese-learning&utm_medium=permission-gate"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 text-sm font-medium"
          >
            前往 zturnsgo.com 了解正式方案
            <ExternalLink className="h-4 w-4 ml-1.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </main>
  );
}

function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-200 shadow-sm p-8 md:p-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-lg bg-teal-50 text-teal-600">
            <Briefcase className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">联系我们与课程咨询</h1>
        </div>
        <p className="text-gray-600 mb-8 leading-relaxed">
          无论你是寻找职场商务中文 1v1 实战辅导，还是为跨国团队预约 $490 企业简报（Corporate Briefing），均可通过 zturnsgo.com 官方入口获得快速响应。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-2">个人进阶 · $119 商务中文</h2>
              <p className="text-sm text-gray-600 mb-5">
                适合需要系统提升会议沟通、商务谈判与 HSK 实战能力的学习者。
              </p>
            </div>
            <a
              href="https://zturnsgo.com/pricing?utm_source=chinese-learning&utm_medium=contact-personal"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 text-sm font-medium"
            >
              前往 zturnsgo.com/pricing
              <ExternalLink className="h-4 w-4 ml-1.5" aria-hidden="true" />
            </a>
          </div>

          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-2">企业简报与 1v1 定制 · $490</h2>
              <p className="text-sm text-gray-600 mb-5">
                面向团队中文培训、高管 1v1 教练咨询与定制业务语料交付。
              </p>
            </div>
            <a
              href="https://zturnsgo.com/for-business?utm_source=chinese-learning&utm_medium=contact-business"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-gray-900 hover:bg-gray-800 text-white px-4 py-2.5 text-sm font-medium"
            >
              前往 zturnsgo.com/for-business
              <ExternalLink className="h-4 w-4 ml-1.5" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3 text-sm text-gray-600">
          <span>想先整理自己的选课清单再沟通？</span>
          <Link to="/cart" className="text-teal-600 font-medium hover:underline">
            前往选课单导出咨询清单 →
          </Link>
        </div>
      </div>
    </main>
  );
}

function RegisterGuidance() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-lg w-full bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">免注册即可试听 · 官方报名入口</h1>
        <p className="text-gray-600 text-sm mb-6 leading-relaxed">
          本站所有免费试听、声调拆解与本地选课单均无需注册账号；如需开通正式商务中文课程或预约企业简报，请前往 zturnsgo.com 完成官方报名。
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/courses"
            className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            立即免费试听课程
          </Link>
          <a
            href="https://zturnsgo.com/pricing?utm_source=chinese-learning&utm_medium=register-cta"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 text-sm font-medium"
          >
            前往 zturnsgo.com 报名
            <ExternalLink className="h-4 w-4 ml-1.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </main>
  );
}

function CategoryCourses() {
  const { '*': slug } = useParams();
  const categories: Record<string, string> = {
    beginner: '初学入门',
    hsk: '考试备考',
    business: '商务中文',
    conversation: '日常对话',
    culture: '文化课程',
  };
  if (!slug) return <Navigate to="/courses" replace />;
  if (!Object.prototype.hasOwnProperty.call(categories, slug)) return <NotFound />;
  const params = new URLSearchParams({ category: categories[slug] });
  return <Navigate to={`/courses?${params}`} replace />;
}

export default function App() {
  return (
    <Router>
      <div className="App">
        <p role="note" className="bg-gray-50 text-gray-600 text-sm text-center p-4">
          演示平台：课程、价格和学员数据为示例。登录、支付与学习服务尚未接入。请勿输入真实账号或密码。正式课程与企业简报请前往 zturnsgo.com。
        </p>
        <Navbar />
        <NetworkStatusBanner />
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<CourseList />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<RegisterGuidance />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/about" element={<About />} />
            <Route path="/categories/*" element={<CategoryCourses />} />
            <Route path="/profile" element={<PermissionRequired sectionTitle="个人中心（需正式学员权限）" />} />
            <Route path="/my-courses" element={<PermissionRequired sectionTitle="我的课程（需正式学员权限）" />} />
            <Route path="/orders" element={<PermissionRequired sectionTitle="订单记录（需正式学员权限）" />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
        <Footer />
      </div>
    </Router>
  );
}
