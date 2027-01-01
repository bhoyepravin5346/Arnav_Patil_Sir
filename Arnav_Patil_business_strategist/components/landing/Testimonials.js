'use client';

import { useEffect, useRef, useState } from 'react';
import data from '@/data/landing.json';
import { SectionHeading } from './ui';

const { testimonials: t } = data;
const INTERVAL_MS = 4000;

export default function Testimonials() {
  const track = useRef(null);
  const playing = useRef(false);
  const holdUntil = useRef(0);
  const [index, setIndex] = useState(0);

  const goTo = (i) => {
    const el = track.current;
    const card = el.children[i];
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.clientWidth) / 2, behavior: 'smooth' });
  };

  // Keeps a visitor's swipe or tap from being overridden straight away.
  const hold = () => { holdUntil.current = Date.now() + INTERVAL_MS * 2; };

  const onScroll = () => {
    const el = track.current;
    const center = el.scrollLeft + el.clientWidth / 2;
    const distances = [...el.children].map((c) => Math.abs(c.offsetLeft + c.clientWidth / 2 - center));
    setIndex(distances.indexOf(Math.min(...distances)));
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      const el = track.current;
      if (playing.current || Date.now() < holdUntil.current) return;
      if (el.scrollWidth <= el.clientWidth + 1) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step, behavior: 'smooth' });
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  const onPlay = (e) => {
    playing.current = true;
    track.current.querySelectorAll('video').forEach((v) => v !== e.target && v.pause());
  };
  const onStop = () => {
    playing.current = [...track.current.querySelectorAll('video')].some((v) => !v.paused && !v.ended);
    hold();
  };

  return (
    <section className="px-4 py-12 md:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow={t.eyebrow} title={t.heading} subtext={t.subtext} />

        <ul
          ref={track}
          onScroll={onScroll}
          onPointerDown={hold}
          onTouchStart={hold}
          onWheel={hold}
          className="no-scrollbar relative -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0"
        >
          {t.items.map((item) => (
            <li
              key={item.video}
              className="w-[80%] max-w-[320px] shrink-0 snap-center bg-panel rounded-3xl p-3 md:w-[calc((100%-2rem)/3)] md:max-w-none"
            >
              <video
                src={`${item.video}#t=0.1`}
                controls
                playsInline
                preload="metadata"
                onPlay={onPlay}
                onPause={onStop}
                onEnded={onStop}
                className="aspect-[9/16] w-full rounded-2xl bg-black object-contain"
              />
              <p className="mt-3 px-1 text-base font-bold text-white">{item.name}</p>
              {item.location && <p className="px-1 text-sm text-white/55">{item.location}</p>}
            </li>
          ))}
        </ul>

        <div className="md:hidden">
          <div className="mt-3 flex justify-center">
            {t.items.map((item, i) => (
              <button
                key={item.video}
                type="button"
                onClick={() => { hold(); goTo(i); }}
                aria-label={`Show testimonial ${i + 1}`}
                className="px-1 py-3"
              >
                <span className={`block h-2 rounded-full transition-all ${i === index ? 'w-6 bg-orange' : 'w-2 bg-ink/15'}`} />
              </button>
            ))}
          </div>
          <p className="text-center text-sm text-muted">{t.swipeHint}</p>
        </div>
      </div>
    </section>
  );
}
