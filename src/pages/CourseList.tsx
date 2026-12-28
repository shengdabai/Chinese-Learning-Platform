import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, Bookmark } from 'lucide-react';
import { CourseCard } from '@/components/CourseCard';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { mockCourses, useStore } from '@/store/useStore';

const allCategories = ['全部', '初学入门', '考试备考', '商务中文', '日常对话', '文化课程'];
const allLevels = [
  { value: 'all', label: '全部级别' },
  { value: 'beginner', label: '零基础' },
  { value: 'intermediate', label: '中级' },
  { value: 'advanced', label: '高级' },
];
const PAGE_SIZE = 9;

export const CourseList: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const savedCourseIds = useStore((state) => state.savedCourseIds);

  const selectedCategory = searchParams.get('category') || '全部';
  const selectedLevel = searchParams.get('level') || 'all';
  const requestedSort = searchParams.get('sort');
  const sortBy = requestedSort === 'newest' || requestedSort === 'price' ? requestedSort : 'popular';
  const searchQuery = searchParams.get('q') || '';
  const savedOnly = searchParams.get('saved') === '1';
  const requestedPage = Number(searchParams.get('page') || '1');
  const currentPage = Number.isInteger(requestedPage) && requestedPage >= 1 ? requestedPage : 1;

  const setFilter = (key: string, value: string, defaultValue = '') => {
    const next = new URLSearchParams(searchParams);
    if (value === defaultValue) next.delete(key);
    else next.set(key, value);
    if (key !== 'page') next.delete('page');
    setSearchParams(next, { replace: key === 'q' });
  };

  // 过滤课程
  const comingSoonCount = mockCourses.filter((c) => c.status === 'coming_soon').length;
  let filtered = mockCourses.filter((c) => c.status === 'published');

  if (savedOnly) {
    filtered = filtered.filter((c) => savedCourseIds.includes(c.id));
  }

  if (selectedCategory !== '全部') {
    filtered = filtered.filter((c) => c.category === selectedCategory);
  }

  if (selectedLevel !== 'all') {
    filtered = filtered.filter((c) => c.level === selectedLevel);
  }

  if (searchQuery.trim()) {
    const q = searchQuery.trim().toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  // 排序
  filtered.sort((a, b) => {
    if (sortBy === 'popular') return b.reviewCount - a.reviewCount;
    if (sortBy === 'newest') return b.createdAt.localeCompare(a.createdAt);
    if (sortBy === 'price') return a.price - b.price;
    return 0;
  });

  // 分页（支持大目录扩展，避免一次性渲染过多卡片）
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedCourses = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 页面头部 */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">全部课程</h1>
          <p className="text-gray-600">找到适合你的中文学习课程，每门已发布课程均支持免费试听</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* 侧边栏筛选 */}
          <div className="lg:w-64 flex-shrink-0">
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  <Filter className="inline h-4 w-4 mr-1" aria-hidden="true" />
                  筛选条件
                </h3>

                {/* 搜索框（带 CJK 输入法合成保护） */}
                <div className="mb-6">
                  <label htmlFor="course-search" className="block text-sm font-medium text-gray-700 mb-2">
                    搜索
                  </label>
                  <div className="relative">
                    <Search
                      className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
                      aria-hidden="true"
                    />
                    <input
                      id="course-search"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setFilter('q', e.target.value)}
                      onKeyDown={(e) => {
                        if (e.nativeEvent.isComposing || e.keyCode === 229) return;
                        if (e.key === 'Enter') {
                          e.preventDefault();
                        }
                      }}
                      placeholder="搜索课程或标签..."
                      className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* 我的收藏筛选 */}
                <div className="mb-6">
                  <button
                    type="button"
                    aria-pressed={savedOnly}
                    onClick={() => setFilter('saved', savedOnly ? '' : '1', '')}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                      savedOnly
                        ? 'bg-teal-100 text-teal-800 font-medium'
                        : 'hover:bg-gray-100 text-gray-700 border border-gray-200'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <Bookmark className="h-4 w-4" aria-hidden="true" />
                      仅看已收藏
                    </span>
                    <span className="text-xs px-1.5 py-0.5 rounded bg-white text-gray-600">
                      {savedCourseIds.length}
                    </span>
                  </button>
                </div>

                {/* 课程分类 */}
                <div className="mb-6">
                  <p className="block text-sm font-medium text-gray-700 mb-2">课程分类</p>
                  <div className="space-y-2">
                    {allCategories.map((cat) => (
                      <button
                        type="button"
                        key={cat}
                        onClick={() => setFilter('category', cat, '全部')}
                        aria-pressed={selectedCategory === cat}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedCategory === cat
                            ? 'bg-teal-100 text-teal-700 font-medium'
                            : 'hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 难度级别 */}
                <div className="mb-6">
                  <p className="block text-sm font-medium text-gray-700 mb-2">难度级别</p>
                  <div className="space-y-2">
                    {allLevels.map((level) => (
                      <button
                        type="button"
                        key={level.value}
                        onClick={() => setFilter('level', level.value, 'all')}
                        aria-pressed={selectedLevel === level.value}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedLevel === level.value
                            ? 'bg-teal-100 text-teal-700 font-medium'
                            : 'hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        {level.label}
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 课程列表 */}
          <div className="flex-1">
            {/* 排序和结果数 */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <span className="text-gray-600">共 {filtered.length} 门课程</span>
                {comingSoonCount > 0 && (
                  <span className="ml-2 text-xs text-gray-500">
                    （另有 {comingSoonCount} 门筹备中课程未计入可购列表）
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="course-sort" className="text-sm text-gray-500">
                  排序：
                </label>
                <select
                  id="course-sort"
                  value={sortBy}
                  onChange={(e) => setFilter('sort', e.target.value, 'popular')}
                  className="border rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-teal-500"
                >
                  <option value="popular">最受欢迎</option>
                  <option value="newest">最新上线</option>
                  <option value="price">价格从低到高</option>
                </select>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
                <p className="text-gray-500 text-lg">没有找到匹配的课程</p>
                <p className="text-gray-400 text-sm mt-2">
                  尝试调整关键词、切换等级，或清除筛选条件恢复全部课程
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-4"
                  onClick={() => setSearchParams({})}
                >
                  清除筛选条件
                </Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {paginatedCourses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <nav
                    aria-label="课程分页"
                    className="mt-8 flex items-center justify-center gap-3"
                  >
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={safePage <= 1}
                      onClick={() => setFilter('page', String(safePage - 1), '1')}
                    >
                      上一页
                    </Button>
                    <span className="text-sm text-gray-600">
                      第 {safePage} / {totalPages} 页
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={safePage >= totalPages}
                      onClick={() => setFilter('page', String(safePage + 1), '1')}
                    >
                      下一页
                    </Button>
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
