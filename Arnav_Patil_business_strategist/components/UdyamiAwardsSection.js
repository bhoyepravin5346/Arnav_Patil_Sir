'use client';

const images = [
  { src: '/awards/awards_01.webp', alt: 'Award 1' },
  { src: '/awards/awards_02.webp', alt: 'Award 2' },
  { src: '/awards/awards_03.jpeg', alt: 'Award 3' },
  { src: '/awards/awards_04.jpeg', alt: 'Award 4' },
  { src: '/awards/awards_05.webp', alt: 'Award 5' },
  { src: '/awards/awards_06.webp', alt: 'Award 6' },
  { src: '/awards/awards_07.webp', alt: 'Award 7' },
  { src: '/awards/awards_08.webp', alt: 'Award 8' },
  { src: '/awards/awards_09.webp', alt: 'Award 9' },
];

const track = [...images, ...images];

export default function UdyamiAwardsSection() {
  return (
    <>
      <style>{`
        .awards-track {
          display: flex;
          align-items: center;
          gap: 20px;
          width: max-content;
          animation: awardsScroll 45s linear infinite;
        }
        .awards-track:hover {
          animation-play-state: paused;
        }
        .awards-card {
          flex: 0 0 auto;
          width: 320px;
          border-radius: 18px;
          overflow: hidden;
          transition: transform 0.35s ease;
          position: relative;
          border: 1px solid rgba(168,85,247,0.25);
        }
        .awards-card:hover {
          transform: scale(1.06);
          z-index: 2;
        }
        .awards-card img {
          width: 100%;
          display: block;
          border-radius: 18px;
        }
        @keyframes awardsScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @media (max-width: 768px) {
          .awards-track {
            gap: 14px;
            animation-duration: 50s;
          }
          .awards-card {
            width: 85vw;
          }
        }
      `}</style>

      <section className="relative overflow-hidden py-14">

        {/* Ambient glows */}
        <div className="pointer-events-none absolute -top-16 -left-16 w-72 h-72 rounded-full bg-purple-600/15 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-pink-600/10 blur-[80px]" />

        {/* Heading */}
        <div className="relative z-10 text-center px-4 mb-10">
          
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-5xl text-white leading-tight mb-3">
            Awards&nbsp;
            <span className="gradient-text">2026</span>
          </h2>

          <div className="mx-auto mt-3 w-20 h-1 rounded-full"
            style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)' }} />

          <p className="mt-4 text-sm sm:text-base text-white/70 max-w-xl mx-auto leading-relaxed font-body">
            Success Stories of Students After Joining the Jewellers Masterclass Program
          </p>
        </div>

        {/* Infinite scroll carousel */}
        <div className="overflow-hidden w-full">
          <div className="awards-track px-0">
            {track.map((img, i) => (
              <div key={i} className="awards-card"
                style={{ boxShadow: '0 8px 30px rgba(124,58,237,0.2)' }}>
                <img src={img.src} alt={img.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>

      </section>
    </>
  );
}
