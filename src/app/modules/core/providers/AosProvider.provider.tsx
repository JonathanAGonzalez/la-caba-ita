'use client';
import AOS from 'aos';
import { useEffect } from 'react';
import { Children } from '../types/children.type';
import 'aos/dist/aos.css';

export const AosProvider = ({ children }: Children) => {
  useEffect(() => {
    AOS.init();
  }, []);

  return children;
};
