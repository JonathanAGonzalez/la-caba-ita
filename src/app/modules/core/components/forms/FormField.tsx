import { type ReactNode, type ElementType } from 'react';
import { motion, type Variants } from 'framer-motion';
import { scaleRotateOnHover } from '../../constants/animations.constant';

interface FormFieldProps {
  icon: ElementType;
  label: string;
  children: ReactNode;
  variants?: Variants;
  className?: string;
}

export const FormField = ({
  icon: Icon,
  label,
  children,
  variants,
  className = 'flex items-start gap-3 w-full md:w-[180px] md:flex-1 md:max-w-auto md:min-w-auto group',
}: FormFieldProps) => {
  return (
    <motion.div className={className} variants={variants}>
      <motion.div {...scaleRotateOnHover(3)}>
        <Icon className="text-xl min-w-[20px] text-[#887957] group-hover:text-[#6b5d4f] transition-colors" />
      </motion.div>
      <div className="flex-1">
        <label className="text-sm font-medium text-gray-600 mb-1 block">
          {label}
        </label>
        {children}
      </div>
    </motion.div>
  );
};

