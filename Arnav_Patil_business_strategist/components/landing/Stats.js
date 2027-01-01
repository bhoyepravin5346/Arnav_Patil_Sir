import { Award } from 'lucide-react';
import data from '@/data/landing.json';

const { statsHeading, stats, highlight } = data.about;

export default function Stats() {
  return (
    <section className="px-4 pb-2 pt-12 md:pb-4 md:pt-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-6 text-center text-2xl font-extrabold tracking-tight text-ink">{statsHeading}</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {stats.map((s) => (
            <li
              key={s.label}
              className="rounded-[20px] border border-ink/10 bg-white p-4 text-center shadow-[0_8px_24px_rgba(74,32,8,0.06)] last:col-span-2 md:last:col-span-1"
            >
              <p className="text-mango-deep text-3xl font-extrabold">{s.value}</p>
              <p className="mt-1 text-sm font-semibold leading-6 text-ink">{s.label}</p>
            </li>
          ))}
        </ul>
        <div className="card-dark mx-auto mt-3 w-fit max-w-full rounded-2xl px-3 py-3 text-center sm:px-6">
          <span className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-mango text-night">
            <Award size={18} aria-hidden />
          </span>
          <p className="text-[clamp(12px,4vw,19px)] font-semibold leading-7">
            {highlight.map((line) => (
              <span key={line} className="block whitespace-nowrap">{line}</span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
