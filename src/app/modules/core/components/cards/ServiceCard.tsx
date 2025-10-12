import { type ServiceCardProps } from '../../types/card.types';
import { CARD_BASE_CLASSES } from '../../constants/styles.constant';
import { cn } from '../../utils/cn.util';

export const ServiceCard = ({
  Icon,
  text,
  delayAos = '100',
}: ServiceCardProps) => {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delayAos}
      className={cn(
        CARD_BASE_CLASSES,
        'flex flex-col items-center justify-center',
        'h-[170px] md:min-w-[280px] md:h-[250px]',
        'hover:shadow-lg transition-shadow duration-300'
      )}
    >
      <Icon className="text-4xl text-[#84754E]" aria-hidden="true" />
      <h3 className="mt-3 text-lg font-medium text-[#84754E] text-center">
        {text}
      </h3>
    </div>
  );
};

