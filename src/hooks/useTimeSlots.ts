import React from 'react';
import { 
  SpecialistAvailability, 
  BookedSlots, 
  DaySlots 
} from '../types';
import { generateWeekDates, getDayName, getDateNumber } from '../utils/dateUtils';
import { convertTimeToLocal, formatSpecialistTime, formatDateKey } from '../utils/timezone';
import { isSlotWithinBuffer } from '../utils/dateUtils';

interface UseTimeSlotsProps {
  specialistAvailability: SpecialistAvailability;
  bookedSlots: BookedSlots;
  currentWeek: number;
  bookingBufferHours: number;
}

export const useTimeSlots = ({
  specialistAvailability,
  bookedSlots,
  currentWeek,
  bookingBufferHours = 24
}: UseTimeSlotsProps): DaySlots[] => {
  const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return React.useMemo((): DaySlots[] => {
    const weekDates = generateWeekDates(currentWeek);
    const daySlots: DaySlots[] = [];

    weekDates.forEach(date => {
      const dayName = getDayName(date);
      const dateNumber = getDateNumber(date);
      const dateKey = formatDateKey(date);

      const dayAvailability = specialistAvailability[dayName];
      
      if (!dayAvailability) {
        daySlots.push({
          date,
          dayName,
          dateNumber,
          formattedDate: dateKey,
          slots: [],
          hasSlots: false
        });
        return;
      }

      const slots: DaySlots['slots'] = [];
      const now = new Date();

      dayAvailability.slots.forEach(ukTime => {
        const { localDate, displayTime } = convertTimeToLocal(date, ukTime, userTimezone);
        
        const isPast = isSlotWithinBuffer(localDate, bookingBufferHours);
        const isBooked = bookedSlots[dateKey]?.[ukTime] === 'booked';

        slots.push({
          originalTime: ukTime,
          displayTime,
          specialistTime: formatSpecialistTime(date, ukTime),
          isoString: localDate.toISOString(),
          isAvailable: !isPast && !isBooked,
          isPast,
          isBooked
        });
      });

      const availableSlots = slots.filter(slot => slot.isAvailable);
      
      daySlots.push({
        date,
        dayName,
        dateNumber,
        formattedDate: dateKey,
        slots,
        hasSlots: availableSlots.length > 0
      });
    });

    return daySlots;
  }, [specialistAvailability, bookedSlots, currentWeek, bookingBufferHours, userTimezone]);
};