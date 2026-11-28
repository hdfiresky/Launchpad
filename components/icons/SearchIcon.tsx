import React from 'react';

interface IconProps {
  className?: string;
}

export const SearchIcon: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    aria-hidden="true"
    focusable="false"
  >
    <circle cx="10.75" cy="10.75" r="6.25" />
    <path d="M15.4 15.4 20 20" />
  </svg>
);
