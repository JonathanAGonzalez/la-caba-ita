import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';

interface QuoteIconProps {
  type: 'left' | 'right';
}

export const QuoteIcon = ({ type }: QuoteIconProps) => {
  const isLeft = type === 'left';
  const Icon = isLeft ? FaQuoteLeft : FaQuoteRight;
  const positionClasses = isLeft 
    ? '-left-3 -top-4' 
    : '-right-2 bottom-0';

  return (
    <Icon
      className={`text-gray-400 text-3xl absolute ${positionClasses}`}
      aria-hidden="true"
    />
  );
};

