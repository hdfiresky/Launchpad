import React from 'react';
import { PROJECTS } from '../data/projects';
import { SectionMarker } from './SectionMarker';
import { LeadStudy } from './LeadStudy';
import { StudyStrip } from './StudyStrip';

const LEADS = PROJECTS.filter((project) => project.tier === 'lead');
const FEATURES = PROJECTS.filter((project) => project.tier === 'feature');
const COMPACTS = PROJECTS.filter((project) => project.tier === 'compact');

/** Copy counts derive from the array, so adding a study cannot leave a stale number. */
const NUMBER_WORDS = [
  'no',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
];

const numberWord = (count: number): string => NUMBER_WORDS[count] ?? String(count);

const intro = `${numberWord(LEADS.length).replace(/^./, (c) => c.toUpperCase())} studies in long form, ${numberWord(
  FEATURES.length + COMPACTS.length,
)} in short form. All ${numberWord(PROJECTS.length)} are deployed.`;

interface GroupProps {
  label: string;
  count: number;
  children: React.ReactNode;
}

const Group: React.FC<GroupProps> = ({ label, count, children }) => (
  <div className="mt-14 lg:mt-20">
    <div className="flex items-baseline justify-between gap-4">
      <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted dark:text-night-muted 3xl:text-[12px]">
        {label}
      </h3>
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted 3xl:text-[12px]">
        {String(count).padStart(2, '0')}
      </span>
    </div>
    <div className="mt-4">{children}</div>
  </div>
);

interface WorkProps {
  onOpenStudy: (id: string) => void;
}

/** 01 — Selected work: three leads, then two strips that show the range. */
export const Work: React.FC<WorkProps> = ({ onOpenStudy }) => (
  <section
    id="work"
    aria-labelledby="work-title"
    className="shell relative scroll-mt-20 border-t border-hairline pb-14 pt-12 dark:border-night-line lg:pb-20 lg:pt-16"
  >
    <SectionMarker number="01" label="Selected work" trailing={`${PROJECTS.length} studies`} />

    <div className="mt-6 grid gap-5 lg:mt-8 lg:grid-cols-12 lg:items-end lg:gap-10">
      <h2
        id="work-title"
        className="font-display text-[clamp(2rem,4.4vw,5rem)] font-medium leading-[1.02] tracking-[-0.028em] text-ink dark:text-bone lg:col-span-6 3xl:text-[5.75rem] 4xl:text-[6.25rem]"
      >
        Built end to end<span className="text-jade dark:text-night-jade">.</span>
      </h2>
      <p className="max-w-[46ch] text-balance text-[13.5px] leading-[1.7] text-muted dark:text-night-muted lg:col-span-5 lg:col-start-8 lg:text-right">
        {intro}
      </p>
    </div>

    <div className="mt-10 space-y-12 sm:mt-12 sm:space-y-16 lg:mt-16 lg:space-y-20">
      {LEADS.map((project, index) => (
        <LeadStudy
          key={project.id}
          project={project}
          index={index + 1}
          flip={index % 2 === 1}
          onOpen={onOpenStudy}
        />
      ))}
    </div>

    <Group label="Feature studies" count={FEATURES.length}>
      <StudyStrip projects={FEATURES} onOpen={onOpenStudy} />
    </Group>

    <Group label="Compact studies" count={COMPACTS.length}>
      <StudyStrip projects={COMPACTS} onOpen={onOpenStudy} />
    </Group>
  </section>
);
