'use client';

import OpenModalButton from './OpenModalButton';
import data from '@/data/content.json';

const { hero } = data;

export default function BusinessBreakthrough() {
  return (
    <section className="relative overflow-hidden py-12 md:py-20 px-4">

      {/* Ambient glows */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-purple-600/15 blur-[100px]" />
      <div className="pointer-events-none absolute top-0 right-0 w-64 h-64 bg-pink-600/10 blur-[90px]" />

      <div className="relative z-10 max-w-lg mx-auto flex flex-col items-center text-center">

        {/* Heading */}
        <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-5xl text-white leading-tight mb-2">
          What Will Change{' '}
          <span style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>In Your Business?</span>
        </h2>

        {/* Diagram */}
        <div className="mt-6 w-full flex justify-center">
          <svg
            viewBox="0 0 353 218"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full max-w-[353px]"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="purpleCircle" cx="55%" cy="55%" r="60%">
                <stop offset="0%"   stopColor="#a855f7" />
                <stop offset="100%" stopColor="#6d28d9" />
              </radialGradient>
            </defs>

            {/* Connector lines — purple dashed */}
            <line x1="176" y1="68"  x2="176" y2="130" stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="5 4" />
            <line x1="54"  y1="130" x2="298" y2="130" stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="5 4" />
            <line x1="54"  y1="130" x2="54"  y2="160" stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="5 4" />
            <line x1="298" y1="130" x2="298" y2="160" stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="5 4" />
            <line x1="176" y1="130" x2="176" y2="141" stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="5 4" />

            {/* Top box — Right Mindset */}
            <rect x="96" y="4" width="160" height="64" rx="14"
              fill="rgba(168,85,247,0.12)"
              stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="176" y="28" textAnchor="middle" fill="#ffffff"
              fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="12">
              Right Mindset
            </text>
            <text x="176" y="44" textAnchor="middle" fill="#ffffff"
              fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="12">
              to grow a Brand
            </text>

            {/* Left box — Right Systems */}
            <rect x="8" y="160" width="92" height="50" rx="14"
              fill="rgba(168,85,247,0.12)"
              stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="54" y="181" textAnchor="middle" fill="#ffffff"
              fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="12">Right</text>
            <text x="54" y="197" textAnchor="middle" fill="#ffffff"
              fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="12">Systems</text>

            {/* Right box — Right Strategies */}
            <rect x="253" y="160" width="92" height="50" rx="14"
              fill="rgba(168,85,247,0.12)"
              stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="298" y="181" textAnchor="middle" fill="#ffffff"
              fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="12">Right</text>
            <text x="298" y="197" textAnchor="middle" fill="#ffffff"
              fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="12">Strategies</text>

            {/* Centre circle — purple gradient */}
            <circle cx="176" cy="150" r="58" fill="rgba(168,85,247,0.12)" stroke="#a855f7" strokeWidth="2" />
            <circle cx="176" cy="150" r="48" fill="url(#purpleCircle)" />
            <text x="176" y="145" textAnchor="middle" fill="#ffffff"
              fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="12">Business</text>
            <text x="176" y="160" textAnchor="middle" fill="#ffffff"
              fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="12">Breakthrough</text>
          </svg>
        </div>

        {/* CTA */}
        <div className="mt-8">
          <OpenModalButton className="cta-gradient text-white font-heading font-bold text-base sm:text-lg rounded-xl px-8 py-4 cursor-pointer hover:scale-105 transition-transform duration-200">
            {hero.cta}
          </OpenModalButton>
        </div>

      </div>
    </section>
  );
}
