import { ElementType } from 'react';

interface CoreCardServiceProps {
  Icon: ElementType; // Asegura que Icon es un componente
  text: string;
  delayAos?: string;
}

export const CoreCardService = ({
  Icon,
  text,
  delayAos = '100',
}: CoreCardServiceProps) => {
  return (
    <div
      data-aos='fade-up'
      data-aos-delay={delayAos}
      className='flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-md h-[170px] md:min-w-[280px] md:h-[250px]'
    >
      <Icon className='text-4xl text-[#84754E]' />
      <h3 className='mt-3 text-lg font-medium text-[#84754E]'>{text}</h3>
    </div>
  );
};
