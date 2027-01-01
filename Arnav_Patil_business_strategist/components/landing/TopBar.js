import data from '@/data/landing.json';

export default function TopBar() {
  return (
    <div className="flex min-h-11 items-center justify-center gap-3 border-b border-white/10 bg-[#0b0907] px-4 py-2 text-center text-[13px] font-medium text-white/85 sm:text-sm">
      <span className="live-dot shrink-0" aria-hidden />
      <span>{data.topBar}</span>
    </div>
  );
}
