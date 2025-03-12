import { dataMock } from '@/app/data/brand.data';
import { pathname } from '@/app/routes';
import Link from 'next/link';

export const CoreFooter = () => {
  return (
    <footer className='bg-brand-brown py-12 w-full mt-20'>
      <div className='container mx-auto px-4 flex flex-wrap justify-between'>
        {/* Columna 1 - Paradise view y testimonio */}
        <section className='w-full md:w-1/4 mb-8 md:mb-0'>
          <h3 className='text-3xl font-normal dancing-script-font text-white mb-4'>
            {dataMock.brand}
          </h3>
          <p className='text-sm text-gray-100'>{dataMock.footer.description}</p>
        </section>

        {/* Columna 2 - Quick links */}
        <section className='w-full md:w-1/5 mb-8 md:mb-0'>
          <h4 className='text-lg font-medium text-white mb-4'>Menu</h4>
          <nav>
            <ul className='space-y-2'>
              <li>
                <Link
                  href={pathname.home.value}
                  className='text-gray-200 hover:text-white text-sm'
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href={pathname.services.value}
                  className='text-gray-200 hover:text-white text-sm'
                >
                  Servicios
                </Link>
              </li>
              <li>
                <Link
                  href={pathname.gallery.value}
                  className='text-gray-200 hover:text-white text-sm'
                >
                  Galeria de imagenes
                </Link>
              </li>
              <li>
                <Link
                  href='#'
                  className='text-gray-200 hover:text-white text-sm'
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </nav>
        </section>

        {/* Columna 3 - Company */}
        {/* <section className='w-full md:w-1/5 mb-8 md:mb-0'>
          <h4 className='text-lg font-medium text-white mb-4'>Company</h4>
          <nav>
            <ul className='space-y-2'>
              <li>
                <Link
                  href='#'
                  className='text-gray-200 hover:text-white text-sm'
                >
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link
                  href='#'
                  className='text-gray-200 hover:text-white text-sm'
                >
                  Refund policy
                </Link>
              </li>
              <li>
                <Link
                  href='#'
                  className='text-gray-200 hover:text-white text-sm'
                >
                  F.A.Q
                </Link>
              </li>
              <li>
                <Link
                  href='#'
                  className='text-gray-200 hover:text-white text-sm'
                >
                  About
                </Link>
              </li>
            </ul>
          </nav>
        </section> */}

        {/* Columna 4 - Social media */}
        <section className='w-full md:w-1/5 mb-8 md:mb-0'>
          <h4 className='text-lg font-medium text-white mb-4'>
            Redes Sociales
          </h4>
          <nav>
            <ul className='space-y-2'>
              <li>
                <Link
                  href='#'
                  className='text-gray-200 hover:text-white text-sm'
                >
                  Facebook
                </Link>
              </li>
              <li>
                <Link
                  href='#'
                  className='text-gray-200 hover:text-white text-sm'
                >
                  Twitter
                </Link>
              </li>
              <li>
                <Link
                  href='#'
                  className='text-gray-200 hover:text-white text-sm'
                >
                  Instagram
                </Link>
              </li>
              <li>
                <Link
                  href='#'
                  className='text-gray-200 hover:text-white text-sm'
                >
                  LinkedIn
                </Link>
              </li>
            </ul>
          </nav>
        </section>
      </div>
    </footer>
  );
};
