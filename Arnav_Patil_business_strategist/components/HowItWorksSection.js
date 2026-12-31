import OpenModalButton from './OpenModalButton';
import data from '@/data/content.json';

const { howItWorks, hero } = data;

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-6 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-3 leading-tight">
            {howItWorks.heading}{' '}
            <span style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{howItWorks.headingHighlight}</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">{howItWorks.subtext}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 items-stretch">
          {howItWorks.steps.map((step, i) => (
            <div
              key={step.num}
              className={`relative flex flex-col items-center text-center ${step.bg} rounded-2xl p-6 sm:p-7 hover:-translate-y-1 transition-all duration-300 h-full`}
              style={{ border: '1px solid rgba(245,199,61,0.2)' }}
            >
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#0b1628] border border-white/10 rounded-full px-3 py-0.5 text-xs font-bold text-gray-400 shadow-sm">
                BONUS {step.num}
              </div>
              {i < howItWorks.steps.length - 1 && (
                <div className="absolute -right-4 top-1/2 -translate-y-1/2 text-gray-700 text-xl hidden md:block font-bold">→</div>
              )}
              <div className="text-4xl mt-2 mb-4">{step.emoji}</div>
              <h3 className="text-white font-bold text-sm md:text-base leading-snug flex-1">{step.title}</h3>
              <p className={`text-xs font-semibold mt-3 ${step.subColor}`}>{step.sub}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <OpenModalButton className="cta-gradient text-white font-heading font-bold text-base sm:text-lg rounded-xl px-8 py-4 w-full sm:w-auto cursor-pointer hover:scale-105 transition-transform duration-200">
            {hero.cta}
          </OpenModalButton>
        </div>

      </div>
    </section>
  );
}
