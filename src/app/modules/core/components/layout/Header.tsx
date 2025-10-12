'use client';

import { useEffect, useState } from 'react';
import { Button } from '../buttons/Button';
import { Container } from './Container';
import { Logo } from '../navigation/Logo';
import { MenuButton } from '../buttons/MenuButton';
import { generateWhatsAppURL } from '../../utils/whatsapp.util';
import { Menu } from '../navigation/Menu';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleContactClick = () => {
    if (typeof window !== 'undefined') {
      window.open(generateWhatsAppURL());
    }
  };

  // Control del scroll del body cuando el menú móvil está abierto
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const body = document.querySelector('body');
    if (!body) return;

    body.style.overflow = isOpen ? 'hidden' : 'auto';
  }, [isOpen]);

  return (
    <div className="brand-white sticky top-0 z-30 -scroll-m-7">
      <Container>
        <header className="h-[80px] flex items-center justify-between px-4 md:h-[120px]">
          <Logo />

          <MenuButton isOpen={isOpen} setIsOpen={setIsOpen} />

          <Menu isOpen={isOpen} onCloseMenu={() => setIsOpen(false)} />

          <div className="hidden md:block" data-aos="fade-left">
            <Button onPress={handleContactClick}>
              Contáctanos
            </Button>
          </div>
        </header>
      </Container>
    </div>
  );
};

