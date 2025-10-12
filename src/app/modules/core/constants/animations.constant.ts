import type { Variants } from 'framer-motion';

export const fadeInUp: Variants = {
  hidden: { 
    opacity: 0, 
    y: 20 
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      staggerChildren: 0.1,
    },
  },
};

export const fadeIn: Variants = {
  hidden: { 
    opacity: 0, 
    y: 10 
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { 
      duration: 0.4 
    },
  },
};

export const hoverTransition = {
  type: 'spring' as const,
  stiffness: 400,
};

export const scaleOnHover = {
  whileHover: { scale: 1.08 },
  transition: hoverTransition,
};

export const scaleRotateOnHover = (rotation: number) => ({
  whileHover: { scale: 1.08, rotate: rotation },
  transition: hoverTransition,
});

export const tapAnimation = {
  whileTap: { scale: 0.98 },
};

export const menuIconAnimation = {
  initial: { rotate: -90, opacity: 0 },
  animate: { rotate: 0, opacity: 1 },
  exit: { rotate: 90, opacity: 0 },
  transition: { duration: 0.2 },
};

