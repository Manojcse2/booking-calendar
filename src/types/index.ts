export interface SpecialistAvailability {
  [key: string]: {
    slots: string[];
  };
}

export interface BookedSlots {
  [key: string]: {
    [key: string]: string;
  };
}

export interface TimeSlot {
  originalTime: string;
  displayTime: string;
  specialistTime: string;
  isoString: string;
  isAvailable: boolean;
  isPast: boolean;
  isBooked: boolean;
}

export interface DaySlots {
  date: Date;
  dayName: string;
  dateNumber: string;
  formattedDate: string;
  slots: TimeSlot[];
  hasSlots: boolean;
}

export interface SelectedSlot {
  selectedSlot: string;
  displayTime: string;
  specialistTime: string;
  localDate: Date;
}

export interface BookingCalendarProps {
  specialistAvailability?: SpecialistAvailability;
  bookedSlots?: BookedSlots;
  weeksToShow?: number;
  maxSlots?: number;
  minSlots?: number;
  bookingBufferHours?: number;
}