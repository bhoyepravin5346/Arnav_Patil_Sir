'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import data from '@/data/content.json';

const { faq } = data;

function Item({ q, a, open, toggle }) {
  return (
    <div className={`border rounded-2xl overflow-hidden transition-colors duration-200 ${open ? 'border-purple-500/30' : 'border-white/5 hover:border-white/10'}`}>
      <button onClick={toggle} aria-expanded={open} className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left hover:bg-white/3 transition-colors">
        <span className="text-white font-medium text-sm sm:text-base leading-snug">{q}</span>
        <ChevronDown size={18} className={`text-purple-400 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-5 sm:px-6 pb-5 border-t border-white/5">
          <p className="text-gray-400 text-sm sm:text-[15px] leading-relaxed pt-4">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section className="py-14 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-3 leading-tight">
            {faq.heading}{' '}
            <span style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{faq.headingHighlight}</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">{faq.subtext}</p>
        </div>
        <div className="flex flex-col gap-3">
          {faq.items.map((item, i) => (
            <Item
              key={i}
              q={item.q}
              a={item.a}
              open={openIdx === i}
              toggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
