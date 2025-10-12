import { ReactNode } from 'react';

export interface ChildrenProps {
  children: ReactNode;
}

export interface ClassNameProps {
  className?: string;
}

export interface BaseComponentProps extends ChildrenProps, ClassNameProps {}

export interface SelectOption {
  value: string | number;
  label: string;
}

export interface AosProps {
  'data-aos'?: string;
  'data-aos-delay'?: string;
  'data-aos-duration'?: string;
}

