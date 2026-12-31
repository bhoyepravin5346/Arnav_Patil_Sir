import data from '@/data/content.json';

const { valueProposition: vp } = data;

export default function ValueProposition() {
  return (
    <section className="relative py-6 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <h2 className="text-2xl md:text-5xl font-bold text-white mb-12">
          {vp.heading}
        </h2>

        <div className="flex justify-center mb-10">
          <img src={vp.productImage} alt={vp.productImageAlt} className="w-full max-w-md rounded-xl" />
        </div>

        <p className="max-w-2xl mx-auto text-lg text-gray-300 leading-relaxed">
          {vp.quote}
        </p>

        <p className="mt-4 text-white font-semibold">{vp.quoteAuthor}</p>

        <div className="flex justify-center gap-6 mt-12 flex-wrap">
          <div className="w-36 rounded-2xl bg-white/3 py-6" style={{ border: '1px solid rgba(245,199,61,0.2)' }}>
            <p className="text-sm text-gray-500 mb-3">{vp.pricing.originalLabel}</p>
            <p className="text-4xl font-bold text-gray-500 line-through">{vp.pricing.originalPrice}</p>
          </div>
          <div className="w-36 rounded-2xl bg-white/3 py-6" style={{ border: '1px solid rgba(245,199,61,0.2)' }}>
            <p className="text-sm text-gray-500 mb-3">{vp.pricing.yourLabel}</p>
            <p className="text-5xl font-bold text-[#f4c84c]">{vp.pricing.yourPrice}</p>
          </div>
        </div>

      </div>
    </section>
  );
}
