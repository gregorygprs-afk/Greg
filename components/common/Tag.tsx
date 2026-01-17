import React from 'react';

interface TagProps {
    children: React.ReactNode;
}

const Tag: React.FC<TagProps> = ({ children }) => {
    return (
        <span className="bg-gray-700 text-brand-accent text-xs font-semibold px-3 py-1 rounded-full cursor-pointer hover:bg-gray-600">
            {children}
        </span>
    );
};

export default React.memo(Tag);
