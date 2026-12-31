import { Check, X } from 'lucide-react';
import data from '@/data/content.json';

const { eligibility } = data;

const Row = ({ text, positive }) => (
  <li className="flex items-start gap-3">
    <span className={`mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${positive ? 'bg-purple-500/15' : 'bg-red-500/15'}`}>
      {positive ? <Check size={11} className="text-purple-400" /> : <X size={11} className="text-red-400" />}
    </span>
    <span className={`text-base sm:text-lg leading-snug ${positive ? 'text-gray-200' : 'text-gray-400'}`}>{text}</span>
  </li>
);

export default function EligibilitySection() {
  return (
    <section className="py-6 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-3 leading-tight">
            This <span style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Masterclass</span> is for you if ...
          </h2>
        </div>

        <div className="flex justify-center items-center">
          <div className="bg-white/4 rounded-2xl p-5 sm:p-7" style={{ border: '1px solid rgba(245,199,61,0.2)' }}>
            <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-purple-500/10">
              <div className="w-7 h-7 bg-purple-500/15 rounded-lg flex items-center justify-center shrink-0">
                <Check size={15} className="text-purple-400" />
              </div>
              <h3 className="text-white font-bold text-base sm:text-lg">{eligibility.joinLabel}</h3>
            </div>
            <ul className="flex flex-col gap-6">
              {eligibility.forYou.map((t, i) => <Row key={i} text={t} positive={true} />)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
