'use client';

import { Fragment } from 'react';
import data from '@/data/landing.json';

const { booking } = data;

export const openBooking = () => window.dispatchEvent(new CustomEvent('openBooking'));

export default function BookButton({ id }) {
  return (
    <div className="mx-auto w-full max-w-md text-center">
      <button id={id} type="button" onClick={openBooking} className="btn-mango btn-shine w-full px-5 py-4">
        <span className="block text-balance text-[15px] font-extrabold leading-snug sm:text-lg">
          {/* Each word stays whole, so "ONE-TO-ONE" never breaks at a hyphen. */}
          {booking.buttonLabel.split(' ').map((word, i) => (
            <Fragment key={i}>
              <span className="whitespace-nowrap">{word}</span>{' '}
            </Fragment>
          ))}
        </span>
      </button>
      {/* Both places that use this button sit on a brown background */}
      <p className="mt-4">
        <span className="badge-glow">
          <span className="live-dot shrink-0" aria-hidden />
          {booking.buttonSub}
        </span>
      </p>
    </div>
  );
}
