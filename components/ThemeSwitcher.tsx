import React from 'react';
import { useTheme } from '../hooks/useTheme';
import { SunIcon } from './icons/SunIcon';
import { MoonIcon } from './icons/MoonIcon';

/** Square, hairline-bordered theme control with a crossfading sun/moon. */
export const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();

  if (!theme) return null;
  const next = theme === 'light' ? 'dark' : 'light';

  return (
    <button
      type="button"
      onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="tap relative flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-hairline bg-surface/70 text-muted transition-colors duration-300 hover:border-ink/25 hover:text-ink active:bg-ink/[0.05] dark:border-night-line dark:bg-night-surface/60 dark:text-night-muted dark:hover:border-bone/30 dark:hover:text-bone dark:active:bg-bone/10 3xl:h-10 3xl:w-10"
    >
      <span className="relative block h-[17px] w-[17px]">
        <SunIcon
          className={`absolute inset-0 h-full w-full transition-all duration-500 ease-out ${
            theme === 'light' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-50 opacity-0'
          }`}
        />
        <MoonIcon
          className={`absolute inset-0 h-full w-full transition-all duration-500 ease-out ${
            theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'
          }`}
        />
      </span>
    </button>
  );
};
