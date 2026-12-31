import { ArrowRight } from 'lucide-react';
import OpenModalButton from './OpenModalButton';
import data from '@/data/content.json';

const { blueprintSteps, cta } = data;

export default function BlueprintSteps() {
  return (
    <section className="py-6 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-10">
          {/* Badge */}
          <span className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-xs sm:text-sm font-heading font-semibold text-white/70 tracking-widest uppercase mb-5">
            What You Will Learn
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-3 leading-tight">
            {blueprintSteps.heading}{' '}
            <span style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{blueprintSteps.headingHighlight}</span>
          </h2>
        </div>

        {/* Highlight strip */}
        <div className="glass-card rounded-2xl px-6 py-5 mb-8 text-center"
          style={{ border: '1px solid rgba(168,85,247,0.25)', background: 'rgba(168,85,247,0.06)' }}>
          <p className="font-heading font-bold text-white text-base sm:text-lg leading-snug">
            Learn the proven systems that grows your{' '}
            <span className="gradient-text">Jewellery Shop</span> into a{' '}
            <span className="gradient-text">Jewellery Showroom.</span>
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {blueprintSteps.steps.map((step) => (
            <div
              key={step.num}
              className="group bg-white/4 rounded-2xl p-5 sm:p-6 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300" style={{ border: '1px solid rgba(245,199,61,0.2)' }}
            >
              <div className="flex items-center justify-center mb-4">
                <span className="text-4xl font-black text-gradient-orange transition-opacity duration-300 leading-none">
                  {step.num}
                </span>
              </div>
              <h3 className="text-white font-bold text-base mb-2 leading-snug">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Exclusive Bonuses strip */}
        <div className="mt-8 rounded-2xl px-6 py-5 text-center"
          style={{ border: '2px solid rgba(168,85,247,0.5)', background: 'rgba(168,85,247,0.06)' }}>
          <p className="font-heading font-bold text-white text-lg sm:text-xl mb-1">
            Exclusive Bonuses
          </p>
          <p className="font-heading font-black text-3xl sm:text-4xl gradient-text leading-tight">
            Worth ₹8,999/-
          </p>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs">{blueprintSteps.bonus}</p>
        </div>

        {/* Register Now CTA */}
        <div className="mt-8 text-center">
          <OpenModalButton
            className="inline-flex items-center justify-center gap-3 text-white font-heading font-bold px-8 sm:px-12 py-4 rounded-2xl text-base sm:text-lg w-full sm:w-auto cursor-pointer hover:scale-105 transition-transform duration-200"
            style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed, #6d28d9)', boxShadow: '0 0 35px rgba(124,58,237,0.55)' }}
          >
            {cta.cta} <ArrowRight size={20} />
          </OpenModalButton>
        </div>

      </div>
    </section>
  );
}
