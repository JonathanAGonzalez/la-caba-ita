'use client';
import { useEffect, useState } from 'react';
import ReactDatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { motion, AnimatePresence } from 'framer-motion';
import { registerLocale } from 'react-datepicker';
import { es } from 'date-fns/locale/es';
registerLocale('es', es);

interface DatePickerProps {
  isDefaultValue: boolean;
  setSelectedDate: (date: Date | null) => void;
  selectedDate: Date | null;
}

export const DatePicker = ({
  isDefaultValue,
  setSelectedDate,
  selectedDate,
}: DatePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const handleChange = (date: Date | null) => {
    setSelectedDate(date);
  };

  // Establece la fecha actual al montar el componente
  useEffect(() => {
    if (isDefaultValue) {
      setSelectedDate(new Date());
    }
  }, [isDefaultValue, setSelectedDate]);

  return (
    <motion.div 
      className='flex justify-center items-center relative'
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
    >
      <div className='relative border border-gray-300 md:max-w-auto max-w-[115px] rounded-lg transition-all duration-300 hover:border-[#887957] hover:shadow-sm focus-within:border-[#887957] focus-within:shadow-md bg-white'>
        <ReactDatePicker
          selected={selectedDate}
          onChange={handleChange}
          locale='es'
          dateFormat='dd/MM/yyyy'
          className='h-12 w-full flex items-center rounded-lg px-3 py-2 text-gray-700 border-none focus:outline-none bg-transparent font-normal cursor-pointer'
          placeholderText='Selecciona una fecha'
          onCalendarOpen={() => setIsOpen(true)}
          onCalendarClose={() => setIsOpen(false)}
          calendarClassName='modern-datepicker'
          popperClassName='datepicker-popper'
          popperPlacement='bottom-start'
        />
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.03 }}
              exit={{ opacity: 0 }}
              className='absolute inset-0 pointer-events-none bg-[#887957] rounded-lg'
            />
          )}
        </AnimatePresence>
      </div>
      <style jsx global>{`
        .datepicker-popper {
          z-index: 9999 !important;
        }
        
        .modern-datepicker {
          font-family: inherit;
          border: 1px solid #d1d5db !important;
          border-radius: 12px !important;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.03) !important;
          overflow: hidden;
          animation: slideDown 0.3s ease-out;
          background: #fafafa !important;
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .modern-datepicker .react-datepicker__header {
          background: #887957 !important;
          border-bottom: none !important;
          padding: 18px 10px !important;
          border-radius: 0 !important;
        }
        
        .modern-datepicker .react-datepicker__current-month,
        .modern-datepicker .react-datepicker__day-name {
          color: #ffffff !important;
          font-weight: 500 !important;
          font-size: 0.9rem !important;
        }
        
        .modern-datepicker .react-datepicker__day {
          border-radius: 6px !important;
          transition: all 0.2s ease !important;
          margin: 2px !important;
          color: #4b5563 !important;
          font-weight: 400 !important;
        }
        
        .modern-datepicker .react-datepicker__day:hover {
          background: #887957 !important;
          color: white !important;
          transform: scale(1.05) !important;
        }
        
        .modern-datepicker .react-datepicker__day--selected {
          background: #6b5d4f !important;
          color: white !important;
          font-weight: 600 !important;
          transform: scale(1.02) !important;
        }
        
        .modern-datepicker .react-datepicker__day--keyboard-selected {
          background: rgba(136, 121, 87, 0.15) !important;
          color: #4b5563 !important;
        }
        
        .modern-datepicker .react-datepicker__day--today {
          font-weight: 600 !important;
          color: #887957 !important;
          border: 1px solid #887957 !important;
          background: rgba(136, 121, 87, 0.05) !important;
        }
        
        .modern-datepicker .react-datepicker__navigation {
          top: 18px !important;
        }
        
        .modern-datepicker .react-datepicker__navigation-icon::before {
          border-color: #ffffff !important;
          border-width: 2px 2px 0 0 !important;
        }
        
        .modern-datepicker .react-datepicker__month {
          margin: 12px !important;
          background: white !important;
          padding: 8px !important;
          border-radius: 8px !important;
        }
        
        .modern-datepicker .react-datepicker__triangle {
          display: none !important;
        }
      `}</style>
    </motion.div>
  );
};
