import { create } from 'zustand';
import course1Cover from '@/assets/covers/course-1.svg';
import course2Cover from '@/assets/covers/course-2.svg';
import course3Cover from '@/assets/covers/course-3.svg';
import course4Cover from '@/assets/covers/course-4.svg';
import course5Cover from '@/assets/covers/course-5.svg';
import course6Cover from '@/assets/covers/course-6.svg';

export const STORAGE_KEY = 'chinese_learning_state_v1';

// 课程数据类型定义
export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: number; // 分钟
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  tags: string[];
  lessons: number;
  language: string;
  status: 'published' | 'draft' | 'coming_soon';
  featured?: boolean;
  popular?: boolean;
  isNew?: boolean;
  createdAt: string;
  updatedAt: string;
}

// 用户数据类型定义
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  purchasedCourses: string[];
  learningProgress: Record<string, number>;
}

// 购物车项目类型定义
export interface CartItem {
  courseId: string;
  course: Course;
  quantity: number;
}

export type StorageStatus = 'ok' | 'recovered' | 'unavailable';

interface PersistedPayload {
  version: 1;
  cartCourseIds: string[];
  savedCourseIds: string[];
}

export interface HydrationResult {
  cart: CartItem[];
  savedCourseIds: string[];
  storageStatus: StorageStatus;
  storageNotice: string | null;
}

// 模拟课程数据
export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'HSK 1-2 零基础中文入门',
    description: '专为零基础学习者设计的中文入门课程，涵盖基础汉字、拼音、日常对话等内容。',
    instructor: '李老师',
    duration: 1200, // 20小时 = 1200分钟
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviewCount: 156,
    image: course1Cover,
    category: '初学入门',
    level: 'beginner',
    tags: ['HSK', '零基础', '拼音', '汉字'],
    lessons: 20,
    language: 'zh-CN',
    status: 'published',
    featured: true,
    popular: true,
    isNew: false,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-15',
  },
  {
    id: '2',
    title: '商务中文实战课程',
    description: '针对职场人士的商务中文课程，学习商务谈判、邮件写作、会议交流等实用技能。',
    instructor: '王老师',
    duration: 2100, // 35小时 = 2100分钟
    price: 599,
    rating: 4.9,
    reviewCount: 89,
    image: course2Cover,
    category: '商务中文',
    level: 'intermediate',
    tags: ['商务', '职场', '谈判', '邮件'],
    lessons: 35,
    language: 'zh-CN',
    status: 'published',
    featured: true,
    popular: true,
    isNew: true,
    createdAt: '2024-02-01',
    updatedAt: '2024-02-15',
  },
  {
    id: '3',
    title: 'HSK 6级冲刺班',
    description: '高级中文水平考试冲刺课程，系统复习语法、词汇，提供真题练习和应试技巧。',
    instructor: '张老师',
    duration: 3000, // 50小时 = 3000分钟
    price: 899,
    rating: 4.7,
    reviewCount: 234,
    image: course3Cover,
    category: '考试备考',
    level: 'advanced',
    tags: ['HSK6', '考试', '冲刺', '真题'],
    lessons: 50,
    language: 'zh-CN',
    status: 'published',
    featured: true,
    popular: false,
    isNew: false,
    createdAt: '2024-01-20',
    updatedAt: '2024-02-01',
  },
  {
    id: '4',
    title: '中国文化与传统节日',
    description: '深入了解中国传统文化、节日习俗、历史背景，提升文化素养和语言理解能力。',
    instructor: '陈老师',
    duration: 1500, // 25小时 = 1500分钟
    price: 399,
    rating: 4.6,
    reviewCount: 67,
    image: course4Cover,
    category: '文化课程',
    level: 'intermediate',
    tags: ['文化', '传统', '节日', '历史'],
    lessons: 25,
    language: 'zh-CN',
    status: 'published',
    featured: false,
    popular: true,
    isNew: false,
    createdAt: '2024-01-10',
    updatedAt: '2024-01-25',
  },
  {
    id: '5',
    title: '日常生活中文对话',
    description: '学习日常生活中的实用中文对话，包括购物、餐厅、交通、医院等场景。',
    instructor: '刘老师',
    duration: 900, // 15小时 = 900分钟
    price: 199,
    rating: 4.5,
    reviewCount: 123,
    image: course5Cover,
    category: '日常对话',
    level: 'beginner',
    tags: ['日常', '对话', '生活', '实用'],
    lessons: 15,
    language: 'zh-CN',
    status: 'published',
    featured: false,
    popular: true,
    isNew: true,
    createdAt: '2024-02-10',
    updatedAt: '2024-02-25',
  },
  {
    id: '6',
    title: '高级中文写作技巧',
    description: '提升中文写作水平，学习议论文、说明文、记叙文等不同文体的写作技巧。',
    instructor: '赵老师',
    duration: 2400, // 40小时 = 2400分钟
    price: 699,
    rating: 4.8,
    reviewCount: 45,
    image: course6Cover,
    category: '考试备考',
    level: 'advanced',
    tags: ['写作', '文体', '技巧', '高级'],
    lessons: 40,
    language: 'zh-CN',
    status: 'coming_soon',
    featured: false,
    popular: false,
    isNew: true,
    createdAt: '2024-03-01',
    updatedAt: '2024-03-15',
  },
];

