import OpenModalButton from './OpenModalButton';
import data from '@/data/content.json';

const { hero } = data;

const items = [
  { num: '01', title: 'Step by Step Jewellery Business Growth Blueprint' },
  { num: '02', title: 'Proven Sales Techniques to Increase Revenue' },
  { num: '03', title: 'Powerful Positioning Techniques to beat competition' },
  { num: '04', title: 'Business Mindset Shift for Long Term Growth' },
  { num: '05', title: 'Strategies to Automate your Jewellery Business' },
];

export default function InsideMasterclass() {
  return (
    <section className="py-6 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <span className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-xs font-heading font-semibold text-white/70 tracking-widest uppercase mb-5">
            Inside the Masterclass
          </span>
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-5xl text-white leading-tight">
            What you get in the{' '}
            <span style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Masterclass?</span>
          </h2>
        </div>

        {/* Items grid — 2 cols, last item centered */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {items.slice(0, 4).map((item) => (
            <div
              key={item.num}
              className="group bg-white/4 rounded-2xl p-5 sm:p-6 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300" style={{ border: '1px solid rgba(245,199,61,0.2)' }}
            >
              <p className="font-heading font-black text-3xl sm:text-4xl gradient-text leading-none mb-3">
                {item.num}
              </p>
              <p className="text-white font-heading font-bold text-sm sm:text-base leading-snug">
                {item.title}
              </p>
            </div>
          ))}
        </div>

        {/* 5th item — full width centered */}
        <div className="flex justify-center mb-8">
          <div className="group bg-white/4 rounded-2xl p-5 sm:p-6 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 w-full sm:w-3/4 text-center" style={{ border: '1px solid rgba(245,199,61,0.2)' }}>
            <p className="font-heading font-black text-3xl sm:text-4xl gradient-text leading-none mb-3">
              {items[4].num}
            </p>
            <p className="text-white font-heading font-bold text-sm sm:text-base leading-snug">
              {items[4].title}
            </p>
          </div>
        </div>

        

      </div>
    </section>
  );
}
