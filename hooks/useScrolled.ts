import { useEffect, useState } from 'react';

/**
 * Tracks whether the page has scrolled past a threshold, used to intensify
 * the header hairline and background once content moves underneath it.
 */
export const useScrolled = (threshold = 8): boolean => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
};
