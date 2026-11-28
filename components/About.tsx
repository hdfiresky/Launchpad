import React from 'react';
import { ALSO_BUILT, PRINCIPLES, PROFILE, SKILLS, TIMELINE } from '../data/profile';
import { SectionMarker } from './SectionMarker';
import { ArrowUpRightIcon } from './icons/ArrowUpRightIcon';

/** 03 — About: the biography, then the receipts as ruled lists. */
export const About: React.FC = () => (
  <section
    id="about"
    aria-labelledby="about-title"
    className="shell relative scroll-mt-20 border-t border-hairline pb-14 pt-12 dark:border-night-line lg:pb-20 lg:pt-16"
  >
    <SectionMarker number="03" label="About" trailing={PROFILE.location} />

    <div className="mt-6 grid gap-10 lg:mt-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-6">
        <h2
          id="about-title"
          className="font-display text-[clamp(2rem,4.4vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.028em] text-ink dark:text-bone 3xl:text-[5.5rem] 4xl:text-[6rem]"
        >
          The long version<span className="text-jade dark:text-night-jade">.</span>
        </h2>

        <div className="mt-6 space-y-4">
          {PROFILE.bio.map((paragraph, index) => (
            <p
              key={paragraph.slice(0, 24)}
              className={`max-w-[58ch] text-[15px] leading-[1.78] sm:text-[15.5px] ${
                index === 0
                  ? 'text-ink/85 dark:text-bone/85'
                  : 'text-muted dark:text-night-muted'
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 lg:col-start-8">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted dark:text-night-muted 3xl:text-[12px]">
          Skills
        </h3>
        <dl className="mt-3 border-t border-hairline dark:border-night-line">
          {SKILLS.map((group) => (
            <div
              key={group.label}
              className="grid gap-1.5 border-b border-hairline py-3 dark:border-night-line sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4"
            >
              <dt className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-ink/85 dark:text-bone/85 3xl:text-[12px]">
                {group.label}
              </dt>
              <dd className="text-[12.5px] leading-[1.6] text-muted dark:text-night-muted">
                {group.items.join(' · ')}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>

    <div className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-6">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted dark:text-night-muted 3xl:text-[12px]">
          Chronology
        </h3>
        <ol className="mt-3 border-t border-hairline dark:border-night-line">
          {TIMELINE.map((entry) => (
            <li
              key={entry.period + entry.title}
              className="grid gap-1.5 border-b border-hairline py-4 dark:border-night-line sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-5"
            >
              <span className="pt-0.5 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-muted dark:text-night-muted 3xl:text-[12px]">
                {entry.period}
              </span>
              <div>
                <p className="text-[14px] font-medium leading-snug text-ink dark:text-bone">
                  {entry.title}
                </p>
                <p className="mt-1 max-w-[54ch] text-[12.5px] leading-[1.65] text-muted dark:text-night-muted">
                  {entry.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="lg:col-span-5 lg:col-start-8">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted dark:text-night-muted 3xl:text-[12px]">
          How it is built
        </h3>
        <ul className="mt-3 border-t border-hairline dark:border-night-line">
          {PRINCIPLES.map((note) => (
            <li
              key={note.title}
              className="border-b border-hairline py-3.5 dark:border-night-line"
            >
              <p className="text-[13.5px] font-medium leading-snug text-ink dark:text-bone">
                {note.title}
              </p>
              <p className="mt-1 max-w-[52ch] text-[12.5px] leading-[1.65] text-muted dark:text-night-muted">
                {note.body}
              </p>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-mono text-[11px] uppercase tracking-[0.16em] text-muted dark:text-night-muted 3xl:text-[12px]">
          Also built
        </h3>
        <ul className="mt-3 border-t border-hairline dark:border-night-line">
          {ALSO_BUILT.map((item) => (
            <li key={item.href} className="border-b border-hairline dark:border-night-line">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 py-3 transition-colors duration-200"
              >
                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-[13.5px] leading-snug text-ink dark:text-bone">
                      {item.title}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted dark:text-night-muted">
                      {item.kind} · {item.year}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-[1.55] text-muted dark:text-night-muted">
                    {item.detail}
                  </span>
                </span>
                <ArrowUpRightIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent dark:text-night-muted dark:group-hover:text-night-accent" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div
      id="contact"
      className="mt-14 grid gap-6 border-t border-hairline pt-8 dark:border-night-line lg:mt-16 lg:grid-cols-12 lg:items-end lg:gap-10"
    >
      <div className="lg:col-span-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted dark:text-night-muted 3xl:text-[12px]">
          Contact
        </p>
        <p className="mt-3 font-display text-[clamp(2rem,4vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.028em] text-ink dark:text-bone 3xl:text-[4.5rem]">
          Say hello<span className="text-jade dark:text-night-jade">.</span>
        </p>
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
        <a
          href={`mailto:${PROFILE.email}`}
          className="tap-block group inline-flex h-12 items-center justify-center gap-2 bg-ink px-5 text-[13px] font-medium text-paper transition-colors duration-300 hover:bg-accent active:bg-accent/90 dark:bg-bone dark:text-night dark:hover:bg-night-accent dark:active:bg-night-accent/90"
        >
          {PROFILE.email}
          <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="tap-block group inline-flex h-12 items-center justify-center gap-2 border border-ink/20 px-5 text-[13px] font-medium text-ink transition-colors duration-300 hover:border-accent hover:text-accent active:bg-ink/[0.06] dark:border-bone/20 dark:text-bone dark:hover:border-night-accent dark:hover:text-night-accent dark:active:bg-bone/10"
        >
          GitHub
          <span className="font-mono text-[10px] font-normal tracking-[0.02em] text-muted dark:text-night-muted">
            @{PROFILE.handle}
          </span>
          <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  </section>
);
