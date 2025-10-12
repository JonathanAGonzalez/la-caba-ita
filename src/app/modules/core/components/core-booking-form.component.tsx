'use client';
import { useState } from 'react';
import { FaMapMarkerAlt, FaUser, FaRegCalendarAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { CoreButton } from './core-button.components';
import { DatePicker } from './core-datepicker.component';
import { generateWhatsAppURL } from '../utils/cta/generateWhatsAppURL.util';

export const CoreBookingForm = () => {
  const [optionSelected, setOptionSelected] = useState('1');
  const [persons, setPersons] = useState<string | number>(1);
  const [checkIn, setCheckIn] = useState<Date | null>(new Date());
  const [checkOut, setCheckOut] = useState<Date | null>(new Date());

  const formattedDateCheckIn =
    checkIn && new Date(checkIn).toLocaleDateString();
  const formattedDateCheckout =
    checkOut && new Date(checkOut).toLocaleDateString();

  const handleSubmit = (
    e:
      | React.MouseEvent<HTMLFormElement, MouseEvent>
      | React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (typeof window !== 'undefined') {
      window.open(
        generateWhatsAppURL({
          message: `${persons} ${
            Number(persons) > 1 ? 'personas' : 'persona'
          }, del ${formattedDateCheckIn} hasta ${formattedDateCheckout} me interesa la cabaña ${optionSelected}`,
        })
      );
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <motion.form
      className='w-[90%] max-w-5xl mx-auto p-6 bg-white shadow-lg rounded-xl grid grid-cols-2 sm:flex sm:flex-row sm:flex-wrap gap-4 sm:gap-6 justify-between items-center border border-gray-200'
      onSubmit={handleSubmit}
      variants={containerVariants}
      initial='hidden'
      animate='visible'
    >
      <motion.div 
        className='flex items-start gap-3 w-full md:w-[180px] md:flex-1 md:max-w-auto md:min-w-auto group'
        variants={itemVariants}
      >
        <motion.div
          whileHover={{ scale: 1.08, rotate: 3 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          <FaMapMarkerAlt className='text-xl min-w-[20px] text-[#887957] group-hover:text-[#6b5d4f] transition-colors' />
        </motion.div>
        <div className='flex-1'>
          <p className='text-sm font-medium text-gray-600 mb-1'>Cabaña</p>
          <motion.select
            className='w-full px-3 py-2 text-sm bg-white focus:outline-none h-12 border border-gray-300 rounded-lg transition-all duration-300 hover:border-[#887957] focus:border-[#887957] focus:shadow-md cursor-pointer font-normal text-gray-700'
            value={optionSelected}
            onChange={(e) => {
              e.stopPropagation();
              setOptionSelected(e.target.value);
            }}
            whileFocus={{ scale: 1.01 }}
          >
            <option value='1'>Número 1</option>
            <option value='2'>Número 2</option>
            <option value='3'>Número 3</option>
            <option value='4'>Número 4</option>
          </motion.select>
        </div>
      </motion.div>

      <motion.div 
        className='flex items-start gap-3 w-full md:w-[180px] md:flex-1 md:min-w-auto group'
        variants={itemVariants}
      >
        <motion.div
          whileHover={{ scale: 1.08, rotate: -3 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          <FaUser className='text-xl min-w-[20px] text-[#887957] group-hover:text-[#6b5d4f] transition-colors' />
        </motion.div>
        <div className='max-w-[115px] md:max-w-auto flex-1'>
          <p className='text-sm font-medium text-gray-600 mb-1'>Personas</p>
          <motion.input
            type='number'
            value={persons}
            onFocus={(e) => {
              e.target.select();
            }}
            onChange={(e) => {
              setPersons(
                e.target.value.length === 0 ? '' : Number(e.target.value)
              );
            }}
            className='pl-4 w-full h-12 text-lg text-left bg-white outline-none appearance-none focus:outline-none rounded-lg border border-gray-300 transition-all duration-300 hover:border-[#887957] focus:border-[#887957] focus:shadow-md font-normal text-gray-700'
            inputMode='decimal'
            pattern='\d*'
            whileFocus={{ scale: 1.01 }}
          />
        </div>
      </motion.div>

      <motion.div 
        className='flex items-start gap-3 w-full md:w-auto md:flex-1 md:min-w-auto group'
        variants={itemVariants}
      >
        <motion.div
          whileHover={{ scale: 1.08, rotate: 3 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          <FaRegCalendarAlt className='text-xl min-w-[20px] text-[#887957] group-hover:text-[#6b5d4f] transition-colors' />
        </motion.div>
        <div>
          <p className='text-sm font-medium text-gray-600 mb-1'>Desde</p>
          <DatePicker
            selectedDate={checkIn}
            setSelectedDate={setCheckIn}
            isDefaultValue
          />
        </div>
      </motion.div>

      <motion.div 
        className='flex items-start gap-3 w-full md:w-auto md:flex-1 group'
        variants={itemVariants}
      >
        <motion.div
          whileHover={{ scale: 1.08, rotate: -3 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          <FaRegCalendarAlt className='text-xl min-w-[20px] text-[#887957] group-hover:text-[#6b5d4f] transition-colors' />
        </motion.div>
        <div>
          <p className='text-sm font-medium text-gray-600 mb-1'>Hasta</p>
          <DatePicker
            selectedDate={checkOut}
            setSelectedDate={setCheckOut}
            isDefaultValue={false}
          />
        </div>
      </motion.div>
      
      <motion.div 
        className='col-span-2 w-full md:flex-1 md:w-auto'
        variants={itemVariants}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <CoreButton>Reservar ahora!</CoreButton>
      </motion.div>
    </motion.form>
  );
};
