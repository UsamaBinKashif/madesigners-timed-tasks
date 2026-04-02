import { useState } from 'react';

function Row({ item, onPick }) {
  return (
    <li style={{ padding: 8 }} onClick={() => onPick(item.id)}>
      {item.label}
    </li>
  );
}

export function Before({ items }) {
  const [filter, setFilter] = useState('');
  const [picked, setPicked] = useState(null);

  const visible = items.filter((i) =>
    i.label.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <input value={filter} onChange={(e) => setFilter(e.target.value)} />
      <p>Picked: {picked}</p>
      <ul>
        {visible.map((item) => (
          <Row key={item.id} item={item} onPick={(id) => setPicked(id)} />
        ))}
      </ul>
    </div>
  );
}
