import { ArrowRight } from 'lucide-react';
import CountdownTimer from './CountdownTimer';
import OpenModalButton from './OpenModalButton';
import data from '@/data/content.json';

const { cta } = data;

export default function CTASection() {
  return (
    <section id="register" className="relative py-10 sm:py-24 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-purple-600/12 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-pink-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">

        {/* Badge */}
        <span className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-xs font-heading font-semibold text-white/70 tracking-widest uppercase mb-6">
          Limited Seats
        </span>

        {/* Heading */}
        <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-5xl text-white leading-tight mb-4">
          {cta.heading}{' '}
          <span style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{cta.headingHighlight}</span>
        </h2>

        {/* Subtext */}
        <p className="text-white/70 font-body text-sm sm:text-base leading-relaxed mb-8 max-w-xl mx-auto">
          {cta.subtext}{' '}
          <strong className="text-white">{cta.subtextHighlight}</strong>{' '}
          {cta.subtextEnd}
        </p>

        {/* Offer Box */}
        <div className="rounded-2xl px-8 py-8 mb-8 w-full text-center"
          style={{ border: '1px solid rgba(245,199,61,0.3)', background: 'rgba(245,199,61,0.04)' }}>
          <p className="text-white font-heading font-bold text-xl sm:text-lg mb-4">Your Investment Today</p>
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="text-white/40 text-2xl sm:text-3xl font-body line-through">₹1,999/-</span>
            <span className="text-white/40 text-xl">→</span>
            <span className="font-heading font-black text-5xl sm:text-6xl"
              style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              ₹99/-
            </span>
          </div>
          {/* <p className="text-white/50 text-xs font-body mt-2">One Time Only</p> */}
        </div>

        {/* Timer */}
        <div className="flex justify-center mb-6">
          <CountdownTimer />
        </div>

        {/* CTA Button */}
        <OpenModalButton
          className="inline-flex items-center justify-center gap-3 text-white font-heading font-bold px-8 sm:px-12 py-4 rounded-2xl text-base sm:text-lg w-full sm:w-auto cursor-pointer hover:scale-105 transition-transform duration-200 mb-6"
          style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed, #6d28d9)', boxShadow: '0 0 15px rgba(124,58,237,0.35)' }}
        >
          {cta.cta} <ArrowRight size={20} />
        </OpenModalButton>

        
        

      </div>
    </section>
  );
}
