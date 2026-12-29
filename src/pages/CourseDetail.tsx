import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star,
  Clock,
  Users,
  BookOpen,
  ShoppingCart,
  ArrowLeft,
  PlayCircle,
  Lock,
  Bookmark,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { SampleLessonModal } from '@/components/SampleLessonModal';
import { getSampleLesson } from '@/data/sampleLessons';
import { useStore, mockCourses } from '@/store/useStore';
import { formatPrice } from '@/lib/utils';
import { toast } from 'sonner';

export const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart, savedCourseIds, toggleSavedCourse } = useStore();
  const [previewLessonNumber, setPreviewLessonNumber] = useState<number | null>(null);

  const course = mockCourses.find((c) => c.id === id);

  if (!course) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">课程未找到</h1>
          <p className="text-gray-600 mb-6">该课程链接可能已失效或尚未发布。</p>
          <Link to="/courses">
            <Button variant="primary">浏览全部课程</Button>
          </Link>
        </div>
      </main>
    );
  }

  const isSaved = savedCourseIds.includes(course.id);
  const deterministicLearners = course.reviewCount * 4 + 120;

  const handleAddToCart = () => {
    if (course.status !== 'published') return;
    if (useStore.getState().cart.some((item) => item.courseId === course.id)) {
      toast.info(`「${course.title}」已在购物车中`);
      return;
    }
    addToCart(course);
    toast.success(`已添加「${course.title}」到购物车`);
  };

  const handleToggleSave = () => {
    toggleSavedCourse(course.id);
    if (isSaved) {
      toast.info(`已取消收藏「${course.title}」`);
    } else {
      toast.success(`已收藏「${course.title}」到本地书单`);
    }
  };

  const levelLabels: Record<string, string> = {
    beginner: '零基础',
    intermediate: '中级',
    advanced: '高级',
  };

  const lessons = Array.from({ length: Math.min(course.lessons, 8) }, (_, i) => ({
    id: i + 1,
    title: `第 ${i + 1} 课：${
      ['拼音与声调核心', '高频场景对话', '礼貌表达与语序', '实战演练拆解', '阅读与词汇拓展', '常见误区纠偏', '进阶句型训练', '综合复盘自测'][i] ||
      '综合练习'
    }`,
    duration: `${15 + (i % 5) * 5} 分钟`,
    free: i < 3,
  }));

  const activeSampleLesson = getSampleLesson(course.id, previewLessonNumber ?? 1);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 导航 */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <Link to="/courses" className="inline-flex items-center text-gray-600 hover:text-teal-600">
            <ArrowLeft className="h-4 w-4 mr-1" aria-hidden="true" />
            返回课程列表
          </Link>
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-pressed={isSaved}
            onClick={handleToggleSave}
          >
            <Bookmark
              className={`h-4 w-4 mr-1.5 ${isSaved ? 'fill-teal-600 text-teal-600' : ''}`}
              aria-hidden="true"
            />
            {isSaved ? '已收藏' : '收藏课程'}
          </Button>
        </div>
      </div>

      {/* 课程头部 */}
      <div className="bg-gradient-to-r from-teal-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <span className="inline-block bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm mb-4">
                {levelLabels[course.level]}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-lg opacity-90 mb-6">{course.description}</p>

              <div className="flex flex-wrap items-center gap-4 text-sm">
                <span className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-300 mr-1 fill-yellow-300" aria-hidden="true" />
                  {course.rating} ({course.reviewCount} 条评价)
                </span>
                <span className="flex items-center">
                  <Users className="h-4 w-4 mr-1" aria-hidden="true" />
                  {deterministicLearners} 人在学
                </span>
                <span className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" aria-hidden="true" />
                  {course.duration} 分钟
                </span>
              </div>
            </div>

            <div className="md:pl-8">
              <Card className="bg-white text-gray-900">
                <CardContent className="p-6">
                  <div className="mb-4">
                    {course.originalPrice ? (
                      <div className="flex items-center gap-3">
                        <span className="text-3xl font-bold text-teal-600">
                          {formatPrice(course.price)}
                        </span>
                        <span className="text-lg text-gray-400 line-through">
                          {formatPrice(course.originalPrice)}
                        </span>
                        <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-sm">
                          省 {formatPrice(course.originalPrice - course.price)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-3xl font-bold text-teal-600">
                        {formatPrice(course.price)}
                      </span>
                    )}
                  </div>

                  <Button
                    type="button"
                    variant="primary"
                    className="w-full py-3 text-lg mb-3"
                    onClick={handleAddToCart}
                    disabled={course.status !== 'published'}
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" aria-hidden="true" />
                    {course.status === 'published' ? '加入购物车' : '即将上线'}
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full mb-3"
                    disabled={course.status !== 'published'}
                    onClick={() => setPreviewLessonNumber(1)}
                  >
                    <PlayCircle className="h-5 w-5 mr-2" aria-hidden="true" />
                    免费试听
                  </Button>

                  {course.status !== 'published' && (
                    <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded p-2 mb-3">
                      该课程处于筹备阶段（即将上线），暂不可加入选单或试听，你可先收藏关注。
                    </p>
                  )}

                  <a
                    href="https://zturnsgo.com/pricing?utm_source=chinese-learning&utm_medium=course-detail"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center rounded-lg bg-teal-50 border border-teal-200 text-teal-800 hover:bg-teal-100 px-4 py-2 text-sm font-medium transition-colors"
                  >
                    预约 zturnsgo.com 正式方案 ($119 起)
                    <ExternalLink className="h-4 w-4 ml-1.5" aria-hidden="true" />
                  </a>

                  <div className="mt-4 space-y-2 text-sm text-gray-600">
                    <div className="flex items-center">
                      <BookOpen className="h-4 w-4 mr-2" aria-hidden="true" />
                      {course.lessons} 节课程
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" aria-hidden="true" />
                      总时长 {course.duration} 分钟
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 mr-2" aria-hidden="true" />
                      讲师：{course.instructor}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* 课程大纲 */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <h2 className="text-2xl font-bold text-gray-900">课程大纲</h2>
          <span className="text-sm text-gray-500">前 3 节支持免费图文试听与声调拆解</span>
        </div>
        <div className="space-y-3">
          {lessons.map((lesson) => (
            <Card key={lesson.id}>
              <CardContent className="p-4 flex items-center justify-between gap-4">
                <div className="flex items-center min-w-0">
                  {lesson.free && course.status === 'published' ? (
                    <PlayCircle className="h-5 w-5 text-teal-600 mr-3 shrink-0" aria-hidden="true" />
                  ) : (
                    <Lock className="h-5 w-5 text-gray-400 mr-3 shrink-0" aria-hidden="true" />
                  )}
                  <div className="min-w-0">
                    <span className="font-medium text-gray-900">{lesson.title}</span>
                    {lesson.free && (
                      <span className="ml-2 text-xs bg-teal-100 text-teal-700 px-2 py-0.5 rounded">
                        免费试听
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-gray-500 text-sm">{lesson.duration}</span>
                  {lesson.free && course.status === 'published' && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setPreviewLessonNumber(lesson.id)}
                    >
                      立即试听
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
          {course.lessons > 8 && (
            <p className="text-center text-gray-500 py-4">
              还有 {course.lessons - 8} 节完整课程，前往{' '}
              <a
                href="https://zturnsgo.com/pricing?utm_source=chinese-learning&utm_medium=syllabus"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-600 font-medium hover:underline"
              >
                zturnsgo.com
              </a>{' '}
              解锁全部内容与实战反馈
            </p>
          )}
        </div>
      </div>

      {/* 讲师介绍 */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">关于讲师与 1v1 辅导</h2>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center text-2xl font-bold text-teal-600 shrink-0">
                {course.instructor[0]}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{course.instructor}</h3>
                <p className="text-gray-600 mt-1">
                  资深中文教师，拥有 10+ 年教学经验，专注情境实战、声调纠偏与高效 HSK 备考。
                </p>
              </div>
            </div>
            <a
              href="https://zturnsgo.com/for-business?utm_source=chinese-learning&utm_medium=instructor-cta"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-teal-600 text-teal-700 hover:bg-teal-50 px-4 py-2 text-sm font-medium shrink-0"
            >
              咨询 1v1 / 团队内训
              <ExternalLink className="h-4 w-4 ml-1.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Sample Lesson Preview Dialog */}
      <SampleLessonModal
        isOpen={previewLessonNumber !== null}
        onClose={() => setPreviewLessonNumber(null)}
        lesson={activeSampleLesson}
        courseTitle={course.title}
      />
    </div>
  );
};
