
import React from 'react';
import InputField from './InputField';

interface Option {
  label: string;
  value: string;
}

interface MultiChoiceQuestionProps {
  label: string;
  options: Option[];
  type: 'checkbox' | 'radio';
  selectedValues: string | string[];
  onChange: (value: string | string[]) => void;
  name: string;
  showOther?: boolean;
  otherValue?: string;
  onOtherChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  otherLabel?: string;
  tooltip?: string;
}

const MultiChoiceQuestion: React.FC<MultiChoiceQuestionProps> = ({
  label,
  options,
  type,
  selectedValues,
  onChange,
  name,
  showOther = false,
  otherValue,
  onOtherChange,
  otherLabel = "Outro",
  tooltip
}) => {
  const handleCheckboxChange = (value: string) => {
    const newSelection = Array.isArray(selectedValues) ? [...selectedValues] : [];
    const index = newSelection.indexOf(value);
    if (index > -1) {
      newSelection.splice(index, 1);
    } else {
      newSelection.push(value);
    }
    onChange(newSelection);
  };

  return (
    <div className="relative group">
      <label className="block text-sm font-medium text-brand-muted mb-2 flex items-center gap-1">
        {label}
      </label>
      <div className={type === 'checkbox' ? "grid grid-cols-2 sm:grid-cols-3 gap-3" : "flex flex-col space-y-2"}>
        {options.map((option) => (
          <div key={option.value} className="flex items-center">
            <input
              id={`${name}-${option.value}`}
              name={name}
              type={type}
              value={option.value}
              checked={type === 'radio' ? selectedValues === option.value : (selectedValues as string[]).includes(option.value)}
              onChange={() => type === 'radio' ? onChange(option.value) : handleCheckboxChange(option.value)}
              className={`
                ${type === 'radio' ? 'rounded-full' : 'rounded'}
                h-4 w-4 bg-brand-bg border-gray-600 text-brand-accent focus:ring-brand-accent cursor-pointer
              `}
            />
            <label htmlFor={`${name}-${option.value}`} className="ml-2 text-sm text-brand-text cursor-pointer">
              {option.label}
            </label>
          </div>
        ))}
      </div>
      {showOther && onOtherChange && (
         <InputField 
            label={otherLabel}
            name={`${name}Other`}
            value={otherValue}
            onChange={onOtherChange}
            className="mt-4"
            placeholder="Especifique, se necessário"
          />
      )}
      {tooltip && (
        <div className="invisible group-hover:visible absolute z-50 bottom-full mb-2 left-0 w-64 p-2 bg-gray-400/85 backdrop-blur-sm text-white text-xs rounded-lg shadow-xl pointer-events-none animate-fadeIn">
          {tooltip}
          <div className="absolute top-full left-4 border-8 border-transparent border-t-gray-400/85"></div>
        </div>
      )}
    </div>
  );
};

export default React.memo(MultiChoiceQuestion);
