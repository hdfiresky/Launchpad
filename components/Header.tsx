import React from 'react';
import { ThemeSwitcher } from './ThemeSwitcher';
import { SearchIcon } from './icons/SearchIcon';
import { Kbd } from './Kbd';
import { PROFILE } from '../data/profile';
import { useScrolled } from '../hooks/useScrolled';
import { useActiveSection } from '../hooks/useActiveSection';

const SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'about', label: 'About' },
] as const;

const SECTION_IDS = SECTIONS.map((section) => section.id);

interface HeaderProps {
  onOpenSearch: () => void;
  shortcutLabel: string;
}

/**
 * Sticky masthead: wordmark, section nav, command trigger and theme control.
 * The hairline only appears once content moves under it.
 */
export const Header: React.FC<HeaderProps> = ({ onOpenSearch, shortcutLabel }) => {
  const scrolled = useScrolled();
  const active = useActiveSection(SECTION_IDS);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300 ${
        scrolled
          ? 'border-hairline bg-paper/85 dark:border-night-line dark:bg-night/85'
          : 'border-transparent bg-paper/55 dark:bg-night/55'
      }`}
    >
      <div className="shell flex h-16 items-center gap-3 3xl:h-20">
        <a
          href="#top"
          className="tap-block group flex min-w-0 items-center gap-3"
          aria-label={`${PROFILE.name} — back to top`}
        >
          <span
            aria-hidden="true"
            className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[2px] bg-ink font-mono text-[10px] font-medium uppercase leading-none tracking-[0.02em] text-paper transition-colors duration-300 group-hover:bg-accent dark:bg-bone dark:text-night dark:group-hover:bg-night-accent 3xl:h-8 3xl:w-8 3xl:text-[11.5px]"
          >
            {PROFILE.monogram}
          </span>
          <span className="font-display text-[19px] font-medium leading-none tracking-[-0.02em] text-ink dark:text-bone 3xl:text-[22px]">
            Problembuddy
          </span>
          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-hairline dark:bg-night-line sm:block"
          />
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.24em] text-muted dark:text-night-muted sm:block 3xl:text-[11px]">
            Portfolio
          </span>
        </a>

        <nav aria-label="Sections" className="ml-4 hidden items-center gap-6 md:flex 3xl:ml-8 3xl:gap-8">
          {SECTIONS.map((section) => {
            const isActive = active === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`tap-block group relative flex items-center font-mono text-[9.5px] uppercase leading-none tracking-[0.18em] transition-colors duration-200 3xl:text-[10.5px] ${
                  isActive
                    ? 'text-ink dark:text-bone'
                    : 'text-muted hover:text-ink dark:text-night-muted dark:hover:text-bone'
                }`}
              >
                <span className="relative py-2">
                  {section.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-jade transition-transform duration-300 dark:bg-night-jade ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </span>
              </a>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 3xl:gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search work and tools"
            className="tap group flex h-9 items-center gap-2 rounded-[2px] border border-hairline bg-surface/70 pl-2.5 pr-2 text-muted transition-colors duration-300 hover:border-ink/25 hover:text-ink active:bg-ink/[0.05] dark:border-night-line dark:bg-night-surface/60 dark:text-night-muted dark:hover:border-bone/30 dark:hover:text-bone dark:active:bg-bone/10 3xl:h-10 3xl:pr-2.5"
          >
            <SearchIcon className="h-[15px] w-[15px] 3xl:h-4 3xl:w-4" />
            <span className="hidden text-[13px] leading-none xl:inline 3xl:text-[14px]">Search</span>
            <Kbd className="hidden lg:inline-flex">{shortcutLabel}</Kbd>
          </button>
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
};
