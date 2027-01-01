'use client';

import { useEffect, useState } from 'react';
import data from '@/data/landing.json';
import { openBooking } from './BookButton';

const { booking } = data;

/* Bottom bar, shown after the hero CTA until the final CTA comes into view. */
export default function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => {
      const hero = document.getElementById('hero-cta').getBoundingClientRect();
      const final = document.getElementById('final-cta').getBoundingClientRect();
      const finalOnScreen = final.top < window.innerHeight && final.bottom > 0;
      setShow(hero.bottom < 0 && !finalOnScreen);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0b0907]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-center gap-6">
        <p className="hidden text-sm font-medium text-white/75 md:block">{booking.caption}</p>
        <button type="button" onClick={openBooking} className="btn-orange w-full px-6 py-3 text-[15px] font-extrabold md:w-auto">
          Book Strategic Call • {booking.price}
        </button>
      </div>
    </div>
  );
}
