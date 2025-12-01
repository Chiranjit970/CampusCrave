import { useState } from 'react';

export const TimeSlotSelector = ({ product, onSelect, selectedSlot }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const getNext7Days = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const days = getNext7Days();

  const handleSlotSelect = (date, timeWindow) => {
    const slot = {
      date: date.toISOString().split('T')[0],
      timeWindow,
      dateObj: date,
    };
    onSelect(slot);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Date
        </label>
        <div className="grid grid-cols-7 gap-2">
          {days.map((day, index) => {
            const dateStr = day.toISOString().split('T')[0];
            const isSelected = selectedDate === dateStr;
            const dayName = day.toLocaleDateString('en-US', { weekday: 'short' });
            const dayNum = day.getDate();

            return (
              <button
                key={index}
                onClick={() => setSelectedDate(dateStr)}
                className={`p-2 rounded-lg border text-center focus-visible ${
                  isSelected
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white border-gray-300 hover:border-primary'
                }`}
                aria-label={`Select ${day.toLocaleDateString()}`}
                aria-pressed={isSelected}
              >
                <div className="text-xs">{dayName}</div>
                <div className="text-lg font-bold">{dayNum}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Time Slot
        </label>
        <div className="grid grid-cols-2 gap-3">
          {product.batchTimeWindow && (
            <button
              onClick={() => handleSlotSelect(new Date(selectedDate), product.batchTimeWindow)}
              className={`p-4 rounded-lg border text-center focus-visible ${
                selectedSlot?.timeWindow === product.batchTimeWindow &&
                selectedSlot?.date === selectedDate
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white border-gray-300 hover:border-primary'
              }`}
              aria-label={`Select time slot ${product.batchTimeWindow}`}
            >
              <div className="font-medium">{product.batchTimeWindow}</div>
              <div className="text-xs mt-1 opacity-75">
                {product.quantityAvailable}/{product.batchCapacity} available
              </div>
            </button>
          )}
          {!product.batchTimeWindow && (
            <div className="col-span-2 text-center text-gray-500 py-4">
              No batch slots available for this product
            </div>
          )}
        </div>
      </div>

      {product.cutoffTime && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm">
          <span className="font-medium text-yellow-800">
            ⏰ Order before {product.cutoffTime} for same-day delivery
          </span>
        </div>
      )}
    </div>
  );
};
