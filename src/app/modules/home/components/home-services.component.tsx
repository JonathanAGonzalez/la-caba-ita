import { FaSwimmingPool, FaWifi, FaTv } from 'react-icons/fa';
import { GiBarbecue } from 'react-icons/gi';
import { TbCarGarage } from 'react-icons/tb';
import { IoBedOutline } from 'react-icons/io5';
import { CoreCardService } from '../../core/components/core-card-service.component';
import { pathname } from '@/app/routes';
import { dataMock } from '@/app/data/brand.data';

export const HomeServices = () => {
  return (
    <section className='px-4 mt-20 scroll-m-32' id={pathname.services.id}>
      <article
        className='text-center md:max-w-[60%] mx-auto'
        data-aos='fade-up'
      >
        <h2 className='brand-title font-bold text-3xl mb-2'>
          Tu refugio ideal en {dataMock.brand} 🏡✨
        </h2>
        <p className='text-gray-600'>
          Relájate en nuestro lugar totalmente equipado, con pileta, WiFi, TV,
          Parrilla y todo lo que necesitas para una estadía inolvidable.
          <br />
          ¡Reservá ahora y viví la experiencia! ☀️
        </p>
      </article>

      <article
        className='md:flex md:flex-wrap gap-2 md:gap-12 mt-6 grid grid-cols-2 justify-center'
        data-aos='fade-up'
      >
        <CoreCardService delayAos='100' Icon={FaSwimmingPool} text='Pileta' />
        <CoreCardService delayAos='200' Icon={FaWifi} text='Wifi' />
        <CoreCardService delayAos='300' Icon={GiBarbecue} text='Parrilla' />
        <CoreCardService delayAos='400' Icon={TbCarGarage} text='Cochera' />
        <CoreCardService delayAos='500' Icon={IoBedOutline} text='Cuartos' />
        <CoreCardService delayAos='600' Icon={FaTv} text='Televisor' />
      </article>
    </section>
  );
};
