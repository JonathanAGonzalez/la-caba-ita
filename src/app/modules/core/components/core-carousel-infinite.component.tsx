'use client';
import avatar from '@/app/modules/assets/images/avatar.webp';
import { CoreReviewCard } from '../../core/components/core-review-card.component';
import { useEffect, useRef } from 'react';

export const CoreCarouselInifinite = () => {
  const reviews = [
    {
      date: '2 Mar. 2023',
      rating: 4.5,
      reviewText:
        'El lugar perfecto para desconectar. Todo impecable, la atención excelente y la tranquilidad que se siente es única. Pasamos unos días maravillosos en familia.',
      reviewerName: 'Lautaro',
      reviewerImage: avatar.src,
    },
    {
      date: '5 Ene. 2024',
      rating: 5,
      reviewText:
        'El lugar perfecto para desconectar. Todo impecable, la atención excelente y la tranquilidad que se siente es única. Pasamos unos días maravillosos en familia.',
      reviewerName: 'Mariana',
      reviewerImage: avatar.src,
    },
    {
      date: '12 Dic. 2023',
      rating: 4,
      reviewText:
        'El lugar perfecto para desconectar. Todo impecable, la atención excelente y la tranquilidad que se siente es única. Pasamos unos días maravillosos en familia.',
      reviewerName: 'Carlos',
      reviewerImage: avatar.src,
    },
  ];

  // Duplicate the reviews for continuous scrolling
  // We use 5 sets which should be more than enough for all screen sizes
  const allReviews = [
    ...reviews,
    ...reviews,
    ...reviews,
    ...reviews,
    ...reviews,
  ];

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let position = 0;
    const speed = 0.5; // Pixels per frame - adjust for desired speed

    const animate = () => {
      position -= speed;
      container.style.transform = `translateX(${position}px)`;

      // Check if we need to reset
      const firstCardWidth =
        container.children[0].getBoundingClientRect().width + 24; // Width + gap

      if (-position >= firstCardWidth * reviews.length) {
        // Reset position by the width of one complete set
        position += firstCardWidth * reviews.length;
      }

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [reviews.length]);

  return (
    <div className='relative'>
      <div className='bg-gradient-to-r from-[var(--brand-white)] to-transparent w-[100px] h-full z-20 absolute top-0'></div>
      <div className='bg-gradient-to-l from-[var(--brand-white)] to-transparent w-[100px] h-full z-20 absolute top-0 right-0'></div>
      <div className='overflow-hidden py-6 relative w-full'>
        <div
          ref={containerRef}
          className='flex gap-6'
          style={{ willChange: 'transform' }} // Performance optimization
        >
          {allReviews.map((review, index) => (
            <div key={index} className='min-w-[280px] flex-shrink-0'>
              <CoreReviewCard {...review} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
