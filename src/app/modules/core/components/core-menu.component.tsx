'use client';
import { pathname } from '@/app/routes';
import { CoreLink } from './core-li.component';
import { useActiveSection } from '../hook/useActiveSession.hook';
import { useIsMobile } from '../hook/useIsMobile.hook';

export const CoreMenu = ({
  isOpen,
  onCloseMenu,
}: {
  isOpen: boolean;
  onCloseMenu: () => void;
}) => {
  const activeSectionPath = useActiveSection();
  const isMobile = useIsMobile();

  return (
    <nav
      data-aos={isMobile ? undefined : 'fade-left'}
      className={`absolute top-[80px] left-0 w-full bg-white shadow-md md:static md:w-auto md:bg-transparent md:shadow-none transition-transform ${
        isOpen
          ? 'translate-x-0 bg-white z-10 h-screen'
          : '-translate-x-full md:translate-x-0'
      }`}
    >
      <ul className='flex flex-col gap-6 items-center p-6 md:flex-row md:gap-14 md:p-0'>
        <li onClick={onCloseMenu}>
          <CoreLink
            isActive={pathname.root.value === activeSectionPath}
            href={pathname.home.value}
            text='Inicio'
          />
        </li>
        <li onClick={onCloseMenu}>
          <CoreLink
            isActive={pathname.services.id === activeSectionPath}
            href={pathname.services.value}
            text='Nuestras facilidades'
          />
        </li>
        <li onClick={onCloseMenu}>
          <CoreLink
            isActive={pathname.gallery.id === activeSectionPath}
            href={pathname.gallery.value}
            text='Galeria de imágenes'
          />
        </li>
        <li onClick={onCloseMenu}>
          <CoreLink
            isActive={pathname.testimonials.id === activeSectionPath}
            href={pathname.testimonials.value}
            text='Testimonios'
          />
        </li>
      </ul>
    </nav>
  );
};
