import React from 'react';

interface CardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ title, children, className = '' }) => {
  return (
    <div className={`bg-brand-surface p-6 rounded-lg shadow-lg ${className}`}>
      <h3 className="text-xl font-bold mb-4 border-b-2 border-brand-accent pb-2">{title}</h3>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
};

export default React.memo(Card);
