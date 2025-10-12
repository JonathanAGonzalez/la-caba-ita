import NextLink from 'next/link';
import { type LinkProps } from '../../types/navigation.types';
import { cn } from '../../utils/cn.util';

export const Link = ({ href, text, isActive = false }: LinkProps) => {
  return (
    <NextLink
      href={href}
      className={cn(
        'hover:text-[var(--brand-brown-light)] transition-colors',
        isActive && 'active-link'
      )}
    >
      {text}
    </NextLink>
  );
};

