import React from 'react';

export const InfoIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    aria-hidden="true"
    focusable="false"
  >
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 11.2v5.3" />
    <path d="M12 7.9h.01" strokeWidth={2.1} />
  </svg>
);
