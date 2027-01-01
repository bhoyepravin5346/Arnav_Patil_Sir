import { User, Users, Workflow, TrendingUp } from 'lucide-react';
import data from '@/data/landing.json';
import { SectionHeading } from './ui';

const { audience } = data;
const icons = { user: User, users: Users, workflow: Workflow, trending: TrendingUp };

export default function Audience() {
  return (
    <section className="bg-hero px-4 pb-8 pt-3 md:pb-14 md:pt-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading dark eyebrow={audience.eyebrow} title={audience.heading} subtext={audience.subtext} />
        <ul className="grid gap-2.5 md:grid-cols-2 md:gap-3">
          {audience.items.map(({ icon, title, text }) => {
            const Icon = icons[icon];
            return (
              <li key={title} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mango/15 text-mango">
                  <Icon size={18} />
                </span>
                <div>
                  <h3 className="text-sm font-bold leading-5 text-white">{title}</h3>
                  <p className="mt-1 text-[13px] leading-5 text-white/65">{text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
