import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BookingCalendarProps, SelectedSlot, TimeSlot } from "../../types";
import { useTimeSlots } from "../../hooks/useTimeSlots";
import { useBooking } from "../../hooks/useBooking";
import { Button } from "../UI/Button";
import toast, { Toaster } from "react-hot-toast";

const DEFAULT_AVAILABILITY = {
  Sat: { slots: ["10:00", "10:30", "11:00"] },
  Sun: { slots: ["14:00", "14:30", "15:00"] },
  Mon: { slots: ["18:00", "18:30", "19:00"] },
};

const DEFAULT_BOOKED_SLOTS = {
  "2025-02-27": { "10:00": "booked" },
  "2025-02-29": { "14:00": "booked", "14:30": "booked" },
};

export const BookingCalendar: React.FC<BookingCalendarProps> = ({
  specialistAvailability = DEFAULT_AVAILABILITY,
  bookedSlots = DEFAULT_BOOKED_SLOTS,
  weeksToShow = 8,
  maxSlots = 15,
  minSlots = 1,
  bookingBufferHours = 24,
}) => {
  const [currentWeek, setCurrentWeek] = React.useState(0);

  const timeSlots = useTimeSlots({
    specialistAvailability,
    bookedSlots,
    currentWeek,
    bookingBufferHours,
  });

  const {
    selectedSlots,
    handleSlotSelect,
    handleSlotDeselect,
    handleBook,
    canBook,
  } = useBooking({ maxSlots, onBook: handleBooking });

  function handleBooking(slots: SelectedSlot[]) {
    // Format exactly as required
    const formattedSlots = slots.map((slot) => ({
      selectedSlot: slot.selectedSlot,
      displayTime: slot.displayTime.replace(" AM", "").replace(" PM", ""), // Remove AM/PM if needed
      specialistTime: slot.specialistTime,
    }));

    console.log("Booking confirmed:", formattedSlots);

    // Modern notification instead of alert
    toast.success(`Booking confirmed for ${slots.length} slot(s)!`);
  }

  const handleNextWeek = () => {
    if (currentWeek < weeksToShow - 1) {
      setCurrentWeek((prev) => prev + 1);
    }
  };

  const handlePrevWeek = () => {
    if (currentWeek > 0) {
      setCurrentWeek((prev) => prev - 1);
    }
  };

  const handleSlotClick = (slot: TimeSlot) => {
    if (!slot.isAvailable) return;

    const selectedSlot = {
      selectedSlot: slot.isoString,
      displayTime: slot.displayTime,
      specialistTime: slot.specialistTime,
      localDate: new Date(slot.isoString),
    };

    handleSlotSelect(selectedSlot);
  };

  const getSlotStatus = (slot: TimeSlot, isSelected: boolean) => {
    if (isSelected) {
      return "bg-blue-600 text-white ring-2 ring-blue-300 border-blue-700";
    }
    if (!slot.isAvailable) {
      return slot.isBooked
        ? "bg-gray-400 text-gray-600 cursor-not-allowed border-gray-500"
        : "bg-gray-300 text-gray-500 cursor-not-allowed border-gray-400";
    }
    return "bg-green-500 text-white hover:bg-green-600 border-green-600 hover:border-green-700";
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <Toaster
        toastOptions={{
          className: "",
          style: {
            background: "white",
            color: "black",
            border: "1px solid #e5e7eb",
            borderRadius: "12px",
            boxShadow:
              "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
          },
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          {/* Calendar Header */}
          <div className="flex flex-col lg:flex-row justify-between items-center mb-8 space-y-4 lg:space-y-0">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Book Your Appointment
              </h1>
              <p className="text-gray-600 mt-2">
                Your timezone:{" "}
                <span className="font-semibold text-blue-600">
                  {Intl.DateTimeFormat().resolvedOptions().timeZone}
                </span>
              </p>
            </div>

            <div className="flex items-center space-x-4 bg-gray-50 rounded-lg px-4 py-2">
              <Button
                variant="secondary"
                onClick={handlePrevWeek}
                disabled={currentWeek === 0}
                className="flex items-center space-x-2"
                size="sm"
              >
                <ChevronLeft size={18} />
                <span>Previous</span>
              </Button>

              <span className="text-lg font-semibold text-gray-700 min-w-[120px] text-center">
                Week {currentWeek + 1} of {weeksToShow}
              </span>

              <Button
                variant="secondary"
                onClick={handleNextWeek}
                disabled={currentWeek === weeksToShow - 1}
                className="flex items-center space-x-2"
                size="sm"
              >
                <span>Next</span>
                <ChevronRight size={18} />
              </Button>
            </div>
          </div>

          {/* Calendar Grid */}
          {/* Calendar Grid */}
          <div className="overflow-x-auto mb-8">
            <div className="grid grid-cols-7 gap-4 min-w-[900px]">
              {timeSlots.map((day, index) => (
                <div
                  key={index}
                  className="text-center border-2 border-gray-200 rounded-xl p-4 bg-white shadow-sm hover:shadow-md transition-shadow"
                  role="gridcell"
                  aria-label={`Availability for ${day.dayName} ${day.dateNumber}`}
                >
                  {/* Day Header */}
                  <div
                    className="font-semibold text-gray-700 mb-4 pb-3 border-b border-gray-100"
                    role="columnheader"
                  >
                    <div className="text-sm uppercase tracking-wide text-gray-500">
                      {day.dayName}
                    </div>
                    <div className="text-2xl font-bold text-gray-800">
                      {day.dateNumber}
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div className="space-y-2" role="list">
                    {" "}
                    {/* Changed from space-y-3 to space-y-2 for better spacing */}
                    {day.hasSlots ? (
                      day.slots.map((slot, slotIndex) => {
                        const isSelected = selectedSlots.some(
                          (s) => s.selectedSlot === slot.isoString
                        );
                        return (
                          <button
                            key={slotIndex}
                            onClick={() => handleSlotClick(slot)}
                            disabled={!slot.isAvailable}
                            aria-label={`${slot.displayTime} - ${
                              slot.isAvailable ? "Available" : "Unavailable"
                            }`}
                            aria-pressed={isSelected}
                            className={`w-full py-2.5 px-3 rounded-lg text-sm font-semibold border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 ${getSlotStatus(
                              slot,
                              isSelected
                            )} ${
                              !slot.isAvailable
                                ? "cursor-not-allowed"
                                : "cursor-pointer hover:scale-[1.02]"
                            }`}
                            role="listitem"
                          >
                            {slot.displayTime}
                          </button>
                        );
                      })
                    ) : (
                      <div
                        className="text-gray-400 text-sm py-6 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200"
                        aria-label="No available slots"
                      >
                        <div className="text-gray-300 mb-1">
                          <svg
                            className="w-8 h-8 mx-auto"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1}
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        </div>
                        No Slots
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Slots & Book Now */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border-2 border-blue-200 p-6 md:p-8">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-6 lg:space-y-0">
              {/* Selected Slots Display */}
              <div className="flex-1 w-full">
                <h3 className="font-bold text-gray-800 mb-4 text-xl">
                  Selected Time Slots:
                </h3>

                <div className="flex flex-wrap gap-3 min-h-[70px] items-start">
                  {selectedSlots.length > 0 ? (
                    selectedSlots.map((slot, index) => (
                      <div
                        key={index}
                        className="bg-blue-500 text-white px-4 py-3 rounded-xl text-sm font-semibold flex items-center space-x-3 shadow-md"
                      >
                        <span className="font-bold">{slot.displayTime}</span>
                        <button
                          onClick={() => handleSlotDeselect(slot.selectedSlot)}
                          className="text-white hover:text-blue-100 font-bold text-lg leading-none transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 rounded-full w-6 h-6 flex items-center justify-center"
                          aria-label={`Remove ${slot.displayTime} from selection`}
                        >
                          ×
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="text-gray-500 italic text-lg py-2">
                      No slots selected. Please select at least {minSlots}{" "}
                      slot(s).
                    </div>
                  )}
                </div>

                <div className="text-lg text-gray-700 mt-4 font-medium">
                  <span className="text-blue-600 font-bold">
                    {selectedSlots.length}
                  </span>{" "}
                  of {maxSlots} slots selected
                </div>
              </div>

              {/* Book Now Button */}
              <div className="flex flex-col items-end space-y-4">
                <Button
                  onClick={handleBook}
                  disabled={!canBook || selectedSlots.length < minSlots}
                  size="lg"
                  className="min-w-[160px] text-lg py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  Book Now
                </Button>

                {selectedSlots.length < minSlots &&
                  selectedSlots.length > 0 && (
                    <p className="text-sm text-red-600 text-right font-medium bg-red-50 px-3 py-1 rounded-lg">
                      Please select at least {minSlots} slot(s)
                    </p>
                  )}
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="mt-8 flex flex-wrap justify-center gap-8 text-sm">
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-lg shadow-sm">
              <div className="w-5 h-5 bg-green-500 rounded-lg border-2 border-green-600"></div>
              <span className="font-medium text-gray-700">Available</span>
            </div>
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-lg shadow-sm">
              <div className="w-5 h-5 bg-blue-600 rounded-lg border-2 border-blue-700"></div>
              <span className="font-medium text-gray-700">Selected</span>
            </div>
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-lg shadow-sm">
              <div className="w-5 h-5 bg-gray-400 rounded-lg border-2 border-gray-500"></div>
              <span className="font-medium text-gray-700">Booked</span>
            </div>
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-lg shadow-sm">
              <div className="w-5 h-5 bg-gray-300 rounded-lg border-2 border-gray-400"></div>
              <span className="font-medium text-gray-700">Unavailable</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
