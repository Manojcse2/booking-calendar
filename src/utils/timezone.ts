import { format, formatInTimeZone } from 'date-fns-tz';

export const getUKTimezone = (date: Date): string => {
  // UK uses GMT in winter and BST (GMT+1) in summer
  // BST: Last Sunday in March to last Sunday in October
  const year = date.getFullYear();
  
  // Find last Sunday in March
  const march = new Date(year, 2, 31);
  const marchDay = march.getDay();
  const lastSundayMarch = new Date(march);
  lastSundayMarch.setDate(31 - marchDay);
  
  // Find last Sunday in October
  const october = new Date(year, 9, 31);
  const octoberDay = october.getDay();
  const lastSundayOctober = new Date(october);
  lastSundayOctober.setDate(31 - octoberDay);
  
  const isBST = date >= lastSundayMarch && date < lastSundayOctober;
  return isBST ? 'Europe/London' : 'GMT';
};

export const convertTimeToLocal = (
  ukDate: Date, 
  ukTime: string, 
  userTimezone: string
): { localDate: Date; displayTime: string } => {
  const [hours, minutes] = ukTime.split(':').map(Number);
  
  // Create date in UK timezone
  const ukDateTime = new Date(ukDate);
  ukDateTime.setHours(hours, minutes, 0, 0);
  
  // Convert to user's local timezone
  const localDate = new Date(ukDateTime.toLocaleString('en-US', { timeZone: userTimezone }));
  
  // Format for display
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: userTimezone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
  
  const displayTime = formatter.format(ukDateTime);
  
  return { localDate, displayTime };
};

export const formatSpecialistTime = (date: Date, time: string): string => {
  const ukTimezone = getUKTimezone(date);
  const isBST = ukTimezone === 'Europe/London';
  return `${time} ${isBST ? 'BST' : 'GMT'}`;
};

export const formatDateKey = (date: Date): string => {
  return format(date, 'yyyy-MM-dd');
};