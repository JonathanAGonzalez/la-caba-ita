import Link from 'next/link';

interface CoreLiProps {
  href: string;
  text: string;
  isActive?: boolean;
}

export const CoreLink = ({ href, text, isActive = false }: CoreLiProps) => {
  return (
    <Link
      className={`${isActive ? 'active-link' : ''} hover:brand-brown-light`}
      href={href}
    >
      {text}
    </Link>
  );
};
