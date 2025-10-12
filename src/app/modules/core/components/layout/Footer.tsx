import Link from 'next/link';
import { dataMock } from '@/app/data/brand.data';
import { pathname } from '@/app/routes';

export const Footer = () => {
  return (
    <footer className="bg-brand-brown py-12 w-full mt-20">
      <div className="container mx-auto px-4 flex flex-wrap justify-between">
        {/* Columna 1 - Información de la marca */}
        <section className="w-full md:w-1/4 mb-8 md:mb-0">
          <h3 className="text-3xl font-normal dancing-script-font text-white mb-4">
            {dataMock.brand}
          </h3>
          <p className="text-sm text-gray-100">
            {dataMock.footer.description}
          </p>
        </section>

        {/* Columna 2 - Menú de navegación */}
        <section className="w-full md:w-1/5 mb-8 md:mb-0">
          <h4 className="text-lg font-medium text-white mb-4">Menu</h4>
          <nav>
            <ul className="space-y-2">
              <FooterLink href={pathname.home.value} text="Inicio" />
              <FooterLink href={pathname.services.value} text="Servicios" />
              <FooterLink href={pathname.gallery.value} text="Galeria de imagenes" />
              <FooterLink href="#" text="Contacto" />
            </ul>
          </nav>
        </section>

        {/* Columna 3 - Redes sociales */}
        <section className="w-full md:w-1/5 mb-8 md:mb-0">
          <h4 className="text-lg font-medium text-white mb-4">
            Redes Sociales
          </h4>
          <nav>
            <ul className="space-y-2">
              <FooterLink href="#" text="Facebook" />
              <FooterLink href="#" text="Twitter" />
              <FooterLink href="#" text="Instagram" />
              <FooterLink href="#" text="LinkedIn" />
            </ul>
          </nav>
        </section>
      </div>
    </footer>
  );
};

const FooterLink = ({ href, text }: { href: string; text: string }) => (
  <li>
    <Link
      href={href}
      className="text-gray-200 hover:text-white text-sm transition-colors"
    >
      {text}
    </Link>
  </li>
);

