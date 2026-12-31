'use client';

import { useState, useEffect, useRef } from 'react';
import { Play, Volume2, VolumeX, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const videoItems = [
  { video: 'https://cdn.jsdelivr.net/gh/richsyssol/website-assets@main/miss_divya_chaudhari.mp4', name: 'Miss Divya Chaudhari' },
  { video: 'https://cdn.jsdelivr.net/gh/richsyssol/website-assets@main/mr_avinash_kharote.mp4',   name: 'Mr. Avinash Kharote' },
  { video: 'https://cdn.jsdelivr.net/gh/richsyssol/website-assets@main/mr_rahul_dindorkar.mp4',   name: 'Mr. Rahul Dindorkar' },
];

/* ── Single video card (mobile + desktop shared) ── */
function VideoCard({ item, autoPlay = false, showControls = false }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(autoPlay);
  const [muted, setMuted] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const onCanPlay = () => setLoading(false);
    el.addEventListener('canplay', onCanPlay);
    return () => el.removeEventListener('canplay', onCanPlay);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || loading) return;
    if (playing) el.play().catch(() => {});
    else el.pause();
  }, [playing, loading]);

  useEffect(() => {
    setPlaying(autoPlay);
  }, [autoPlay]);

  const togglePlay = () => setPlaying((p) => !p);
  const toggleMute = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !muted;
      setMuted((m) => !m);
    }
  };

  return (
    <div
      className="relative w-full h-full bg-black rounded-2xl overflow-hidden cursor-pointer group"
      onClick={togglePlay}
      style={{ border: '1px solid rgba(168,85,247,0.25)' }}
    >
      {/* Loading spinner */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10">
          <div className="w-8 h-8 border-2 border-purple-400/30 border-t-purple-400 rounded-full animate-spin" />
        </div>
      )}

      <video
        ref={videoRef}
        className={`w-full h-full object-contain transition-opacity duration-300 ${loading ? 'opacity-0' : 'opacity-100'}`}
        playsInline
        loop
        muted={muted}
        preload="metadata"
        controls={showControls}
      >
        <source src={item.video} type="video/mp4" />
      </video>

      {/* Play overlay */}
      {!playing && !loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 z-10 pointer-events-none">
          <div className="w-14 h-14 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(168,85,247,0.8)', backdropFilter: 'blur(8px)' }}>
            <Play size={22} className="text-white ml-1" fill="white" />
          </div>
        </div>
      )}

      {/* Mute button — always visible */}
      {!loading && (
        <button
          onClick={toggleMute}
          onTouchStart={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          onTouchEnd={(e) => e.stopPropagation()}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white z-20 border border-white/20"
        >
          {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
      )}

      {/* Bottom name tag */}
      <div className="absolute bottom-0 left-0 right-0 p-3 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(19,0,34,0.85) 0%, transparent 100%)' }}>
        <p className="font-heading font-bold text-white text-sm text-center">{item.name}</p>
        {item.location && (
          <p className="text-white/60 font-body text-xs text-center mt-0.5">{item.location}</p>
        )}
      </div>
    </div>
  );
}

/* ── Mobile swipe slider ── */
function MobileSlider({ items }) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef(0);
  const touchEnd = useRef(0);

  const next = () => setIndex((i) => (i + 1) % items.length);
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-full max-w-[260px]" style={{ aspectRatio: '9/16' }}
        onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
        onTouchMove={(e) => { touchEnd.current = e.touches[0].clientX; }}
        onTouchEnd={() => {
          const diff = touchStart.current - touchEnd.current;
          if (diff > 50) next();
          else if (diff < -50) prev();
        }}>
        <VideoCard key={index} item={items[index]} autoPlay={false} />

        <button onClick={prev}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white z-20">
          <ChevronLeft size={16} />
        </button>
        <button onClick={next}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white z-20">
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Dots */}
      <div className="flex gap-2">
        {items.map((_, i) => (
          <button key={i} onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? 'w-6 bg-purple-400' : 'w-1.5 bg-white/20'}`} />
        ))}
      </div>
    </div>
  );
}

/* ── Desktop grid ── */
function DesktopGrid({ items }) {
  return (
    <div className="grid grid-cols-3 gap-5 max-w-3xl mx-auto">
      {items.map((item, i) => (
        <div key={i} style={{ aspectRatio: '9/16' }}>
          <VideoCard item={item} />
        </div>
      ))}
    </div>
  );
}

/* ── Main export ── */
export default function VideoTestimonialsSection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <section className="relative overflow-hidden py-6 px-4">

      {/* Ambient glows */}
      <div className="pointer-events-none absolute top-0 right-0 w-80 h-80 bg-purple-600/12 blur-[100px] rounded-full" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-64 h-64 bg-pink-600/8 blur-[80px] rounded-full" />

      <div className="relative z-10 max-w-4xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <div className="flex justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
            ))}
          </div>
        </div>

        {/* Videos */}
        {isMobile
          ? <MobileSlider items={videoItems} />
          : <DesktopGrid items={videoItems} />
        }

      </div>
    </section>
  );
}
