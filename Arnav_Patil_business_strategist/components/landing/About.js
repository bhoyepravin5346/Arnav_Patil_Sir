import Image from 'next/image';
import { Award } from 'lucide-react';
import data from '@/data/landing.json';

const { about } = data;

export default function About() {
  return (
    <section className="px-4 py-12 md:py-20">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2 md:items-center md:gap-12">
        <div className="text-center">
          <p className="text-lg font-semibold text-muted">{about.eyebrow}</p>
          <h2 className="mt-1 text-3xl font-extrabold text-ink sm:text-4xl">{about.name}</h2>
          <div className="mx-auto mt-5 max-w-md overflow-hidden rounded-[30px] border border-ink/10 bg-white shadow-[0_30px_70px_rgba(17,17,17,0.18)]">
            <Image
              src={about.photo}
              alt={about.name}
              width={1132}
              height={1390}
              sizes="(min-width: 768px) 448px, 92vw"
              className="h-auto w-full"
            />
          </div>
          <p className="mt-5 text-[15px] font-bold text-ink">{about.role}</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted">{about.intro}</p>
        </div>

        <div className="card-dark rounded-[30px] p-7 md:p-10">
          <Award size={32} className="mb-4 text-orange" />
          <p className="text-lg font-semibold leading-8">{about.highlight}</p>
        </div>
      </div>
    </section>
  );
}
