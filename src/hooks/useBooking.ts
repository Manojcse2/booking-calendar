import React from 'react';
import { SelectedSlot } from '../types';

interface UseBookingProps {
  maxSlots?: number;
  onBook?: (slots: SelectedSlot[]) => void;
}

export const useBooking = ({ maxSlots = 15, onBook }: UseBookingProps = {}) => {
  const [selectedSlots, setSelectedSlots] = React.useState<SelectedSlot[]>([]);

  const handleSlotSelect = React.useCallback((slot: Omit<SelectedSlot, 'localDate'> & { localDate: Date }) => {
    setSelectedSlots(prev => {
      const exists = prev.find(s => s.selectedSlot === slot.selectedSlot);
      
      if (exists) {
        return prev.filter(s => s.selectedSlot !== slot.selectedSlot);
      }
      
      if (prev.length < maxSlots) {
        const newSlot: SelectedSlot = {
          selectedSlot: slot.selectedSlot,
          displayTime: slot.displayTime,
          specialistTime: slot.specialistTime,
          localDate: slot.localDate
        };
        return [...prev, newSlot];
      }
      
      return prev;
    });
  }, [maxSlots]);

  const handleSlotDeselect = React.useCallback((slotId: string) => {
    setSelectedSlots(prev => prev.filter(slot => slot.selectedSlot !== slotId));
  }, []);

  const handleBook = React.useCallback(() => {
    if (selectedSlots.length > 0) {
      console.log('Booking slots:', selectedSlots);
      onBook?.(selectedSlots);
    }
  }, [selectedSlots, onBook]);

  const clearSelection = React.useCallback(() => {
    setSelectedSlots([]);
  }, []);

  return {
    selectedSlots,
    handleSlotSelect,
    handleSlotDeselect,
    handleBook,
    clearSelection,
    canBook: selectedSlots.length > 0
  };
};