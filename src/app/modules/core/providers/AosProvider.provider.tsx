'use client';
import AOS from 'aos';
import { useEffect } from 'react';
import { type ChildrenProps } from '../types/common.types';
import 'aos/dist/aos.css';

export const AosProvider = ({ children }: ChildrenProps) => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-in-out',
    });
  }, []);

  return <>{children}</>;
};
