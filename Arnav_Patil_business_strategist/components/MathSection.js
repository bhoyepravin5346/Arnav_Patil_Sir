import data from '@/data/content.json';

const { mathSection } = data;

function Equation({ eq }) {
  return (
    <div className="w-full rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm px-6 py-5 transition-all duration-300 hover:border-white/20">
      <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-4">
        <div className="text-left">
          <p className="text-sm md:text-2xl font-semibold text-gray-200">
            {eq.left.value} {eq.left.label}
          </p>
        </div>
        <div className="text-gray-500 text-sm md:text-xl font-medium">×</div>
        <div className="text-center">
          <p className="text-sm md:text-2xl font-semibold text-gray-300">{eq.right.value}</p>
        </div>
        <div className="text-gray-500 text-sm md:text-xl font-medium">=</div>
        <div className="text-right">
          <p className="text-sm md:text-3xl font-bold text-[#f4c84c]">{eq.result.value}</p>
        </div>
      </div>
    </div>
  );
}

export default function MathSection() {
  return (
    <section className="py-14 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-3 leading-tight">
            {mathSection.heading}{' '}
            <span className="text-gradient-orange">{mathSection.headingHighlight}</span>
          </h2>
        </div>
        <div className="flex flex-col gap-4">
          {mathSection.equations.map((eq) => <Equation key={eq.tag} eq={eq} />)}
        </div>
      </div>
    </section>
  );
}
