import { motion } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';

interface CoreMenuButtonProps {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}

export const CoreMenuButton = ({ isOpen, setIsOpen }: CoreMenuButtonProps) => {
  return (
    <motion.button
      onClick={() => setIsOpen(!isOpen)}
      className='p-2 rounded-md  bg-gray-200 shadow-md md:hidden'
      whileTap={{ scale: 0.9 }}
      aria-label='Toggle menu'
    >
      <motion.div
        key={isOpen ? 'close' : 'menu'}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        exit={{ rotate: 90, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
      </motion.div>
    </motion.button>
  );
};
