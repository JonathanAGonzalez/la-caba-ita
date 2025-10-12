export interface BookingFormData {
  cabin: string;
  persons: number;
  checkIn: Date | null;
  checkOut: Date | null;
}

export interface DatePickerProps {
  selectedDate: Date | null;
  setSelectedDate: (date: Date | null) => void;
  isDefaultValue?: boolean;
  className?: string;
}

export type CabinOption = '1' | '2' | '3' | '4';

export interface ControlledInputProps<T = string> {
  value: T;
  onChange: (value: T) => void;
}

