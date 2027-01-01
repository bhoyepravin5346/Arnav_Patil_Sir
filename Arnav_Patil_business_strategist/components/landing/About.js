import Image from 'next/image';
import data from '@/data/landing.json';

const { about } = data;

export default function About() {
  return (
    <section className="px-4 pt-5 md:pt-8">
      <div className="mx-auto max-w-md">
        <div className="text-center">
          <p>
            {/* inline-block keeps the gradient as wide as the words */}
            <span className="text-brown-mango-gradient inline-block text-xl font-extrabold">{about.eyebrow}</span>
          </p>
          <h2 className="mt-1 text-3xl font-extrabold text-ink sm:text-4xl">{about.name}</h2>
          <div className="mx-auto mt-5 max-w-md overflow-hidden rounded-[30px] border border-ink/10 bg-white shadow-[0_30px_70px_rgba(74,32,8,0.18)]">
            <Image
              src={about.photo}
              alt={about.name}
              width={1132}
              height={1390}
              sizes="(min-width: 768px) 448px, 92vw"
              className="h-auto w-full"
            />
          </div>
          <p className="mt-5 whitespace-nowrap text-[clamp(12px,3.9vw,15px)] font-bold text-ink">{about.role}</p>
          <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-6 text-muted">{about.intro}</p>
        </div>

      </div>
    </section>
  );
}
