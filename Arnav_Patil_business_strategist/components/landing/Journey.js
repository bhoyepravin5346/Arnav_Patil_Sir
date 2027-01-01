import data from '@/data/landing.json';
import BookButton from './BookButton';
import { SectionHeading } from './ui';

const { journey } = data;

export default function Journey() {
  return (
    <section className="px-4 pt-12 md:pt-20">
      <div className="mx-auto max-w-2xl">
        <SectionHeading eyebrow={journey.eyebrow} title={journey.heading} subtext={journey.subtext} />
        <ol>
          {journey.steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
              {i < journey.steps.length - 1 && (
                <span className="absolute bottom-0 left-5 top-10 w-0.5 bg-orange/30" aria-hidden />
              )}
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-night text-lg font-bold text-peach">
                {i + 1}
              </span>
              <div className="flex-1 rounded-[20px] border border-ink/10 bg-white p-4 shadow-[0_6px_18px_rgba(31,25,21,0.05)]">
                <h3 className="text-base font-bold text-ink">{step.title}</h3>
                <p className="mt-1 text-[15px] leading-7 text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="card-dark mx-auto mt-12 max-w-3xl rounded-[30px] px-4 py-10 text-center md:mt-16 md:px-10 md:py-14">
        <h2 className="text-[1.7rem] font-extrabold leading-snug text-white sm:text-4xl">{journey.finalHeading}</h2>
        <p className="mx-auto mb-7 mt-3 max-w-md text-[15px] leading-7 text-white/65">{journey.finalSubtext}</p>
        <BookButton id="final-cta" dark />
      </div>
    </section>
  );
}
