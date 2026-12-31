import data from '@/data/content.json';

const { guideBio } = data;

export default function GuideBio() {
  return (
    <section className="relative py-4 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-12">
          <span className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-xs font-heading font-semibold text-white/70 tracking-widest uppercase mb-5">
            Your Mentor
          </span>
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-5xl leading-tight">
            <span className="text-white">Meet Your </span>
            <span style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Mentor</span>
          </h2>
          <div className="flex justify-center mt-2">
            <span className="block w-24 h-1 rounded-full"
              style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)' }} />
          </div>
        </div>

        <div className="rounded-[28px] bg-white/[0.03] backdrop-blur-sm p-8 md:p-10" style={{ border: '1px solid rgba(245,199,61,0.2)' }}>

          <div className="flex justify-center">
            <img
              src={guideBio.image}
              alt={guideBio.imageAlt}
              className="w-full max-w-3xl rounded-3xl border-2 border-[#f4c84c]/30 object-cover shadow-xl"
            />
          </div>

          <div className="text-center mt-8">
            <h3 className="text-xl md:text-5xl font-bold text-white">{guideBio.name}</h3>
            <p className="text-[#f4c84c] mt-2 md:text-lg font-medium">{guideBio.title}</p>
          </div>

          {/* Bio paragraphs */}
          {guideBio.bio && (
            <div className="mt-6 space-y-3 text-center border-t border-white/10 pt-6">
              {guideBio.bio.map((para, i) => (
                <p key={i} className="text-white/75 font-body text-[14px] sm:text-base leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          )}

          {/* Stats Grid — 2 top, 1 centered below */}
          <div className="mt-10 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {guideBio.stats.slice(0, 2).map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-white/[0.03] py-5 px-3 text-center transition-all duration-300 hover:scale-105" style={{ border: '1px solid rgba(245,199,61,0.2)' }}
                >
                  <p className="text-[#f4c84c] text-3xl md:text-4xl font-bold">{item.value}</p>
                  <p className="text-gray-400 text-sm mt-2">{item.label}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-center">
              <div className="w-3/4 rounded-2xl bg-white/[0.03] py-5 px-3 text-center transition-all duration-300 hover:scale-105" style={{ border: '1px solid rgba(245,199,61,0.2)' }}>
                <p className="text-[#f4c84c] text-3xl md:text-4xl font-bold">{guideBio.stats[2].value}</p>
                <p className="text-gray-400 text-sm mt-2">{guideBio.stats[2].label}</p>
              </div>
            </div>
          </div>

          {/* Optional: Bio Description */}
          {guideBio.description && (
            <div className="text-center mt-10 pt-6 border-t border-white/10">
              <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                {guideBio.description}
              </p>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}