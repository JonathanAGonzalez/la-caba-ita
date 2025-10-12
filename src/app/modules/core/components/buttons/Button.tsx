import { type ButtonProps, BUTTON_VARIANTS, BUTTON_SIZES } from '../../types/button.types';
import { cn } from '../../utils/cn.util';

export const Button = ({
  children,
  onPress,
  variant = 'primary',
  size = 'md',
  fullWidth = true,
  isLoading = false,
  className,
  disabled,
  ...rest
}: ButtonProps) => {
  const baseClasses = 'rounded-lg font-medium transition-opacity cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  const variantClasses = BUTTON_VARIANTS[variant];
  const sizeClasses = BUTTON_SIZES[size];
  const widthClasses = fullWidth ? 'w-full' : '';

  return (
    <button
      onClick={onPress}
      className={cn(
        baseClasses,
        variantClasses,
        sizeClasses,
        widthClasses,
        'whitespace-nowrap',
        className
      )}
      disabled={disabled || isLoading}
      {...rest}
    >
      {isLoading ? 'Cargando...' : children}
    </button>
  );
};

