'use client';

import { useEffect, useState } from 'react';

const units = [
  ['Days', 86400],
  ['Hours', 3600],
  ['Mins', 60],
  ['Secs', 1],
];

/* Counts down to a real offer deadline. Renders nothing without one, or once it has passed. */
export default function Countdown({ deadline }) {
  const [left, setLeft] = useState(0);

  useEffect(() => {
    const end = Date.parse(deadline);
    if (Number.isNaN(end)) return;
    const tick = () => setLeft(Math.max(0, Math.floor((end - Date.now()) / 1000)));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [deadline]);

  if (!left) return null;

  return (
    <div className="mx-auto mb-7 w-fit rounded-2xl border border-mango/30 bg-white/5 px-3 py-3">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sun">Offer ends in</p>
      <div className="mt-2 flex gap-3">
        {units.map(([label, size], i) => {
          const value = i === 0 ? Math.floor(left / size) : Math.floor(left / size) % (i === 1 ? 24 : 60);
          return (
            <div key={label} className="w-12">
              <p className="rounded-lg bg-black/50 py-2 text-xl font-extrabold tabular-nums text-white">
                {String(value).padStart(2, '0')}
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-widest text-white/50">{label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
