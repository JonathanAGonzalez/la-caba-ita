'use client';
import { useEffect, useState } from 'react';
import { CoreButton } from './core-button.components';
import { CoreLayoutContainer } from './core-layout-container.component';
import { CoreLogo } from './core-logo.component';
import { CoreMenuButton } from './core-button-burger.component';
import { generateWhatsAppURL } from '../utils/cta/generateWhatsAppURL.util';
import { CoreMenu } from './core-menu.component';

export const CoreHeader = () => {
  const [isOpen, setIsOpen] = useState(false);

  const onPressCTA = () => {
    if (typeof window !== 'undefined') {
      window.open(generateWhatsAppURL());
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && isOpen) {
      const body = document.querySelector('body');
      if (body) {
        body.style.overflow = 'hidden';
      }
    } else {
      const body = document.querySelector('body');
      if (body) {
        body.style.overflow = 'auto';
      }
    }
  }, [isOpen]);

  return (
    <div className='brand-white sticky top-0 z-30 -scroll-m-7'>
      <CoreLayoutContainer>
        <header className='h-[80px] flex items-center justify-between px-4 md:h-[120px]'>
          <CoreLogo />

          <CoreMenuButton isOpen={isOpen} setIsOpen={setIsOpen} />

          {/* Menú de navegación */}
          <CoreMenu isOpen={isOpen} onCloseMenu={() => setIsOpen(false)} />

          <div className='hidden md:block' data-aos='fade-left'>
            <CoreButton
              onPress={() => {
                onPressCTA();
              }}
            >
              Contáctanos
            </CoreButton>
          </div>
        </header>
      </CoreLayoutContainer>
    </div>
  );
};