function findCourseById(id: string, catalog: Course[] = mockCourses): Course | undefined {
  return catalog.find((course) => course.id === id);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

export function loadPersistedState(catalog: Course[] = mockCourses): HydrationResult {
  if (typeof window === 'undefined') {
    return { cart: [], savedCourseIds: [], storageStatus: 'ok', storageNotice: null };
  }

  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return {
      cart: [],
      savedCourseIds: [],
      storageStatus: 'unavailable',
      storageNotice: '浏览器隐私设置限制了本地存储，选课单与收藏仅在当前页面会话生效。',
    };
  }

  if (raw === null) {
    return { cart: [], savedCourseIds: [], storageStatus: 'ok', storageNotice: null };
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      Array.isArray(parsed) ||
      (parsed as Record<string, unknown>).version !== 1 ||
      !isStringArray((parsed as Record<string, unknown>).cartCourseIds) ||
      !isStringArray((parsed as Record<string, unknown>).savedCourseIds)
    ) {
      throw new Error('Invalid persisted schema');
    }

    const payload = parsed as PersistedPayload;
    const seenCart = new Set<string>();
    const cart: CartItem[] = [];
    for (const courseId of payload.cartCourseIds) {
      if (seenCart.has(courseId)) continue;
      const course = findCourseById(courseId, catalog);
      if (course && course.status === 'published') {
        seenCart.add(courseId);
        cart.push({ courseId: course.id, course, quantity: 1 });
      }
    }

    const seenSaved = new Set<string>();
    const savedCourseIds: string[] = [];
    for (const courseId of payload.savedCourseIds) {
      if (seenSaved.has(courseId)) continue;
      if (findCourseById(courseId, catalog)) {
        seenSaved.add(courseId);
        savedCourseIds.push(courseId);
      }
    }

    return { cart, savedCourseIds, storageStatus: 'ok', storageNotice: null };
  } catch {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore cleanup failure under restricted storage
    }
    return {
      cart: [],
      savedCourseIds: [],
      storageStatus: 'recovered',
      storageNotice: '检测到本地选课单或收藏数据已损坏，已自动重置并恢复安全状态。',
    };
  }
}

export function persistState(cart: CartItem[], savedCourseIds: string[]): StorageStatus {
  if (typeof window === 'undefined') return 'ok';
  const payload: PersistedPayload = {
    version: 1,
    cartCourseIds: cart.map((item) => item.courseId),
    savedCourseIds: [...new Set(savedCourseIds)],
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return 'ok';
  } catch {
    return 'unavailable';
  }
}

export function buildCourseInquiryBrief(cart: CartItem[], savedCourseIds: string[]): string {
  const lines: string[] = [
    '# 中文学堂 · 课程咨询与方案清单',
    '',
    '- 生态正式通道：https://zturnsgo.com/pricing ($119 商务中文实战方案)',
    '- 企业团队简报：https://zturnsgo.com/for-business ($490 企业简报与定制培训)',
    '- 说明：本清单不含任何个人隐私信息，可直接用于课程咨询或团队内部评审。',
    '',
    `## 已选课程（共 ${cart.length} 门）`,
  ];

  if (cart.length === 0) {
    lines.push('- 暂无已选课程');
  } else {
    let totalHours = 0;
    let referenceTotal = 0;
    for (const item of cart) {
      const hours = Number((item.course.duration / 60).toFixed(1));
      totalHours += hours;
      referenceTotal += item.course.price * item.quantity;
      lines.push(
        `- ${item.course.title} | 分类：${item.course.category} | 课时：${item.course.lessons} 节（${hours} 小时）| 目录参考价：¥${item.course.price.toFixed(2)}`
      );
    }
    lines.push('');
    lines.push(`- 预计总学时：${totalHours.toFixed(1)} 小时`);
    lines.push(`- 目录参考合计：¥${referenceTotal.toFixed(2)}`);
  }

  const savedCourses = savedCourseIds
    .map((id) => findCourseById(id))
    .filter((course): course is Course => Boolean(course));

  if (savedCourses.length > 0) {
    lines.push('');
    lines.push(`## 已收藏关注课程（共 ${savedCourses.length} 门）`);
    for (const course of savedCourses) {
      const statusLabel = course.status === 'published' ? '可立即试听' : '即将上线';
      lines.push(`- ${course.title}（${course.category} · ${statusLabel}）`);
    }
  }

  return lines.join('\n');
}

// 应用状态接口定义
interface AppState {
  // 用户相关状态
  user: User | null;
  isLoggedIn: boolean;

  // 课程相关状态
  courses: Course[];
  featuredCourses: Course[];
  categories: string[];

