import { useEffect, useState } from 'react';

const readColumns = (): number => {
  if (typeof window === 'undefined') return 3;
  if (window.matchMedia('(min-width: 1920px)').matches) return 4;
  if (window.matchMedia('(min-width: 1024px)').matches) return 3;
  if (window.matchMedia('(min-width: 640px)').matches) return 2;
  return 1;
};

/**
 * Mirrors the index sheet's CSS breakpoints so borders can be trimmed on the
 * last column and last row without relying on fragile nth-child rules.
 */
export const useSheetColumns = (): number => {
  const [columns, setColumns] = useState<number>(readColumns);

  useEffect(() => {
    const queries = [
      window.matchMedia('(min-width: 640px)'),
      window.matchMedia('(min-width: 1024px)'),
      window.matchMedia('(min-width: 1920px)'),
    ];
    const update = () => setColumns(readColumns());
    update();
    queries.forEach((query) => query.addEventListener('change', update));
    return () => queries.forEach((query) => query.removeEventListener('change', update));
  }, []);

  return columns;
};
