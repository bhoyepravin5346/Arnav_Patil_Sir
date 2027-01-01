import data from '@/data/landing.json';
import { SectionHeading } from './ui';

const { faq } = data;

export default function Faq() {
  return (
    <section className="px-4 py-12 md:py-20">
      <div className="mx-auto max-w-2xl">
        <SectionHeading eyebrow={faq.eyebrow} title={faq.heading} />
        <div className="space-y-3">
          {faq.items.map((item) => (
            <details key={item.q} className="group rounded-2xl border border-ink/10 bg-white px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="text-xl font-normal text-mango-deep transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 text-[15px] leading-7 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
