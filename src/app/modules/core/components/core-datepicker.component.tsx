'use client';
import { useEffect } from 'react';
import ReactDatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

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
    <div className='flex justify-center items-center'>
      <div className='relative  border border-gray-200 md:max-w-auto max-w-[115px] rounded-xl'>
        <ReactDatePicker
          selected={selectedDate}
          onChange={handleChange}
          locale='es'
          dateFormat='dd/MM/yyyy'
          className='h-12 flex items-center rounded-lg p-2 text-gray-800 border-none focus:outline-none'
          placeholderText='Selecciona una fecha'
        />
      </div>
    </div>
  );
};
