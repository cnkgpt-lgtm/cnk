
import React from 'react';

interface TagProps {
  text: string;
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'gray';
}

const Tag: React.FC<TagProps> = ({ text, color = 'gray' }) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-800',
    green: 'bg-green-100 text-green-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    red: 'bg-red-100 text-red-800',
    gray: 'bg-slate-100 text-slate-800',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClasses[color]}`}>
      {text}
    </span>
  );
};

export default Tag;
