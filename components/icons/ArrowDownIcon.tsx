import React from 'react';

interface IconProps {
  className?: string;
}

export const ArrowDownIcon: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M12 5v14" />
    <path d="M6.5 13.5 12 19l5.5-5.5" />
  </svg>
);
