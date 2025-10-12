import NextLink from 'next/link';
import Image from 'next/image';
import logo from '@/app/modules/assets/images/logo.svg';

export const Logo = () => {
  return (
    <NextLink 
      href="/" 
      id="logo" 
      data-aos="fade-right"
      aria-label="Ir a la página principal"
    >
      <Image 
        src={logo.src} 
        height={24} 
        width={55} 
        alt="Logo de La Cabaña Ita" 
        priority
      />
    </NextLink>
  );
};

