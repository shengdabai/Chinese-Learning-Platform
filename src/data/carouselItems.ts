import banner1 from '@/assets/covers/banner-1.svg';
import banner2 from '@/assets/covers/banner-2.svg';
import banner3 from '@/assets/covers/banner-3.svg';

export interface CarouselItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  buttonText?: string;
  buttonLink?: string;
  backgroundColor?: string;
}

export const mockCarouselItems: CarouselItem[] = [
  {
    id: '1',
    title: '免费试听与分级路径',
    subtitle: '零基础到商务实战',
    description: '先免费体验示例对话与声调拆解，再按目标选择进阶方案',
    image: banner1,
    buttonText: '浏览课程',
    buttonLink: '/courses',
    backgroundColor: '#4ECDC4',
  },
  {
    id: '2',
    title: 'HSK考试冲刺班',
    subtitle: '考试季备考',
    description: '系统梳理核心语法与高频词，助你高效准备 HSK',
    image: banner2,
    buttonText: '了解详情',
    buttonLink: '/courses/3',
    backgroundColor: '#F7F3E9',
  },
  {
    id: '3',
    title: '商务中文实战',
    subtitle: '职场必备',
    description: '真实会议、邮件与谈判场景演练，提升职场中文沟通能力',
    image: banner3,
    buttonText: '开始学习',
    buttonLink: '/courses/2',
    backgroundColor: '#2C3E50',
  },
];
