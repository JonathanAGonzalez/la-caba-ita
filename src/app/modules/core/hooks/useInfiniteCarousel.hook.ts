'use client';

import { useEffect, type RefObject } from 'react';

export const useInfiniteCarousel = (
  containerRef: RefObject<HTMLDivElement | null>,
  itemsCount: number,
  speed: number
) => {
  useEffect(() => {
    const container = containerRef.current;
    if (!container || itemsCount === 0) return;

    let position = 0;
    let animationId: number;

    const animate = () => {
      position -= speed;
      container.style.transform = `translateX(${position}px)`;

      // Calcular el ancho de un item completo (incluyendo gap)
      const firstCard = container.children[0] as HTMLElement;
      if (!firstCard) return;
      
      const cardWidth = firstCard.getBoundingClientRect().width + 24;

      if (-position >= cardWidth * itemsCount) {
        position += cardWidth * itemsCount;
      }

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [containerRef, itemsCount, speed]);
};

