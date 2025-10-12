'use client';

import { useState, useEffect } from 'react';
import { SCROLL_CONFIG } from '../constants/config.constant';

export const useActiveSection = (): string => {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll<HTMLElement>('section');
      let currentSection = '';

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const { sectionThreshold } = SCROLL_CONFIG;

        if (rect.top <= sectionThreshold && rect.bottom >= sectionThreshold) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return activeSection;
};

