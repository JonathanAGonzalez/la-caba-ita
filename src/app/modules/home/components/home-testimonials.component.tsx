import { pathname } from '@/app/routes';
import { InfiniteCarousel } from '@/app/modules/core';
import avatar from '@/app/modules/assets/images/avatar.webp';

export const HomeTestimonials = () => {
  const reviews = [
    {
      date: '2 Mar. 2023',
      rating: 4.5,
      reviewText:
        'El lugar perfecto para desconectar. Todo impecable, la atención excelente y la tranquilidad que se siente es única. Pasamos unos días maravillosos en familia.',
      reviewerName: 'Lautaro',
      reviewerImage: avatar.src,
    },
    {
      date: '5 Ene. 2024',
      rating: 5,
      reviewText:
        'El lugar perfecto para desconectar. Todo impecable, la atención excelente y la tranquilidad que se siente es única. Pasamos unos días maravillosos en familia.',
      reviewerName: 'Mariana',
      reviewerImage: avatar.src,
    },
    {
      date: '12 Dic. 2023',
      rating: 4,
      reviewText:
        'El lugar perfecto para desconectar. Todo impecable, la atención excelente y la tranquilidad que se siente es única. Pasamos unos días maravillosos en familia.',
      reviewerName: 'Carlos',
      reviewerImage: avatar.src,
    },
  ];

  return (
    <section className='mt-20 scroll-m-32' id={pathname.testimonials.id}>
      <h2 className='brand-title font-bold text-3xl mb-2 text-center'>
        Testimonios
      </h2>
      <InfiniteCarousel reviews={reviews} />
    </section>
  );
};
