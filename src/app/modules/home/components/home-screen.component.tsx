import { HomeHeroBanner } from './home-hero-banner.component';
import { HomeServices } from './home-services.component';
import { HomeGallery } from './home-gallery.component';
import { HomeTestimonials } from './home-testimonials.component';

export const HomeScreen = () => {
  return (
    <main className='max-w-7xl mx-auto overflow-hidden'>
      <HomeHeroBanner />
      <HomeServices />
      <HomeGallery />
      <HomeTestimonials />
    </main>
  );
};
