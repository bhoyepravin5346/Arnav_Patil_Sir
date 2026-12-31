'use client';

import { useState, useEffect, useRef } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import data from '@/data/content.json';

const { textTestimonials } = data;

function TestimonialCard({ item }) {
  return (
    <div className="glass-card rounded-2xl p-5 flex flex-col h-full"
      style={{ border: '1px solid rgba(245,199,61,0.2)' }}>
      <div className="flex items-center gap-1 mb-3">
        <span className="text-yellow-400 text-sm">★★★★★</span>
        <span className="text-white/40 text-xs ml-1">5.0 | Verified</span>
      </div>
      <Quote size={18} className="text-purple-400/50 mb-2" />
      <p className="text-white/75 font-body text-sm leading-relaxed flex-1">{item.text}</p>
      <div className="flex items-center gap-3 mt-4 pt-3"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
          style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' }}>
          <span className="font-heading font-black text-white text-sm">{item.initials}</span>
        </div>
        <div>
          <p className="font-heading font-bold text-white text-sm">{item.name}</p>
          {item.location && <p className="text-white/40 text-xs mt-0.5">{item.location}</p>}
        </div>
      </div>
    </div>
  );
}

export default function TextTestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const trackRef = useRef(null);
  const timerRef = useRef(null);
  const items = textTestimonials.items;

  const scrollTo = (idx) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[idx];
    if (!card) return;
    track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
  };

  const go = (dir) => {
    clearInterval(timerRef.current);
    setCurrent(prev => {
      const next = (prev + dir + items.length) % items.length;
      scrollTo(next);
      return next;
    });
    startTimer();
  };

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setCurrent(prev => {
        const next = (prev + 1) % items.length;
        scrollTo(next);
        return next;
      });
    }, 4000);
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <section className="py-6 sm:py-16">
      <div className="max-w-6xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-10">
          <span className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-xs font-heading font-semibold text-white/70 tracking-widest uppercase mb-5">
            Success Stories
          </span>
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-5xl text-white leading-tight">
            {textTestimonials.heading}{' '}
            <span style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              {textTestimonials.headingHighlight}
            </span>
          </h2>
        </div>

        {/* Slider */}
        <div className="relative">
          <div
            ref={trackRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {items.map((item, i) => (
              <div key={i} className="snap-start shrink-0 w-[82%] sm:w-[46%] lg:w-[calc(33.33%-11px)]">
                <TestimonialCard item={item} />
              </div>
            ))}
          </div>

          {/* Arrows */}
          <button onClick={() => go(-1)}
            className="absolute -left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-white z-10"
            style={{ background: 'rgba(139,92,246,0.3)' }}>
            <ChevronLeft size={16} />
          </button>
          <button onClick={() => go(1)}
            className="absolute -right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-white z-10"
            style={{ background: 'rgba(139,92,246,0.3)' }}>
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-5">
          {items.map((_, i) => (
            <button key={i}
              onClick={() => {
                clearInterval(timerRef.current);
                setCurrent(i);
                scrollTo(i);
                startTimer();
              }}
              className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-6 bg-purple-500' : 'w-2 bg-white/20'}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
