import Image from 'next/image';
import {
  FaStar,
  FaStarHalfAlt,
  FaQuoteLeft,
  FaQuoteRight,
} from 'react-icons/fa';

interface ReviewCardProps {
  date: string;
  rating: number;
  reviewText: string;
  reviewerName: string;
  reviewerImage: string;
}

export const CoreReviewCard: React.FC<ReviewCardProps> = ({
  date,
  rating,
  reviewText,
  reviewerName,
  reviewerImage,
}) => {
  // Función para renderizar estrellas basadas en la calificación
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`star-${i}`} className='text-yellow-400' />);
    }

    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key='half-star' className='text-yellow-400' />);
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <FaStar key={`empty-star-${i}`} className='text-yellow-200' />
      );
    }

    return stars;
  };

  return (
    <div className='w-full max-w-lg mx-auto p-6 rounded-lg shadow-md md:w-[470px] md:h-[286px] flex flex-col bg-white'>
      {/* Header with date and rating */}
      <div className='flex justify-between items-center mb-8'>
        <p className='text-gray-700 font-medium'>{date}</p>
        <div className='flex space-x-1'>{renderStars(rating)}</div>
      </div>

      {/* Review text */}
      <div className='flex-grow mb-8 relative'>
        <FaQuoteLeft className='text-gray-400 text-3xl absolute -left-3 -top-4' />
        <p className='text-gray-800 text-[14px] leading-relaxed pl-7 pr-4'>
          {reviewText}
        </p>
        <FaQuoteRight className='text-gray-400 text-3xl absolute -right-2 bottom-0' />
      </div>

      {/* Reviewer info */}
      <div className='flex items-center mt-auto'>
        <Image
          src={reviewerImage}
          alt={reviewerName}
          width={60}
          height={60}
          className='w-12 h-12 rounded-full object-cover mr-4'
        />
        <p className='font-medium text-gray-800 text-lg'>{reviewerName}</p>
      </div>
    </div>
  );
};
