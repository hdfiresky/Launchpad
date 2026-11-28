import { useEffect, useState } from 'react';

/**
 * Tracks which top-level section owns the reading position, for the masthead
 * nav. Uses a probe line at the middle of the viewport rather than an
 * intersection band, so the mark clears again when the hero is on screen.
 */
export const useActiveSection = (ids: readonly string[]): string => {
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (sections.length === 0) return;

    let frame = 0;

    const measure = () => {
      frame = 0;
      const probe = window.innerHeight * 0.45;
      let current = '';

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= probe) current = section.id;
      }

      setActive((previous) => (previous === current ? previous : current));
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ids]);

  return active;
};
