import { useState, useMemo, useCallback, memo } from 'react';

const Row = memo(function Row({ item, onPick }) {
  return (
    <li style={rowStyle} onClick={() => onPick(item.id)}>
      {item.label}
    </li>
  );
});

const rowStyle = { padding: 8 };

function FilterBar({ value, onChange }) {
  return <input value={value} onChange={(e) => onChange(e.target.value)} />;
}

export function After({ items }) {
  const [filter, setFilter] = useState('');
  const [picked, setPicked] = useState(null);

  const visible = useMemo(() => {
    const f = filter.toLowerCase();
    return items.filter((i) => i.label.toLowerCase().includes(f));
  }, [items, filter]);

  const onPick = useCallback((id) => setPicked(id), []);

  return (
    <div>
      <FilterBar value={filter} onChange={setFilter} />
      <p>Picked: {picked}</p>
      <ul>
        {visible.map((item) => (
          <Row key={item.id} item={item} onPick={onPick} />
        ))}
      </ul>
    </div>
  );
}
