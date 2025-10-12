import { motion } from 'framer-motion';
import { type CabinOption } from '../../types/form.types';
import { INPUT_BASE_CLASSES } from '../../constants/styles.constant';

interface CabinSelectProps {
  value: string;
  onChange: (value: CabinOption) => void;
}

export const CabinSelect = ({ value, onChange }: CabinSelectProps) => {
  const cabins: Array<{ value: CabinOption; label: string }> = [
    { value: '1', label: 'Número 1' },
    { value: '2', label: 'Número 2' },
    { value: '3', label: 'Número 3' },
    { value: '4', label: 'Número 4' },
  ];

  return (
    <motion.select
      className={`${INPUT_BASE_CLASSES} cursor-pointer`}
      value={value}
      onChange={(e) => {
        e.stopPropagation();
        onChange(e.target.value as CabinOption);
      }}
      whileFocus={{ scale: 1.01 }}
      aria-label="Seleccionar cabaña"
    >
      {cabins.map((cabin) => (
        <option key={cabin.value} value={cabin.value}>
          {cabin.label}
        </option>
      ))}
    </motion.select>
  );
};

