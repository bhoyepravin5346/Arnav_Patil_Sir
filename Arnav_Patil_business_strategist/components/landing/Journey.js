import data from '@/data/landing.json';
import BookButton from './BookButton';
import Countdown from './Countdown';
import { SectionHeading } from './ui';

const { journey } = data;

export default function Journey() {
  return (
    <section className="px-4 pt-6 md:pt-14">
      <div className="mx-auto max-w-2xl">
        <SectionHeading eyebrow={journey.eyebrow} title={journey.heading} subtext={journey.subtext} />
        <ol>
          {journey.steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-3 pb-2.5 last:pb-0">
              {i < journey.steps.length - 1 && (
                <span className="absolute bottom-0 left-4 top-8 w-0.5 bg-mango/30" aria-hidden />
              )}
              <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-night text-sm font-bold text-sun">
                {i + 1}
              </span>
              <div className="flex-1 rounded-2xl border border-ink/10 bg-white px-3.5 py-3 shadow-[0_6px_18px_rgba(74,32,8,0.05)]">
                <h3 className="text-sm font-bold leading-5 text-ink">{step.title}</h3>
                <p className="mt-1 text-[13px] leading-5 text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* -mx-4 lets the dark background run edge to edge */}
      <div className="bg-stage -mx-4 mt-3 px-4 pb-24 pt-7 text-center md:mt-14 md:pt-16">
        <h2 className="mx-auto max-w-2xl text-balance text-[clamp(1.3rem,6.4vw,2.75rem)] font-extrabold leading-tight tracking-tight text-white">
          {journey.finalHeading}{' '}
          <span className="text-mango-gradient block font-light">{journey.finalHighlight}</span>
        </h2>
        <p className="mx-auto mb-4 mt-2.5 max-w-md text-balance text-[13px] leading-6 text-white/65">{journey.finalSubtext}</p>
        <Countdown deadline={journey.offerDeadline} />
        <BookButton id="final-cta" />
      </div>
    </section>
  );
}
