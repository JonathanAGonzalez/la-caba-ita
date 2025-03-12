'use client';
import Image from 'next/image';
import elFantasioImage from '../../assets/images/chalet/home-out.jpg';
import { CoreButton } from '@/app/modules/core/components/core-button.components';
import { CoreBookingForm } from '@/app/modules/core/components/core-booking-form.component';
import { generateWhatsAppURL } from '../../core/utils/cta/generateWhatsAppURL.util';
import { dataMock } from '@/app/data/brand.data';

export const HomeHeroBanner = () => {
  const onPressCTA = () => {
    if (typeof window !== 'undefined') {
      window.open(generateWhatsAppURL());
    }
  };

  return (
    <section className='flex flex-col md:flex-row items-center justify-between w-full min-h-[calc(100vh-120px)]  md:p-0 md:pl-4 p-4 relative'>
      {/* Texto e información */}
      <article
        data-aos='fade-right'
        className='w-full md:max-w-[500px] flex flex-col gap-6 '
      >
        <h2 className='text-5xl font-regular text-gray-900 dancing-script-font brand-title'>
          {dataMock.brand}
        </h2>
        <h2 className='text-5xl font-regular text-gray-900 dancing-script-font brand-title'>
          {dataMock.heroBanner.title}
        </h2>
        {/* 
        <h2 className='text-2xl font-bold text-gray-900'>
          ¡Tu escape perfecto en la naturaleza!
        </h2> */}
        <p className='text-gray-600'>{dataMock.heroBanner.description}</p>
        <div className='w-[200px] flex space-x-4'>
          <CoreButton onPress={onPressCTA}>Reservar ahora</CoreButton>

          {/* <button className='flex items-center space-x-2 text-[#008C76] font-medium'>
            <span className='w-10 h-10 flex items-center justify-center bg-[#008C76] text-white rounded-full'>
              ▶
            </span>
            <span>Take a tour</span>
          </button> */}
        </div>
      </article>

      {/* Imagen */}
      <div
        data-aos='zoom-in-down'
        className='w-full md:w-1/2 h-[calc(100vh-120px)] mt-4 md:mt-0'
      >
        <Image
          priority
          src={elFantasioImage.src}
          alt='Luxury Hotel'
          width={800}
          height={600}
          className='object-cover w-full h-full'
        />
      </div>

      <div className='absolute w-full bottom-6 left-0' data-aos='fade-up'>
        <CoreBookingForm />
      </div>
    </section>
  );
};
