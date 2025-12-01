export const QuantitySpinner = ({ value, onChange, min = 1, max = 99, disabled = false }) => {
  const increment = () => {
    if (value < max) {
      onChange(value + 1);
    }
  };

  const decrement = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={decrement}
        disabled={disabled || value <= min}
        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed focus-visible"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <input
        type="number"
        value={value}
        onChange={(e) => {
          const newValue = parseInt(e.target.value) || min;
          if (newValue >= min && newValue <= max) {
            onChange(newValue);
          }
        }}
        disabled={disabled}
        className="w-16 text-center border border-gray-300 rounded py-1 focus-visible"
        min={min}
        max={max}
        aria-label="Quantity"
      />
      <button
        onClick={increment}
        disabled={disabled || value >= max}
        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed focus-visible"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
};
