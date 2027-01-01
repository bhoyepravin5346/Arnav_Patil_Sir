import data from '@/data/landing.json';

const { statsHeading, stats } = data.about;

export default function Stats() {
  return (
    <section className="px-4 pt-12 md:pt-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-6 text-center text-2xl font-extrabold tracking-tight text-ink">{statsHeading}</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {stats.map((s) => (
            <li
              key={s.label}
              className="rounded-[20px] border border-ink/10 bg-white p-4 text-center shadow-[0_8px_24px_rgba(31,25,21,0.06)] last:col-span-2 md:last:col-span-1"
            >
              <p className="text-orange-gradient text-3xl font-extrabold">{s.value}</p>
              <p className="mt-1 text-sm font-semibold leading-6 text-ink">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
