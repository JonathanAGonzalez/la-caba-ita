export const THEME_COLORS = {
  primary: '#7B6B45',
  primaryHover: '#6b5d4f',
  accent: '#887957',
  accentHover: '#6b5d4f',
  brandBrown: '#84754E',
} as const;

export const INPUT_BASE_CLASSES = 
  'w-full h-12 px-3 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg ' +
  'transition-all duration-300 outline-none font-normal ' +
  'hover:border-[#887957] focus:border-[#887957] focus:shadow-md';

export const BUTTON_PRIMARY_CLASSES = 
  'bg-[#7B6B45] w-full whitespace-nowrap text-white px-6 py-3 rounded-lg ' +
  'font-medium hover:opacity-90 transition-opacity cursor-pointer';

export const CARD_BASE_CLASSES = 
  'bg-white rounded-2xl shadow-md p-6';

export const CONTAINER_CLASSES = 
  'max-w-7xl mx-auto';

export const ICON_HOVER_CLASSES = 
  'text-xl min-w-[20px] text-[#887957] group-hover:text-[#6b5d4f] transition-colors';

