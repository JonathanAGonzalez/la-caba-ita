'use client';
import { useState } from 'react';
import { FaMapMarkerAlt, FaUser, FaRegCalendarAlt } from 'react-icons/fa';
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

  return (
    <form
      className='w-[90%] max-w-5xl mx-auto p-4 bg-white shadow-md rounded-lg grid grid-cols-2 sm:flex sm:flex-row sm:flex-wrap gap-4 sm:gap-6 justify-between items-center'
      onSubmit={handleSubmit}
    >
      <div className='flex items-start gap-2 w-full md:w-[180px] md:flex-1 md:max-w-auto md:min-w-auto'>
        <FaMapMarkerAlt className='text-xl min-w-[20px]' />
        <div className=''>
          <p className='text-sm font-bold'>Cabaña</p>
          <select
            className='w-full p-2 text-sm bg-transparent focus:outline-none h-12 border border-gray-200 rounded-xl'
            value={optionSelected}
            onChange={(e) => {
              e.stopPropagation();
              setOptionSelected(e.target.value);
            }}
            // disabled
          >
            <option value='1'>Número 1</option>
            <option value='2'>Número 2</option>
            <option value='3'>Número 3</option>
            <option value='4'>Número 4</option>
          </select>
        </div>
      </div>

      <div className='flex items-start gap-2 w-full md:w-[180px] md:flex-1 md:min-w-auto'>
        <FaUser className='text-xl min-w-[20px]' />
        <div className='max-w-[115px] md:max-w-auto'>
          <p className='text-sm font-bold'>Personas</p>
          <input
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
            className='pl-4 w-full h-12 text-lg text-left bg-transparent outline-none appearance-none focus:outline-none rounded-lg border border-gray-200'
            inputMode='decimal'
            pattern='\d*'
          />

          {/* <input
            type='number'
            className='text-sm w-full bg-transparent focus:outline-none'
            value={persons}
            onChange={(e) => setPersons(Number(e.target.value))}
            min={1}
          /> */}
        </div>
      </div>

      <div className='flex items-start gap-2 w-full md:w-auto md:flex-1 md:min-w-auto'>
        <FaRegCalendarAlt className='text-xl min-w-[20px]' />
        <div>
          <p className='text-sm font-bold'>Desde</p>
          <DatePicker
            selectedDate={checkIn}
            setSelectedDate={setCheckIn}
            isDefaultValue
          />
        </div>
        {/* <input
            type='date'
            className='text-sm bg-transparent focus:outline-none'
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
          /> */}
      </div>

      <div className='flex items-start gap-2 w-full md:w-auto md:flex-1 '>
        <FaRegCalendarAlt className='text-xl min-w-[20px]' />
        <div>
          <p className='text-sm font-bold'>Hasta</p>
          <DatePicker
            selectedDate={checkOut}
            setSelectedDate={setCheckOut}
            isDefaultValue={false}
          />
          {/* <input
            type='date'
            className='text-sm bg-transparent focus:outline-none'
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
          /> */}
        </div>
      </div>
      <div className='col-span-2 w-full md:flex-1 md:w-auto'>
        <CoreButton>Reservar ahora!</CoreButton>
      </div>
    </form>
  );
};
