'use client';

import { useState, useEffect, useRef } from 'react';

// ── Change this to set the countdown duration ──
const MINUTES = 5;
// ──────────────────────────────────────────────

const TimerBox = ({ value, label }) => (
  <div className="flex flex-col items-center gap-2">
    <div className="rounded-2xl w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 flex items-center justify-center"
      style={{ background: '#3d2080', border: '1.5px solid rgba(139,92,246,0.5)', boxShadow: '0 0 18px rgba(124,58,237,0.35)' }}>
      <span className="text-3xl sm:text-4xl md:text-5xl font-black tabular-nums" style={{ color: '#F5C73D' }}>{value}</span>
    </div>
    <span className="text-[10px] sm:text-xs text-white/60 uppercase tracking-widest font-semibold">
      {label}
    </span>
  </div>
);

const Colon = () => (
  <span className="text-3xl sm:text-4xl font-black self-start mt-5 sm:mt-6" style={{ color: '#F5C73D' }}>:</span>
);

export default function CountdownTimer() {
  const [time, setTime] = useState({ h: '00', m: String(MINUTES).padStart(2, '0'), s: '00' });
  const targetRef = useRef(Date.now() + MINUTES * 60 * 1000);

  useEffect(() => {
    const pad = (n) => String(n).padStart(2, '0');
    const tick = () => {
      let diff = targetRef.current - Date.now();
      if (diff <= 0) {
        targetRef.current = Date.now() + MINUTES * 60 * 1000;
        diff = MINUTES * 60 * 1000;
      }
      setTime({
        h: pad(Math.floor(diff / 3_600_000)),
        m: pad(Math.floor((diff % 3_600_000) / 60_000)),
        s: pad(Math.floor((diff % 60_000) / 1_000)),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-4 w-full">
      <TimerBox value={time.h} label="Hours" />
      <Colon />
      <TimerBox value={time.m} label="Mins" />
      <Colon />
      <TimerBox value={time.s} label="Secs" />
    </div>
  );
}
