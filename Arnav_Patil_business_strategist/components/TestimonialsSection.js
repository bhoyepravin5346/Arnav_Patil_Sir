import data from '@/data/content.json';

const { testimonials } = data;

export default function TestimonialsSection() {
  return (
    <section className="py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <h2 className="text-center text-2xl sm:text-3xl font-black text-white mb-12">
          Real People.{' '}
          <span style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Real Results.</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.coaches.map((coach) => (
            <div
              key={coach.name}
              className="glass-card rounded-2xl overflow-hidden flex flex-col hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-1"
              style={{ border: '1px solid rgba(245,199,61,0.2)' }}
            >
              {/* Image box */}
              <div className="w-full aspect-4/3 overflow-hidden bg-purple-900/20">
                <img
                  src={coach.image}
                  alt={coach.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col flex-1">
                <h3 className="text-white font-bold text-sm sm:text-base leading-snug">{coach.name}</h3>
                <p className="text-white/50 text-xs mt-1">{coach.role}</p>
                <p className="mt-3 gold-text text-sm font-bold">{coach.result}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-white/80 italic text-sm mt-8">
          {testimonials.footerNote}
        </p>

      </div>
    </section>
  );
}
