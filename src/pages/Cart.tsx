import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Trash2,
  ShoppingBag,
  ArrowRight,
  CreditCard,
  Shield,
  Tag,
  ExternalLink,
  Download,
  RotateCcw,
  Bookmark,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import {
  useStore,
  mockCourses,
  buildCourseInquiryBrief,
} from '@/store/useStore';
import { formatPrice } from '@/lib/utils';
import { toast } from 'sonner';

type CheckoutFlowState = 'idle' | 'inquiry_open' | 'interrupted';

export const Cart: React.FC = () => {
  const { cart, savedCourseIds, addToCart, removeFromCart, clearCart } = useStore();
  const [checkoutState, setCheckoutState] = useState<CheckoutFlowState>('idle');
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.course.price * item.quantity, 0);
  const totalOriginal = cart.reduce(
    (sum, item) => sum + (item.course.originalPrice || item.course.price) * item.quantity,
    0
  );
  const savings = totalOriginal - total;

  const savedNotInCart = savedCourseIds
    .map((id) => mockCourses.find((course) => course.id === id))
    .filter(
      (course): course is (typeof mockCourses)[number] =>
        course !== undefined && !cart.some((item) => item.courseId === course.id)
    );

  // Warn if the learner attempts to leave mid-flight while reviewing the enrollment panel
  useEffect(() => {
    if (checkoutState !== 'inquiry_open') return;
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [checkoutState]);

  // 站内不处理虚假扣款：诚实提示，同时展开官方 zturnsgo.com 转化与咨询清单导出通道
  const handleCheckout = () => {
    toast.error('当前为本地选课单演示，站内直付尚未接入；请通过下方 zturnsgo.com 官方方案通道或导出咨询清单完成报名');
    setCheckoutState('inquiry_open');
  };

  // 中断/取消结算流程恢复：保留购物车课程不丢失
  const handleCancelCheckout = () => {
    setCheckoutState('interrupted');
  };

  const handleExportBrief = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setExportStatus(null);
    const brief = buildCourseInquiryBrief(cart, savedCourseIds);

    try {
      if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
        const blob = new Blob([brief], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'chinese-learning-course-brief.md';
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        setExportStatus('已导出课程咨询清单（chinese-learning-course-brief.md，不含任何个人隐私）。');
      } else if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(brief);
        setExportStatus('已将课程咨询清单复制到剪贴板，可直接附在 zturnsgo.com 咨询中。');
      } else {
        setExportStatus('已生成课程咨询摘要，可直接前往 zturnsgo.com 选择对应方案。');
      }
    } catch {
      setExportStatus('导出文件被当前浏览器拦截，但你的选课单仍完整保留，可直接前往 zturnsgo.com 咨询。');
    } finally {
      setIsExporting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
        <div className="max-w-xl w-full text-center p-8 bg-white rounded-xl border border-gray-200 shadow-sm">
          <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-5" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">购物车是空的</h2>
          <p className="text-gray-500 mb-6">
            浏览课程试听内容，或将感兴趣的课程加入本地选单，随时导出咨询清单前往 zturnsgo.com 报名。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <Link to="/courses">
              <Button variant="secondary" className="w-full sm:w-auto">
                浏览课程 <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
            <a
              href="https://zturnsgo.com/pricing?utm_source=chinese-learning&utm_medium=empty-cart"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-teal-600 text-teal-700 hover:bg-teal-50 px-4 py-2 text-sm font-medium"
            >
              查看 zturnsgo.com 方案 ($119 起)
              <ExternalLink className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {savedNotInCart.length > 0 && (
            <div className="text-left border-t border-gray-200 pt-5 mt-5">
              <p className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-1.5">
                <Bookmark className="h-4 w-4 text-teal-600" aria-hidden="true" />
                已收藏的课程（共 {savedNotInCart.length} 门）
              </p>
              <div className="space-y-2">
                {savedNotInCart.map((course) => (
                  <div
                    key={course.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-lg bg-gray-50 border border-gray-200"
                  >
                    <div className="min-w-0">
                      <Link
                        to={`/courses/${course.id}`}
                        className="text-sm font-medium text-gray-900 hover:text-teal-600 block truncate"
                      >
                        {course.title}
                      </Link>
                      <span className="text-xs text-gray-500">
                        {course.status === 'published' ? formatPrice(course.price) : '即将上线（暂不可选）'}
                      </span>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={course.status !== 'published'}
                      onClick={() => addToCart(course)}
                    >
                      {course.status === 'published' ? '加入选单' : '即将上线'}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            购物车 ({cart.length})
          </h1>
          <span className="text-sm text-gray-500">
            本地自动持久保存 · 刷新页面不丢失
          </span>
        </div>

        {/* Interrupted Checkout Cancel Recovery Banner */}
        {checkoutState === 'interrupted' && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="text-sm text-amber-900">
              <strong className="font-semibold">已取消本次结算引导（中断恢复）：</strong>
              你的 {cart.length} 门课程选单已完整保留，未产生任何扣款，可随时继续导出或前往 zturnsgo.com 正式报名。
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setCheckoutState('inquiry_open')}
            >
              <RotateCcw className="h-4 w-4 mr-1.5" aria-hidden="true" />
              重新展开报名通道
            </Button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <Card key={item.courseId}>
                <CardContent className="p-4 flex flex-col sm:flex-row gap-4">
                  <img
                    src={item.course.image}
                    alt={item.course.title}
                    className="w-full sm:w-32 h-32 sm:h-20 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/courses/${item.courseId}`}
                      className="font-semibold text-gray-900 hover:text-teal-600"
                    >
                      {item.course.title}
                    </Link>
                    <p className="text-sm text-gray-500 mt-1">{item.course.instructor}</p>
                    <p className="text-sm text-gray-500">
                      {item.course.lessons} 节课 · {(item.course.duration / 60).toFixed(1)} 小时
                    </p>
                  </div>
                  <div className="text-right flex sm:flex-col justify-between items-center sm:items-end">
                    <div>
                      <div className="font-bold text-lg text-gray-900">
                        {formatPrice(item.course.price)}
                      </div>
                      {item.course.originalPrice && (
                        <div className="text-sm text-gray-400 line-through">
                          {formatPrice(item.course.originalPrice)}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.courseId)}
                      className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" /> 移除
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={clearCart}
                className="text-sm text-gray-500 hover:text-red-500"
              >
                清空购物车
              </button>
              <Link to="/courses" className="text-sm text-teal-600 hover:underline">
                继续浏览更多课程
              </Link>
            </div>

            {/* Saved courses partial availability helper */}
            {savedNotInCart.length > 0 && (
              <Card className="mt-6">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-base font-semibold text-gray-900 flex items-center gap-1.5">
                      <Bookmark className="h-4 w-4 text-teal-600" aria-hidden="true" />
                      已收藏待选课程（部分完成草稿）
                    </h2>
                    <span className="text-xs text-gray-500">共 {savedNotInCart.length} 门</span>
                  </div>
                  <div className="space-y-2">
                    {savedNotInCart.map((course) => (
                      <div
                        key={course.id}
                        className="flex items-center justify-between gap-3 py-2 border-t border-gray-100 first:border-t-0"
                      >
                        <div className="min-w-0">
                          <Link
                            to={`/courses/${course.id}`}
                            className="text-sm font-medium text-gray-900 hover:text-teal-600 truncate block"
                          >
                            {course.title}
                          </Link>
                          <span className="text-xs text-gray-500">
                            {course.status === 'published'
                              ? formatPrice(course.price)
                              : '筹备中（即将上线，暂不可加入选单）'}
                          </span>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={course.status !== 'published'}
                          onClick={() => addToCart(course)}
                        >
                          {course.status === 'published' ? '移入选单' : '即将上线'}
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Order Summary & Compliant Conversion Funnel */}
          <div className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">订单摘要</h2>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>课程小计</span>
                    <span>{formatPrice(totalOriginal)}</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span className="flex items-center gap-1">
                        <Tag className="h-4 w-4" aria-hidden="true" /> 折扣
                      </span>
                      <span>-{formatPrice(savings)}</span>
                    </div>
                  )}
                  <div className="border-t pt-3 flex justify-between font-bold text-lg text-gray-900">
                    <span>合计</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="primary"
                  className="w-full mb-3"
                  onClick={handleCheckout}
                >
                  <CreditCard className="mr-2 h-4 w-4" aria-hidden="true" /> 去结算 / 导出咨询清单
                </Button>

                <div className="space-y-2.5 pt-3 border-t border-gray-100">
                  <a
                    href="https://zturnsgo.com/pricing?utm_source=chinese-learning&utm_medium=cart-cta"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center rounded-lg bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 text-sm font-medium transition-colors"
                  >
                    前往 zturnsgo.com 订阅 $119 商务中文
                    <ExternalLink className="ml-1.5 h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="https://zturnsgo.com/for-business?utm_source=chinese-learning&utm_medium=cart-corporate"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center rounded-lg border border-teal-600 text-teal-700 hover:bg-teal-50 px-4 py-2.5 text-sm font-medium transition-colors"
                  >
                    企业团队咨询 $490 简报与 1v1 定制
                    <ExternalLink className="ml-1.5 h-4 w-4" aria-hidden="true" />
                  </a>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    disabled={isExporting}
                    aria-busy={isExporting}
                    onClick={handleExportBrief}
                  >
                    <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                    {isExporting ? '正在生成清单…' : '导出课程咨询清单 (.md)'}
                  </Button>
                </div>

                {exportStatus && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="mt-3 text-xs text-teal-800 bg-teal-50 border border-teal-200 rounded-md p-2.5 flex items-start gap-1.5"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-teal-600" aria-hidden="true" />
                    <span>{exportStatus}</span>
                  </p>
                )}

                <div className="mt-4 flex items-start gap-2 text-xs text-gray-500">
                  <Shield className="h-4 w-4 text-green-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>静态演示 · 支付尚未接入，不会产生扣款；正式报名请前往 zturnsgo.com 完成。</span>
                </div>
              </CardContent>
            </Card>

            {/* Interactive Enrollment Guidance Drawer (with Cancel/Interrupted Recovery) */}
            {checkoutState === 'inquiry_open' && (
              <Card className="border-teal-300 bg-teal-50/40">
                <CardContent className="p-5 space-y-3">
                  <h2 className="text-base font-bold text-gray-900">
                    官方报名与咨询引导
                  </h2>
                  <p className="text-sm text-gray-700">
                    为保护资金与账号安全，本演示站不收集支付信息。请选择对应 zturnsgo.com 官方入口完成报名，或先导出本页课程咨询清单：
                  </p>
                  <ul className="text-xs text-gray-600 space-y-1.5 list-disc pl-4">
                    <li>个人学习 / 商务中文实战教练：$119 起（zturnsgo.com/pricing）</li>
                    <li>1v1 高管定制与企业团队简报：$490（zturnsgo.com/for-business）</li>
                  </ul>
                  <div className="pt-2 flex flex-col gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleCancelCheckout}
                    >
                      取消操作并返回选单
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
