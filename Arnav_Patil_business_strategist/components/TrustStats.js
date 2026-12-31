import { Trophy, Users, Globe, Smartphone, TrendingUp, Star, UsersRound } from 'lucide-react';

const stats = [
  { icon: Trophy,      value: '10+',       label: 'Years of Experience',        sub: 'Business Development & Coaching' },
  { icon: Users,       value: '1,00,000+', label: 'Entrepreneurs Reached',      sub: 'In the Last 6 Years' },
  { icon: Globe,       value: '5',         label: 'Business Clients',           sub: 'Across 5+ Countries' },
  { icon: Smartphone,  value: '15K+',      label: 'Social Media Following',     sub: 'Growing Community' },
  { icon: TrendingUp,  value: '300+',      label: 'Seminars & Workshops',       sub: 'Online & Offline Conducted' },
  { icon: Star,        value: '10,000+',   label: 'Coaching Clients',           sub: 'Trusted Business Owners' },
  { icon: UsersRound,  value: '25K+',      label: 'Live Entrepreneur Community',sub: 'Active & Growing Network' },
];

export default function TrustStats() {
  return (
    <section className="relative overflow-hidden py-6 px-4">

      {/* Ambient glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-purple-500/12 blur-[100px]" />

      <div className="relative z-10 max-w-2xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-5xl text-white leading-tight mb-3">
            Trusted By Entrepreneurs{' '}
            <span style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Across INDIA</span>
          </h2>
          <p className="text-white/70 font-heading font-semibold text-base sm:text-lg">Arnav Patil</p>
          <p className="text-white/80 font-body text-sm mt-0.5">
            Business Coach | Strategist | Consultant
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map(({ icon: Icon, value, label, sub }, i) => (
            <div
              key={i}
              className={`glass-card rounded-2xl p-5 flex flex-col items-center text-center
                ${i === stats.length - 1 ? 'col-span-2 max-w-xs mx-auto w-full' : ''}
              `}
              style={{ border: '1px solid rgba(245,199,61,0.2)' }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                style={{ background: 'rgba(168,85,247,0.15)' }}>
                <Icon size={20} className="text-purple-400" />
              </div>
              <span className="font-heading font-black text-2xl sm:text-3xl gradient-text leading-none mb-1">
                {value}
              </span>
              <p className="font-heading font-bold text-white text-sm leading-snug mt-1">{label}</p>
              <p className="font-body text-white/45 text-xs mt-1 leading-snug">{sub}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
