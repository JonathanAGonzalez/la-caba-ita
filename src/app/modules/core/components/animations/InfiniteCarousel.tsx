'use client';

import { useRef } from 'react';
import { ReviewCard } from '../cards/ReviewCard';
import { type Review } from '../../types/card.types';
import { CAROUSEL_CONFIG } from '../../constants/config.constant';
import { useInfiniteCarousel } from '../../hooks/useInfiniteCarousel.hook';

interface InfiniteCarouselProps {
  reviews: Review[];
  speed?: number;
}

export const InfiniteCarousel = ({ 
  reviews, 
  speed = CAROUSEL_CONFIG.scrollSpeed 
}: InfiniteCarouselProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const duplicatedReviews = Array(CAROUSEL_CONFIG.reviewSets)
    .fill(reviews)
    .flat();

  useInfiniteCarousel(containerRef, reviews.length, speed);

  return (
    <div className="relative">
      <CarouselGradient direction="left" />
      <CarouselGradient direction="right" />
      
      <div className="overflow-hidden py-6 relative w-full">
        <div
          ref={containerRef}
          className="flex gap-6"
          style={{ willChange: 'transform' }}
        >
          {duplicatedReviews.map((review, index) => (
            <div key={index} className="min-w-[280px] flex-shrink-0">
              <ReviewCard {...review} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CarouselGradient = ({ direction }: { direction: 'left' | 'right' }) => {
  const gradientClasses = direction === 'left'
    ? 'bg-gradient-to-r from-[var(--brand-white)] to-transparent left-0'
    : 'bg-gradient-to-l from-[var(--brand-white)] to-transparent right-0';

  return (
    <div 
      className={`w-[100px] h-full z-20 absolute top-0 ${gradientClasses}`}
      aria-hidden="true"
    />
  );
};

