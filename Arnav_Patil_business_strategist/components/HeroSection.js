'use client';

import { useState, useEffect, useRef } from 'react';
import OpenModalButton from './OpenModalButton';
import data from '@/data/content.json';

const { hero } = data;

// ── Change this to set the hero countdown duration ──
const MINUTES = 5;
// ────────────────────────────────────────────────────

function HeroTimer() {
  const [time, setTime] = useState({ m: String(MINUTES).padStart(2, '0'), s: '00' });
  const targetRef = useRef(null);

  useEffect(() => {
    targetRef.current = Date.now() + MINUTES * 60 * 1000;
    const pad = (n) => String(n).padStart(2, '0');
    const tick = () => {
      let diff = targetRef.current - Date.now();
      if (diff <= 0) {
        targetRef.current = Date.now() + MINUTES * 60 * 1000;
        diff = MINUTES * 60 * 1000;
      }
      setTime({
        m: pad(Math.floor(diff / 60_000)),
        s: pad(Math.floor((diff % 60_000) / 1_000)),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-3 justify-center">
      <span className="text-xs text-white/50 font-body">{hero.countdownLabel}</span>
      <div className="flex gap-1.5">
        {[{ val: time.m, label: 'm' }, { val: time.s, label: 's' }].map(({ val, label }) => (
          <span
            key={label}
            className="glass-card rounded-md px-3 py-1.5 font-heading font-bold gold-glow text-lg tabular-nums min-w-12 text-center inline-block"
          >
            {val}<span className="text-[10px] text-white/40 ml-0.5">{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative flex items-center">
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 md:px-8 pt-10 pb-4 md:pt-16 md:pb-6 text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-5"
          style={{ border: '1px solid rgba(168,85,247,0.5)', background: 'rgba(168,85,247,0.1)' }}>
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-purple-500"></span>
          </span>
          <span className="text-xs font-heading font-bold text-white tracking-widest uppercase">
            {hero.badge}
          </span>
        </div>

        {/* Heading */}
        <h1 className="font-heading font-bold text-3xl md:text-5xl lg:text-[3.4rem] leading-tight mb-5 gradient-text">
          {hero.heading}
        </h1>

        {/* Subtext */}
        <p className="text-white/80 font-body text-[16px] md:text-base mb-10 max-w-xl mx-auto">
          {hero.subtext}
        </p>

        {/* Founder image */}
        <div className="flex justify-center mb-12">
          <div className="relative">
            <div className="w-52 h-52 md:w-64 md:h-64 rounded-full border-4 gold-border bg-purple-900/20 overflow-hidden gold-shadow">
              <img
                src={hero.founderImage}
                alt={hero.founderName}
                className="w-full h-full object-cover object-[center_top] scale-110"
                loading="eager"
              />
            </div>
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl px-5 py-2 bg-purple-500/15 backdrop-blur-md border border-purple-300/25">
              <p className="font-heading font-bold text-sm text-white">{hero.founderName}</p>
              <p className="text-[14px] text-white/80 font-body text-center mt-0.5">{hero.founderTitle}</p>
            </div>
          </div>
        </div>

        {/* Countdown */}
        {/* <div className="flex justify-center mb-5">
          <HeroTimer />
        </div> */}

        {/* Social proof */}
        <p className="text-sm text-white/80 mb-6 pt-6 font-body">{hero.socialProof}</p>

        {/* Star social proof card */}
        <div className="flex justify-center mb-6">
          <div className="glass-card rounded-xl px-5 py-4 max-w-sm w-full text-center"
            style={{ border: '1px solid rgba(245,199,61,0.2)', background: 'rgba(245,199,61,0.04)' }}>
            <div className="flex justify-center gap-0.5 mb-2 text-xl">
              {'⭐'.repeat(5)}
            </div>
            <p className="text-white/80 font-body text-sm leading-relaxed">
              <span className="font-bold text-white">1 Lakh+</span> Business owners experienced the transformative benefits of{' '}
              <span className="font-bold text-white">this Masterclass.</span>{' '}
              <span className="font-bold gold-text">Now, it&apos;s YOUR TURN!</span>
            </p>
          </div>
        </div>

        

      </div>
    </section>
  );
}
