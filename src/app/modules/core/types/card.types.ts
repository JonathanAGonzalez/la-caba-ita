import { ElementType } from 'react';

export interface ServiceCardProps {
  Icon: ElementType;
  text: string;
  delayAos?: string;
}

export interface ReviewCardProps {
  date: string;
  rating: number;
  reviewText: string;
  reviewerName: string;
  reviewerImage: string;
}

export interface Review extends ReviewCardProps {}

