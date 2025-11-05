import { format, addDays, startOfDay } from 'date-fns';

export const generateWeekDates = (weekOffset: number, daysInWeek: number = 7): Date[] => {
  const dates: Date[] = [];
  const startDate = startOfDay(new Date());
  startDate.setDate(startDate.getDate() + 1 + (weekOffset * daysInWeek));

  for (let i = 0; i < daysInWeek; i++) {
    const date = addDays(startDate, i);
    dates.push(date);
  }
  return dates;
};

export const isSlotWithinBuffer = (slotDate: Date, bufferHours: number = 24): boolean => {
  const now = new Date();
  const timeDiff = slotDate.getTime() - now.getTime();
  return timeDiff < bufferHours * 60 * 60 * 1000;
};

export const getDayName = (date: Date): string => {
  return format(date, 'EEE');
};

export const getDateNumber = (date: Date): string => {
  return format(date, 'd');
};