import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <p className="text-center text-gray-500 text-sm">
          &copy; 2024 Booking System. All times shown in your local timezone.
        </p>
      </div>
    </footer>
  );
};