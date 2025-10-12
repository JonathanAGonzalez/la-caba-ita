import type { Metadata } from 'next';
import { Dancing_Script, Nunito_Sans } from 'next/font/google';
import { Header, Footer, AosProvider } from '@/app/modules/core';

import './globals.css';
import { pathname } from './routes';
import { dataMock } from './data/brand.data';

const dancingScript = Dancing_Script({
  variable: '--font-dancing-script',
  subsets: ['latin'],
});

const nunitoSans = Nunito_Sans({
  variable: '--font-nunito-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: `${dataMock.brand} 🏡`,
  description:
    'Alquila una casa exclusiva con piscina, WiFi y todas las comodidades. Ideal para una escapada relajante en la naturaleza. Reserva ahora y vive la experiencia.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='es' id={pathname.home.id}>
      <body
        className={`${nunitoSans.variable} ${dancingScript.variable} antialiased brand-white `}
      >
        <AosProvider>
          <Header />
          {children}
          <Footer />
        </AosProvider>
      </body>
    </html>
  );
}
