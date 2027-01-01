import { User, Users, Workflow, TrendingUp } from 'lucide-react';
import data from '@/data/landing.json';
import { SectionHeading } from './ui';

const { audience } = data;
const icons = { user: User, users: Users, workflow: Workflow, trending: TrendingUp };

export default function Audience() {
  return (
    <section className="bg-hero px-4 py-12 md:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading dark eyebrow={audience.eyebrow} title={audience.heading} subtext={audience.subtext} />
        <ul className="grid gap-4 md:grid-cols-2">
          {audience.items.map(({ icon, title, text }) => {
            const Icon = icons[icon];
            return (
              <li key={title} className="rounded-[20px] border border-white/10 bg-white/5 p-5 sm:p-6">
                <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-orange/15 text-orange">
                  <Icon size={22} />
                </span>
                <h3 className="text-[17px] font-bold leading-snug text-white">{title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-white/60">{text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
