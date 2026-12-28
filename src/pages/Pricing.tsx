import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Star,
  ArrowRight,
  Gift,
  Crown,
  Zap,
  ExternalLink,
  PlayCircle,
  Download,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { SampleLessonModal } from '@/components/SampleLessonModal';
import { getSampleLesson } from '@/data/sampleLessons';
import { buildCourseInquiryBrief, useStore } from '@/store/useStore';

interface PlanFeature {
  text: string;
  included: boolean;
}

interface PricingPlan {
  id: 'free' | 'business' | 'corporate';
  name: string;
  priceDisplay: string;
  period: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  borderColor: string;
  cta: string;
  href?: string;
  features: PlanFeature[];
  popular?: boolean;
}

const plans: PricingPlan[] = [
  {
    id: 'free',
    name: '免费试听与词汇入门',
    priceDisplay: '$0',
    period: '永久免费',
    description: '无需账号与信用卡，立即体验真实情景对话、声调拆解与静音自测卡',
    icon: <Gift className="h-6 w-6" aria-hidden="true" />,
    color: 'text-gray-700',
    bgColor: 'bg-gray-100',
    borderColor: 'border-gray-200',
    cta: '立即体验免费试听课',
    features: [
      { text: '每门已发布课程前 3 节互动试听', included: true },
      { text: '情景对话 + 拼音开关 + 声调拆解表', included: true },
      { text: '离线可用的静音自测学习卡', included: true },
      { text: '本地选课单与收藏夹（自动持久保存）', included: true },
      { text: '导出课程咨询清单 (.md)', included: true },
      { text: '完整商务中文实战教练课程', included: false },
      { text: '企业团队简报与 1v1 定制辅导', included: false },
    ],
  },
  {
    id: 'business',
    name: '商务中文实战方案',
    priceDisplay: '$119',
    period: 'zturnsgo.com 正式方案',
    description: '面向跨境职场与高阶学习者：商务场景实战演练 + HSK 数字学习包',
    icon: <Zap className="h-6 w-6" aria-hidden="true" />,
    color: 'text-teal-600',
    bgColor: 'bg-teal-50',
    borderColor: 'border-teal-300',
    cta: '前往 zturnsgo.com 查看 $119 方案',
    href: 'https://zturnsgo.com/pricing?utm_source=chinese-learning&utm_medium=pricing-business',
    popular: true,
    features: [
      { text: '完整商务会议、报价谈判与邮件表达体系', included: true },
      { text: 'HSK 1–6 系统词汇与语法实战包', included: true },
      { text: '高频职场误区纠偏与声调进阶训练', included: true },
      { text: '结构化学习路径与阶段自测标准', included: true },
      { text: '支持离线 PDF / 文字卡片复盘', included: true },
      { text: 'zturnsgo.com 官方合规结账与售后支持', included: true },
      { text: '企业专场简报（见企业方案）', included: false },
    ],
  },
  {
    id: 'corporate',
    name: '企业简报与定制辅导',
    priceDisplay: '$490',
    period: '企业/高管专场',
    description: '专为跨国团队、高管与 1v1 教练需求打造的定制中文沟通与文化简报',
    icon: <Crown className="h-6 w-6" aria-hidden="true" />,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-300',
    cta: '前往 zturnsgo.com 预约 $490 简报',
    href: 'https://zturnsgo.com/for-business?utm_source=chinese-learning&utm_medium=pricing-corporate',
    features: [
      { text: '企业专属中文沟通与商务礼仪简报（Corporate Briefing）', included: true },
      { text: '1v1 教练与团队定制需求对接通道', included: true },
      { text: '结合真实业务场景（路演/谈判/客户拜访）定制语料', included: true },
      { text: '团队分级评估与阶段里程碑方案', included: true },
      { text: '附赠全员数字复习手册与术语表', included: true },
      { text: '支持团队采购清单与对公咨询对接', included: true },
      { text: '100% 通过 zturnsgo.com 官方流程交付', included: true },
    ],
  },
];

const faqs = [
  {
    q: '免费试听需要注册或绑定信用卡吗？',
    a: '不需要。本平台所有已发布课程的前 3 节图文试听、声调拆解与静音自测卡完全免费开放，离线也能复习。',
  },
  {
    q: '如何报名 $119 商务中文实战方案或 $490 企业简报？',
    a: '点击对应方案的官方入口按钮即可前往 zturnsgo.com 完成正式了解与报名。所有正式付款、开票与课程交付均在 zturnsgo.com 官方站点完成，本站不收集任何支付信息。',
  },
  {
    q: '如果需要 1v1 真人教练或团队定制培训，怎么联系？',
    a: '请直接通过 zturnsgo.com/for-business 提交团队或 1v1 教练咨询；你也可以先在本站挑选课程并导出「课程咨询清单 (.md)」，帮助教练快速了解你的目标水平。',
  },
  {
    q: '本站的选课单和收藏会丢失吗？',
    a: '不会。你的选课单与收藏记录会自动保存在本地浏览器存储中，不上传个人隐私；即使刷新或离线仍可查看。',
  },
];

