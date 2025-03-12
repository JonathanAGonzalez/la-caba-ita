import { Children } from '../types/children.type';

interface CoreButtonProps extends Children {
  onPress?: () => void;
}

export const CoreButton = ({ children, onPress }: CoreButtonProps) => {
  return (
    <button
      onClick={onPress}
      className='bg-[#7B6B45] w-full whitespace-nowrap text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 cursor-pointer'
    >
      {children}
    </button>
  );
};
