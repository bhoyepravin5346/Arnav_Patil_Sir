import Image from 'next/image';
import { Play } from 'lucide-react';
import data from '@/data/landing.json';
import BookButton from './BookButton';

const { hero } = data;

function Vsl() {
  const { src, poster } = hero.vsl;
  const frame = 'aspect-video w-full overflow-hidden rounded-[20px] border border-white/15 bg-panel shadow-[0_30px_70px_rgba(0,0,0,0.5)]';

  if (!src) {
    return (
      <div className={`${frame} flex flex-col items-center justify-center gap-3 text-white`}>
        <span className="flex h-14 w-14 items-center justify-center btn-mango">
          <Play size={24} fill="currentColor" className="ml-1" />
        </span>
        <span className="text-sm font-semibold tracking-wide">VIDEO COMING SOON</span>
      </div>
    );
  }

  return (
    <div className={frame}>
      {src.endsWith('.mp4') ? (
        <video src={src} poster={poster || undefined} controls playsInline preload="metadata" className="h-full w-full" />
      ) : (
        <iframe src={src} title="Strategic Call video" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="h-full w-full" />
      )}
    </div>
  );
}

export default function Hero() {

  return (
    <section className="bg-hero px-4 text-white pb-12 pt-5 md:pb-20 md:pt-8">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-4">
          <span className="badge-glow">
            <span className="live-dot shrink-0" aria-hidden />
            {hero.badge}
          </span>
        </div>

        <div className="mx-auto mb-4 w-52 overflow-hidden rounded-3xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] sm:w-64">
          <Image
            src={hero.logo}
            alt="Arnav Patil — Business Strategist, Consultant, Coach"
            width={512}
            height={512}
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full"
          />
        </div>

        <h1 className="mt-5 text-[1.9rem] font-extrabold leading-[1.35] tracking-tight text-white sm:text-4xl md:text-5xl md:leading-[1.3]">
          {hero.headingStart} <span className="text-mango-gradient">{hero.headingHighlight}</span> {hero.headingEnd}
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-white/70 sm:text-base">{hero.subtext}</p>

        <div className="mx-auto mb-4 mt-8 flex max-w-xl items-center justify-center gap-3 border-t border-white/10 pt-6">
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-mango/50 motion-safe:animate-ping" aria-hidden />
            <span className="relative flex h-full w-full items-center justify-center rounded-full bg-mango text-night">
              <Play size={16} fill="currentColor" className="ml-0.5" />
            </span>
          </span>
          {/* Play button on the left, the sentence on two lines beside it */}
          <p className="text-left text-[clamp(14px,4.5vw,22px)] font-bold leading-7 text-white">
            <span className="block whitespace-nowrap">{hero.videoNoteLine1}</span>
            <span className="block whitespace-nowrap text-sun">{hero.videoNoteLine2}</span>
          </p>
        </div>

        <Vsl />

        <div className="mt-6">
          <BookButton id="hero-cta" />
        </div>
      </div>
    </section>
  );
}
