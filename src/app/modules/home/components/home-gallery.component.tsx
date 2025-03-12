import Image from 'next/image';

import home from '@/app/modules/assets/images/chalet/home.jpg';
import { pathname } from '@/app/routes';

export const HomeGallery = () => {
  return (
    <section className='mt-20 px-4 scroll-m-32' id={pathname.gallery.id}>
      <div className='text-center md:max-w-[60%] mx-auto'>
        <h2
          className='brand-title font-bold text-3xl mb-2 text-center'
          data-aos='fade-up'
        >
          Galeria de fotos
        </h2>

        <p className='text-gray-600' data-aos='fade-up' data-aos-delay='100'>
          Explora nuestra colección de imágenes inspiradoras sobre diseño,
          creatividad y procesos de trabajo. Cada foto captura una historia
          única detrás del arte y la innovación.
        </p>
      </div>

      <div className='md:flex md:flex-wrap justify-center gap-4 mt-4 grid grid-cols-2'>
        <div
          data-aos='fade-up'
          data-aos-delay='100'
          className='md:w-[390px] h-[170px] md:h-[250px] shadow-2xs rounded-2xl overflow-hidden'
        >
          <Image
            src={home.src}
            alt='Change by Design Book'
            width={300}
            height={200}
            className='w-full h-full object-cover'
          />
        </div>

        <div
          data-aos='fade-up'
          data-aos-delay='200'
          className='md:w-[390px] h-[170px] md:h-[250px] shadow-2xs rounded-2xl overflow-hidden'
        >
          <Image
            src={home.src}
            alt='Change by Design Book'
            width={300}
            height={200}
            className='w-full h-full object-cover'
          />
        </div>

        <div
          data-aos='fade-up'
          data-aos-delay='300'
          className='md:w-[390px] h-[170px] md:h-[250px] shadow-2xs rounded-2xl overflow-hidden'
        >
          <Image
            src={home.src}
            alt='Change by Design Book'
            width={300}
            height={200}
            className='w-full h-full object-cover'
          />
        </div>

        <div
          data-aos='fade-up'
          data-aos-delay='400'
          className='md:w-[390px] h-[170px] md:h-[250px] shadow-2xs rounded-2xl overflow-hidden'
        >
          <Image
            src={home.src}
            alt='Change by Design Book'
            width={300}
            height={200}
            className='w-full h-full object-cover'
          />
        </div>

        <div
          data-aos='fade-up'
          data-aos-delay='500'
          className='md:w-[390px] h-[170px] md:h-[250px] shadow-2xs rounded-2xl overflow-hidden'
        >
          <Image
            src={home.src}
            alt='Change by Design Book'
            width={300}
            height={200}
            className='w-full h-full object-cover'
          />
        </div>

        <div
          data-aos='fade-up'
          data-aos-delay='600'
          className='md:w-[390px] h-[170px] md:h-[250px] shadow-2xs rounded-2xl overflow-hidden'
        >
          <Image
            src={home.src}
            alt='Change by Design Book'
            width={300}
            height={200}
            className='w-full h-full object-cover'
          />
        </div>
      </div>
    </section>
  );
};
