'use client';

import { useState } from 'react';
import { FaMapMarkerAlt, FaUser, FaRegCalendarAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { Button } from '../buttons/Button';
import { DatePicker } from './DatePicker';
import { FormField } from './FormField';
import { CabinSelect } from './CabinSelect';
import { PersonsInput } from './PersonsInput';
import { generateWhatsAppURL } from '../../utils/whatsapp.util';
import { fadeInUp, fadeIn, tapAnimation } from '../../constants/animations.constant';
import type { BookingFormData } from '../../types/form.types';

export const BookingForm = () => {
  const [formData, setFormData] = useState<BookingFormData>({
    cabin: '1',
    persons: 1,
    checkIn: new Date(),
    checkOut: new Date(),
  });

  const handleSubmit = (
    e: React.MouseEvent<HTMLFormElement> | React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const formattedCheckIn = formData.checkIn?.toLocaleDateString() ?? '';
    const formattedCheckOut = formData.checkOut?.toLocaleDateString() ?? '';
    const personsText = formData.persons > 1 ? 'personas' : 'persona';

    const message = `${formData.persons} ${personsText}, del ${formattedCheckIn} hasta ${formattedCheckOut} me interesa la cabaña ${formData.cabin}`;

    if (typeof window !== 'undefined') {
      window.open(generateWhatsAppURL({ message }));
    }
  };

  return (
    <motion.form
      className="w-[90%] max-w-5xl mx-auto p-6 bg-white shadow-lg rounded-xl grid grid-cols-2 sm:flex sm:flex-row sm:flex-wrap gap-4 sm:gap-6 justify-between items-center border border-gray-200"
      onSubmit={handleSubmit}
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
    >
      <FormField icon={FaMapMarkerAlt} label="Cabaña" variants={fadeIn}>
        <CabinSelect
          value={formData.cabin}
          onChange={(cabin) => setFormData({ ...formData, cabin })}
        />
      </FormField>

      <FormField icon={FaUser} label="Personas" variants={fadeIn}>
        <PersonsInput
          value={formData.persons}
          onChange={(persons) => setFormData({ ...formData, persons })}
        />
      </FormField>

      <FormField icon={FaRegCalendarAlt} label="Desde" variants={fadeIn}>
        <DatePicker
          selectedDate={formData.checkIn}
          setSelectedDate={(checkIn) => setFormData({ ...formData, checkIn })}
          isDefaultValue
        />
      </FormField>

      <FormField icon={FaRegCalendarAlt} label="Hasta" variants={fadeIn}>
        <DatePicker
          selectedDate={formData.checkOut}
          setSelectedDate={(checkOut) => setFormData({ ...formData, checkOut })}
          isDefaultValue={false}
        />
      </FormField>

      <motion.div
        className="col-span-2 w-full md:flex-1 md:w-auto"
        variants={fadeIn}
        {...tapAnimation}
      >
        <Button>Reservar ahora!</Button>
      </motion.div>
    </motion.form>
  );
};

