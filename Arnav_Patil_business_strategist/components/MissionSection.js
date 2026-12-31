const images = [
  { src: '/mission/our_mission_01.webp', alt: 'Mission 1' },
  { src: '/mission/our_mission_02.webp', alt: 'Mission 2' },
  { src: '/mission/our_mission_03.webp', alt: 'Mission 3' },
  { src: '/mission/our_mission_04.webp', alt: 'Mission 4' },
  { src: '/mission/our_mission_05.webp', alt: 'Mission 5' },
];

export default function MissionSection() {
  return (
    <section className="relative overflow-hidden py-6 px-4">

      {/* Ambient glows */}
      <div className="pointer-events-none absolute top-0 left-1/4 w-80 h-60 bg-purple-600/15 blur-[120px] rounded-full" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-64 h-64 bg-pink-600/10 blur-[100px] rounded-full" />

      <div className="relative z-10 max-w-lg mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <span className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-xs font-heading font-semibold text-white/90 tracking-widest uppercase mb-5">
            Our Mission 
          </span>
 
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-5xl text-white leading-tight mb-4 max-w-3xl mx-auto">
            I am on a MISSION to Help{' '}
            <span className="gradient-text">10 Lakh+ Jewellery Business</span>{' '}
            Owners to upscale their{' '}
            <span className="gradient-text">Jewellery Business</span>{' '}
            into a{' '}
            <span style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Powerful Brand</span>
          </h2>

          <div className="flex justify-center mt-4">
            <div className="w-24 h-1 rounded-full"
              style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)' }} />
          </div>
        </div>

        {/* Single column images */}
        <div className="flex flex-col gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className="w-full rounded-2xl overflow-hidden"
              style={{ border: '1px solid rgba(168,85,247,0.25)', boxShadow: '0 8px 30px rgba(124,58,237,0.15)' }}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-auto object-cover block"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
