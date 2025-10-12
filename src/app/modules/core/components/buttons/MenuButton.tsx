import { motion } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { type MenuButtonProps } from '../../types/navigation.types';
import { menuIconAnimation } from '../../constants/animations.constant';

export const MenuButton = ({ isOpen, setIsOpen }: MenuButtonProps) => {
  const handleToggle = () => setIsOpen(!isOpen);

  return (
    <motion.button
      onClick={handleToggle}
      className="p-2 rounded-md bg-gray-200 shadow-md md:hidden"
      whileTap={{ scale: 0.9 }}
      aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
      aria-expanded={isOpen}
    >
      <motion.div
        key={isOpen ? 'close' : 'menu'}
        {...menuIconAnimation}
      >
        {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
      </motion.div>
    </motion.button>
  );
};

