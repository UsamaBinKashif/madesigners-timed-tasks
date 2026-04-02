import { useState, useEffect, useRef } from 'react';
import { useDebounce } from './useDebounce';

export function SearchExample({ fetchResults }) {
  const [q, setQ] = useState('');
  const debounced = useDebounce(q, 300);
  const ref = useRef(fetchResults);
  ref.current = fetchResults;

  useEffect(() => {
    if (!debounced.trim()) return;
    ref.current(debounced);
  }, [debounced]);

  return (
    <input
      value={q}
      onChange={(e) => setQ(e.target.value)}
      placeholder="Search…"
      aria-label="Search"
    />
  );
}
