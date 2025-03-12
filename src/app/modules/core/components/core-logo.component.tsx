import Image from 'next/image';
import Link from 'next/link';
import logo from '@/app/modules/assets/images/logo.svg';

export const CoreLogo = () => {
  return (
    <Link href='/' id='logo' data-aos='fade-right'>
      <Image src={logo.src} height={24} width={55} alt='Logo' />
    </Link>
  );
};
