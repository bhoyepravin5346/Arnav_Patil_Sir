import { Calendar, Clock, Globe, Tag, Timer } from 'lucide-react';
import data from '@/data/content.json';

const { sessionDetails } = data;

const iconMap = { Calendar, Clock, Globe, Tag, Timer };

export default function SessionDetails() {
  return (
    <section className="py-0 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 md:gap-6">
          {sessionDetails.items.map(({ icon, label, value, sub, accent }) => {
            const Icon = iconMap[icon];
            return (
              <div
                key={label}
                className={`rounded-2xl md:rounded-3xl border p-4 md:p-6 flex items-center gap-4 ${
                  accent ? 'bg-purple-950/40 border-[#F5C73D]/60' : 'bg-white/4 border-[#F5C73D]/40'
                }`}
              >
                <div
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center shrink-0 ${
                    accent ? 'bg-[#F5C73D]/10' : 'bg-white/5'
                  }`}
                >
                  <Icon size={18} className={accent ? 'text-[#F5C73D]' : 'text-purple-400'} />
                </div>
                <div className="text-left min-w-0">
                  <p className="uppercase tracking-wide text-[10px] md:text-xs text-[#e4e8ef]">{label}</p>
                  <h3 className={`font-bold text-sm md:text-base leading-tight ${accent ? 'text-[#F5C73D]' : 'text-white'}`}>
                    {value}
                  </h3>
                  {sub && (
                    <p className="text-[11px] md:text-xs text-[#e4e8ef] mt-0.5">{sub}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
