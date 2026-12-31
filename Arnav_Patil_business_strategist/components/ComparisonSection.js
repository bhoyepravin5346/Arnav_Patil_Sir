import { Check, X } from 'lucide-react';
import data from '@/data/content.json';

const { comparison } = data;

const Row = ({ text, positive }) => (
  <li className="flex items-start gap-3">
    <span className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${positive ? 'bg-green-500/15' : 'bg-red-500/15'}`}>
      {positive ? <Check size={11} className="text-green-400" /> : <X size={11} className="text-red-400" />}
    </span>
    <span className={`text-sm sm:text-[15px] leading-snug ${positive ? 'text-gray-200' : 'text-gray-400'}`}>{text}</span>
  </li>
);

export default function ComparisonSection() {
  return (
    <section className="py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-3 leading-tight">
            This Is{' '}
            <span className="text-red-400 line-through decoration-2">NOT</span>{' '}
            a Webinar
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto">{comparison.subtext}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Webinar */}
          <div className="bg-red-950/20 border border-red-500/15 rounded-2xl p-5 sm:p-7">
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-red-500/10">
              <p className="text-red-400 text-sm">{comparison.webinar.label}</p>
            </div>
            <ul className="flex flex-col gap-3.5">
              {comparison.webinar.items.map((t, i) => <Row key={i} text={t} positive={false} />)}
            </ul>
          </div>

          {/* Sprint */}
          <div className="bg-green-950/20 border border-green-500/20 rounded-2xl p-5 sm:p-7">
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-green-500/10">
              <p className="text-green-400 text-sm">{comparison.sprint.label}</p>
            </div>
            <ul className="flex flex-col gap-3.5">
              {comparison.sprint.items.map((t, i) => <Row key={i} text={t} positive={true} />)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
