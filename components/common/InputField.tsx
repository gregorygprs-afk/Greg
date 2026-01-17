
import React from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  tooltip?: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, name, tooltip, className = '', ...props }) => {
  return (
    <div className={`w-full relative group ${className}`}>
      <label htmlFor={name} className="block text-sm font-medium text-brand-muted mb-1 flex items-center gap-1">
        {label}
      </label>
      <input
        id={name}
        name={name}
        className="w-full bg-brand-bg border border-gray-600 rounded-md px-3 py-2 text-brand-text focus:ring-brand-accent focus:border-brand-accent transition-all"
        {...props}
      />
      {tooltip && (
        <div className="invisible group-hover:visible absolute z-50 bottom-full mb-2 left-0 w-64 p-2 bg-gray-400/85 backdrop-blur-sm text-white text-xs rounded-lg shadow-xl pointer-events-none animate-fadeIn">
          {tooltip}
          <div className="absolute top-full left-4 border-8 border-transparent border-t-gray-400/85"></div>
        </div>
      )}
    </div>
  );
};

export default React.memo(InputField);
