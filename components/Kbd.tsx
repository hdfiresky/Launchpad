import React from 'react';

interface KbdProps {
  children: React.ReactNode;
  className?: string;
}

/** Small mono keycap used for shortcut hints. */
export const Kbd: React.FC<KbdProps> = ({ children, className = '' }) => (
  <kbd
    className={`inline-flex h-[19px] min-w-[19px] items-center justify-center rounded-[2px] border border-hairline bg-surface px-1.5 font-mono text-[9.5px] leading-none tracking-[0.04em] text-muted dark:border-night-line dark:bg-night dark:text-night-muted ${className}`}
  >
    {children}
  </kbd>
);
