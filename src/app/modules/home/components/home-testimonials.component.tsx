import { pathname } from '@/app/routes';
import { CoreCarouselInifinite } from '../../core/components/core-carousel-infinite.component';

export const HomeTestimonials = () => {
  return (
    <section className='mt-20 scroll-m-32' id={pathname.testimonials.id}>
      <h2 className='brand-title font-bold text-3xl mb-2 text-center'>
        Testimonios
      </h2>
      <CoreCarouselInifinite />
    </section>
  );
};