  // 购物车与收藏状态
  cart: CartItem[];
  savedCourseIds: string[];
  storageStatus: StorageStatus;
  storageNotice: string | null;

  // UI状态
  showNewUserModal: boolean;
  isLoading: boolean;

  // Actions
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;

  setCourses: (courses: Course[]) => void;
  setFeaturedCourses: (courses: Course[]) => void;

  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  updateCartQuantity: (courseId: string, quantity: number) => void;
  clearCart: () => void;

  toggleSavedCourse: (courseId: string) => void;
  isCourseSaved: (courseId: string) => boolean;
  hydrateFromStorage: () => void;
  dismissStorageNotice: () => void;

  setShowNewUserModal: (show: boolean) => void;
  setIsLoading: (loading: boolean) => void;
}

const initialHydrated = loadPersistedState(mockCourses);

// 创建Zustand store
export const useStore = create<AppState>((set, get) => ({
  // 初始状态
  user: null,
  isLoggedIn: false,
  courses: [],
  featuredCourses: [],
  categories: ['初学入门', '考试备考', '商务中文', '日常对话', '文化课程'],
  cart: initialHydrated.cart,
  savedCourseIds: initialHydrated.savedCourseIds,
  storageStatus: initialHydrated.storageStatus,
  storageNotice: initialHydrated.storageNotice,
  showNewUserModal: false,
  isLoading: false,

  // 用户相关actions
  setUser: (user) => set({ user, isLoggedIn: !!user }),

  // 账号后端尚未接入。接入真实认证前一律失败关闭：不创建会话、不返回 true。
  login: async () => {
    set({ user: null, isLoggedIn: false, isLoading: false });
    return false;
  },

  logout: () => {
    const { savedCourseIds } = get();
    const status = persistState([], savedCourseIds);
    set({
      user: null,
      isLoggedIn: false,
      cart: [],
      storageStatus: status,
      storageNotice:
        status === 'unavailable'
          ? '无法写入浏览器本地存储，当前更改仅保存在内存中。'
          : get().storageNotice,
    });
  },

  // 课程相关actions
  setCourses: (courses) => set({ courses }),
  setFeaturedCourses: (courses) => set({ featuredCourses: courses }),

  // 购物车相关actions
  addToCart: (course) => {
    const { cart, savedCourseIds } = get();
    // 数字课程只需一份；重复点击不增加隐藏数量或合计。
    if (course.status !== 'published' || cart.some((item) => item.courseId === course.id)) return;
    const nextCart = [...cart, { courseId: course.id, course, quantity: 1 }];
    const status = persistState(nextCart, savedCourseIds);
    set({
      cart: nextCart,
      storageStatus: status,
      storageNotice:
        status === 'unavailable'
          ? '浏览器存储空间已满或受限，课程已加入当前选单但未持久化。'
          : get().storageNotice,
    });
  },

  removeFromCart: (courseId) => {
    const { cart, savedCourseIds } = get();
    const nextCart = cart.filter((item) => item.courseId !== courseId);
    const status = persistState(nextCart, savedCourseIds);
    set({ cart: nextCart, storageStatus: status });
  },

  updateCartQuantity: (courseId, quantity) => {
    const { cart, savedCourseIds } = get();
    if (!Number.isFinite(quantity)) return;
    if (quantity <= 0) {
      get().removeFromCart(courseId);
      return;
    }

    const nextCart = cart.map((item) =>
      item.courseId === courseId ? { ...item, quantity: 1 } : item
    );
    const status = persistState(nextCart, savedCourseIds);
    set({ cart: nextCart, storageStatus: status });
  },

  clearCart: () => {
    const { savedCourseIds } = get();
    const status = persistState([], savedCourseIds);
    set({ cart: [], storageStatus: status });
  },

  // 收藏课程 actions
  toggleSavedCourse: (courseId) => {
    const { cart, savedCourseIds } = get();
    if (!findCourseById(courseId, get().courses.length ? get().courses : mockCourses)) return;
    const exists = savedCourseIds.includes(courseId);
    const nextSaved = exists
      ? savedCourseIds.filter((id) => id !== courseId)
      : [...savedCourseIds, courseId];
    const status = persistState(cart, nextSaved);
    set({
      savedCourseIds: nextSaved,
      storageStatus: status,
      storageNotice:
        status === 'unavailable'
          ? '浏览器存储受限，课程收藏仅在当前页面会话有效。'
          : get().storageNotice,
    });
  },

  isCourseSaved: (courseId) => get().savedCourseIds.includes(courseId),

  hydrateFromStorage: () => {
    const catalog = get().courses.length ? get().courses : mockCourses;
    const result = loadPersistedState(catalog);
    set({
      cart: result.cart,
      savedCourseIds: result.savedCourseIds,
      storageStatus: result.storageStatus,
      storageNotice: result.storageNotice,
    });
  },

  dismissStorageNotice: () => set({ storageNotice: null }),

  // UI状态actions
  setShowNewUserModal: (show) => set({ showNewUserModal: show }),
  setIsLoading: (loading) => set({ isLoading: loading }),
}));
