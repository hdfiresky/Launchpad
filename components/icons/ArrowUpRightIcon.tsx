import React from 'react';

interface IconProps {
  className?: string;
}

export const ArrowUpRightIcon: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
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
    <path d="M7 17 17 7" />
    <path d="M8.5 7H17v8.5" />
  </svg>
);
