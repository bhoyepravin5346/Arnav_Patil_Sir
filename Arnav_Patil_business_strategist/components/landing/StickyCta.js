'use client';

import { ChevronRight } from 'lucide-react';
import data from '@/data/landing.json';
import { openBooking } from './BookButton';

const { booking } = data;

/* Booking bar, always fixed to the bottom of the screen. */
export default function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-mango/30 bg-[#2a1103]/95 pl-4 pr-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_rgba(0,0,0,0.25)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-xl items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="flex items-center gap-2 whitespace-nowrap text-[clamp(11px,3.5vw,14px)] font-extrabold uppercase tracking-wide text-sun">
            <span className="live-dot shrink-0 motion-safe:animate-pulse" aria-hidden />
            {booking.barTitle}
          </p>
          <p className="mt-0.5 text-xs text-white/70">
            Call fee <span className="font-bold text-white">{booking.price}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={openBooking}
          className="btn-mango btn-shine flex shrink-0 items-center gap-1 whitespace-nowrap px-[clamp(12px,3.5vw,20px)] py-3 text-[clamp(12px,3.6vw,14px)] font-extrabold"
        >
          Claim Your Call
          <ChevronRight size={18} className="motion-safe:animate-[nudge_1.2s_ease-in-out_infinite]" aria-hidden />
        </button>
      </div>
    </div>
  );
}
