
import React from 'react';

interface TextAreaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  tooltip?: string;
}

const TextAreaField: React.FC<TextAreaFieldProps> = ({ label, name, tooltip, className = '', ...props }) => {
  return (
    <div className={`w-full relative group ${className}`}>
      <label htmlFor={name} className="block text-sm font-medium text-brand-muted mb-1 flex items-center gap-1">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={4}
        className="w-full bg-brand-bg border border-gray-600 rounded-md px-3 py-2 text-brand-text focus:ring-brand-accent focus:border-brand-accent transition-all"
        {...props}
      />
      {tooltip && (
        <div className="invisible group-hover:visible absolute z-50 bottom-full mb-2 left-0 w-72 p-2 bg-gray-400/85 backdrop-blur-sm text-white text-xs rounded-lg shadow-xl pointer-events-none animate-fadeIn">
          {tooltip}
          <div className="absolute top-full left-4 border-8 border-transparent border-t-gray-400/85"></div>
        </div>
      )}
    </div>
  );
};

export default React.memo(TextAreaField);
