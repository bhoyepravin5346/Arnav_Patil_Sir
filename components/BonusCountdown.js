'use client';

import { useState, useEffect, useRef } from 'react';
import OpenModalButton from './OpenModalButton';
import data from '@/data/content.json';

const { hero } = data;

// ── Change this to set the countdown duration ──
const MINUTES = 5;
// ──────────────────────────────────────────────

const Box = ({ value, label }) => (
  <div className="flex flex-col items-center gap-2">
    <div
      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-900/40"
      style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed, #6d28d9)', boxShadow: '0 4px 20px rgba(124,58,237,0.4)' }}
    >
      <span className="font-heading font-black text-2xl sm:text-3xl text-white tabular-nums">
        {value}
      </span>
    </div>
    <span className="text-[10px] sm:text-xs text-white/70 uppercase tracking-widest font-body">
      {label}
    </span>
  </div>
);

const Colon = () => (
  <span className="text-purple-400 text-2xl sm:text-3xl font-black self-start mt-4 sm:mt-5 pb-6">
    :
  </span>
);

export default function BonusCountdown() {
  const [time, setTime] = useState({ d: '00', h: '00', m: String(MINUTES).padStart(2, '0'), s: '00' });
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
        d: pad(Math.floor(diff / 86_400_000)),
        h: pad(Math.floor((diff % 86_400_000) / 3_600_000)),
        m: pad(Math.floor((diff % 3_600_000) / 60_000)),
        s: pad(Math.floor((diff % 60_000) / 1_000)),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="py-6 px-4">
      <div className="max-w-lg mx-auto text-center">

        <h3 className="font-heading font-black text-xl sm:text-2xl text-white mb-2">
          Register In Next 👇
        </h3>

        <p className="font-body text-sm sm:text-base text-white/70 mb-8">
          To Unlock Bonuses Worth{' '}
          <span className="font-bold" style={{ color: '#F5C73D' }}>₹8,999/-</span>
        </p>

        <div className="flex items-center justify-center gap-2 sm:gap-4">
          <Box value={time.d} label="Days" />
          <Colon />
          <Box value={time.h} label="Hours" />
          <Colon />
          <Box value={time.m} label="Minutes" />
          <Colon />
          <Box value={time.s} label="Seconds" />
        </div>

        {/* CTA */}
        <div className="mt-8">
          <OpenModalButton className="cta-gradient text-white font-heading font-bold text-lg rounded-xl px-8 py-4 w-full md:w-auto cursor-pointer hover:scale-105 transition-transform duration-200">
            {hero.cta}
          </OpenModalButton>
        </div>

      </div>
    </section>
  );
}
