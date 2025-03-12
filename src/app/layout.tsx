import type { Metadata } from 'next';
import { Dancing_Script, Nunito_Sans } from 'next/font/google';
import { CoreHeader } from '@/app/modules/core/components/core-header.component';

import './globals.css';
import { CoreFooter } from './modules/core/components/core-footer.component';
import { pathname } from './routes';
import { AosProvider } from './modules/core/providers/AosProvider.provider';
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
          <CoreHeader />
          {children}
          <CoreFooter />
        </AosProvider>
      </body>
    </html>
  );
}