export const Pricing: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sampleOpen, setSampleOpen] = useState(false);
  const [briefNotice, setBriefNotice] = useState<string | null>(null);
  const { cart, savedCourseIds } = useStore();

  const handleExportPlanBrief = () => {
    const brief = buildCourseInquiryBrief(cart, savedCourseIds);
    try {
      if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
        const blob = new Blob([brief], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'zturnsgo-chinese-study-brief.md';
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        setBriefNotice('已导出课程咨询清单（zturnsgo-chinese-study-brief.md），可直接带去 zturnsgo.com 沟通。');
        return;
      }
    } catch {
      // fallback below
    }
    setBriefNotice('当前环境限制自动下载，你可以直接前往 zturnsgo.com/for-business 提交需求。');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-r from-teal-600 to-blue-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-200 mb-3">
            zturnsgo.com 中文学习生态方案
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            选择适合你的中文进阶计划
          </h1>
          <p className="text-xl text-teal-100 max-w-2xl mx-auto">
            先免费试听体验教学风格，再按需升级至 $119 商务中文实战方案或 $490 企业团队简报
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className={`relative flex flex-col ${plan.borderColor} ${
                  plan.popular ? 'ring-2 ring-teal-400 shadow-xl' : 'shadow-md'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-teal-600 text-white text-sm font-semibold px-4 py-1 rounded-full flex items-center gap-1 whitespace-nowrap">
                      <Star className="h-4 w-4" aria-hidden="true" />
                      最受欢迎
                    </span>
                  </div>
                )}
                <CardContent className="p-8 flex-1 flex flex-col">
                  <div className={`inline-flex self-start p-3 rounded-lg ${plan.bgColor} ${plan.color} mb-4`}>
                    {plan.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h2>
                  <p className="text-gray-600 mb-6 text-sm leading-relaxed">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">{plan.priceDisplay}</span>
                    <span className="text-gray-500 ml-2 text-sm">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check
                          className={`h-5 w-5 flex-shrink-0 mt-0.5 ${
                            f.included ? 'text-green-600' : 'text-gray-300'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={f.included ? 'text-gray-700' : 'text-gray-400'}>
                          {f.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {plan.href ? (
                    <a
                      href={plan.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                        plan.popular
                          ? 'bg-teal-600 text-white hover:bg-teal-700'
                          : 'bg-gray-900 text-white hover:bg-gray-800'
                      }`}
                    >
                      {plan.cta}
                      <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full py-3"
                      onClick={() => setSampleOpen(true)}
                    >
                      <PlayCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                      {plan.cta}
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Export Inquiry Brief Helper */}
          <div className="mt-10 bg-white border border-gray-200 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">需要向团队汇报或提前整理选课需求？</h2>
              <p className="text-sm text-gray-600 mt-1">
                一键导出无隐私风险的课程咨询清单（当前已选 {cart.length} 门 · 已收藏 {savedCourseIds.length} 门），方便在 zturnsgo.com 快速对接。
              </p>
              {briefNotice && (
                <p role="status" aria-live="polite" className="text-xs text-teal-700 mt-2 font-medium">
                  {briefNotice}
                </p>
              )}
            </div>
            <Button type="button" variant="outline" onClick={handleExportPlanBrief} className="shrink-0">
              <Download className="h-4 w-4 mr-2" aria-hidden="true" />
              导出咨询清单 (.md)
            </Button>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            方案能力对比
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="py-4 px-6 text-gray-600 font-semibold">学习权益</th>
                  <th className="py-4 px-6 text-center text-gray-600 font-semibold">免费试听 ($0)</th>
                  <th className="py-4 px-6 text-center text-teal-600 font-semibold">商务中文 ($119)</th>
                  <th className="py-4 px-6 text-center text-amber-600 font-semibold">企业简报 ($490)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['互动图文试听与声调拆解', '每课前 3 节', '全部解锁', '全部解锁 + 定制语料'],
                  ['静音离线学习卡', '包含', '包含全套', '包含团队词表'],
                  ['商务会议/谈判/邮件实战', '精选试听', '完整体系', '按业务场景定制'],
                  ['1v1 教练 / 团队简报', '—', '升级可选', '专属对接'],
                  ['官方合规交付渠道', '本站直接体验', 'zturnsgo.com/pricing', 'zturnsgo.com/for-business'],
                ].map((row, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-6 font-medium text-gray-900">{row[0]}</td>
                    <td className="py-3 px-6 text-center text-gray-600">{row[1]}</td>
                    <td className="py-3 px-6 text-center text-gray-600">{row[2]}</td>
                    <td className="py-3 px-6 text-center text-gray-600">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            常见问题
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left px-6 py-4 flex justify-between items-center hover:bg-gray-50"
                >
                  <span className="font-medium text-gray-900">{faq.q}</span>
                  <span className="text-gray-400" aria-hidden="true">
                    {openFaq === i ? '−' : '+'}
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4 text-gray-600 text-sm leading-relaxed">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-teal-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            先试听一节真实商务中文对话
          </h2>
          <p className="text-xl text-teal-100 mb-8">
            无需注册，无需信用卡，马上体验对话与声调拆解
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              type="button"
              variant="primary"
              className="bg-white text-teal-700 hover:bg-gray-100"
              onClick={() => setSampleOpen(true)}
            >
              打开互动试听课
              <PlayCircle className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>
            <Link to="/courses">
              <Button
                type="button"
                variant="outline"
                className="border-white text-white bg-transparent hover:bg-white/10"
              >
                浏览全部课程
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <SampleLessonModal
        isOpen={sampleOpen}
        onClose={() => setSampleOpen(false)}
        lesson={getSampleLesson('2', 1)}
        courseTitle="商务中文实战课程"
      />
    </div>
  );
};
