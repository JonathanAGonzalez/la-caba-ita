'use client';

import { pathname } from '@/app/routes';
import { Link } from './Link';
import { useActiveSection } from '../../hooks/useActiveSection.hook';
import { useIsMobile } from '../../hooks/useIsMobile.hook';
import { type MenuProps } from '../../types/navigation.types';
import { cn } from '../../utils/cn.util';

export const Menu = ({ isOpen, onCloseMenu }: MenuProps) => {
  const activeSectionPath = useActiveSection();
  const isMobile = useIsMobile();

  const menuItems = [
    {
      id: pathname.root.value,
      href: pathname.home.value,
      text: 'Inicio',
    },
    {
      id: pathname.services.id,
      href: pathname.services.value,
      text: 'Nuestras facilidades',
    },
    {
      id: pathname.gallery.id,
      href: pathname.gallery.value,
      text: 'Galeria de imágenes',
    },
    {
      id: pathname.testimonials.id,
      href: pathname.testimonials.value,
      text: 'Testimonios',
    },
  ];

  return (
    <nav
      data-aos={isMobile ? undefined : 'fade-left'}
      className={cn(
        'absolute top-[80px] left-0 w-full bg-white shadow-md',
        'md:static md:w-auto md:bg-transparent md:shadow-none',
        'transition-transform',
        isOpen
          ? 'translate-x-0 bg-white z-10 h-screen'
          : '-translate-x-full md:translate-x-0'
      )}
      aria-label="Navegación principal"
    >
      <ul className="flex flex-col gap-6 items-center p-6 md:flex-row md:gap-14 md:p-0">
        {menuItems.map((item) => (
          <li key={item.id} onClick={onCloseMenu}>
            <Link
              isActive={item.id === activeSectionPath}
              href={item.href}
              text={item.text}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
};

