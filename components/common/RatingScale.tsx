
import React from 'react';

interface RatingScaleProps {
  label: string;
  description: string;
  value: number;
  onChange: (value: number) => void;
  name: string;
  tooltip?: string;
}

const RatingScale: React.FC<RatingScaleProps> = ({ label, description, value, onChange, name, tooltip }) => {
  return (
    <div className="mb-6 relative group">
      <label className="block text-sm font-medium text-brand-text mb-1 cursor-help">{label}</label>
      <p className="text-xs text-brand-muted mb-2">{description}</p>
      <div className="flex items-center space-x-1 sm:space-x-2">
        <span className="text-xs text-brand-muted hidden sm:inline">Ruim</span>
        {[1, 2, 3, 4, 5].map((rating) => (
          <label key={rating} className="flex flex-col items-center cursor-pointer flex-1">
            <input
              type="radio"
              name={name}
              value={rating}
              checked={value === rating}
              onChange={() => onChange(rating)}
              className="sr-only" // screen-reader only
              aria-label={`${rating} de 5`}
            />
            <div
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 transition-all
                ${value === rating ? 'bg-brand-accent border-brand-accent text-brand-bg font-bold' : 'bg-brand-bg border-gray-600 hover:border-brand-accent/50'}`}
            >
              {rating}
            </div>
          </label>
        ))}
        <span className="text-xs text-brand-muted hidden sm:inline">Ótimo</span>
      </div>
      {tooltip && (
        <div className="invisible group-hover:visible absolute z-50 bottom-full mb-2 left-0 w-64 p-2 bg-gray-400/85 backdrop-blur-sm text-white text-xs rounded-lg shadow-xl pointer-events-none animate-fadeIn">
          {tooltip}
          <div className="absolute top-full left-4 border-8 border-transparent border-t-gray-400/85"></div>
        </div>
      )}
    </div>
  );
};

export default React.memo(RatingScale);
