import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { type CarouselItem } from '@/data/carouselItems';

export type { CarouselItem };

export interface CarouselProps {
  items: CarouselItem[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  className?: string;
  onItemClick?: (item: CarouselItem) => void;
}

/**
 * 轮播图组件
 */
export const Carousel: React.FC<CarouselProps> = ({
  items,
  autoPlay = true,
  autoPlayInterval = 5000,
  showDots = true,
  showArrows = true,
  className,
  onItemClick,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const activeIndex = items.length ? currentIndex % items.length : 0;

  useEffect(() => {
    if (!autoPlay || isHovered || isFocused || items.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, isHovered, isFocused, items.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
  }, [items.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  }, [items.length]);

  const handleItemClick = (item: CarouselItem) => {
    onItemClick?.(item);
  };

  if (items.length === 0) {
    return (
      <div className={cn('w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center', className)}>
        <p className="text-gray-500">暂无轮播内容</p>
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-roledescription="轮播图"
      aria-label="推荐课程"
      className={cn('relative w-full h-96 overflow-hidden rounded-lg group', className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
      }}
    >
      {/* Carousel Items */}
      <div
        className="flex transition-transform duration-500 ease-in-out h-full"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            role="group"
            aria-roledescription="幻灯片"
            aria-label={`第 ${index + 1} 张，共 ${items.length} 张`}
            aria-hidden={index !== activeIndex}
            className="w-full h-full flex-shrink-0 relative"
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url("${item.image}")`,
                backgroundColor: item.backgroundColor || '#f3f4f6',
              }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-40" />

            {/* Content */}
            <div className="relative h-full flex items-center justify-center text-center text-white p-8">
              <div className="max-w-2xl">
                {item.subtitle && (
                  <p className="text-lg mb-2 opacity-90">{item.subtitle}</p>
                )}
                <h2 className="text-4xl md:text-5xl font-bold mb-4">{item.title}</h2>
                {item.description && (
                  <p className="text-xl mb-6 opacity-90">{item.description}</p>
                )}
                {item.buttonText && (
                  <Button
                    type="button"
                    tabIndex={index === activeIndex ? 0 : -1}
                    variant="secondary"
                    size="lg"
                    className="bg-teal-500 hover:bg-teal-600"
                    onClick={() => handleItemClick(item)}
                  >
                    {item.buttonText}
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      {showArrows && items.length > 1 && (
        <>
          <Button
            type="button"
            aria-label="上一张"
            variant="ghost"
            size="sm"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
            onClick={goToPrevious}
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            aria-label="下一张"
            variant="ghost"
            size="sm"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
            onClick={goToNext}
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </Button>
        </>
      )}

      {/* Dots Indicator */}
      {showDots && items.length > 1 && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {items.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`转到第 ${index + 1} 张`}
              aria-current={index === activeIndex ? 'true' : undefined}
              className={cn(
                'w-3 h-3 rounded-full transition-colors duration-200',
                index === activeIndex
                  ? 'bg-white'
                  : 'bg-white bg-opacity-50 hover:bg-opacity-75'
              )}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
