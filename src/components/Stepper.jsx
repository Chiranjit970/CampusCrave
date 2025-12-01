export const Stepper = ({ steps, currentStep, onStepClick }) => {
  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <button
                onClick={() => onStepClick && onStepClick(index)}
                disabled={index > currentStep || !onStepClick}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold focus-visible ${
                  index < currentStep
                    ? 'bg-green-500 text-white'
                    : index === currentStep
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-500'
                } ${onStepClick && index <= currentStep ? 'cursor-pointer hover:opacity-90' : 'cursor-default'}`}
                aria-label={`Step ${index + 1}: ${step.title}`}
                aria-current={index === currentStep ? 'step' : undefined}
              >
                {index < currentStep ? '✓' : index + 1}
              </button>
              <span
                className={`mt-2 text-xs text-center max-w-[80px] ${
                  index === currentStep ? 'text-primary font-medium' : 'text-gray-600'
                }`}
              >
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-1 mx-2 ${
                  index < currentStep ? 'bg-green-500' : 'bg-gray-200'
                }`}
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
