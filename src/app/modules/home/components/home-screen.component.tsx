import { Container } from '@/app/modules/core';
import { HomeHeroBanner } from './home-hero-banner.component';
import { HomeServices } from './home-services.component';
import { HomeGallery } from './home-gallery.component';
import { HomeTestimonials } from './home-testimonials.component';

export const HomeScreen = () => {
  return (
    <Container>
      <main className='overflow-hidden'>
        <HomeHeroBanner />
        <HomeServices />
        <HomeGallery />
        <HomeTestimonials />
      </main>
    </Container>
  );
};
