'use client';

import { useEffect, useState } from 'react';
import ReactDatePicker, { registerLocale } from 'react-datepicker';
import { es } from 'date-fns/locale/es';
import { motion, AnimatePresence } from 'framer-motion';
import 'react-datepicker/dist/react-datepicker.css';
import { type DatePickerProps } from '../../types/form.types';
import { DATE_CONFIG } from '../../constants/config.constant';
import { cn } from '../../utils/cn.util';
import { DatePickerStyles } from './DatePickerStyles';

registerLocale(DATE_CONFIG.locale, es);

export const DatePicker = ({
  selectedDate,
  setSelectedDate,
  isDefaultValue = false,
  className,
}: DatePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isDefaultValue && !selectedDate) {
      setSelectedDate(new Date());
    }
  }, [isDefaultValue, selectedDate, setSelectedDate]);

  return (
    <motion.div
      className={cn('flex justify-center items-center relative', className)}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative border border-gray-300 md:max-w-auto max-w-[115px] rounded-lg transition-all duration-300 hover:border-[#887957] hover:shadow-sm focus-within:border-[#887957] focus-within:shadow-md bg-white">
        <ReactDatePicker
          selected={selectedDate}
          onChange={setSelectedDate}
          locale={DATE_CONFIG.locale}
          dateFormat={DATE_CONFIG.dateFormat}
          className="h-12 w-full flex items-center rounded-lg px-3 py-2 text-gray-700 border-none focus:outline-none bg-transparent font-normal cursor-pointer"
          placeholderText="Selecciona una fecha"
          onCalendarOpen={() => setIsOpen(true)}
          onCalendarClose={() => setIsOpen(false)}
          calendarClassName="modern-datepicker"
          popperClassName="datepicker-popper"
          popperPlacement="bottom-start"
        />
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.03 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 pointer-events-none bg-[#887957] rounded-lg"
            />
          )}
        </AnimatePresence>
      </div>
      <DatePickerStyles />
    </motion.div>
  );
};

