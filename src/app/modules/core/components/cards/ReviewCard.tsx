import Image from 'next/image';
import { type ReviewCardProps } from '../../types/card.types';
import { CARD_BASE_CLASSES } from '../../constants/styles.constant';
import { cn } from '../../utils/cn.util';
import { StarRating } from './StarRating';
import { QuoteIcon } from './QuoteIcon';

export const ReviewCard = ({
  date,
  rating,
  reviewText,
  reviewerName,
  reviewerImage,
}: ReviewCardProps) => {
  return (
    <article
      className={cn(
        CARD_BASE_CLASSES,
        'w-full max-w-lg mx-auto md:w-[470px] md:h-[286px]',
        'flex flex-col'
      )}
    >
      <header className="flex justify-between items-center mb-8">
        <time className="text-gray-700 font-medium" dateTime={date}>
          {date}
        </time>
        <StarRating rating={rating} />
      </header>

      <div className="flex-grow mb-8 relative">
        <QuoteIcon type="left" />
        <p className="text-gray-800 text-[14px] leading-relaxed pl-7 pr-4">
          {reviewText}
        </p>
        <QuoteIcon type="right" />
      </div>

      <footer className="flex items-center mt-auto">
        <Image
          src={reviewerImage}
          alt={`Foto de perfil de ${reviewerName}`}
          width={60}
          height={60}
          className="w-12 h-12 rounded-full object-cover mr-4"
        />
        <p className="font-medium text-gray-800 text-lg">{reviewerName}</p>
      </footer>
    </article>
  );
};

