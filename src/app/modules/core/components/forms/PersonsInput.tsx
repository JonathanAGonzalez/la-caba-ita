import { motion } from 'framer-motion';
import { INPUT_BASE_CLASSES } from '../../constants/styles.constant';

interface PersonsInputProps {
  value: number;
  onChange: (value: number) => void;
}

export const PersonsInput = ({ value, onChange }: PersonsInputProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue.length === 0 ? 0 : Number(newValue));
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.select();
  };

  return (
    <motion.input
      type="number"
      value={value || ''}
      onFocus={handleFocus}
      onChange={handleChange}
      className={`${INPUT_BASE_CLASSES} pl-4 text-lg text-left appearance-none max-w-[115px] md:max-w-auto`}
      inputMode="decimal"
      pattern="\d*"
      whileFocus={{ scale: 1.01 }}
      aria-label="Número de personas"
      min="1"
    />
  );
};

